import { describe, expect, it } from "vitest";

import { getClassOffers, isIndianMobile } from "@/lib/admissions";

describe("admissions rules", () => {
  it("offers Playgroup through Senior KG at both campuses with 30 students and two teachers", () => {
    for (const classId of ["playgroup", "nursery", "junior-kg", "senior-kg"] as const) {
      expect(getClassOffers(classId)).toEqual([
        { campusId: "pur-road", details: "30 students per class with 2 teachers" },
        { campusId: "rama-vihar", details: "30 students per class with 2 teachers" },
      ]);
    }
  });

  it("offers Grades 1 to 3 at both campuses with their stated class sizes", () => {
    for (const classId of ["grade-1", "grade-2", "grade-3"] as const) {
      expect(getClassOffers(classId)).toEqual([
        { campusId: "pur-road", details: "32 students per class" },
        { campusId: "rama-vihar", details: "30 students per class with 2 teachers" },
      ]);
    }
  });

  it("offers Grades 4 to 8 only at Pur Road with 32 students per class", () => {
    for (const classId of ["grade-4", "grade-5", "grade-6", "grade-7", "grade-8"] as const) {
      expect(getClassOffers(classId)).toEqual([
        { campusId: "pur-road", details: "32 students per class" },
      ]);
    }
  });

  it("accepts 10-digit Indian mobile numbers and rejects invalid starts or lengths", () => {
    expect(isIndianMobile("9119300212")).toBe(true);
    expect(isIndianMobile("9119300289")).toBe(true);
    expect(isIndianMobile("5119300212")).toBe(false);
    expect(isIndianMobile("919119300212")).toBe(false);
  });
});