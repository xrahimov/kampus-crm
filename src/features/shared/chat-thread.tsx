"use client";

import { EyeOff, Flag, MoreHorizontal, Send, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDateFormat } from "@/lib/use-date-format";
import { cn } from "@/lib/utils";
import type { ChatMessageDto, GroupChatDto } from "@/server/services/chat/group-chat.service";

/** How often an open chat asks for new messages. */
export const CHAT_POLL_MS = 10_000;

/** Looking after the chat (A-276): each call ends once the server has taken it. */
export interface ChatActions {
  report: (messageId: string, reason: string) => Promise<void>;
  hide: (messageId: string) => Promise<void>;
  /** `hiddenId` comes from the chat's `hidden` list. */
  show: (hiddenId: string) => Promise<void>;
  remove: (messageId: string) => Promise<void>;
  /** Only staff: leave a reported message in the chat. */
  keep?: (messageId: string) => Promise<void>;
}

/**
 * The group chat (A-170) as a thread of bubbles with a send box, shared by the
 * group page and the student's page. `load` fetches messages newer than the
 * last one shown (or everything when `after` is null), `send` posts one, and
 * `markRead` is called once the thread is on screen and whenever new messages
 * arrive while it is open. With `actions`, each message carries a menu to
 * report it, hide its author or remove it, as the server allows (A-276).
 */
export function ChatThread({
  initial,
  load,
  send,
  markRead,
  actions,
  canWrite,
  readOnlyHint,
  emptyText,
  placeholder,
  sendLabel,
  sendingLabel,
  viaTelegramLabel,
  youLabel,
  testId,
}: {
  initial: GroupChatDto;
  load: (after: string | null) => Promise<GroupChatDto>;
  send: (text: string) => Promise<ChatMessageDto>;
  markRead: () => Promise<void>;
  actions?: ChatActions;
  canWrite: boolean;
  readOnlyHint?: string;
  emptyText: string;
  placeholder: string;
  sendLabel: string;
  sendingLabel: string;
  viaTelegramLabel: string;
  youLabel: string;
  testId: string;
}) {
  const te = useTranslations();
  const fmt = useDateFormat();
  const [messages, setMessages] = useState(initial.messages);
  const [hidden, setHidden] = useState(initial.hidden);
  const [openReports, setOpenReports] = useState(initial.openReports);
  const [reporting, setReporting] = useState<ChatMessageDto | null>(null);
  const [reason, setReason] = useState("");
  const [removing, setRemoving] = useState<ChatMessageDto | null>(null);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const lastId = messages.length > 0 ? messages[messages.length - 1]!.id : null;

  const append = useCallback((rows: ChatMessageDto[]) => {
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
    setHidden(next.hidden);
    setOpenReports(next.openReports);
  }, [load]);

  /** One of the menu's actions, then the chat as it now is. */
  async function act(run: () => Promise<void>) {
    setError(null);
    try {
      await run();
      await refresh();
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "errors.internal");
    }
  }

  // Opening the thread reads it; new messages while it is open are read as they come.
  useEffect(() => {
    void markRead().catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      load(lastId)
        .then((next) => {
          if (next.messages.length > 0) {
            append(next.messages);
            void markRead().catch(() => undefined);
          }
          // A message taken out meanwhile leaves an open chat too.
          const gone = new Set(next.removed);
          setMessages((prev) =>
            prev.some((m) => gone.has(m.id)) ? prev.filter((m) => !gone.has(m.id)) : prev,
          );
          // Reports sit on older messages, which this short answer does not carry.
          if (next.openReports !== openReports) void refresh().catch(() => undefined);
        })
        .catch(() => undefined);
    }, CHAT_POLL_MS);
    return () => clearInterval(timer);
  }, [lastId, load, append, markRead, openReports, refresh]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setBusy(true);
    setError(null);
    try {
      const created = await send(text);
      append([created]);
      setDraft("");
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "errors.internal");
    } finally {
      setBusy(false);
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="space-y-3" data-testid={testId}>
      {actions && openReports > 0 && (
        <p
          role="status"
          className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm"
          data-testid={`${testId}-waiting`}
        >
          {te("chatActions.waiting", { count: openReports })}
        </p>
      )}
      {actions && hidden.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"
          data-testid={`${testId}-hidden`}
        >
          <span>{te("chatActions.hiddenList")}</span>
          {hidden.map((h) => (
            <span key={h.id} className="inline-flex items-center gap-1">
              <span className="text-foreground">{h.name}</span>
              <Button
                type="button"
                variant="link"
                size="sm"
                className="h-auto p-0"
                onClick={() => void act(() => actions.show(h.id))}
                data-testid={`${testId}-show`}
              >
                {te("chatActions.show")}
              </Button>
            </span>
          ))}
        </div>
      )}
      <div
        className="max-h-[28rem] space-y-2 overflow-y-auto rounded-lg border bg-muted/20 p-3"
        data-testid={`${testId}-messages`}
      >
        {messages.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">{emptyText}</p>
        ) : (
          messages.map((m) => {
            const menu = actions && (m.can.report || m.can.hide || m.can.remove);
            return (
              <div
                key={m.id}
                className={cn("flex flex-col gap-1", m.mine ? "items-end" : "items-start")}
                data-testid={`${testId}-message`}
                data-mine={m.mine ? "true" : "false"}
              >
                <div
                  className={cn(
                    "flex max-w-[92%] items-start gap-0.5",
                    m.mine && "flex-row-reverse",
                  )}
                >
                  <div
                    className={cn(
                      "min-w-0 rounded-2xl px-3 py-2 text-sm shadow-sm",
                      m.mine
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : m.author.kind === "STAFF"
                          ? "rounded-bl-sm border bg-card"
                          : "rounded-bl-sm bg-background",
                    )}
                  >
                    <div
                      className={cn(
                        "mb-0.5 flex flex-wrap items-baseline gap-x-2 text-[11px]",
                        m.mine ? "text-primary-foreground/80" : "text-muted-foreground",
                      )}
                    >
                      <span className="font-medium">{m.mine ? youLabel : m.author.name}</span>
                      <span>
                        {fmt(new Date(m.at), { dateStyle: "medium", timeStyle: "short" })}
                      </span>
                      {m.source === "TELEGRAM" && <span>{viaTelegramLabel}</span>}
                    </div>
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                  </div>
                  {menu && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-7 shrink-0 text-muted-foreground"
                          aria-label={te("chatActions.menu")}
                          data-testid={`${testId}-menu`}
                        >
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align={m.mine ? "end" : "start"}>
                        {m.can.report && (
                          <DropdownMenuItem
                            disabled={m.reported}
                            onSelect={() => {
                              setReason("");
                              setReporting(m);
                            }}
                            data-testid={`${testId}-report`}
                          >
                            <Flag />{" "}
                            {m.reported ? te("chatActions.reported") : te("chatActions.report")}
                          </DropdownMenuItem>
                        )}
                        {m.can.hide && (
                          <DropdownMenuItem
                            onSelect={() => void act(() => actions.hide(m.id))}
                            data-testid={`${testId}-hide`}
                          >
                            <EyeOff /> {te("chatActions.hide", { name: m.author.name })}
                          </DropdownMenuItem>
                        )}
                        {m.can.remove && (
                          <DropdownMenuItem
                            onSelect={() => setRemoving(m)}
                            data-testid={`${testId}-remove`}
                          >
                            <Trash2 /> {te("chatActions.remove")}
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
                {m.reported && !m.reports && (
                  <p className="px-1 text-[11px] text-muted-foreground">
                    {te("chatActions.reported")}
                  </p>
                )}
                {actions && m.reports && (
                  <div
                    className="max-w-[92%] space-y-1 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs"
                    data-testid={`${testId}-reports`}
                  >
                    <p className="font-medium">
                      {te("chatActions.reportsCount", { count: m.reports.count })}
                    </p>
                    {m.reports.reasons.map((text, i) => (
                      <p key={i} className="whitespace-pre-wrap break-words text-muted-foreground">
                        {text}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => setRemoving(m)}
                        data-testid={`${testId}-reports-remove`}
                      >
                        {te("chatActions.removeConfirm")}
                      </Button>
                      {actions.keep && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => void act(() => actions.keep!(m.id))}
                          data-testid={`${testId}-reports-keep`}
                        >
                          {te("chatActions.keep")}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {te.has(error) ? te(error) : te("errors.internal")}
        </p>
      )}
      {canWrite ? (
        <form onSubmit={submit} className="space-y-2" noValidate>
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            rows={2}
            maxLength={2000}
            aria-label={placeholder}
            data-testid={`${testId}-input`}
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              size="sm"
              disabled={busy || !draft.trim()}
              data-testid={`${testId}-send`}
            >
              <Send /> {busy ? sendingLabel : sendLabel}
            </Button>
          </div>
        </form>
      ) : (
        readOnlyHint && <p className="text-sm text-muted-foreground">{readOnlyHint}</p>
      )}
      {actions && (
        <>
          <ConfirmDialog
            open={reporting !== null}
            onOpenChange={(open) => !open && setReporting(null)}
            title={te("chatActions.reportTitle")}
            description={te("chatActions.reportHint")}
            confirmLabel={te("chatActions.reportSend")}
            onConfirm={async () => {
              if (!reporting) return;
              await actions.report(reporting.id, reason.trim());
              await refresh();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor={`${testId}-reason`}>{te("chatActions.reportReason")}</Label>
              <Textarea
                id={`${testId}-reason`}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={2}
                maxLength={300}
                data-testid={`${testId}-reason`}
              />
            </div>
          </ConfirmDialog>
          <ConfirmDialog
            open={removing !== null}
            onOpenChange={(open) => !open && setRemoving(null)}
            title={te("chatActions.removeTitle")}
            description={te("chatActions.removeHint")}
            confirmLabel={te("chatActions.removeConfirm")}
            onConfirm={async () => {
              if (!removing) return;
              await actions.remove(removing.id);
              await refresh();
            }}
          />
        </>
      )}
    </div>
  );
}
