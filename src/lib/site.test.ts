import { describe, expect, it } from "vitest";
import { CONTACT, whatsappLink } from "@/lib/site";

describe("whatsappLink", () => {
  it("starts with the shop's WhatsApp number", () => {
    expect(whatsappLink("Hello")).toMatch(new RegExp(`^${CONTACT.whatsappHref}\\?text=`));
  });

  it("encodes the message so special characters survive", () => {
    const message = "Hello Carvan, I'd like the Chobi 8' x 10' & a quote?";
    const link = whatsappLink(message);

    expect(new URL(link).searchParams.get("text")).toBe(message);
  });
});