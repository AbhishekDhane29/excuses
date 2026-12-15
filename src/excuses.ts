// Hand-written. No AI, no API, no network. Every excuse is a lie, written like a text.

export interface Tier {
  id: number;
  label: string;
  mood: string;
  believability: number;
  verdict: string;
  excuses: string[];
}

export const TIERS: Tier[] = [
  {
    id: 0,
    label: "2 min",
    mood: "Barely late",
    believability: 97,
    verdict: "Totally plausible",
    excuses: [
      "elevator stopped on literally every floor",
      "left my keys on the counter and had to go back up. 4 flights",
      "just gotta find my other shoe",
      "stuck behind a guy walking his dog at like 0.5 mph",
      "the light at main took forever",
      "had to go back for my charger",
      "parked and then realized i parked in the wrong lot 😭",
      "walked out without my wallet. classic me",
      "parking garage is full so im circling",
      "my phone was at 1% so i had to plug it in real quick",
      "got to the door and my coat was still on the couch",
      "the guy in front of me at the coffee place ordered like 6 drinks",
      "i hit snooze once. once",
    ],
  },
  {
    id: 1,
    label: "5 min",
    mood: "Fashionably late",
    believability: 88,
    verdict: "Pretty believable",
    excuses: [
      "traffic. well. also i left late",
      "alarm went off. i heard it. i chose not to",
      "train is just sitting between stations rn",
      "went back for a second charger. tbh i didnt need it",
      "walked in the wrong direction for like 4 mins before i checked maps",
      "the bus driver just skipped my stop",
      "spilled coffee on my shirt so now im in a different shirt",
      "my bike chain fell off again",
      "phone started updating at 99% and i panicked",
      "got stuck talking to my neighbor about his hedges",
      "im like 5 mins away. ok 10",
      "uber driver took a weird way. he said its faster. its not",
      "parked a block away so i didnt have to pay and now i regret it",
    ],
  },
  {
    id: 2,
    label: "15 min",
    mood: "Getting suspicious",
    believability: 71,
    verdict: "Eyebrow raised",
    excuses: [
      "got lost in the parking garage. been on level 3 for 10 mins",
      "my uber driver stopped for gas and a sandwich. i didnt get a say",
      "locked myself out. phone is inside. standing here like an idiot",
      "got on the wrong train and didnt notice til like 6 stops later 😭",
      "theres a light on in my car i dont recognize. just kept driving and now its beeping",
      "theres a drawbridge. i didnt know i live near a drawbridge",
      "ran into someone from high school and could not leave. we talked about nothing for 10 mins",
      "gps rerouted me through what i can only describe as a farmers market",
      "went back for my keys, then my wallet, then my keys again",
      "self checkout needs an attendant and theres no attendant. been here 8 mins",
      "had to pee so bad i stopped at a gas station and now theres a line 🫣",
      "i set my alarm for pm not am. just found out",
      "street got blocked off for something. a parade? a marathon? idk",
    ],
  },
  {
    id: 3,
    label: "30 min",
    mood: "Now it's weird",
    believability: 52,
    verdict: "Sketchy",
    excuses: [
      "took the wrong bus and now im in an industrial park. theres no one here. its so quiet",
      "my cat sat on me and i couldnt move her. i tried. she knew",
      "sat down to put my shoes on and fell asleep for like 20 mins. no excuse tbh",
      "got boxed in by a food truck thing. cant leave til they move",
      "my landlord was in the hallway and wanted to talk about the trash. for 25 mins",
      "my phone said 7:30 but my laptop said 8:05. one of them is lying",
      "someone parked behind me and ive been calling the number on their dash for 20 mins",
      "my ride cancelled twice and the third one is a guy who doesnt know where hes going",
      "ordered food to eat on the way and it got delivered to my old address",
      "elevator in my building is broken and i live on 9",
      "sat down for one second and watched an entire youtube video about bridges",
      "got on the highway going the wrong way. no exits for 11 miles",
      "the gate wont open and the garage guy is on lunch",
    ],
  },
  {
    id: 4,
    label: "1 hr",
    mood: "Nobody's buying it",
    believability: 35,
    verdict: "Nobody's buying it",
    excuses: [
      "was fully ready and then my boss called. we talked about nothing for 40 mins and i cant get off the phone",
      "my car got towed. i parked in a spot that was literally labeled. i read it. i didnt believe it",
      "accident on the freeway. been sitting for 50 mins. i have to pee",
      "fell asleep with my phone in my hand and woke up an hour later. im not even mad",
      "my uber took me to the wrong address and its 25 mins from where i need to be 😭",
      "went to an estate sale for 5 mins and now i own a lamp",
      "my sister called to cry about a guy for like an hour and i couldnt say i had to go",
      "there was a cow in the road. an actual cow. we all just waited",
      "my little cousin hid my keys. we found them in the dishwasher",
      "power went out so my garage door wont open. my car is trapped. im in my kitchen",
      "got on the express train by accident and it doesnt stop for 40 mins",
      "went to the wrong building. i work here. ive worked here 2 years",
      "got pulled over for like 5 mins and then he just wanted to talk",
    ],
  },
  {
    id: 5,
    label: "2 hrs",
    mood: "Completely unhinged",
    believability: 19,
    verdict: "Pure fiction",
    excuses: [
      "my uber driver and i bonded and he wont drop me off until i hear the whole story of his second marriage", // viral
      "i said i was 5 mins away at 6. its 8. at this point im just committed to the bit", // viral
      "the dentist said this wont take long at 9. its 11:15. my mouth is numb and so is my sense of time", // viral
      "my car wouldnt start so i got a guy from my building to jump it. then his car wouldnt start. were both in the parking lot",
      "took a nap on the couch. 2 hrs. im aware this is not a reason",
      "im on hold with my bank. been on hold for 1 hr 50 mins. i cant hang up now",
      "flat tire in a place with no cell service. walked 2 miles",
      "my friend asked me to help her move one thing. its been 2 hrs. im holding a couch",
      "my roommate locked the deadbolt from the inside and went to bed",
      "my phone died, no charger, had to go to a store to buy one, they dont have my kind",
      "got in an argument with the pharmacy and im not leaving without my prescription",
      "went to the wrong city. tbh not sure how",
      "gps told me to turn into a lake. i didnt. but it took a while to figure out",
    ],
  },
  {
    id: 6,
    label: "Next day",
    mood: "Time is a suggestion",
    believability: 6,
    verdict: "Fiction, at best",
    excuses: [
      "my alarm is set for tomorrow so as far as i know im not late yet", // viral
      "i fell asleep on the couch at 6pm and woke up at 6pm. the next day. i have no notes", // viral
      "my phone was on do not disturb and i took it personally. so nobody disturbed me for 14 hrs", // viral
      "i got the day wrong. thought it was saturday. went to the gym and everything",
      "was waiting for you to text me first tbh",
      "i got food poisoning from the thing i said was fine. i said it was fine",
      "i slept through it all. my cat didnt wake me. i trusted her",
      "i thought we said next week. i literally put it in my calendar. for next week",
      "my battery died at 2am and everything after that is a blur",
      "i genuinely forgot. was gonna say traffic but its been a day so that wont work",
      "my laptop updated for 9 hrs. 9. i watched it",
      "went to the airport to pick up my mom. her flight got delayed to today",
      "wifi and phone went out and i didnt know what day it was til i went to the store",
    ],
  },
  {
    id: 7,
    label: "Not coming at all",
    mood: "Left the chat",
    believability: 0,
    verdict: "Not even close",
    excuses: [
      "just gonna say i got called for jury duty. indefinitely", // viral
      "my landlord said i have to be home for a pest inspection sometime between 8am and 8pm. so no", // viral
      "im not coming. my cat looked at me and i knew", // viral
      "cant make it. i got in the shower and my body said no",
      "i got dressed and then i looked at the couch. thats the whole story",
      "my social battery is at 2% and i took it to 0 getting this text out. sorry 😭",
      "ngl i dont wanna. but also my stomach hurts. both are true",
      "my car wont start and i dont have the energy to jump it tbh",
      "its raining. not even a lot. but i just cant",
      "just gonna say i have a fever. im not gonna check",
      "i told my mom i had plans and she said with who and i dont have an answer so im staying home",
      "fell asleep with my shoes on. woke up and its dark. so, sorry",
      "something came up. the something is my bed",
    ],
  },
];

export type ContextId = "any" | "work" | "date" | "friends" | "class";

export const CONTEXTS: { id: ContextId; label: string; emoji: string }[] = [
  { id: "any", label: "Anyone", emoji: "🌍" },
  { id: "work", label: "Work", emoji: "💼" },
  { id: "date", label: "Date", emoji: "💘" },
  { id: "friends", label: "Friends", emoji: "🍕" },
  { id: "class", label: "Class", emoji: "🎓" },
];

// Wrapper lines that tweak the wording per audience. Everything is lowercase on purpose.
const WRAP: Record<Exclude<ContextId, "any">, { open: string[]; soon: string[]; late: string[]; gone: string[] }> = {
  work: {
    open: ["hey running a bit behind,", "hey sorry quick heads up,", "hi sorry,", "morning. running late,", "hey so"],
    soon: ["be there in 10", "should be in soon", "start without me", "be there in a few"],
    late: ["can you cover the start of the meeting?", "will make up the time, sorry", "tell them im on my way pls", "ill jump on as soon as im in"],
    gone: ["wont make it in today, sorry", "gonna have to take the day. ill make it up", "gonna log off for today. sorry", "can we move it to tmrw?"],
  },
  date: {
    open: ["ok dont be mad,", "ok so", "babe i swear", "ok before you say anything,", "hey so"],
    soon: ["order me a drink", "almost there", "save me a seat", "be there in 5"],
    late: ["im so sorry. dinner is on me", "please dont leave", "i look really good tho", "i promise im coming"],
    gone: ["can we reschedule? ill make it up to you", "rain check? im so sorry", "i know i suck. can i make it up to you", "ill make it up i promise"],
  },
  friends: {
    open: ["guys", "ok so", "bro", "dont start without me.", "lol so"],
    soon: ["order for me", "save me a fry", "10 mins max", "be there in a sec"],
    late: ["start without me", "get me a drink", "ill buy the first round. maybe", "dont wait for me"],
    gone: ["cant make it. have fun", "im out. send pics", "next time. for real", "have fun without me lol, sorry"],
  },
  class: {
    open: ["hi professor sorry,", "hi sorry,", "hey sorry im late,", "professor i can explain,", "sorry sorry sorry,"],
    soon: ["please dont lock the door", "ill sit in the back", "be there in 5"],
    late: ["can i get the notes from someone?", "ill email you after class", "can you mark me present? i did show up eventually"],
    gone: ["i wont make it today. can i get the notes?", "sorry, ill catch up on the reading", "cant make it to class today. ill email the assignment"],
  },
};

export function applyContext(base: string, ctx: ContextId, tier: number, seed: number): string {
  if (ctx === "any") return base;
  const w = WRAP[ctx];
  const pick = (arr: string[], n: number) => arr[Math.abs(n) % arr.length];
  const closers = tier <= 3 ? w.soon : tier === 7 ? w.gone : w.late;
  const open = pick(w.open, seed);
  const close = pick(closers, seed >> 2);
  const core = base.replace(/\.$/, "");
  // Joins like a text: no trailing period before a question mark or emoji.
  const sep = /[?!)]$|[^\x00-\x7F]$/.test(core) ? " " : ". ";
  return open + " " + core + sep + close;
}
