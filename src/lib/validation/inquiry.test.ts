import { describe, expect, it } from "vitest";
import { inquirySchema } from "@/lib/validation/inquiry";

const valid = {
  name: "Nabi",
  email: "nabi@example.com",
  phone: "",
  message: "Hello, I'm interested in the Chobi Ziegler.",
  itemId: "",
};

describe("inquirySchema", () => {
  it("accepts a message with an email", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it("accepts a message with only a phone number", () => {
    const result = inquirySchema.safeParse({ ...valid, email: "", phone: "619 555 1234" });
    expect(result.success).toBe(true);
  });

  it("requires an email or a phone number", () => {
    const result = inquirySchema.safeParse({ ...valid, email: "", phone: "" });

    expect(result.success).toBe(false);
    const issue = result.error?.issues.find((i) => i.path[0] === "email");
    expect(issue?.message).toBe("Please add an email or a phone number so we can reply.");
  });

  it("rejects an invalid email", () => {
    expect(inquirySchema.safeParse({ ...valid, email: "abc" }).success).toBe(false);
  });

  it("rejects a message over 2000 characters", () => {
    expect(inquirySchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });

  it("trims spaces around the name", () => {
    const result = inquirySchema.safeParse({ ...valid, name: "  Nabi  " });
    expect(result.success && result.data.name).toBe("Nabi");
  });

  it("accepts an empty or valid item id, and rejects anything else", () => {
    expect(inquirySchema.safeParse({ ...valid, itemId: "" }).success).toBe(true);
    expect(
      inquirySchema.safeParse({ ...valid, itemId: "5c4df115-654e-48ff-8c64-529c716ccf6e" }).success,
    ).toBe(true);
    expect(inquirySchema.safeParse({ ...valid, itemId: "abc" }).success).toBe(false);
  });
});