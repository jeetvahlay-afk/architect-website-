import { describe, expect, it } from "vitest";
import { disciplines } from "@/data/disciplines";

describe("Requested design disciplines", () => {
  it("provides exactly three disciplines in the requested order", () => {
    expect(disciplines.map((item) => item.slug)).toEqual(["construction", "architecture", "interior-design"]);
  });
  it.each([
    ["construction", "/construction"],
    ["architecture", "/architecture"],
    ["interior-design", "/interior-design"],
  ])("maps %s to its own destination", (slug, destination) => {
    expect(disciplines.find((item) => item.slug === slug)?.to).toBe(destination);
  });
});