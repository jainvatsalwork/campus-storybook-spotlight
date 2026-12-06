import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { siteContent } from "@/content/site";
import { getWhatsAppHref } from "@/lib/admissions";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [contentBehind, setContentBehind] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    let frame: number | null = null;
    let formObserver: IntersectionObserver | null = null;

    if (pathname === "/admissions") {
      setFormVisible(true);
      const form = document.getElementById("admissions-form");
      if (form && typeof IntersectionObserver !== "undefined") {
        formObserver = new IntersectionObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          setFormVisible(entry.isIntersecting);
          if (entry.isIntersecting) setOpen(false);
        });
        formObserver.observe(form);
      }
    } else {
      setFormVisible(false);
    }

    const updateOverlap = () => {
      const floatingButton = document.querySelector("#whatsapp-float > button");
      if (!floatingButton) return;

      const floatingRect = floatingButton.getBoundingClientRect();
      const pageContent = document.querySelectorAll(
        "main img, main h1, main h2, main h3, main p, main label, main button, main a, main input, main select, main [role=combobox], main [role=checkbox]",
      );
      const overlaps = Array.from(pageContent).some((element) => {
        const contentRect = element.getBoundingClientRect();
        return (
          contentRect.width > 0 &&
          contentRect.height > 0 &&
          floatingRect.left < contentRect.right &&
          floatingRect.right > contentRect.left &&
          floatingRect.top < contentRect.bottom &&
          floatingRect.bottom > contentRect.top
        );
      });

      setContentBehind(overlaps);
      if (overlaps) setOpen(false);
    };

    const scheduleOverlapCheck = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateOverlap);
    };

    updateOverlap();
    window.addEventListener("scroll", scheduleOverlapCheck, { passive: true });
    window.addEventListener("resize", scheduleOverlapCheck);

    const mutationObserver = new MutationObserver(scheduleOverlapCheck);
    mutationObserver.observe(document.querySelector("main") ?? document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleOverlapCheck);
      window.removeEventListener("resize", scheduleOverlapCheck);
      mutationObserver.disconnect();
      formObserver?.disconnect();
    };
  }, [open, pathname]);

  const hidden = contentBehind || formVisible;

  return (
    <div
      id="whatsapp-float"
      aria-hidden={hidden}
      className={`fixed bottom-17 right-4 z-30 sm:bottom-24 sm:right-6 ${
        hidden ? "invisible pointer-events-none" : ""
      }`}
    >
      {open ? (
        <div className="mb-3 w-[min(20rem,calc(100vw-2rem))] border border-border bg-background p-5 text-foreground">
          <h2 className="font-display text-xl">{siteContent.whatsapp.panelTitle}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{siteContent.whatsapp.status}</p>
          <div className="mt-4 space-y-2">
            {siteContent.campusOrder.map((campusId) => {
              const campus = siteContent.campuses[campusId];
              return (
                <a
                  key={campus.id}
                  className="block border-t border-border py-3 text-sm text-foreground hover:text-britti-blue"
                  href={getWhatsAppHref(campusId)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {campus.name}
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
      <Button
        type="button"
        aria-expanded={open}
        aria-label={siteContent.whatsapp.button}
        tabIndex={hidden ? -1 : 0}
        onClick={() => setOpen((value) => !value)}
        className="h-11 px-4"
      >
        {siteContent.whatsapp.button}
      </Button>
    </div>
  );
}