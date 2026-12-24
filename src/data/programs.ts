export type ProgramCategory =
  | "All"
  | "Strength & Physique"
  | "Conditioning & Fat Loss"
  | "Coaching & Nutrition";

export interface TrainingProgram {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProgramCategory, "All">;
  focusTag: string;
  shortDescription: string;
  detailDescription: string;
  imageKey: string;
  highlights: string[];
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "strength-training",
    index: "01",
    title: "Strength Training",
    category: "Strength & Physique",
    focusTag: "Barbell & Compound Foundation",
    shortDescription:
      "Progressive overload programming focused on structural strength, joint stability, and measurable power.",
    detailDescription:
      "Built on compound movement mechanics, plate-loaded machines, and free-weight progressions coached under floor supervision from 5:30 AM to 10:00 PM.",
    imageKey: "interior/strength-floor-panorama",
    highlights: ["Free-weight & Smith racks", "Progressive load tracking", "Form-first coaching"],
  },
  {
    id: "bodybuilding",
    index: "02",
    title: "Bodybuilding",
    category: "Strength & Physique",
    focusTag: "Hypertrophy & Symmetry",
    shortDescription:
      "Structured muscle hypertrophy splits guided by decades of competitive physique discipline in Mettupalayam.",
    detailDescription:
      "Targeted muscular development combining high-tension isolation stations, cable towers, and disciplined split training mentored by L. Abdul Rahim and the Arokiya coaching team.",
    imageKey: "training/bodybuilding-team-pose",
    highlights: ["Hypertrophy split design", "Cable & plate-loaded stations", "Posing & stage discipline"],
  },
  {
    id: "fat-loss",
    index: "03",
    title: "Fat Loss",
    category: "Conditioning & Fat Loss",
    focusTag: "Metabolic Conditioning",
    shortDescription:
      "Sustainable fat-reduction protocols pairing high-output training blocks with steady caloric structure.",
    detailDescription:
      "Designed to preserve lean muscle while elevating daily energy expenditure through structured circuit resistance and cardiovascular intervals.",
    imageKey: "interior/cardio-and-spin-zone",
    highlights: ["Heart-rate zone intervals", "Lean mass preservation", "Weekly progress check-ins"],
  },
  {
    id: "cardio-training",
    index: "04",
    title: "Cardio Training",
    category: "Conditioning & Fat Loss",
    focusTag: "Aerobic Endurance",
    shortDescription:
      "Commercial treadmills, spin cycles, and cross-trainers dedicated to stamina, recovery, and heart health.",
    detailDescription:
      "A dedicated daylight cardio deck featuring commercial treadmills, upright spin bikes, and elliptical trainers for warmups, endurance blocks, and conditioning.",
    imageKey: "equipment/cardio-lineup",
    highlights: ["Commercial treadmill row", "Infinity spin cycle bay", "Endurance conditioning"],
  },
  {
    id: "personal-training",
    index: "05",
    title: "Personal Training",
    category: "Coaching & Nutrition",
    focusTag: "1-on-1 Coaching",
    shortDescription:
      "Individualized assessment, custom session pacing, and direct trainer accountability tailored to your body.",
    detailDescription:
      "One-on-one coaching with Arokiya trainers who evaluate posture, movement baselines, and daily schedules to build an adaptable personal training roadmap.",
    imageKey: "founder/abdul-rahim-portrait",
    highlights: ["1-on-1 floor attention", "Custom workout pacing", "Technique correction"],
  },
  {
    id: "group-fitness",
    index: "06",
    title: "Group Fitness",
    category: "Conditioning & Fat Loss",
    focusTag: "Community Energy",
    shortDescription:
      "High-accountability morning and evening group sessions that keep intensity and consistency high.",
    detailDescription:
      "Scheduled morning and evening batches bring members together in a focused, supportive unisex training atmosphere.",
    imageKey: "events/inauguration-team-dignitaries",
    highlights: ["Morning & evening batches", "Shared accountability", "Structured session pacing"],
  },
  {
    id: "resistance-training",
    index: "07",
    title: "Resistance Training",
    category: "Strength & Physique",
    focusTag: "Machine & Cable Precision",
    shortDescription:
      "Controlled resistance workouts targeting muscular balance, core stability, and everyday functional strength.",
    detailDescription:
      "Ideal for beginners building baseline joint resilience as well as experienced lifters refining weak points on multi-station cables and guided machines.",
    imageKey: "equipment/cable-pulldown-station",
    highlights: ["Multi-station cable towers", "Lat pulldown & row rigs", "Joint-friendly load curves"],
  },
  {
    id: "weight-management",
    index: "08",
    title: "Weight Management",
    category: "Conditioning & Fat Loss",
    focusTag: "Long-Term Composition",
    shortDescription:
      "Balanced strength and conditioning routines engineered for steady, sustainable body composition habits.",
    detailDescription:
      "Focused on realistic weekly routines that fit work and family commitments while steadily improving metabolic health and body composition.",
    imageKey: "interior/spartan-mural-walkway",
    highlights: ["Balanced weekly split", "Sustainable lifestyle pace", "Strength + cardio blend"],
  },
  {
    id: "diet-nutrition-guidance",
    index: "09",
    title: "Diet & Nutrition Guidance",
    category: "Coaching & Nutrition",
    focusTag: "Practical Fueling",
    shortDescription:
      "Practical everyday meal guidance aligned with your training output, recovery needs, and local food habits.",
    detailDescription:
      "Clear, sustainable nutrition habits built around accessible South Indian and everyday whole foods to support lean muscle gain or steady fat loss.",
    imageKey: "founder/abdul-rahim-crest",
    highlights: ["Goal-aligned meal structure", "Protein & recovery habits", "Practical everyday foods"],
  },
];
