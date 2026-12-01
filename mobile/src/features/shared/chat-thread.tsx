import { Ellipsis, Send } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ChatActions, ChatHidden, ChatMessage, GroupChat } from "@/api/types";
import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { Sheet } from "@/components/sheet";
import { Notice } from "@/components/surface";
import { Text } from "@/components/text";
import { errorText, useDate, useTranslations } from "@/lib/i18n";
import { useLayout } from "@/lib/layout";
import { CONTENT_MAX_WIDTH, font, radius, space, useTheme } from "@/lib/theme";

/** How often an open chat asks for new messages (the site's pace). */
export const CHAT_POLL_MS = 10_000;
const MESSAGE_MAX = 2000;
const REASON_MAX = 300;

/** What the sheet over the chat is asking about a message. */
type Asking = { message: ChatMessage; step: "menu" | "report" | "remove" };

/**
 * A group's chat as a thread of bubbles with a box to write in, shared by the
 * student's page (A-213) and the teacher's (A-214). `load` fetches messages
 * newer than the last one shown (everything when `after` is null), `send`
 * posts one, and `markRead` is called when the thread opens and whenever new
 * messages arrive while it is open. `onMessages` hears every change, so the
 * caller can keep its own copy. With `actions`, a message has a menu to report
 * it, hide its author or remove it, as the server allows (A-276).
 */
export function ChatThread({
  header,
  initial,
  note,
  emptyText,
  placeholder,
  load,
  send,
  markRead,
  onMessages,
  actions,
  initialHidden,
  initialOpenReports = 0,
}: {
  header: ReactNode;
  initial: ChatMessage[];
  /** A line above the first message: who the teachers are. */
  note?: string;
  emptyText: string;
  /** What the empty box says; the student's wording when left out. */
  placeholder?: string;
  load: (after: string | null) => Promise<GroupChat>;
  send: (text: string) => Promise<ChatMessage>;
  markRead: () => void;
  onMessages?: (
    messages: ChatMessage[],
    care: { hidden: ChatHidden[]; openReports: number },
  ) => void;
  actions?: ChatActions;
  initialHidden?: ChatHidden[];
  initialOpenReports?: number;
}) {
  const t = useTranslations();
  const { colors } = useTheme();
  const { wide } = useLayout();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState(initial);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [hidden, setHidden] = useState<ChatHidden[]>(initialHidden ?? []);
  const [openReports, setOpenReports] = useState(initialOpenReports);
  const [asking, setAsking] = useState<Asking | null>(null);
  const [reason, setReason] = useState("");
  const [acting, setActing] = useState(false);
  const [actProblem, setActProblem] = useState<string | null>(null);
  const list = useRef<FlatList<ChatMessage>>(null);
  const lastId = messages.length > 0 ? messages[messages.length - 1]!.id : null;

  const append = useCallback((rows: ChatMessage[]) => {
    if (rows.length === 0) return;
    setMessages((prev) => {
      const seen = new Set(prev.map((m) => m.id));
      const fresh = rows.filter((m) => !seen.has(m.id));
      return fresh.length > 0 ? [...prev, ...fresh] : prev;
    });
  }, []);

  /** The whole chat again: what a report, a hidden person or a removal changed is in it. */
  const refresh = useCallback(async () => {
    const next = await load(null);
    setMessages(next.messages);
    setHidden(next.hidden ?? []);
    setOpenReports(next.openReports ?? 0);
  }, [load]);

  /** One of the menu's actions, then the chat as it now is; the sheet closes when it worked. */
  const act = (run: () => Promise<unknown>) => {
    if (acting) return;
    setActing(true);
    setActProblem(null);
    setProblem(null);
    run()
      .then(refresh)
      .then(() => setAsking(null))
      .catch((error: unknown) => {
        // With the sheet shut (Show again, Keep) the bar under the chat says it.
        setActProblem(errorText(t, error));
        setProblem(errorText(t, error));
      })
      .finally(() => setActing(false));
  };

  const ask = (message: ChatMessage) => {
    setReason("");
    setActProblem(null);
    setAsking({ message, step: "menu" });
  };

  useEffect(() => {
    markRead();
  }, [markRead]);

  useEffect(() => {
    const timer = setInterval(() => {
      load(lastId)
        .then((next) => {
          if (next.messages.length > 0) {
            append(next.messages);
            markRead();
          }
          // A message taken out meanwhile leaves an open chat too.
          const gone = new Set(next.removed ?? []);
          if (gone.size > 0) {
            setMessages((prev) =>
              prev.some((m) => gone.has(m.id)) ? prev.filter((m) => !gone.has(m.id)) : prev,
            );
          }
          // Reports sit on older messages, which this short answer does not carry.
          if (actions && (next.openReports ?? 0) !== openReports) {
            void refresh().catch(() => undefined);
          }
        })
        .catch(() => undefined);
    }, CHAT_POLL_MS);
    return () => clearInterval(timer);
  }, [lastId, load, append, markRead, actions, openReports, refresh]);

  useEffect(() => {
    onMessages?.(messages, { hidden, openReports });
  }, [onMessages, messages, hidden, openReports]);

  const submit = () => {
    const text = draft.trim();
    if (!text || busy) return;
    setBusy(true);
    setProblem(null);
    send(text)
      .then((created) => {
        append([created]);
        setDraft("");
      })
      .catch((error: unknown) => setProblem(errorText(t, error)))
      .finally(() => setBusy(false));
  };

  const pad = wide ? space[8] : space[4];
  const ready = draft.trim().length > 0 && !busy;
  return (
    <View style={[styles.page, { backgroundColor: colors.background }]} testID="chat-screen">
      {header}
      {/* Android draws under the keyboard too (edge to edge), so both make room themselves. */}
      <KeyboardAvoidingView style={styles.fill} behavior="padding">
        {actions && openReports > 0 ? (
          <View style={[styles.waiting, { paddingHorizontal: pad }]}>
            <Notice tone="warning" testID="chat-waiting">
              {t("chatActions.waiting", { count: openReports })}
            </Notice>
          </View>
        ) : null}
        <FlatList
          ref={list}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <Bubble
              message={item}
              onMenu={actions ? ask : undefined}
              onRemove={actions ? (message) => setAsking({ message, step: "remove" }) : undefined}
              onKeep={actions?.keep ? (message) => act(() => actions.keep!(message.id)) : undefined}
            />
          )}
          onContentSizeChange={() => list.current?.scrollToEnd({ animated: false })}
          keyboardShouldPersistTaps="handled"
          style={styles.fill}
          contentContainerStyle={[styles.thread, { paddingHorizontal: pad }]}
          ListHeaderComponent={
            note || hidden.length > 0 ? (
              <View style={styles.teachers}>
                {note ? (
                  <Text variant="small" tone="mutedForeground" testID="chat-teachers">
                    {note}
                  </Text>
                ) : null}
                {actions && hidden.length > 0 ? (
                  <View style={styles.hidden} testID="chat-hidden">
                    <Text variant="small" tone="mutedForeground">
                      {t("chatActions.hiddenList")}
                    </Text>
                    {hidden.map((h) => (
                      <View key={h.id} style={styles.hiddenRow}>
                        <Text variant="small" style={styles.hiddenName}>
                          {h.name}
                        </Text>
                        <Button
                          variant="ghost"
                          compact
                          label={t("chatActions.show")}
                          onPress={() => act(() => actions.show(h.id))}
                          testID="chat-show"
                        />
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ) : undefined
          }
          ListEmptyComponent={
            <Text tone="mutedForeground" style={styles.empty} testID="chat-empty">
              {emptyText}
            </Text>
          }
          testID="chat-messages"
        />
        <View
          style={[
            styles.bar,
            {
              backgroundColor: colors.card,
              borderTopColor: colors.border,
              paddingHorizontal: pad,
              paddingBottom: space[2] + insets.bottom,
            },
          ]}
        >
          <View style={styles.column}>
            {problem ? (
              <Text variant="small" tone="destructive" accessibilityRole="alert">
                {problem}
              </Text>
            ) : null}
            <View style={styles.inputRow}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder={placeholder ?? t("portal.chat.placeholder")}
                placeholderTextColor={colors.mutedForeground}
                accessibilityLabel={placeholder ?? t("portal.chat.placeholder")}
                multiline
                maxLength={MESSAGE_MAX}
                style={[
                  styles.input,
                  {
                    color: colors.foreground,
                    backgroundColor: colors.background,
                    borderColor: colors.input,
                  },
                ]}
                testID="chat-input"
              />
              <Pressable
                onPress={submit}
                disabled={!ready}
                accessibilityRole="button"
                accessibilityLabel={busy ? t("portal.chat.sending") : t("portal.chat.send")}
                accessibilityState={{ disabled: !ready, busy }}
                style={[
                  styles.send,
                  { backgroundColor: ready ? colors.primary : colors.secondary },
                ]}
                testID="chat-send"
              >
                <Send size={20} color={ready ? colors.primaryForeground : colors.mutedForeground} />
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
      {actions ? (
        <Sheet
          open={asking !== null}
          onClose={() => setAsking(null)}
          title={
            asking?.step === "report"
              ? t("chatActions.reportTitle")
              : asking?.step === "remove"
                ? t("chatActions.removeTitle")
                : t("chatActions.menu")
          }
          testID="chat-sheet"
        >
          {asking ? (
            <View style={styles.sheet}>
              {asking.step === "menu" ? (
                <>
                  <Text tone="mutedForeground" numberOfLines={3}>
                    {asking.message.text}
                  </Text>
                  {asking.message.can?.report ? (
                    <Button
                      variant="outline"
                      label={
                        asking.message.reported
                          ? t("chatActions.reported")
                          : t("chatActions.report")
                      }
                      disabled={asking.message.reported}
                      onPress={() => setAsking({ message: asking.message, step: "report" })}
                      testID="chat-report"
                    />
                  ) : null}
                  {asking.message.can?.hide ? (
                    <Button
                      variant="outline"
                      label={t("chatActions.hide", { name: asking.message.author.name })}
                      loading={acting}
                      onPress={() => act(() => actions.hide(asking.message.id))}
                      testID="chat-hide"
                    />
                  ) : null}
                  {asking.message.can?.remove ? (
                    <Button
                      variant="destructive"
                      label={t("chatActions.remove")}
                      onPress={() => setAsking({ message: asking.message, step: "remove" })}
                      testID="chat-remove"
                    />
                  ) : null}
                </>
              ) : asking.step === "report" ? (
                <>
                  <Text tone="mutedForeground">{t("chatActions.reportHint")}</Text>
                  <Field
                    label={t("chatActions.reportReason")}
                    value={reason}
                    onChangeText={setReason}
                    maxLength={REASON_MAX}
                    multiline
                    testID="chat-reason"
                  />
                  <Button
                    label={t("chatActions.reportSend")}
                    loading={acting}
                    onPress={() => act(() => actions.report(asking.message.id, reason.trim()))}
                    testID="chat-report-send"
                  />
                </>
              ) : (
                <>
                  <Text tone="mutedForeground">{t("chatActions.removeHint")}</Text>
                  <Button
                    variant="destructive"
                    label={t("chatActions.removeConfirm")}
                    loading={acting}
                    onPress={() => act(() => actions.remove(asking.message.id))}
                    testID="chat-remove-confirm"
                  />
                </>
              )}
              {actProblem ? <Notice tone="destructive">{actProblem}</Notice> : null}
            </View>
          ) : null}
        </Sheet>
      ) : null}
    </View>
  );
}

function Bubble({
  message,
  onMenu,
  onRemove,
  onKeep,
}: {
  message: ChatMessage;
  /** Opens the message's menu; left out where the chat has none. */
  onMenu?: (message: ChatMessage) => void;
  onRemove?: (message: ChatMessage) => void;
  onKeep?: (message: ChatMessage) => void;
}) {
  const t = useTranslations("portal.chat");
  const ta = useTranslations("chatActions");
  const { colors } = useTheme();
  const formatDate = useDate();
  const staff = message.author.kind === "STAFF";
  const ink = message.mine ? colors.primaryForeground : colors.foreground;
  const can = message.can;
  const menu = onMenu && can && (can.report || can.hide || can.remove);
  return (
    <View style={[styles.block, message.mine ? styles.blockMine : styles.blockTheirs]}>
      <View
        style={[styles.line, message.mine ? styles.mine : styles.theirs]}
        testID={message.mine ? "chat-message-mine" : "chat-message"}
      >
        <View
          style={[
            styles.bubble,
            message.mine
              ? [
                  styles.bubbleMine,
                  { backgroundColor: colors.primary, borderColor: colors.primary },
                ]
              : [
                  styles.bubbleTheirs,
                  {
                    backgroundColor: staff ? colors.card : colors.secondary,
                    borderColor: staff ? colors.border : colors.secondary,
                  },
                ],
          ]}
        >
          <Text
            variant="small"
            style={{ color: message.mine ? colors.primaryForeground : colors.mutedForeground }}
          >
            <Text variant="smallStrong" style={{ color: ink }}>
              {message.mine ? t("you") : message.author.name}
            </Text>
            {"  "}
            {formatDate(new Date(message.at), { dateStyle: "medium", timeStyle: "short" })}
            {message.source === "TELEGRAM" ? `, ${t("viaTelegram")}` : ""}
          </Text>
          <Text style={{ color: ink }}>{message.text}</Text>
        </View>
        {menu ? (
          <Pressable
            onPress={() => onMenu(message)}
            accessibilityRole="button"
            accessibilityLabel={ta("menu")}
            hitSlop={8}
            style={styles.menu}
            testID="chat-menu"
          >
            <Ellipsis size={18} color={colors.mutedForeground} />
          </Pressable>
        ) : null}
      </View>
      {message.reported && !message.reports ? (
        <Text variant="small" tone="mutedForeground" testID="chat-reported">
          {ta("reported")}
        </Text>
      ) : null}
      {message.reports && onRemove ? (
        <View style={[styles.reports, { borderColor: colors.destructive }]} testID="chat-reports">
          <Text variant="smallStrong">{ta("reportsCount", { count: message.reports.count })}</Text>
          {message.reports.reasons.map((text, i) => (
            <Text key={i} variant="small" tone="mutedForeground">
              {text}
            </Text>
          ))}
          <View style={styles.reportButtons}>
            <Button
              variant="destructive"
              compact
              label={ta("removeConfirm")}
              onPress={() => onRemove(message)}
              testID="chat-reports-remove"
            />
            {onKeep ? (
              <Button
                variant="outline"
                compact
                label={ta("keep")}
                onPress={() => onKeep(message)}
                testID="chat-reports-keep"
              />
            ) : null}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  fill: { flex: 1 },
  thread: {
    flexGrow: 1,
    width: "100%",
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: "center",
    paddingVertical: space[4],
    gap: space[2],
  },
  teachers: { marginBottom: space[2], gap: space[2] },
  waiting: {
    paddingTop: space[2],
    width: "100%",
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: "center",
  },
  hidden: { gap: space[1] },
  hiddenRow: { flexDirection: "row", alignItems: "center", gap: space[2] },
  hiddenName: { flexShrink: 1 },
  sheet: { gap: space[3] },
  block: { gap: space[1] },
  blockMine: { alignItems: "flex-end" },
  blockTheirs: { alignItems: "flex-start" },
  menu: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  reports: {
    maxWidth: "85%",
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: space[3],
    paddingVertical: space[2],
    gap: space[1],
  },
  reportButtons: { flexDirection: "row", gap: space[2], paddingTop: space[1] },
  empty: { textAlign: "center", paddingVertical: space[8] },
  line: { flexDirection: "row", alignItems: "flex-start", maxWidth: "100%" },
  mine: { flexDirection: "row-reverse" },
  theirs: {},
  bubble: {
    flexShrink: 1,
    maxWidth: "85%",
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: space[3],
    paddingVertical: space[2],
    gap: 2,
  },
  bubbleMine: { borderBottomRightRadius: radius.sm },
  bubbleTheirs: { borderBottomLeftRadius: radius.sm },
  bar: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: space[2] },
  column: { width: "100%", maxWidth: CONTENT_MAX_WIDTH, alignSelf: "center", gap: space[1] },
  inputRow: { flexDirection: "row", alignItems: "flex-end", gap: space[2] },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: space[3],
    paddingVertical: space[2],
    fontFamily: font.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
