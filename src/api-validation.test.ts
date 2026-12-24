import { describe, expect, it } from "vitest";
import { validatePackage } from "../serverless/contentHandler";
import { packages } from "./data/packages";

describe("package input", () => {
  it("accepts every package in the catalog unchanged", () => {
    for (const item of packages)
      expect(validatePackage(item), item.id).toEqual(item);
  });

  it("drops unknown fields", () => {
    const saved = validatePackage({ ...packages[0], script: "x" });
    expect(saved).not.toHaveProperty("script");
  });

  it("rejects oversized text and unsafe image addresses", () => {
    expect(() =>
      validatePackage({ ...packages[0], route: "x".repeat(181) }),
    ).toThrow("allowed length");
    expect(() =>
      validatePackage({ ...packages[0], image: "javascript:alert(1)" }),
    ).toThrow("image address");
  });
});
