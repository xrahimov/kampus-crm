import { SELF } from "@kampus/lib/video/room-view";

import { floatingSubject, type FloatingPerson } from "../floating";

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
