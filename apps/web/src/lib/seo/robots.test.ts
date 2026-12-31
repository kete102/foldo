import { describe, expect, it } from "vitest";
import { robotsDirective } from "./robots";

describe("robotsDirective", () => {
  it("allows indexing only for opted-in production builds", () => {
    expect(robotsDirective("production", "true")).toBe("index, follow");
  });

  it.each([
    ["staging", "true"],
    ["staging", "false"],
    [undefined, "true"],
    ["production", undefined],
    ["production", "false"],
    ["production", "TRUE"],
  ])("blocks indexing for environment=%s and flag=%s", (environment, flag) => {
    expect(robotsDirective(environment, flag)).toBe("noindex, nofollow");
  });
});
