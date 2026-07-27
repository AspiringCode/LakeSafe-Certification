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
  {
    slug: "open-water",
    name: "Open Water - Level 3",
    audience: "High-school examinees preparing for a scheduled testing window.",
    topics: [
      topic(
        "Response priority and bystander action",
        "Bystanders, not trained responders, carry out most real-world water response actions.",
        [
          "Follow the order Reach, Throw, Row, Go — entering the water yourself is the last resort, attempted only by a trained, strong swimmer.",
          "Stay low and lean back when reaching or throwing so the person in the water cannot pull you in.",
          "Call 911, or direct a specific bystander to, as part of the sequence rather than only after another response step fails.",
        ],
      ),
      topic(
        "Recognizing distress",
        "Real drowning looks quiet, not like the loud splashing shown on screen.",
        [
          "Watch for a quiet, upright body, head tilted back, mouth at the surface, and arms pressing down rather than waving.",
          "A drowning person usually cannot call out because breathing takes priority over speech.",
          "The Instinctive Drowning Response typically lasts only 20-60 seconds before the person submerges.",
        ],
      ),
      topic(
        "Cold-water physiology",
        "Cold water changes the body's response in ways warm-day appearances don't predict.",
        [
          "The 1-10-1 pattern: about 1 minute of cold shock, about 10 minutes of cold incapacitation, then roughly 1 hour before hypothermia sets in.",
          "The 1-10-1 timeline is a teaching approximation, not a guarantee; incapacitation can happen much faster in near-freezing water.",
          "Regional lakes can stay tens of degrees colder than the air above them well into summer, so warm air is not a reliable guide.",
        ],
      ),
      topic(
        "Lake hazards, thermocline and signage",
        "Lake conditions and posted signage carry information a swimmer needs before entering the water.",
        [
          "A thermocline is the narrow zone where temperature drops sharply with depth, and it can trigger cold shock in a confident swimmer.",
          "Lake stratification is usually most pronounced in late summer after weeks of sun and calm wind.",
          "Standardized signage uses color and shape conventions, such as blue for mandatory actions and red for prohibited activities, so it can be read without relying on text.",
        ],
      ),
      topic(
        "Prevention layers and WA life jacket law",
        "No single layer of protection replaces the others.",
        [
          "Supervision, swim skills, life jackets, and barriers or signage work together as layers of protection.",
          "Washington law requires a worn, USCG-approved life jacket for children 12 and under underway in a vessel under 19 feet, and for anyone on a personal watercraft or being towed, regardless of age.",
          "A life jacket that is only stored on board does not protect someone who cannot put it on after an unexpected fall into cold water.",
        ],
      ),
      topic(
        "Multi-agency emergency response",
        "Calling for help correctly is part of responding, not a step after the fact.",
        [
          "Call 911, or direct a specific bystander to, before or alongside any other action.",
          "While waiting for responders, remove the person from danger only if it is safe, confirm EMS has been called, and begin CPR if trained and needed.",
          "Giving a precise location helps route the right responder at a large, multi-agency park.",
        ],
      ),
      topic(
        "Drowning data interpretation",
        "Regional and national data point toward the highest-leverage prevention choices.",
        [
          "Drowning is the second-leading cause of unintentional injury death for children ages 5-14 in the U.S.",
          "A majority of preventable drowning deaths in King County in recent years involved drugs or alcohol.",
          "These figures point to supervision, sobriety around water, and life jacket use as the highest-leverage personal choices.",
        ],
      ),
    ],
  },
];
