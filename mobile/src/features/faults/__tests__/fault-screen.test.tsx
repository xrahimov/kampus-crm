import { fireEvent, render, screen } from "@testing-library/react-native";

import * as faults from "@/lib/faults";

import { FaultScreen } from "../fault-screen";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
let mockLanguage: string | null = "ru";
jest.mock("expo-localization", () => ({
  getLocales: () => [{ languageCode: mockLanguage, languageTag: `${mockLanguage}-UZ` }],
}));

/* What a person sees when a screen fails to draw (A-282). It uses nothing of the app around it. */

beforeEach(() => {
  mockLanguage = "ru";
});
afterEach(() => jest.restoreAllMocks());

it("says so in the phone's language, reports the fault once and offers a way on", async () => {
  const note = jest.spyOn(faults, "noteFault").mockImplementation(() => undefined);
  const retry = jest.fn();
  const error = new Error("The gradebook could not be drawn");
  await render(<FaultScreen error={error} retry={retry} />);
  expect(screen.getByText("Что-то пошло не так")).toBeTruthy();
  expect(note).toHaveBeenCalledTimes(1);
  expect(note).toHaveBeenCalledWith("render", error);
  fireEvent.press(screen.getByTestId("fault-retry"));
  expect(retry).toHaveBeenCalledTimes(1);
});

it.each([
  ["en", "Something went wrong"],
  ["uz", "Nimadir noto‘g‘ri ketdi"],
  ["de", "Nimadir noto‘g‘ri ketdi"],
])("speaks %s", async (language, title) => {
  jest.spyOn(faults, "noteFault").mockImplementation(() => undefined);
  mockLanguage = language;
  await render(<FaultScreen error={new Error("x")} retry={jest.fn()} />);
  expect(screen.getByText(title)).toBeTruthy();
});
