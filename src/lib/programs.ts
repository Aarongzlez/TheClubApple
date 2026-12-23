import type { StaticImageData } from "next/image";
import fitstudio from "../../public/images/fitstudio.jpg";
import kettlebell from "../../public/images/kettlebell.jpg";
import massage from "../../public/images/massage.jpg";
import personal from "../../public/images/personal-training.jpg";
import reformer from "../../public/images/reformer.jpg";
import seniors from "../../public/images/seniors.jpg";
import taekwondo from "../../public/images/taekwondo.jpg";
import boxing from "../../public/images/trainer-boxing.jpg";
import xpress from "../../public/images/xpress.jpg";

export type Program = {
  slug: string;
  name: string;
  /** One line for the comparison list on /training. */
  short: string;
  format: string;
  lead: string;
  image?: { src: StaticImageData; alt: string; position?: string };
  facts: readonly (readonly [label: string, value: string])[];
  about: readonly string[];
  /** Listed under /training. The rest are reached from other pages. */
  training: boolean;
};

export const programs: readonly Program[] = [
  {
    slug: "personal-training",
    name: "Personal training",
    short: "One trainer, one plan, your goal.",
    format: "1 to 1",
    lead: "One trainer, one plan, and somebody who notices when you skip.",
    image: { src: personal, alt: "A trainer coaching a member through a floor exercise" },
    facts: [
      ["Format", "One to one, or groups of 2 or 3"],
      ["Good for", "First-timers, athletes, training around a condition"],
      ["New members", "Two introductory sessions to choose from"],
    ],
    about: [
      "Tell us what you want to do and what gets in the way. Your trainer builds the plan around both, then adjusts it as you go.",
      "New to the machines? This is the quickest way to learn which ones you need and which ones you can walk past.",
    ],
    training: true,
  },
  {
    slug: "xpress-training",
    name: "XPress",
    short: "Strength, intervals and mobility, fast.",
    format: "Group",
    lead: "Get in. Get fit. Get on with life.",
    image: { src: xpress, alt: "A small group lifting weights with a coach", position: "50% 30%" },
    facts: [
      ["Session", "30 or 40 minutes"],
      ["Schedule", "Four days a week"],
      ["Price", "Under $12 a session"],
    ],
    about: [
      "Strength, cardio intervals and flexibility in every session, plus nutrition guidance, led by the club's personal trainers.",
      "Your coach runs the clock. You just keep up.",
    ],
    training: true,
  },
  {
    slug: "fitstudio",
    name: "FitStudio",
    short: "Interval training against the wall.",
    format: "Group",
    lead: "A 30-minute interval workout, done on a wall.",
    image: { src: fitstudio, alt: "Members training on the vertical wall units", position: "60% 40%" },
    facts: [
      ["Session", "30 minutes"],
      ["Try it", "Two free classes, member or not"],
      ["Also here", "Meditative Stretch, with tai chi"],
    ],
    about: [
      "Functional interval training on vertical panels, coached by the club's trainers.",
      "A MYZONE chest strap shows your heart rate and effort live on the studio screen, so you know when to push.",
    ],
    training: true,
  },
  {
    slug: "pilates-barre-melt",
    name: "Pilates, Barre & MELT",
    short: "Control, core and recovery.",
    format: "Private or group",
    lead: "Small, precise movements that you will feel tomorrow.",
    image: { src: reformer, alt: "Two members on Pilates reformers", position: "50% 35%" },
    facts: [
      ["Format", "Private and small group"],
      ["Equipment", "Reformer, chair, mat, Cadillac"],
      ["Try it", "New clients: two free Pilates or Barre classes"],
    ],
    about: [
      "A private Mind & Body Studio with certified STOTT PILATES instructors.",
      "Barre mixes ballet and Pilates. MELT is a self-care method you can take home. Your first MELT class is free too.",
    ],
    training: true,
  },
  {
    slug: "womens-weight-loss",
    name: "WOW",
    short: "Eight weeks, women only.",
    format: "Small group",
    lead: "Women's Only Weight Loss. Eight weeks, one small group, one trainer.",
    image: { src: kettlebell, alt: "A woman holding a kettlebell at chest height", position: "50% 30%" },
    facts: [
      ["Length", "8 weeks, twice a week"],
      ["First 5 weeks", "Classroom and workouts"],
      ["Membership", "Not required"],
    ],
    about: [
      "For five weeks you split your time between the classroom (tracking, nutrition, habits you can keep) and training with a certified personal trainer. The last three weeks are all training.",
      "You get a MYZONE heart-rate monitor to track your effort.",
    ],
    training: true,
  },
  {
    slug: "rock-steady-boxing",
    name: "Rock Steady Boxing",
    short: "Non-contact boxing for Parkinson's.",
    format: "Group",
    lead: "Non-contact boxing for people living with Parkinson's.",
    image: { src: boxing, alt: "A member boxing with a coach holding pads", position: "60% 40%" },
    facts: [
      ["For", "Every stage of Parkinson's"],
      ["Contact", "None. Bags and pads only"],
      ["Try it", "Call to join a free class"],
    ],
    about: [
      "Part of a nationwide program. Certified coaches work on balance, coordination, range of motion and strength, and change the routine as you go.",
      "Check with your doctor before you start.",
    ],
    training: true,
  },
  {
    slug: "taekwondo",
    name: "Taekwondo",
    short: "White belt to black belt, all ages.",
    format: "Group",
    lead: "White belt to black belt, from age 4 to grown-up.",
    image: { src: taekwondo, alt: "Students sparring in the taekwondo studio", position: "50% 60%" },
    facts: [
      ["Tuesday & Friday", "4:45 and 5:45 PM"],
      ["Thursday", "4:30 and 5:30 PM"],
      ["Saturday", "10:30 AM (ages 4 to 6), 11:30 AM (all ages)"],
    ],
    about: [
      "Kim's Taekwondo teaches a traditional martial art at your own pace: kicks, forms, self-defense and sparring.",
      "Members can try it for two weeks, free. Private lessons and family discounts are available.",
    ],
    training: true,
  },
  {
    slug: "tai-chi-qigong",
    name: "Tai Chi & Qigong",
    short: "Slow on purpose.",
    format: "Group",
    lead: "Slow on purpose.",
    facts: [
      ["Pace", "Slow, continuous movement"],
      ["Bring", "Loose clothes you can move in"],
      ["Experience", "None needed"],
    ],
    about: [
      "Tai chi links a long series of movements. Qigong works on one at a time. Both train breathing, balance and attention.",
      "Your instructor will adapt a movement if you have an injury.",
    ],
    training: true,
  },
  {
    slug: "senior-fitness",
    name: "Senior fitness",
    short: "Classes and coverage for 65 and over.",
    format: "Group",
    lead: "Strength, water and good company. Your health plan may cover it.",
    image: { src: seniors, alt: "Five members holding exercise balls in class", position: "50% 30%" },
    facts: [
      ["Health plans", "Silver&Fit and Renew Active"],
      ["Classes", "Zumba Gold, Joint Effort, water aerobics"],
      ["Walking", "Indoor track in the gymnasium"],
    ],
    about: [
      "Bring your fitness ID from Blue Cross (Silver&Fit) or UnitedHealthcare (Renew Active) and we will set you up at the desk.",
      "The therapy pool is kept at 93 degrees, which is a good reason to visit on its own.",
    ],
    training: false,
  },
  {
    slug: "massage",
    name: "Massage",
    short: "Swedish, deep tissue and sports.",
    format: "1 to 1",
    lead: "Thirty to ninety minutes of somebody else doing the work.",
    image: { src: massage, alt: "A massage therapist working with a client", position: "35% 40%" },
    facts: [
      ["Session", "30 to 90 minutes"],
      ["Styles", "Swedish, deep tissue, sports, trigger point"],
      ["Open to", "Members and non-members"],
    ],
    about: [
      "Licensed therapists shape each session around you: pain relief, recovery, or an hour of quiet.",
      "Call to book.",
    ],
    training: false,
  },
];
