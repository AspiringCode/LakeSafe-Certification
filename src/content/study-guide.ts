import { topicSlug } from "@/server/results";

export type StudyGuideTopic = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export type StudyGuideLevel = {
  slug: string;
  name: string;
  audience: string;
  topics: StudyGuideTopic[];
};

const topic = (
  title: string,
  summary: string,
  points: string[],
): StudyGuideTopic => ({ id: topicSlug(title), title, summary, points });

export const studyGuideLevels: StudyGuideLevel[] = [
  {
    slug: "shoreline",
    name: "Shoreline - Level 1",
    audience: "Students building core awareness with an educator.",
    topics: [
      topic("Life jackets", "Know when to wear one and how a good fit feels.", [
        "Wear a properly fitted jacket near open water, docks, and boats.",
        "A jacket should be snug, buckled, and matched to the wearer.",
        "Loaner stations exist so families can choose the right size before water time.",
      ]),
      topic("Buddy system", "Stay paired and visible around water.", [
        "A buddy helps notice changes and call for adult help quickly.",
        "Tell an adult before moving to a different part of the shoreline.",
        "Do not rely on one child to supervise another child.",
      ]),
      topic("Water watcher", "One adult watches the water without distractions.", [
        "The watcher keeps eyes up and phone away during the assigned turn.",
        "Watcher handoffs should be clear, spoken, and direct.",
        "A watcher is extra attention, not a substitute for barriers or rules.",
      ]),
      topic("Recognizing trouble", "Notice quiet warning signs and get adult help.", [
        "Someone may be in trouble without yelling or waving.",
        "Call an adult quickly if a person disappears, struggles, or cannot move normally.",
        "Keep pointing toward the person so adults can locate them.",
      ]),
      topic("Signs and symbols", "Use posted symbols before entering a water area.", [
        "Symbols help people understand hazards even when languages differ.",
        "Read depth, swim-area, and jacket-station signs before water time.",
        "If a sign is unclear, ask an adult before continuing.",
      ]),
    ],
  },
  {
    slug: "swimmer",
    name: "Swimmer - Level 2",
    audience: "Middle-school learners practicing hazard judgment.",
    topics: [
      topic("Hazard recognition", "Identify conditions that change risk quickly.", [
        "Cold water can affect breathing and movement even on warm days.",
        "Murky water can hide depth changes, rocks, branches, and drop-offs.",
        "Boat traffic, wind, and fatigue can change a familiar area.",
      ]),
      topic("Helping from shore", "Call first and use nearby equipment from land.", [
        "Call 911 and get adults involved immediately when someone is missing or struggling.",
        "Use a throw bag, ring, or long object from a stable place when trained adults direct it.",
        "Entering the water can create a second emergency.",
      ]),
      topic("Missing person response", "Preserve location information while help is called.", [
        "Keep sight of the last known location and point continuously.",
        "Send someone specific to call 911 and meet arriving help.",
        "Share landmarks, clothing color, and timing details.",
      ]),
      topic("Substance-free recreation", "Risk decisions start before anyone enters the water.", [
        "Alcohol and drugs can slow judgment, balance, and reaction time.",
        "Choose a sober adult watcher before water activities begin.",
        "Transportation, group plans, and supervision should be settled before arrival.",
      ]),
      topic("Cold-water basics", "Cold water changes the time window for safe decisions.", [
        "Unexpected cold can cause gasping and panic.",
        "Wet clothing and wind can continue cooling someone after they leave the water.",
        "Use dry clothing, warmth, and medical help when symptoms persist.",
      ]),
      topic("CPR and AED awareness", "Know where formal training belongs.", [
        "This platform does not teach CPR or AED procedures.",
        "Use recognized training for hands-on emergency skills.",
        "Start with the American Red Cross course linked on this page.",
      ]),
    ],
  },
];
