import { afterEach, describe, expect, it, vi } from "vitest";
import { CONTACT_CLICK_EVENT, recordContactClick } from "@/lib/contact-clicks";

afterEach(() => vi.unstubAllGlobals());

describe("contact interaction event contract", () => {
  it("emits an anonymous event for a contact action when a browser is available", () => {
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", { dispatchEvent });

    recordContactClick("gmail");

    expect(dispatchEvent).toHaveBeenCalledTimes(1);
    const event = dispatchEvent.mock.calls[0][0] as CustomEvent<{ action: string }>;
    expect(event.type).toBe(CONTACT_CLICK_EVENT);
    expect(event.detail).toEqual({ action: "gmail" });
  });

  it("does not attempt to track clicks during server rendering", () => {
    vi.stubGlobal("window", undefined);
    expect(() => recordContactClick("toggle")).not.toThrow();
  });
});
