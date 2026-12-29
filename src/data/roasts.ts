import type { Act } from "@/components/bhidu/Person";
import type { Phase, Weather } from "@/lib/sky";

export interface Roast {
  line: string;
  act: Act;
  /** Adds the Subscribe and Follow buttons */
  hasLinks?: boolean;
  /** A short reaction to an answer, without buttons */
  isBrief?: boolean;
}

/** Said on any page. To add a roast, add a line here. */
export const ROASTS: Roast[] = [
  { line: "Chai break hai. Tab tak tu ek video dekh.", act: "chai" },
  { line: "Teesri coffee hai. Bug abhi bhi wahin hai.", act: "coffee" },
  { line: "Time dekh! Itne mein ek short khatam ho jaata.", act: "watch" },
  { line: "Main code kar raha hoon. Tu bas scroll kar raha hai.", act: "code" },
  { line: "Banner mat dekh, video dekh!", act: "jump", hasLinks: true },
  { line: "Subscribe aur follow kar. Muft ka gyaan kab tak?", act: "wave", hasLinks: true },
  { line: "Itna scroll kiya. Itna code likhta toh senior ban jaata.", act: "faint" },
  { line: "50 tabs khule hain. Kaam ek mein bhi nahi.", act: "shock" },
  { line: "Localhost pe chalta hai? Toh client ko apna laptop de de.", act: "wave" },
  { line: "Commit message phir se \"final final 2\"?", act: "shock" },
  { line: "AI ne code likha, credit tune liya. Wah bhidu, wah.", act: "dance" },
  { line: "console.log se debug? Main sab dekh raha hoon.", act: "wave" },
  { line: "Tutorial 100 dekhe. Project kidhar hai?", act: "faint" },
  { line: "Bug nahi, feature hai? Yeh boss ko bol ke dikha.", act: "dance" },
  { line: "Friend ko bhi bhej. Akela kyun roast hoga?", act: "jump", hasLinks: true },
];

/** Said only on pages whose address starts with this */
export const PAGE_ROASTS: Record<string, Roast[]> = {
  "/docs": [
    { line: "Padh mat, khel. Yeh exam nahi hai.", act: "dance" },
    { line: "Options dekh ke hi pasina aa gaya?", act: "shock" },
  ],
  "/videos": [
    { line: "Thumbnail ginne aaya hai? Play daba!", act: "jump" },
    { line: "\"Kal dekhunga\" wala kal kab aayega?", act: "faint" },
  ],
  "/shorts": [{ line: "1 minute ka short bhi skip? Reels pe toh 3 ghante.", act: "faint" }],
  "/checklist": [{ line: "Tick lagane se API fast nahi hoti. Fix bhi kar.", act: "wave" }],
  "/series": [{ line: "Episode 1 dekh ke expert mat ban.", act: "shock" }],
  "/about": [{ line: "Mere baare mein padh liya? Ab subscribe kar.", act: "wave", hasLinks: true }],
};

export const WEATHER_ROASTS: Partial<Record<Weather, Roast>> = {
  rain: { line: "Baarish mein pakode kha, prod pe deploy mat kar.", act: "dance" },
  storm: { line: "Chhata ulta, server bhi ulta. Backup hai na?", act: "shock" },
  fog: { line: "Kohre mein bhi dikh raha hai, tune test nahi likhe.", act: "wave" },
  snow: { line: "Main jam gaya. Tera code toh pehle se jama hua hai.", act: "faint" },
  heat: { line: "Itni garmi mein teri API aur laptop, dono tap rahe hain.", act: "faint" },
  dust: { line: "Aandhi mein sab uda. Tera backup bhi?", act: "shock" },
  leaves: { line: "Patte gir gaye. Tera production kab girega?", act: "jump" },
  petals: { line: "Phool khil gaye. Tera pull request kab khulega?", act: "dance" },
};

export const PHASE_ROASTS: Partial<Record<Phase, Roast>> = {
  dawn: { line: "Subah subah code? Pehle chai, phir compile.", act: "wave" },
  dusk: { line: "Shaam ko deploy? Weekend ko bye bol de.", act: "shock" },
  night: { line: "Itni raat ko code? Soja, bug subah bhi milega.", act: "faint" },
};

export const RIGHT_LINES = [
  "Sahi pakde hain! Chai meri taraf se.",
  "Oho! Senior material.",
  "Ekdum sahi. Ab yeh interview mein bhi bol dena.",
];

export const WRONG_LINES = [
  "Arre bhidu! Yeh interview mein mat bolna.",
  "Isi liye prod raat ko girta hai.",
  "Galat. Par confidence senior wala hai.",
];
