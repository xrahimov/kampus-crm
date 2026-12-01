import { SELF } from "@kampus/lib/video/room-view";

import { floatingSubject, windowDetail, windowMiss, type FloatingPerson } from "../floating";

const person = (id: string, more: Partial<FloatingPerson> = {}): FloatingPerson => ({
  id,
  host: false,
  picture: true,
  ...more,
});

describe("who the small floating window shows", () => {
  it("shows the person on the stage", () => {
    const people = [person("teacher", { host: true }), person("ali"), person("vali")];
    expect(floatingSubject("vali", people)).toBe("vali");
  });

  it("shows the teacher when the stage holds a file or the whiteboard", () => {
    const people = [person("ali"), person("teacher", { host: true })];
    expect(floatingSubject(null, people)).toBe("teacher");
  });

  it("shows the first of the others when the teacher is this person", () => {
    expect(floatingSubject(null, [person("ali"), person("vali")])).toBe("ali");
  });

  it("goes past someone whose camera is off to someone with a picture", () => {
    const people = [
      person("teacher", { host: true, picture: false }),
      person("ali", { picture: false }),
      person("vali"),
    ];
    expect(floatingSubject("ali", people)).toBe("vali");
  });

  it("keeps the stage's person when nobody has a picture", () => {
    const people = [
      person("teacher", { host: true, picture: false }),
      person("ali", { picture: false }),
    ];
    expect(floatingSubject("ali", people)).toBe("ali");
  });

  it("does not take this person from the stage as one of the others", () => {
    expect(floatingSubject(SELF, [person("teacher", { host: true })])).toBe("teacher");
  });

  it("shows this person when nobody else is in the lesson", () => {
    expect(floatingSubject(SELF, [])).toBe(SELF);
    expect(floatingSubject(null, [])).toBe(SELF);
  });
});

describe("why an iPhone showed no window", () => {
  const report = { started: false, found: true, supported: true, possible: true, reason: "" };

  it("has nothing to say when the window opened", () => {
    expect(windowMiss({ ...report, started: true })).toBeNull();
  });

  it("points at the person's own switch when the phone was ready and did not try", () => {
    expect(windowMiss(report)).toBe("setting");
  });

  it("points at the phone when the phone tried and failed", () => {
    const failed = { ...report, reason: "PGPegasusErrorDomain -1003: no" };
    expect(windowMiss(failed)).toBe("phone");
    expect(windowDetail(failed)).toBe("PGPegasusErrorDomain -1003: no");
  });

  it("points at the phone when the window could not open at all", () => {
    expect(windowMiss({ ...report, possible: false })).toBe("phone");
    expect(windowDetail({ ...report, possible: false })).toBe("not-possible");
    expect(windowMiss({ ...report, found: false })).toBe("phone");
    expect(windowDetail({ ...report, found: false })).toBe("no-view");
    expect(windowDetail({ ...report, supported: false })).toBe("unsupported");
  });
});
