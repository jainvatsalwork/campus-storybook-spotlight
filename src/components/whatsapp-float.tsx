import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { siteContent } from "@/content/site";
import { getWhatsAppHref } from "@/lib/admissions";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("admissions-form");
    if (!form || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setFormVisible(entry.isIntersecting);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  if (formVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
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
        onClick={() => setOpen((value) => !value)}
        className="h-11 px-4"
      >
        {siteContent.whatsapp.button}
      </Button>
    </div>
  );
}