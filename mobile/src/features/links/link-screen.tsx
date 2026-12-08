import { Redirect, useLocalSearchParams, useRouter, type Href } from "expo-router";
import { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";

import { appLink } from "@kampus/lib/app-links";

import { useStudentHome } from "@/api/hooks";
import { Button } from "@/components/button";
import { EmptyState, Loading, Screen } from "@/components/surface";
import { useTranslations } from "@/lib/i18n";
import { useSession } from "@/lib/session";

import { forgetLink, isSitePath, keepLink, openInBrowser } from "./incoming";

/*
 * Where a Kampus web address lands in the app (A-281). It draws almost
 * nothing: it looks at who is signed in and passes the person on, replacing
 * itself, so Back from the lesson does not return here.
 *
 * - A student's personal page, opened by a signed-in student or parent: that
 *   page in the app.
 * - A group's lesson link: a student's own page of that group, a teacher's
 *   group. Nobody signed in: the sign-in, and then here again.
 * - Everything else is the site's: a personal page with nobody signed in
 *   (the address itself is the key there), a trial lesson, a link the app
 *   was not built for. It opens in the browser, as it did before the app.
 */
export function LinkScreen() {
  const { to } = useLocalSearchParams<{ to?: string }>();
  const { state } = useSession();
  const t = useTranslations();
  const router = useRouter();
  const status = state.status;

  const path = isSitePath(to) ? to : null;
  const link = path ? appLink(path) : null;
  const groupId = link?.kind === "lesson" ? link.groupId : null;
  const home = useStudentHome(status === "student" && groupId !== null);

  let step: Step;
  if (!path) step = { go: "/" };
  else if (status === "loading") step = "wait";
  else if (link?.kind === "class") {
    step =
      status === "student"
        ? { go: { pathname: "/student/class/[token]", params: { token: link.token } } }
        : "browser";
  } else if (groupId === null) step = "browser";
  else if (status === "signedOut") step = "signIn";
  else if (status === "staff") {
    step = { go: { pathname: "/staff/group/[id]", params: { id: groupId } } };
  } else if (home.data) {
    const groups = home.data.profiles.flatMap((profile) => profile.groups);
    const own = groups.find((group) => group.groupId === groupId);
    // A server from before this build names no groups: the site knows the answer.
    const named = groups.some((group) => typeof group.groupId === "string");
    step = own
      ? { go: { pathname: "/student/class/[token]", params: { token: own.token } } }
      : named || groups.length === 0
        ? "other"
        : "browser";
  } else step = home.isError ? "browser" : "wait";

  // A link that was waiting for the sign-in has been answered, whatever the answer.
  const settled = step !== "wait" && step !== "signIn";
  useEffect(() => {
    if (step === "signIn" && path) keepLink(path);
    else if (settled) forgetLink();
  }, [step, settled, path]);

  const handed = useRef(false);
  const browser = step === "browser" && path !== null;
  useEffect(() => {
    if (!browser || handed.current) return;
    handed.current = true;
    const leave = () => (router.canGoBack() ? router.back() : router.replace("/"));
    void openInBrowser(path)
      .catch(() => false)
      .then(leave);
  }, [browser, path, router]);

  if (step === "signIn") return <Redirect href="/sign-in" />;
  if (typeof step === "object") return <Redirect href={step.go} />;
  if (step === "other") {
    return (
      <Screen scroll={false}>
        <View testID="link-other" style={styles.fill}>
          <EmptyState
            title={t("studentApp.lessonLink.otherTitle")}
            text={`${t("studentApp.lessonLink.otherText", { name: home.data?.account.name ?? "" })} ${t("studentApp.lessonLink.otherHint")}`}
            action={
              <Button
                testID="link-home"
                label={t("studentApp.lessonLink.toHome")}
                onPress={() => router.replace("/student")}
              />
            }
          />
        </View>
      </Screen>
    );
  }
  return (
    <Screen scroll={false}>
      <View testID="link-screen" style={styles.fill}>
        <Loading />
      </View>
    </Screen>
  );
}

type Step = "wait" | "browser" | "signIn" | "other" | { go: Href };

const styles = StyleSheet.create({ fill: { flex: 1, justifyContent: "center" } });
