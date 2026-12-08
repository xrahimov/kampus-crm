import { fireEvent, screen, waitFor } from "@testing-library/react-native";

import type { StudentHome } from "@/api/types";
import { answer, clearClients, renderScreen } from "@/features/student/test-support";
import type { SessionState } from "@/lib/session";

import * as incoming from "../incoming";
import { LinkScreen } from "../link-screen";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
jest.mock("expo-localization", () => ({ getLocales: () => [{ languageCode: "en" }] }));
jest.mock("expo-web-browser", () => ({
  openBrowserAsync: jest.fn(() => Promise.resolve({ type: "opened" })),
  dismissBrowser: jest.fn(() => Promise.resolve({ type: "dismiss" })),
}));
const mockReplace = jest.fn();
const mockBack = jest.fn();
const mockRedirect = jest.fn();
let mockCanGoBack = true;
let mockArrived: Record<string, string> = {};
jest.mock("expo-router", () => ({
  useRouter: () => ({ replace: mockReplace, back: mockBack, canGoBack: () => mockCanGoBack }),
  useLocalSearchParams: () => mockArrived,
  Redirect: ({ href }: { href: unknown }) => {
    mockRedirect(href);
    return null;
  },
}));
let mockState: SessionState = { status: "signedOut" };
jest.mock("@/lib/session", () => ({ useSession: () => ({ state: mockState }) }));

/*
 * The screen a Kampus web address lands on (A-281): who is signed in decides
 * where it goes. Each test plays the server and the phone's browser.
 */

type Call = [url: string, init?: RequestInit];
const fetchMock = jest.fn<Promise<Response>, Call>();
const realFetch = globalThis.fetch;

const TOKEN = "Abcdefgh_ijklmnop-1234";
const GROUP = "cmb1x2y3z4a5b6c7d8e9f0g1h";
const OTHER_GROUP = "cmb9z8y7x6w5v4u3t2s1r0q9p";
const TEACHER = { status: "staff", me: {} } as SessionState;

function home(groups: Array<{ token: string; groupId?: string | null }>): StudentHome {
  return {
    account: { id: "a1", name: "Madina Yusupova", phone: null, hasPassword: true },
    signedInWith: "PASSWORD",
    profiles: [{ studentId: "s1", name: "Madina Yusupova", groups }],
  } as unknown as StudentHome;
}

let open: jest.SpyInstance<Promise<boolean>, [to: string]>;

beforeEach(() => {
  incoming.resetLinks();
  jest.clearAllMocks();
  mockCanGoBack = true;
  mockState = { status: "signedOut" };
  mockArrived = {};
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  open = jest.spyOn(incoming, "openInBrowser").mockResolvedValue(true);
});
afterEach(() => {
  clearClients();
  globalThis.fetch = realFetch;
  jest.restoreAllMocks();
});

describe("a student's personal page", () => {
  it("opens in the app for a signed-in student, and asks the server nothing", async () => {
    mockState = { status: "student" };
    mockArrived = { to: `/uz/class/${TOKEN}` };
    await renderScreen(<LinkScreen />);
    expect(mockRedirect).toHaveBeenCalledWith({
      pathname: "/student/class/[token]",
      params: { token: TOKEN },
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(open).not.toHaveBeenCalled();
  });

  it.each([
    ["nobody", { status: "signedOut" } as SessionState],
    ["a teacher", TEACHER],
  ])(
    "opens in the browser when %s is signed in, and the screen steps away",
    async (_who, state) => {
      mockState = state;
      mockArrived = { to: `/class/${TOKEN}?paid=ord1` };
      await renderScreen(<LinkScreen />);
      await waitFor(() => expect(mockBack).toHaveBeenCalled());
      expect(open).toHaveBeenCalledTimes(1);
      expect(open).toHaveBeenCalledWith(`/class/${TOKEN}?paid=ord1`);
      expect(mockRedirect).not.toHaveBeenCalled();
    },
  );

  it("goes to the front door after the browser when there is nothing to go back to", async () => {
    mockCanGoBack = false;
    mockArrived = { to: `/class/${TOKEN}` };
    await renderScreen(<LinkScreen />);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith("/"));
    expect(mockBack).not.toHaveBeenCalled();
  });
});

describe("a group's lesson link", () => {
  it("opens the student's own page of that group", async () => {
    mockState = { status: "student" };
    mockArrived = { to: `/student/lesson/${GROUP}` };
    fetchMock.mockResolvedValue(
      answer(
        200,
        home([
          { token: "tok-other-group-000000", groupId: OTHER_GROUP },
          { token: TOKEN, groupId: GROUP },
        ]),
      ),
    );
    await renderScreen(<LinkScreen />);
    expect(screen.getByTestId("link-screen")).toBeTruthy();
    await waitFor(() =>
      expect(mockRedirect).toHaveBeenCalledWith({
        pathname: "/student/class/[token]",
        params: { token: TOKEN },
      }),
    );
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("/student-auth/home");
    expect(open).not.toHaveBeenCalled();
  });

  it("tells a student of another group so, in the app", async () => {
    mockState = { status: "student" };
    mockArrived = { to: `/en/student/lesson/${GROUP}` };
    fetchMock.mockResolvedValue(answer(200, home([{ token: TOKEN, groupId: OTHER_GROUP }])));
    await renderScreen(<LinkScreen />);
    expect(await screen.findByTestId("link-other")).toBeTruthy();
    expect(screen.getByText("This lesson is for another group")).toBeTruthy();
    expect(screen.getByText(/You are signed in as Madina Yusupova/)).toBeTruthy();
    expect(open).not.toHaveBeenCalled();
    fireEvent.press(screen.getByTestId("link-home"));
    expect(mockReplace).toHaveBeenCalledWith("/student");
  });

  it("asks the site when the server is older than the app and names no groups", async () => {
    mockState = { status: "student" };
    mockArrived = { to: `/student/lesson/${GROUP}` };
    fetchMock.mockResolvedValue(answer(200, home([{ token: TOKEN }])));
    await renderScreen(<LinkScreen />);
    await waitFor(() => expect(open).toHaveBeenCalledWith(`/student/lesson/${GROUP}`));
    expect(mockRedirect).not.toHaveBeenCalled();
  });

  it("asks the site when the student's groups cannot be read", async () => {
    mockState = { status: "student" };
    mockArrived = { to: `/student/lesson/${GROUP}` };
    fetchMock.mockResolvedValue(answer(500, { error: { code: "INTERNAL" } }));
    await renderScreen(<LinkScreen />);
    await waitFor(() => expect(open).toHaveBeenCalledWith(`/student/lesson/${GROUP}`));
  });

  it("opens the group for a teacher", async () => {
    mockState = TEACHER;
    mockArrived = { to: `/ru/student/lesson/${GROUP}` };
    await renderScreen(<LinkScreen />);
    expect(mockRedirect).toHaveBeenCalledWith({
      pathname: "/staff/group/[id]",
      params: { id: GROUP },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends someone who is not signed in to the sign-in and keeps the link for afterwards", async () => {
    mockArrived = { to: `/student/lesson/${GROUP}` };
    await renderScreen(<LinkScreen />);
    expect(mockRedirect).toHaveBeenCalledWith("/sign-in");
    expect(incoming.waitingLink()).toBe(`/student/lesson/${GROUP}`);
    expect(open).not.toHaveBeenCalled();
  });

  it("forgets the kept link once it has been followed", async () => {
    incoming.keepLink(`/student/lesson/${GROUP}`);
    mockState = TEACHER;
    mockArrived = { to: `/student/lesson/${GROUP}` };
    await renderScreen(<LinkScreen />);
    expect(incoming.waitingLink()).toBeNull();
  });
});

describe("anything else", () => {
  it("opens a page the app has no screen for in the browser", async () => {
    mockState = { status: "student" };
    mockArrived = { to: "/class/trial/abcdefghijklmnopqrstuv" };
    await renderScreen(<LinkScreen />);
    await waitFor(() => expect(open).toHaveBeenCalledWith("/class/trial/abcdefghijklmnopqrstuv"));
    await waitFor(() => expect(mockBack).toHaveBeenCalled());
  });

  it.each([[undefined], ["https://evil.example/class/x"], ["//evil.example/x"]])(
    "opens nothing for an address that is not a path of Kampus (%s)",
    async (to) => {
      mockArrived = to ? { to } : {};
      await renderScreen(<LinkScreen />);
      expect(mockRedirect).toHaveBeenCalledWith("/");
      expect(open).not.toHaveBeenCalled();
    },
  );
});
