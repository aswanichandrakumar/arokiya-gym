export const BUSINESS = {
  name: "Arokiya Gym & Fitness Studio",
  shortName: "AROKIYA",
  descriptor: "Unisex",
  fullName: "Arokiya Gym & Fitness Studio (Unisex)",
  founder: "L. Abdul Rahim",
  establishedYear: 1999,
  currentYear: 2026,
  yearsOfLegacy: 27,
  tagline: "BUILT BY DISCIPLINE. DEFINED BY STRENGTH.",
  systemTitle: "AROKIYA — POWER IN MOTION",
  supportingCopy:
    "Where discipline meets determination. Experience a stronger approach to fitness at Arokiya Gym & Fitness Studio.",
  location: {
    city: "Mettupalayam",
    district: "Coimbatore",
    state: "Tamil Nadu",
    country: "India",
    postalCode: "641301",
    shortLabel: "METTUPALAYAM, INDIA",
    headOffice: {
      title: "Head Studio — Sai Towers",
      lines: [
        "2nd Floor, Sai Towers,",
        "TMB Bank Upstairs,",
        "Opposite C.S.I Church,",
        "Mettupalayam,",
        "Tamil Nadu – 641301.",
      ],
      singleLine:
        "2nd Floor, Sai Towers, TMB Bank Upstairs, Opposite C.S.I Church, Mettupalayam, Tamil Nadu – 641301",
    },
    branchOffice: {
      title: "Branch — Annur Road",
      name: "Royal's Fitness Centre & Multi Gym",
      singleLine: "10, Annur Road, Near Bus Stand, Mettupalayam",
    },
    upcomingBranch: {
      status: "COMING SOON",
      title: "Upcoming AC Unisex Facility",
      subtitle: "A New Chapter. A Bigger Fitness Experience.",
      description:
        "Expanding the Arokiya training standard in Mettupalayam with a dedicated air-conditioned unisex floor. Official opening dates and membership previews will be announced directly through our studio desk and Instagram.",
    },
  },
  contact: {
    phoneDisplay: "+91 97867 60163",
    phoneHref: "tel:+919786760163",
    whatsappNumber: "919786760163",
    whatsappUrl: "https://wa.me/919786760163",
    emailPrimary: "arokiyaabdul123@gmail.com",
    emailSecondary: "arokiyagym@gmail.com",
    instagramHandle: "@arokiyaabdul",
    instagramUrl: "https://www.instagram.com/arokiyaabdul/",
    instagramStudioUrl: "https://www.instagram.com/arokiyagym/",
    youtubeUrl: "https://www.youtube.com/@arokiyagym",
    facebookUrl: "https://www.facebook.com/arokiyagymofficial/",
    existingWebsite: "https://arokiya-gym.netlify.app/",
  },
  maps: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15649.594249551206!2d76.9354712!3d11.3055515!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8ef8989455e53%3A0x69818e43ce60fe42!2sArokiya%20Gym%20%26%20Fitness%20Studio!5e0!3m2!1sen!2sin!4v1680592020066!5m2!1sen!2sin",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Arokiya+Gym+%26+Fitness+Studio+Mettupalayam+641301",
    coordinates: {
      latitude: 11.3055515,
      longitude: 76.9354712,
    },
  },
  hours: {
    signageSummary: "5:30 AM – 10:00 PM",
    morningFloor: "5:30 AM – 10:30 AM",
    eveningFloor: "4:00 PM – 10:30 PM",
    morningBatches: [
      "5:30 AM – 6:30 AM",
      "6:30 AM – 7:30 AM",
      "8:00 AM – 9:00 AM",
      "9:00 AM – 10:00 AM",
    ],
    eveningBatches: [
      "5:30 PM – 6:30 PM",
      "7:00 PM – 8:00 PM",
      "8:00 PM – 9:00 PM",
      "9:00 PM – 10:00 PM",
    ],
    femaleBatchesNote:
      "Dedicated female batch timings are scheduled separately. Contact the studio desk or WhatsApp +91 97867 60163 for current women's batch slots.",
  },
  coachingTeam: [
    {
      name: "L. Abdul Rahim",
      role: "Founder & Head Coach",
      imageKey: "founder/abdul-rahim-portrait",
      bio: "Established Arokiya Gym & Fitness Studio in 1999 in Mettupalayam, shaping generations of disciplined lifters, athletes, and everyday fitness members.",
    },
    {
      name: "Mr. P. Anand",
      role: "Fitness Trainer",
      imageKey: "training/trainer-anand",
      bio: "Floor coaching across strength fundamentals, hypertrophy splits, and guided daily workouts.",
    },
    {
      name: "Mr. Kathar",
      role: "Fitness Trainer",
      imageKey: "training/trainer-kathar",
      bio: "Technique supervision, conditioning drills, and consistent progression support.",
    },
    {
      name: "Mr. G. Sudhakar",
      role: "Fitness Trainer",
      imageKey: "training/trainer-sudhakar",
      bio: "Resistance programming, form correction, and structured member check-ins.",
    },
    {
      name: "Mr. Arun",
      role: "Fitness Trainer",
      imageKey: "training/trainer-arun",
      bio: "Cardio endurance conditioning, fat-loss sessions, and foundational strength guidance.",
    },
  ],
} as const;

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `${BUSINESS.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
