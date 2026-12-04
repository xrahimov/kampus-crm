import { act, fireEvent, render, screen } from "@testing-library/react-native";
import * as WebBrowser from "expo-web-browser";
import { Linking } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RoomFlow } from "@/features/room/room-flow";
import { API_ORIGIN } from "@/lib/api";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
jest.mock("expo-localization", () => ({ getLocales: () => [{ languageCode: "ru" }] }));
jest.mock("expo-router", () => ({ useRouter: () => ({ back: jest.fn(), replace: jest.fn() }) }));
jest.mock("expo-web-browser", () => ({ openBrowserAsync: jest.fn().mockResolvedValue({}) }));
jest.mock("react-native-webrtc", () => ({ registerGlobals: jest.fn(), RTCView: "RTCView" }));
jest.mock("react-native-incall-manager", () => ({
  start: jest.fn(),
  stop: jest.fn(),
  setKeepScreenOn: jest.fn(),
}));

// What the device answered when Kampus asked for the camera and the microphone.
const mockMedia: { audio: boolean; video: boolean; denied: boolean } = {
  audio: false,
  video: true,
  denied: true,
};
jest.mock("@kampus/lib/video/call-engine", () => ({
  CallEngine: class {},
  openLocalMedia: () => {
    const track = (kind: string) => ({ kind, enabled: true, stop: () => undefined });
    const audio = mockMedia.audio ? [track("audio")] : [];
    const video = mockMedia.video ? [track("video")] : [];
    return Promise.resolve({
      denied: mockMedia.denied,
      stream: {
        getAudioTracks: () => audio,
        getVideoTracks: () => video,
        getTracks: () => [...audio, ...video],
        toURL: () => "stream:me",
      },
    });
  },
}));

/*
 * The check before a lesson when the device keeps the microphone from Kampus
 * (A-279), and the way from there to the help page of every device (A-280).
 */

async function lobby() {
  await render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 47, left: 0, right: 0, bottom: 34 },
      }}
    >
      <ThemeProvider>
        <I18nProvider>
          <RoomFlow
            role="STUDENT"
            name="Demo Student"
            title="GE-Morning A1"
            ready
            join={() => new Promise(() => undefined)}
          />
        </I18nProvider>
      </ThemeProvider>
    </SafeAreaProvider>,
  );
  await screen.findByTestId("room-lobby");
  // The device's answer arrives a moment after the screen.
  await act(async () => {
    await Promise.resolve();
  });
}

describe("the check before a lesson", () => {
  beforeEach(() => {
    mockMedia.audio = false;
    mockMedia.video = true;
    mockMedia.denied = true;
    (WebBrowser.openBrowserAsync as jest.Mock).mockClear();
  });

  it("says the microphone is blocked, opens the settings, and leads to the help page in the person's language", async () => {
    const settings = jest.spyOn(Linking, "openSettings").mockResolvedValue();
    await lobby();
    expect(await screen.findByTestId("devices-blocked")).toBeTruthy();
    expect(screen.getByText(/Kampus не разрешено использовать микрофон/)).toBeTruthy();

    await fireEvent.press(screen.getByTestId("open-settings"));
    expect(settings).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByTestId("devices-help"));
    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(
      `${API_ORIGIN}/ru/microphone`,
      expect.anything(),
    );
    settings.mockRestore();
  });

  it("says nothing when the device gave both", async () => {
    mockMedia.audio = true;
    mockMedia.denied = false;
    await lobby();
    expect(screen.queryByTestId("devices-blocked")).toBeNull();
    expect(screen.queryByTestId("devices-help")).toBeNull();
  });
});
