import { Box, Stack, Text } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { recordContactClick } from "@/lib/contact-clicks";

export default function ContactDisclosure() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (details?.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  const closeOnEscape = (event: React.KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key === "Escape" && detailsRef.current?.open) {
      event.preventDefault();
      detailsRef.current.open = false;
      detailsRef.current.querySelector<HTMLElement>("summary")?.focus();
    }
  };

  return (
    <Box position="relative" maxW="100%">
      <details ref={detailsRef} className="contact-disclosure" onKeyDown={closeOnEscape}>
        <summary data-contact-action="toggle" onClick={() => recordContactClick("toggle")}>
          Contact Me
        </summary>
        <Box className="contact-popover" role="group" aria-label="Contact options">
          <Text color="fg" fontSize="sm" mb={3}>
            Thank you for clicking my button. It&apos;s the thought that counts.
          </Text>
          <Stack direction="column" gap={2}>
            <a
              className="contact-option"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jakeincbusinesssolutions%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-action="gmail"
              onClick={() => recordContactClick("gmail")}
            >
              <SiGmail aria-hidden="true" />
              Gmail
            </a>
            <a
              className="contact-option"
              href="https://github.com/JMG3000"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-action="github"
              onClick={() => recordContactClick("github")}
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
            <a
              className="contact-option"
              href="https://www.linkedin.com/in/jacobgarrett/"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-action="linkedin"
              onClick={() => recordContactClick("linkedin")}
            >
              <FaLinkedin aria-hidden="true" />
              LinkedIn
            </a>
          </Stack>
          <Text fontSize="xs" color="fg.muted" mt={3}>
            Gmail opens in a new tab. The email link in the footer works with other mail apps.
          </Text>
        </Box>
      </details>
    </Box>
  );
}
