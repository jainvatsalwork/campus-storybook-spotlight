import { Link } from "@tanstack/react-router";

import { siteContent } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="site-container grid gap-12 py-14 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-3">
          <Link to="/" className="font-display text-2xl">
            {siteContent.name}
          </Link>
          <p className="mt-5 max-w-[28rem] text-sm leading-6 text-paper/75">
            {siteContent.footer.rights}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:col-span-6">
          {siteContent.campusOrder.map((campusId) => {
            const campus = siteContent.campuses[campusId];
            return (
              <address key={campus.id} className="not-italic">
                <h2 className="font-display text-xl">{campus.name}</h2>
                <p className="mt-3 max-w-[28rem] text-sm leading-6 text-paper/75">{campus.address}</p>
                <a className="mt-3 block text-sm hover:underline" href={campus.phoneHref}>
                  {campus.phone}
                </a>
                <a className="mt-1 block break-words text-sm hover:underline" href={campus.emailHref}>
                  {campus.email}
                </a>
              </address>
            );
          })}
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xl">{siteContent.footer.socialHeading}</h2>
          <ul className="mt-4 space-y-3">
            {siteContent.footer.socials.map((social) => (
              <li key={social.label}>
                <a
                  className="text-sm text-paper/75 transition-colors hover:text-paper hover:underline"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/20">
        <div className="site-container py-5 text-xs text-paper/70">{siteContent.footer.rights}</div>
      </div>
    </footer>
  );
}