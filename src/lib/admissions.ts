import {
  campusOrder,
  classLevels,
  siteContent,
  type CampusId,
  type ClassLevelId,
} from "@/content/site";

export interface ClassOffer {
  campusId: CampusId;
  details: string;
}

export function getClassesForCampus(campusId: CampusId) {
  const offeredClasses = siteContent.campuses[campusId].classes;
  return classLevels.filter((level) => offeredClasses.includes(level.id));
}

export function getClassOffers(classId: ClassLevelId): ClassOffer[] {
  const level = classLevels.find((item) => item.id === classId);
  if (!level) return [];

  return campusOrder
    .filter((campusId) => siteContent.campuses[campusId].classes.includes(classId))
    .map((campusId) => ({
      campusId,
      details:
        level.stage === "early"
          ? siteContent.home.classFinder.classDetails.early
          : campusId === "pur-road"
            ? siteContent.home.classFinder.classDetails.purRoadSchool
            : siteContent.home.classFinder.classDetails.ramaViharSchool,
    }));
}

export function isIndianMobile(value: string) {
  return /^[6-9][0-9]{9}$/.test(value);
}

export function getWhatsAppHref(campusId: CampusId) {
  const campus = siteContent.campuses[campusId];
  const number = campus.phone.replace(/\D/g, "");
  const message = siteContent.whatsapp.prefilledMessage.replace("{campus}", campus.name);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}