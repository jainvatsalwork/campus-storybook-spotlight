import activitiesArtAsset from "@/assets/activities-art.jpg.asset.json";
import activitiesCourtAsset from "@/assets/activities-court.jpg.asset.json";
import brittiLogoAsset from "@/assets/britti-logo.png.asset.json";
import closingInvitationAsset from "@/assets/closing-invitation.jpg.asset.json";
import computerLabAsset from "@/assets/computer-lab.jpg.asset.json";
import digitalClassroomAsset from "@/assets/digital-classroom.jpg.asset.json";
import homeHeroAsset from "@/assets/home-hero.jpg.asset.json";
import introductionAsset from "@/assets/introduction.jpg.asset.json";
import purRoadCampusAsset from "@/assets/pur-road-campus.jpg.asset.json";
import ramaViharCampusAsset from "@/assets/rama-vihar-campus.jpg.asset.json";
import readingAsset from "@/assets/reading.jpg.asset.json";
import roboticsStemAsset from "@/assets/robotics-stem.jpg.asset.json";

export type CampusId = "pur-road" | "rama-vihar";
export type ClassLevelId =
  | "playgroup"
  | "nursery"
  | "junior-kg"
  | "senior-kg"
  | "grade-1"
  | "grade-2"
  | "grade-3"
  | "grade-4"
  | "grade-5"
  | "grade-6"
  | "grade-7"
  | "grade-8";

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const classLevels = [
  { id: "playgroup", label: "Playgroup", stage: "early" },
  { id: "nursery", label: "Nursery", stage: "early" },
  { id: "junior-kg", label: "Junior KG", stage: "early" },
  { id: "senior-kg", label: "Senior KG", stage: "early" },
  { id: "grade-1", label: "Grade 1", stage: "school" },
  { id: "grade-2", label: "Grade 2", stage: "school" },
  { id: "grade-3", label: "Grade 3", stage: "school" },
  { id: "grade-4", label: "Grade 4", stage: "school" },
  { id: "grade-5", label: "Grade 5", stage: "school" },
  { id: "grade-6", label: "Grade 6", stage: "school" },
  { id: "grade-7", label: "Grade 7", stage: "school" },
  { id: "grade-8", label: "Grade 8", stage: "school" },
] as const;

export interface CampusInfo {
  id: CampusId;
  name: string;
  gradeRange: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  mapUrl: string;
  image: SiteImage;
  classes: readonly ClassLevelId[];
}

const campusOrder: readonly CampusId[] = ["pur-road", "rama-vihar"];

const campuses: Record<CampusId, CampusInfo> = {
  "pur-road": {
    id: "pur-road",
    name: "Britti School of Excellence, Pur Road",
    gradeRange: "Playgroup to Grade 8",
    address: "RIICO Industrial Area, opposite Sumatax, Pur Road, Bhilwara 311001",
    phone: "+91 91193 00212",
    phoneHref: "tel:+919119300212",
    email: "support.bsoe@brittischool.com",
    emailHref: "mailto:support.bsoe@brittischool.com",
    mapUrl: "https://maps.app.goo.gl/8WFTcgEDD79fHrWA8",
    image: {
      src: purRoadCampusAsset.url,
      width: 1536,
      height: 1024,
      alt: "Britti students standing together in school uniform",
    },
    classes: [
      "playgroup",
      "nursery",
      "junior-kg",
      "senior-kg",
      "grade-1",
      "grade-2",
      "grade-3",
      "grade-4",
      "grade-5",
      "grade-6",
      "grade-7",
      "grade-8",
    ],
  },
  "rama-vihar": {
    id: "rama-vihar",
    name: "Britti Bloom, Rama Vihar",
    gradeRange: "Playgroup to Grade 3",
    address: "Plot 1/414, 422, Rama Vihar, near D Mart, Sukhadiya Circle, Bhilwara 311001",
    phone: "+91 91193 00289",
    phoneHref: "tel:+919119300289",
    email: "support.rv@brittischool.com",
    emailHref: "mailto:support.rv@brittischool.com",
    mapUrl: "https://maps.app.goo.gl/q95Y5zcMjZjg8YS87",
    image: {
      src: ramaViharCampusAsset.url,
      width: 1536,
      height: 1024,
      alt: "Children playing outdoors at Britti Bloom",
    },
    classes: [
      "playgroup",
      "nursery",
      "junior-kg",
      "senior-kg",
      "grade-1",
      "grade-2",
      "grade-3",
    ],
  },
};

export const siteContent = {
  name: "Britti School of Excellence",
  header: {
    navigationLabel: "Main navigation",
    menuLabel: "Menu",
    closeMenuLabel: "Close menu",
    enquire: "Enquire",
    links: {
      school: "Our school",
      learning: "Learning",
      campuses: "Campuses",
      admissions: "Admissions",
    },
  },
  images: {
    logo: {
      src: brittiLogoAsset.url,
      width: 1558,
      height: 771,
      alt: "Britti — Where Values meet Excellence",
    } satisfies SiteImage,
  },
  campusOrder,
  campuses,
  home: {
    metadata: {
      title: "Britti School of Excellence | Bhilwara",
      description:
        "A school in Bhilwara for children from Playgroup to Grade 8, with campuses at Pur Road and Rama Vihar.",
    },
    hero: {
      title: "Where values meet excellence",
      description:
        "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
      enquire: "Enquire about admission",
      visit: "Plan a campus visit",
      image: {
        src: homeHeroAsset.url,
        width: 2048,
        height: 1365,
        alt: "Students in school uniform celebrating together",
      } satisfies SiteImage,
    },
    introduction: {
      id: "our-school",
      title: "Education today asks for more than academics",
      description:
        "Britti brings together a structured curriculum, experienced teachers and a clear value system, so children grow in knowledge and in character.",
      image: {
        src: introductionAsset.url,
        width: 1536,
        height: 1024,
        alt: "A teacher guiding students during a computer activity",
      } satisfies SiteImage,
    },
    classFinder: {
      id: "learning",
      title: "Find your child's class",
      instructions: "Choose a class to see the campus details.",
      selectClassLabel: "Choose a class",
      enquireTemplate: "Enquire for {class}",
      classDetails: {
        early: "30 students per class with 2 teachers",
        purRoadSchool: "32 students per class",
        ramaViharSchool: "30 students per class with 2 teachers",
      },
    },
    learning: {
      id: "learning-spaces",
      title: "Spaces to explore, make and discover",
      images: [
        {
          caption: "Robotics and STEM lab",
          image: {
            src: roboticsStemAsset.url,
            width: 1536,
            height: 1024,
            alt: "A student working on a small robotics project with a teacher nearby",
          } satisfies SiteImage,
        },
        {
          caption: "Computer lab",
          image: {
            src: computerLabAsset.url,
            width: 2426,
            height: 2560,
            alt: "Students seated at desktop computers in a computer lab",
          } satisfies SiteImage,
        },
        {
          caption: "Reading",
          image: {
            src: readingAsset.url,
            width: 2560,
            height: 2560,
            alt: "Students reading together",
          } satisfies SiteImage,
        },
        {
          caption: "Digital panel classrooms",
          image: {
            src: digitalClassroomAsset.url,
            width: 2560,
            height: 2182,
            alt: "Students facing a digital panel in a classroom",
          } satisfies SiteImage,
        },
      ],
    },
    beyond: {
      title: "Sport, music, dance and art are part of the week",
      activities: [
        "Football",
        "Cricket",
        "Basketball",
        "Badminton",
        "Pickleball",
        "Athletics",
        "Skating",
        "Chess",
        "Carrom",
        "Table tennis",
        "Indian and Western music",
        "Dance",
        "Art and craft",
      ],
      images: [
        {
          image: {
            src: activitiesCourtAsset.url,
            width: 1541,
            height: 1541,
            alt: "A student playing drums during a music activity",
          } satisfies SiteImage,
        },
        {
          image: {
            src: activitiesArtAsset.url,
            width: 1536,
            height: 1024,
            alt: "Students taking part in a dance and movement activity",
          } satisfies SiteImage,
        },
      ],
    },
    campuses: {
      id: "campuses",
      title: "Two campuses, one clear purpose",
      mapLabel: "View map",
    },
    care: {
      title: "Safety and care",
      items: [
        "CCTV-enabled campuses",
        "Air-conditioned classrooms",
        "Air-conditioned buses for pick and drop",
      ],
    },
    closing: {
      title: "Come and see the school",
      enquire: "Enquire about admission",
      image: {
        src: closingInvitationAsset.url,
        width: 2422,
        height: 2560,
        alt: "A student presenting a small robotics project",
      } satisfies SiteImage,
    },
  },
  admissions: {
    metadata: {
      title: "Admissions | Britti School of Excellence, Bhilwara",
      description:
        "Enquire about admission at Britti School of Excellence or Britti Bloom in Bhilwara, or plan a campus visit.",
    },
    title: "Admissions at Britti",
    introduction:
      "Begin with an enquiry. The school will contact you and help you plan a campus visit.",
    steps: [
      {
        title: "Send an enquiry",
        description: "Share a few details about your child and the class you are considering.",
      },
      {
        title: "The school contacts you",
        description: "A member of the school team will get in touch about your enquiry.",
      },
      {
        title: "Visit the campus",
        description: "Arrange a visit to see the campus for yourself.",
      },
    ],
    form: {
      title: "Tell us a little about your enquiry",
      studentName: "Student name",
      parentName: "Parent name",
      mobile: "Mobile number",
      mobilePlaceholder: "10-digit mobile number",
      mobilePatternTitle: "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.",
      email: "Email address (optional)",
      campus: "Campus",
      class: "Class",
      campusPlaceholder: "Choose a campus",
      classPlaceholder: "Choose a class",
      consent:
        "I agree to be contacted by the school about this enquiry by phone or WhatsApp.",
      submit: "Submit enquiry",
      validationMessage: "Please complete the required details and consent before continuing.",
      previewOnly: "Preview only. This enquiry has not been sent.",
    },
  },
  whatsapp: {
    button: "WhatsApp us",
    panelTitle: "Choose a campus",
    status: "WhatsApp numbers to be confirmed",
    prefilledMessage: "Hello, I would like to enquire about admissions at {campus}.",
  },
  footer: {
    contactHeading: "Visit or contact us",
    socialHeading: "Follow Britti",
    rights: "© M/S Jai Memorial Educational Society / Britti School",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/share/1GSitbx1fc/" },
      { label: "Instagram", href: "https://www.instagram.com/brittibhilwara" },
      { label: "YouTube", href: "https://youtube.com/@brittigroupschool" },
    ],
  },
  errors: {
    notFoundTitle: "Page not found",
    notFoundDescription: "The page you're looking for doesn't exist or has been moved.",
    backToSchool: "Return to Britti School",
    loadTitle: "This page didn't load",
    loadDescription: "Something went wrong. You can try again or return to the school website.",
    retry: "Try again",
  },
} as const;

export function isCampusId(value: unknown): value is CampusId {
  return value === "pur-road" || value === "rama-vihar";
}

export function isClassLevelId(value: unknown): value is ClassLevelId {
  return classLevels.some((level) => level.id === value);
}