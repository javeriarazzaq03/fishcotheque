import { describe, expect, it } from "vitest";
import { openStatus } from "@/lib/hours";

// December = GMT, so UTC equals London time.
describe("openStatus (London time)", () => {
  it("open Monday 12:00", () => expect(openStatus(new Date("2026-12-07T12:00:00Z")).open).toBe(true));
  it("closed Monday 11:59", () => expect(openStatus(new Date("2026-12-07T11:59:00Z")).open).toBe(false));
  it("closed Saturday 23:00", () => expect(openStatus(new Date("2026-12-12T23:00:00Z")).open).toBe(false));
  it("open Saturday 22:59", () => expect(openStatus(new Date("2026-12-12T22:59:00Z")).open).toBe(true));
  it("closed Sunday 22:00", () => expect(openStatus(new Date("2026-12-13T22:00:00Z")).open).toBe(false));
  it("uses BST in summer: 11:30 UTC is 12:30 London", () =>
    expect(openStatus(new Date("2026-07-06T11:30:00Z")).open).toBe(true));
});
