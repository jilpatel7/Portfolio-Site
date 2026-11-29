"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, MessageSquareText, X } from "lucide-react";

const links = [
  { id: "about", label: "About", detail: "The person behind the work" },
  { id: "projects", label: "Work", detail: "Selected projects" },
  { id: "skills", label: "Skills", detail: "Tools & approach" },
  { id: "journey", label: "Journey", detail: "Experience & education" },
  {
    id: "credentials",
    label: "Credentials",
    detail: "Certifications & training",
  },
  { id: "testimonials", label: "Testimonials", detail: "Kind words" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const pendingSection = useRef<string | null>(null);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["home", ...links.map((link) => link.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = Math.max(130, window.innerHeight * 0.3);
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold)
          current = section.id;
      }
      setActive(current);
      setScrolled(window.scrollY > 24);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function navigateFromMenu(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    pendingSection.current = id;
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="nav-shell">
          <a
            className="nav-brand"
            href="#home"
            aria-label="Jil Patel home"
            onClick={() => setOpen(false)}
          >
            <span className="wordmark">
              jil<span>.</span>
            </span>
            <span className="nav-brand-caption">
              Full Stack
              <br />
              Developer
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a
              className="nav-contact"
              href="#contact"
              aria-current={active === "contact" ? "location" : undefined}
            >
              <MessageSquareText
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />{" "}
              Let&rsquo;s talk
            </a>
            <Dialog.Trigger asChild>
              <button
                className="mobile-toggle"
                type="button"
                aria-label={open ? "Close navigation" : "Open navigation"}
              >
                <Menu size={21} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
          </div>
        </div>
      </header>
      <Dialog.Portal>
        <Dialog.Overlay className="nav-backdrop" />
        <Dialog.Content
          className="mobile-nav-panel"
          onCloseAutoFocus={(event) => {
            const id = pendingSection.current;
            if (!id) return;
            event.preventDefault();
            pendingSection.current = null;
            window.requestAnimationFrame(() => {
              const section = document.getElementById(id);
              if (!section) return;
              if (window.location.hash !== `#${id}`)
                window.history.pushState(null, "", `#${id}`);
              section.scrollIntoView({
                block: "start",
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              });
              const heading = section.querySelector<HTMLElement>("h2");
              if (heading) {
                heading.tabIndex = -1;
                heading.focus({ preventScroll: true });
                heading.addEventListener(
                  "blur",
                  () => heading.removeAttribute("tabindex"),
                  { once: true },
                );
              }
              setActive(id);
            });
          }}
        >
          <div className="mobile-nav-heading">
            <div>
              <span className="eyebrow">EXPLORE THE PORTFOLIO</span>
              <Dialog.Title asChild>
                <h2>
                  Find your way<span>.</span>
                </h2>
              </Dialog.Title>
            </div>
            <Dialog.Close
              className="mobile-nav-close"
              aria-label="Close navigation"
            >
              <X size={20} strokeWidth={1.6} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Explore Jil Patel's work, skills, experience, credentials, and
            recommendations.
          </Dialog.Description>
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <Dialog.Close asChild key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => navigateFromMenu(event, link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                >
                  <span>{link.label}</span>
                  <span>{link.detail}</span>
                </a>
              </Dialog.Close>
            ))}
          </nav>
          <div className="mobile-nav-contact">
            <p>Have something in mind?</p>
            <Dialog.Close asChild>
              <a
                className="nav-contact"
                href="#contact"
                onClick={(event) => navigateFromMenu(event, "contact")}
              >
                <MessageSquareText
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />{" "}
                Let&rsquo;s talk
              </a>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
