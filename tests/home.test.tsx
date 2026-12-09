import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import Home from "@/src/pages";

function renderHome() {
  return renderToStaticMarkup(
    <ChakraProvider value={defaultSystem}>
      <Home />
    </ChakraProvider>,
  );
}

describe("Home", () => {
  it("renders the Portfolio CTA and an initially closed Contact Me disclosure", () => {
    const html = renderHome();

    expect(html).toContain('href="/portfolio"');
    expect(html).toContain("<details");
    expect(html).toContain("<summary");
    expect(html).toContain('data-contact-action="toggle"');
    expect(html).not.toMatch(/<details[^>]*\sopen(?:\s|=|>)/);
    expect(html).not.toContain('href="mailto:jakeincbusinesssolutions@gmail.com"');
    expect(html).not.toMatch(/<a[^>]*>\s*<button/);
  });

  it("offers Gmail, GitHub, and LinkedIn in new tabs without duplicating Connect", () => {
    const html = renderHome();

    expect(html).toContain("Thank you for clicking my button. It&#x27;s the thought that counts.");
    expect(html).toContain('data-contact-action="gmail"');
    expect(html).toContain('data-contact-action="github"');
    expect(html).toContain('data-contact-action="linkedin"');
    expect(html).toContain("https://mail.google.com/mail/");
    expect(html).toContain("https://github.com/JMG3000");
    expect(html).toContain("https://www.linkedin.com/in/jacobgarrett/");
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).not.toContain(">Connect<");
  });
});
