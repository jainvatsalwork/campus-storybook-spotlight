import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  isCampusId,
  isClassLevelId,
  siteContent,
  type CampusId,
  type ClassLevelId,
} from "@/content/site";
import { getClassesForCampus, isIndianMobile } from "@/lib/admissions";

export const Route = createFileRoute("/admissions")({
  validateSearch: (search: Record<string, unknown>) => {
    const campus = search["campus"];
    const classLevel = search["class"];

    return {
      ...(isCampusId(campus) ? { campus } : {}),
      ...(isClassLevelId(classLevel) ? { class: classLevel } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: siteContent.admissions.metadata.title },
      { name: "description", content: siteContent.admissions.metadata.description },
      { property: "og:title", content: siteContent.admissions.metadata.title },
      { property: "og:description", content: siteContent.admissions.metadata.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const { campus: campusParam, class: classParam } = Route.useSearch();
  const initialClass =
    campusParam &&
    classParam &&
    getClassesForCampus(campusParam).some((level) => level.id === classParam)
      ? classParam
      : "";
  const [campus, setCampus] = useState<CampusId | "">(campusParam ?? "");
  const [classLevel, setClassLevel] = useState<ClassLevelId | "">(initialClass);
  const [consent, setConsent] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const [previewOnly, setPreviewOnly] = useState(false);
  const offeredClasses = campus ? getClassesForCampus(campus) : [];

  function handleCampusChange(value: string) {
    setCampus(isCampusId(value) ? value : "");
    setClassLevel("");
    setValidationError(false);
    setPreviewOnly(false);
  }

  function handleClassChange(value: string) {
    setClassLevel(isClassLevelId(value) ? value : "");
    setValidationError(false);
    setPreviewOnly(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const mobile = String(new FormData(form).get("mobile") ?? "");

    if (!form.checkValidity() || !campus || !classLevel || !consent || !isIndianMobile(mobile)) {
      setValidationError(true);
      form.reportValidity();
      return;
    }

    setValidationError(false);
    setPreviewOnly(true);
  }

  return (
    <main>
      <section className="site-container py-14 md:py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl leading-tight text-ink md:text-6xl">
            {siteContent.admissions.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate">
            {siteContent.admissions.introduction}
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {siteContent.admissions.steps.map((step, index) => (
            <li key={step.title} className="border-t border-border pt-5">
              <p className="font-display text-4xl text-uniform-teal" aria-hidden="true">
                {index + 1}
              </p>
              <h2 className="mt-3 text-2xl leading-tight text-ink">{step.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mist py-14 md:py-20">
        <div className="site-container grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-4xl leading-tight text-ink md:text-5xl">
              {siteContent.admissions.form.title}
            </h2>
          </div>

          <form
            id="admissions-form"
            className="grid gap-6 md:col-span-7 md:col-start-6"
            onSubmit={handleSubmit}
            onInvalidCapture={() => setValidationError(true)}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="student-name">{siteContent.admissions.form.studentName}</Label>
                <Input
                  id="student-name"
                  name="studentName"
                  autoComplete="off"
                  required
                  className="h-12 border-ink/25 bg-paper shadow-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="parent-name">{siteContent.admissions.form.parentName}</Label>
                <Input
                  id="parent-name"
                  name="parentName"
                  autoComplete="name"
                  required
                  className="h-12 border-ink/25 bg-paper shadow-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mobile">{siteContent.admissions.form.mobile}</Label>
                <Input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder={siteContent.admissions.form.mobilePlaceholder}
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  title={siteContent.admissions.form.mobilePatternTitle}
                  required
                  className="h-12 border-ink/25 bg-paper shadow-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">{siteContent.admissions.form.email}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="h-12 border-ink/25 bg-paper shadow-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="campus-select">{siteContent.admissions.form.campus}</Label>
                <Select value={campus} onValueChange={handleCampusChange}>
                  <SelectTrigger
                    id="campus-select"
                    aria-label={siteContent.admissions.form.campus}
                    className="h-12 border-ink/25 bg-paper text-base shadow-none"
                  >
                    <SelectValue placeholder={siteContent.admissions.form.campusPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {siteContent.campusOrder.map((campusId) => (
                      <SelectItem key={campusId} value={campusId}>
                        {siteContent.campuses[campusId].name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="class-select">{siteContent.admissions.form.class}</Label>
                <Select
                  value={classLevel}
                  onValueChange={handleClassChange}
                  disabled={!campus}
                >
                  <SelectTrigger
                    id="class-select"
                    aria-label={siteContent.admissions.form.class}
                    aria-describedby={!campus ? "class-select-help" : undefined}
                    className="h-12 border-ink/25 bg-paper text-base shadow-none"
                  >
                    <SelectValue placeholder={siteContent.admissions.form.classPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {offeredClasses.map((level) => (
                      <SelectItem key={level.id} value={level.id}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!campus ? (
                  <span id="class-select-help" className="sr-only">
                    {siteContent.admissions.form.classPlaceholder}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex items-start gap-3 pt-1">
              <Checkbox
                id="consent"
                name="consent"
                required
                checked={consent}
                onCheckedChange={(checked) => {
                  setConsent(checked === true);
                  setValidationError(false);
                  setPreviewOnly(false);
                }}
                aria-required="true"
                className="mt-1"
              />
              <Label htmlFor="consent" className="cursor-pointer text-sm leading-6 text-slate">
                {siteContent.admissions.form.consent}
              </Label>
            </div>

            {validationError ? (
              <p className="text-sm text-destructive" role="alert">
                {siteContent.admissions.form.validationMessage}
              </p>
            ) : null}

            <div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                {siteContent.admissions.form.submit}
              </Button>
              {previewOnly ? (
                <p className="mt-4 text-sm text-uniform-teal" role="status" aria-live="polite">
                  {siteContent.admissions.form.previewOnly}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}