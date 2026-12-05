import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { siteContent, classLevels, type ClassLevelId } from "@/content/site";
import { getClassOffers } from "@/lib/admissions";

export function ClassExplorer() {
  const [activeClass, setActiveClass] = useState<ClassLevelId>("playgroup");
  const selectedClass = classLevels.find((level) => level.id === activeClass);
  if (!selectedClass) return null;

  const offers = getClassOffers(activeClass);
  const enquireLabel = siteContent.home.classFinder.enquireTemplate.replace(
    "{class}",
    selectedClass.label,
  );

  return (
    <div>
      <div className="overflow-x-auto border-y border-border" role="group" aria-label={siteContent.home.classFinder.selectClassLabel}>
        <div className="flex min-w-max">
          {classLevels.map((level) => (
            <Button
              key={level.id}
              type="button"
              variant={activeClass === level.id ? "default" : "ghost"}
              size="sm"
              aria-pressed={activeClass === level.id}
              className="h-14 min-w-24 border-r border-border px-3"
              onClick={() => setActiveClass(level.id)}
            >
              {level.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 pt-8 md:grid-cols-2 md:gap-12">
        {offers.map((offer) => {
          const campus = siteContent.campuses[offer.campusId];
          return (
            <div key={offer.campusId} className="border-t border-border pt-5">
              <h3 className="font-display text-2xl">{campus.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{offer.details}</p>
              <Button asChild className="mt-5">
                <Link to="/admissions" search={{ campus: offer.campusId, class: activeClass }}>
                  {enquireLabel}
                </Link>
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}