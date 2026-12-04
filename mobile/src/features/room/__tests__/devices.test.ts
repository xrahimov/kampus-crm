import { allowHow, blocked, soundCut, soundDetail } from "../devices";

describe("where a device keeps the switch for the microphone and the camera", () => {
  it("names the iPhone, the iPad, an Android phone and a browser each in its own way", () => {
    expect(allowHow("ios", false)).toBe("allowIphone");
    expect(allowHow("ios", true)).toBe("allowIpad");
    expect(allowHow("android", false)).toBe("allowAndroid");
    expect(allowHow("android", true)).toBe("allowAndroid");
    expect(allowHow("web", false)).toBe("allowBrowser");
  });

  it("says which of the two is kept from Kampus", () => {
    expect(blocked(true, true)).toBeNull();
    expect(blocked(false, true)).toBe("micBlocked");
    expect(blocked(true, false)).toBe("cameraBlocked");
    expect(blocked(false, false)).toBe("bothBlocked");
  });
});

describe("a lesson's sound that the device took away", () => {
  it("is told only once the sound is back", () => {
    expect(soundCut({ state: "stopped", reason: 0, seconds: 0 })).toBe(false);
    expect(soundCut({ state: "back", reason: 0, seconds: 40 })).toBe(true);
  });

  it("is not told for a blip", () => {
    expect(soundCut({ state: "back", reason: 0, seconds: 1 })).toBe(false);
    expect(soundCut({ state: "back", reason: 0, seconds: 3 })).toBe(true);
  });

  it("keeps iOS's reason and the time for support", () => {
    expect(soundDetail({ state: "back", reason: 2, seconds: 75 })).toBe("sound 2/75s");
  });
});
