import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { siteContent } from "@/content/site";
import { SiteImage } from "@/components/site-image";

const linkStyle =
  "text-sm text-foreground transition-colors hover:text-britti-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="site-container flex h-[4.75rem] items-center justify-between gap-5">
        <Link to="/" aria-label={siteContent.name} onClick={() => setMenuOpen(false)}>
          <SiteImage
            image={siteContent.images.logo}
            className="h-auto w-[8.75rem] sm:w-[10rem]"
            priority
          />
        </Link>

        <nav aria-label={siteContent.header.navigationLabel} className="hidden items-center gap-8 md:flex">
          <Link to="/" hash="our-school" className={linkStyle}>
            {siteContent.header.links.school}
          </Link>
          <Link to="/" hash="learning" className={linkStyle}>
            {siteContent.header.links.learning}
          </Link>
          <Link to="/" hash="campuses" className={linkStyle}>
            {siteContent.header.links.campuses}
          </Link>
          <Link to="/admissions" search={{}} className={linkStyle}>
            {siteContent.header.links.admissions}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="h-10 px-4">
            <Link to="/admissions" search={{}}>
              {siteContent.header.enquire}
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-10 md:hidden"
            aria-label={menuOpen ? siteContent.header.closeMenuLabel : siteContent.header.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? siteContent.header.closeMenuLabel : siteContent.header.menuLabel}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label={siteContent.header.navigationLabel}
          className="fixed inset-0 z-50 flex min-h-screen flex-col bg-background px-6 pb-10 pt-24 md:hidden"
        >
          <div className="absolute right-5 top-5">
            <Button
              variant="outline"
              aria-label={siteContent.header.closeMenuLabel}
              onClick={() => setMenuOpen(false)}
            >
              {siteContent.header.closeMenuLabel}
            </Button>
          </div>
          <div className="site-container flex w-full flex-col gap-7">
            <Link to="/" hash="our-school" className="font-display text-4xl" onClick={() => setMenuOpen(false)}>
              {siteContent.header.links.school}
            </Link>
            <Link to="/" hash="learning" className="font-display text-4xl" onClick={() => setMenuOpen(false)}>
              {siteContent.header.links.learning}
            </Link>
            <Link to="/" hash="campuses" className="font-display text-4xl" onClick={() => setMenuOpen(false)}>
              {siteContent.header.links.campuses}
            </Link>
            <Link to="/admissions" search={{}} className="font-display text-4xl" onClick={() => setMenuOpen(false)}>
              {siteContent.header.links.admissions}
            </Link>
            <Button asChild className="mt-4 w-fit">
              <Link to="/admissions" search={{}} onClick={() => setMenuOpen(false)}>
                {siteContent.header.enquire}
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}