import { describe, expect, it } from "vitest";
import { excerpt, shareImage, UUID_RE } from "@/lib/seo";

describe("excerpt", () => {
  it("returns short text unchanged", () => {
    expect(excerpt("Hand-knotted Afghan rug")).toBe("Hand-knotted Afghan rug");
  });

  it("collapses extra spaces and line breaks", () => {
    expect(excerpt("Hand-knotted   Afghan\n\n rug")).toBe("Hand-knotted Afghan rug");
  });

  it("shortens long text at a whole word and adds an ellipsis", () => {
    const long = "word ".repeat(50); // 250 characters
    const result = excerpt(long);

    expect(result.length).toBeLessThanOrEqual(155);
    expect(result).toMatch(/word…$/); // ends on a full word, not "wo…"
  });
});

describe("shareImage", () => {
  it("adds a 1200x630 crop to a Cloudinary URL", () => {
    const url = "https://res.cloudinary.com/demo/image/upload/v1/carvan/rug.jpg";

    expect(shareImage(url)).toBe(
      "https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_630,q_auto,f_jpg/v1/carvan/rug.jpg",
    );
  });
});

describe("UUID_RE", () => {
  it("accepts a real item id", () => {
    expect(UUID_RE.test("5c4df115-654e-48ff-8c64-529c716ccf6e")).toBe(true);
  });

  it("rejects ids that are not UUIDs", () => {
    expect(UUID_RE.test("123")).toBe(false);
    expect(UUID_RE.test("not-a-uuid")).toBe(false);
    expect(UUID_RE.test("5c4df115-654e-48ff-8c64-529c716ccf6e/extra")).toBe(false);
  });
});