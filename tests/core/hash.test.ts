import { describe, expect, it } from "vitest";
import { canonicalJson, canonicalize, hashCanonical } from "../../src/core/hash.js";

describe("hashCanonical", () => {
  it("produces identical hashes regardless of object key order", () => {
    const a = { z: 1, a: { y: "hello", x: true }, m: [3, 2, 1] };
    const b = { m: [3, 2, 1], a: { x: true, y: "hello" }, z: 1 };
    expect(canonicalJson(a)).toBe(canonicalJson(b));
    expect(hashCanonical(a)).toBe(hashCanonical(b));
  });

  it("normalizes -0 to 0", () => {
    expect(canonicalize(-0)).toBe(0);
    expect(hashCanonical({ n: -0 })).toBe(hashCanonical({ n: 0 }));
  });

  it("omits undefined object properties", () => {
    expect(hashCanonical({ a: 1, b: undefined })).toBe(hashCanonical({ a: 1 }));
  });

  it("rejects NaN and Infinity", () => {
    expect(() => canonicalize(Number.NaN)).toThrow(RangeError);
    expect(() => canonicalize(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
