import { Redirect } from "expo-router";

import { waitingLink } from "@/features/links/incoming";
import { hasHome } from "@/features/office/site-paths";
import { useSession } from "@/lib/session";

/** The front door: everyone is sent to the side of Kampus their sign-in opened. */
export default function Index() {
  const { state } = useSession();
  // A lesson link opened before the sign-in is followed now (A-281).
  const link = state.status === "staff" || state.status === "student" ? waitingLink() : null;
  if (link) return <Redirect href={{ pathname: "/link", params: { to: link } }} />;
  if (state.status === "staff") {
    return <Redirect href={hasHome(state.me) ? "/staff/home" : "/staff"} />;
  }
  if (state.status === "student") return <Redirect href="/student" />;
  return <Redirect href="/sign-in" />;
}
