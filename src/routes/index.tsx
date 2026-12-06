import { createFileRoute, Link } from "@tanstack/react-router";

import { ClassExplorer } from "@/components/class-explorer";
import { SiteImage } from "@/components/site-image";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteContent.home.metadata.title },
      { name: "description", content: siteContent.home.metadata.description },
      { property: "og:title", content: siteContent.home.metadata.title },
      { property: "og:description", content: siteContent.home.metadata.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const home = siteContent.home;

  return (
    <main>
      <section className="site-container grid gap-8 pb-12 pt-6 md:grid-cols-12 md:items-center md:gap-10 md:py-14">
        <div className="hero-enter md:col-span-5">
          <h1 className="max-w-[12ch] text-5xl leading-[1.05] text-ink sm:text-6xl md:text-7xl">
            {home.hero.title}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-slate">
            {home.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/admissions" search={{}}>
                {home.hero.enquire}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/admissions" search={{}}>
                {home.hero.visit}
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-enter md:col-span-7">
          <SiteImage
            image={home.hero.image}
            className="aspect-[4/3] w-full object-cover object-[center_30%]"
            priority
          />
        </div>
      </section>

      <section
        id={home.introduction.id}
        className="site-container grid gap-9 py-16 md:grid-cols-12 md:items-center md:gap-12 md:py-24"
      >
        <div className="md:col-span-6">
          <SiteImage
            image={home.introduction.image}
            className="aspect-[4/3] w-full object-cover object-center"
          />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="max-w-[18ch] text-4xl leading-tight text-ink md:text-5xl">
            {home.introduction.title}
          </h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-slate">
            {home.introduction.description}
          </p>
        </div>
      </section>

      <section id={home.classFinder.id} className="bg-mist py-16 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 className="text-4xl leading-tight text-ink md:text-5xl">
              {home.classFinder.title}
            </h2>
            <p className="mt-4 text-lg text-slate">{home.classFinder.instructions}</p>
          </div>
          <div className="mt-9">
            <ClassExplorer />
          </div>
        </div>
      </section>

      <section id={home.learning.id} className="site-container py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-tight text-ink md:text-5xl">{home.learning.title}</h2>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-12">
          {home.learning.images.map((item, index) => (
            <figure
              key={item.caption}
              className={
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                    ? "md:col-span-5 md:pt-20"
                    : "md:col-span-4"
              }
            >
              <SiteImage
                image={item.image}
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <figcaption className="mt-3 text-sm text-slate">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-paper md:py-24">
        <div className="site-container">
          <h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">{home.beyond.title}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start md:gap-12">
            <ul className="grid list-none grid-cols-2 gap-x-5 gap-y-3 md:col-span-6 md:gap-x-8">
              {home.beyond.activities.map((activity) => (
                <li key={activity} className="border-t border-paper/25 py-3 text-base">
                  {activity}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 md:col-span-6">
              {home.beyond.images.map((item, index) => (
                <SiteImage
                  key={item.image.src}
                  image={item.image}
                  className={`w-full object-cover ${index === 0 ? "aspect-square" : "aspect-[4/3]"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id={home.campuses.id} className="site-container py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-tight text-ink md:text-5xl">{home.campuses.title}</h2>
        </div>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-8">
          {siteContent.campusOrder.map((campusId) => {
            const campus = siteContent.campuses[campusId];

            return (
              <article key={campus.id} className="border-t border-border pt-5">
                <SiteImage
                  image={campus.image}
                  className="aspect-[4/3] w-full object-cover object-center"
                />
                <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <h3 className="text-2xl leading-tight text-ink">{campus.name}</h3>
                    <p className="mt-2 text-sm text-slate">{campus.gradeRange}</p>
                    <a
                      className="mt-4 inline-block text-sm text-britti-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      href={campus.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {home.campuses.mapLabel}
                    </a>
                  </div>
                  <address className="not-italic text-sm leading-6 text-slate">
                    <p>{campus.address}</p>
                    <a className="mt-3 block text-ink hover:underline" href={campus.phoneHref}>
                      {campus.phone}
                    </a>
                    <a className="mt-1 block break-words text-ink hover:underline" href={campus.emailHref}>
                      {campus.email}
                    </a>
                  </address>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20">
        <div className="site-container grid gap-8 md:grid-cols-12 md:items-start">
          <h2 className="text-4xl leading-tight text-ink md:col-span-5 md:text-5xl">
            {home.care.title}
          </h2>
          <ul className="md:col-span-6 md:col-start-7">
            {home.care.items.map((item) => (
              <li key={item} className="border-t border-border py-4 text-lg text-slate">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-container grid gap-8 py-16 md:grid-cols-12 md:items-center md:gap-12 md:py-24">
        <div className="md:col-span-6">
          <SiteImage
            image={home.closing.image}
            className="aspect-[4/3] w-full object-cover object-center"
          />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="text-4xl leading-tight text-ink md:text-5xl">{home.closing.title}</h2>
          <Button asChild size="lg" className="mt-6">
            <Link to="/admissions" search={{}}>
              {home.closing.enquire}
            </Link>
          </Button>
          <div className="mt-6 flex flex-col items-start gap-2 text-sm text-slate">
            {siteContent.campusOrder.map((campusId) => {
              const campus = siteContent.campuses[campusId];
              return (
                <a key={campus.id} href={campus.phoneHref} className="hover:underline">
                  {campus.phone}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}