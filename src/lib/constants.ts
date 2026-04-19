export const HELPLINES = [
  {
    name: "Tele-MANAS",
    number: "14416",
    altNumber: "1-800-891-4416",
    description:
      "Government of India's 24x7 mental-health helpline. Free, multilingual, run by NIMHANS.",
    href: "tel:14416",
    chip: "24×7 • Free • Govt. of India",
  },
  {
    name: "iCall",
    number: "+91-9152987821",
    description:
      "TISS-run psychosocial helpline. Mon–Sat, 8am–10pm. English, Hindi, Marathi.",
    href: "tel:+919152987821",
    chip: "TISS • Mon–Sat 8am–10pm",
  },
  {
    name: "Vandrevala Foundation",
    number: "1860-2662-345",
    description:
      "24x7 free mental-health helpline operated by trained counsellors.",
    href: "tel:18602662345",
    chip: "24×7 • Free",
  },
];

export const RED_FLAG_PHRASES = [
  "khatam kar dunga",
  "mar jaunga",
  "marna chahta",
  "marne ka mann",
  "end it all",
  "kill myself",
  "suicide",
  "khudkushi",
  "jeena nahi chahta",
  "i don't want to live",
  "i dont want to live",
  "want to die",
  "no point in living",
  "harm myself",
  "khud ko",
  "chod dunga sab",
];

export const AMBER_PHRASES = [
  "akela",
  "alone",
  "ghar yaad",
  "homesick",
  "exhausted",
  "thak gaya",
  "thak gayi",
  "bahut tension",
  "neend nahi",
  "can't sleep",
  "cant sleep",
  "ro raha",
  "ro rahi",
  "give up",
  "haar maan",
  "useless",
  "bekaar hoon",
  "fail ho jaunga",
  "kuch samajh nahi",
];

export const STRESSOR_LEXICON: Record<string, string[]> = {
  family_pressure: ["ghar", "papa", "mummy", "parents", "rishtedaar", "ghar pe kya bolunga", "log kya kahenge"],
  sleep_deprivation: ["so gaya", "neend nahi", "no sleep", "raat bhar", "all-nighter", "thak gaya", "thak gayi"],
  comparison: ["topper", "rank", "ai r", "air", "mera dost", "everyone else", "sab log", "instagram", "linkedin"],
  hostel_isolation: ["hostel", "akela", "alone", "ghar yaad", "homesick", "kota", "pg "],
  exam_anxiety: ["jee", "neet", "upsc", "boards", "mock", "test", "exam", "paper", "syllabus"],
  performance: ["480", "marks", "score", "rank", "percentile", "fail", "kam aaya"],
};

export type Stressor = keyof typeof STRESSOR_LEXICON;

export const STRESSOR_LABELS: Record<Stressor, string> = {
  family_pressure: "Family pressure",
  sleep_deprivation: "Sleep deprivation",
  comparison: "Comparison culture",
  hostel_isolation: "Hostel isolation",
  exam_anxiety: "Exam anxiety",
  performance: "Performance hit",
};

export const PHQ2_KEYWORDS = ["udaas", "low feel", "feeling down", "no interest", "kuch achha nahi", "mood off", "depressed", "hopeless"];
export const GAD2_KEYWORDS = ["tension", "anxious", "ghabra", "darr", "overthink", "soch soch ke", "worry", "panic"];

export const MICRO_INTERVENTIONS = [
  {
    id: "478-breathing",
    title: "4-7-8 Pranayama",
    duration: "4 min",
    body: "Saans le – 4 sec, hold – 7 sec, chhod – 8 sec. 4 cycles.",
    tag: "breathing",
  },
  {
    id: "parent-script",
    title: "Parent talk script (Hinglish)",
    duration: "1 min read",
    body: "A respectful Hindi message you can forward to your parents about needing a reset day.",
    tag: "family",
  },
  {
    id: "comparison-reframe",
    title: "Selection-bias reframe",
    duration: "30 sec",
    body: "Sirf toppers post karte hain. Tera feed AIR-1 nahi hai, woh survivorship bias hai.",
    tag: "comparison",
  },
  {
    id: "20-min-revision",
    title: "20-min Pomodoro plan",
    duration: "20 min",
    body: "Ek concept, ek NCERT example, ek practice question. Bas. No multitasking.",
    tag: "study",
  },
];

export const SAMPLE_JOURNAL_PROMPTS = [
  "yaar aaj mock mein 480 aaya, ghar pe kya bolunga, sab so gaya hoon study karte karte",
  "physics ka rotation chapter 3rd time padh raha hoon, kuch nahi chad raha, dil baith gaya hai",
  "mummy ne aaj fir taunt maara cousin ke marks ka, mann nahi lag raha",
  "sab insta pe AIR le rahe hain, mai yahan PG mein akele baitha hoon",
];
