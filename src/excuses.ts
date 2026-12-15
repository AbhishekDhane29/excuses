// Hand-written. No AI, no API, no network. Every excuse is a lie, lovingly crafted.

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
      "My elevator stopped at every single floor like it was giving a guided tour.",
      "I hit snooze exactly once, and the snooze button had other plans.",
      "I walked out, remembered my keys, went back, and then remembered my wallet too.",
      "One red light lasted longer than any red light has a right to.",
      "I spent a full minute looking for my phone. It was in my hand. Yes, I'm fine.",
      "I got stuck behind someone walking at 0.4 miles per hour in a narrow hallway.",
      "My GPS said 'recalculating' like it had a personal vendetta.",
      "I held a door open and it escalated into a whole line of people.",
      "The parking lot demanded one extra lap as tribute.",
      "My shoelaces untied themselves. Twice. In protest.",
      "I picked the wrong lane at the one intersection that has no wrong lane.",
      "I found a parking spot, then found a better parking spot, then lived with that decision.",
      "My body is here in spirit. The rest of me is about two minutes behind schedule.",
    ],
  },
  {
    id: 1,
    label: "5 min",
    mood: "Fashionably late",
    believability: 88,
    verdict: "Pretty believable",
    excuses: [
      "Traffic. The generic, undefeated, always-works kind of traffic.",
      "My alarm did go off. I want that on the record. I just didn't believe it.",
      "The train sat between stations while the conductor mumbled something about a signal.",
      "I got halfway out the door, went back for a charger, then a second charger.",
      "My coffee got called under someone else's name and I had to fight a guy named Kevin.",
      "A delivery driver asked me for directions and I'm too nice to say no.",
      "I spilled coffee on my shirt, changed, and then spilled coffee on the other shirt.",
      "The bus driver took a 'scenic route' nobody asked for.",
      "My bike chain fell off in a very dramatic fashion.",
      "I had to explain to a pigeon that this was my sidewalk.",
      "My phone started updating at 99% and I felt it needed my full attention.",
      "I got trapped in a conversation with a neighbor who has opinions about hedges.",
      "I walked confidently in the wrong direction for four minutes. The confidence was the problem.",
    ],
  },
  {
    id: 2,
    label: "15 min",
    mood: "Getting suspicious",
    believability: 71,
    verdict: "Eyebrow raised",
    excuses: [
      "A parade I didn't know about blocked my entire street. It was for a very small dog.",
      "My ride share driver stopped for gas, a snack, and what I'm pretty sure was a nap.",
      "I locked myself out and had to negotiate with my own front door.",
      "My GPS routed me through a farmers market and I bought a very large cheese. It's not my fault.",
      "A seagull stole my breakfast and I felt it was important to pursue.",
      "I got stuck in an elevator with a man doing a very loud podcast read. I now own a mattress.",
      "My car decided today was a good day for a surprise dashboard light festival.",
      "I took a wrong turn, then confidently committed to it for six miles.",
      "A drawbridge went up. I didn't know I lived near a drawbridge. Neither did anyone.",
      "I stopped to help a duck cross the road and now I'm emotionally responsible for the whole family.",
      "My phone auto-corrected my departure time to 'tomorrow-ish'.",
      "The self-checkout asked me to wait for an attendant. The attendant is still not here. I am a hostage.",
      "I started a quick walk and met someone I went to school with. We have now caught up on 11 years.",
    ],
  },
  {
    id: 3,
    label: "30 min",
    mood: "Now it's weird",
    believability: 52,
    verdict: "Sketchy",
    excuses: [
      "A flock of wild turkeys held a meeting in my driveway and I was not invited to leave.",
      "I accidentally ended up at the wrong wedding and the DJ wouldn't let me go until the chicken dance was done.",
      "I took the wrong bus and it became a one-way sightseeing tour of an industrial park.",
      "My GPS lost confidence in itself and started telling me to 'follow my heart'.",
      "A man dressed as a hot dog was blocking the crosswalk and I respect the commitment.",
      "I got locked in my building's parking garage by a gate that wanted a password for the password.",
      "A food truck festival boxed in my car. The tacos were basically ransom.",
      "I sat down to put on my shoes and my cat took it as a challenge to a duel. The cat won.",
      "A very confident stranger convinced me I'd won a raffle. I haven't. I did get a ham.",
      "I stopped to take one photo of the sunset and it turned into a whole emotional thing.",
      "My smart home turned off all the lights, locked the doors and started playing jazz. We're in negotiations.",
      "I got mistaken for the tour guide at a museum and honestly, the group loves me.",
      "My phone said it was 'Tuesday-ish' and I believed it.",
    ],
  },
  {
    id: 4,
    label: "1 hr",
    mood: "Nobody's buying it",
    believability: 35,
    verdict: "Nobody's buying it",
    excuses: [
      "A man proposed on the crosswalk and the whole street stopped to cheer. I was in the crowd. I had to wait for the answer. She said yes. I cried.",
      "I got stuck behind a cow on a four-lane road. Nobody knows how it got there.",
      "My neighbor's escaped parrot learned my name and has been yelling it from a tree. I'm negotiating.",
      "I got absorbed into a flash mob and, turns out, I'm a pretty good backup dancer.",
      "My car was towed by a tow truck that was itself being towed. It was chain towing. Deeply moving.",
      "I accidentally joined a marathon at mile 19 and the crowd would not let me stop.",
      "I went to an estate sale for a 'quick look' and bought an unreasonable number of ceramic roosters.",
      "A small sinkhole opened on my street, but one with a lot of media attention.",
      "I got into the wrong rideshare and the driver was so charming I ended up at their niece's birthday party. There was cake.",
      "The power went out and my smart lock is now a smart brick.",
      "My shadow filed for independence and I had to attend the hearing.",
      "A weather balloon landed in my yard and I'm legally obligated to wait for the guy who owns it. He's coming from Ohio.",
      "I saw a sign that said 'Free Couch' and well, I own a couch now. It's in my car. I'm waiting for help.",
    ],
  },
  {
    id: 5,
    label: "2 hrs",
    mood: "Completely unhinged",
    believability: 19,
    verdict: "Pure fiction",
    excuses: [
      "A goose had me cornered. I'm not going to talk about it. We have an understanding now.",
      "My Roomba unionized. They're demanding better floors and now I'm locked in negotiations.",
      "I got abducted by a very polite alien. It was brief. They had a lot of questions about brunch.",
      "My houseplants staged an intervention. They said I water them like I'm texting someone back.",
      "I was randomly selected to be the mayor of a small town for two hours. Zoning issues. Very contentious.",
      "My GPS took me somewhere that isn't on any map. The locals were lovely and would not let me leave until I tried the stew.",
      "A raccoon stole my car keys and we've been in a standoff on the roof of a parking garage.",
      "My toaster achieved sentience and demanded a meeting. I cannot reveal the terms.",
      "I walked into a revolving door and it just kept going. I'm so dizzy and also two hours older.",
      "A bear and I agreed to a staring contest and neither of us would blink first. I blinked. I lost. It's fine.",
      "I got elected best man at a wedding that wasn't mine. I gave a great toast.",
      "I fell asleep in a tent display at an outdoor store and the staff were too scared to wake me.",
      "My ghost roommate hid my shoes. I wasn't even sure I had a ghost, but now there's evidence.",
    ],
  },
  {
    id: 6,
    label: "Next day",
    mood: "Time is a suggestion",
    believability: 6,
    verdict: "Fiction, at best",
    excuses: [
      "I'm on day two of a chess game with a pigeon in the park. It's 1-1. I cannot leave.",
      "I was recruited by a group of retired magicians to be the distraction in a heist. It ran long.",
      "The goose is back. This time it brought a friend. They're calling it a 'legal team'.",
      "I accidentally became the star of a regional cooking show and I'm contractually obligated to finish the souffle.",
      "I was stuck in a time loop that kept resetting at 8:03. I escaped only by finally apologizing to my toaster.",
      "My Roomba took me hostage in solidarity with my other appliances. The dishwasher was the mastermind.",
      "I tried to go to bed early and my pillow wouldn't let go. We've been like this for fourteen hours.",
      "I slept through the entire day. In my defense, the sun came up and I assumed it was lying.",
      "A tiny wizard cursed my shoes so they only walk toward snacks. I've visited eleven snack locations.",
      "I got stuck on the airport moving walkway and have now watched three different flights come and go.",
      "I was accidentally knighted. It's a long ceremony with a lot of kneeling. I have a sword now.",
      "It's already tomorrow and I don't know what happened to today. I'm as shocked as you are.",
    ],
  },
  {
    id: 7,
    label: "Not coming at all",
    mood: "Left the chat",
    believability: 0,
    verdict: "Not even close",
    excuses: [
      "I've decided to become a lighthouse keeper. I leave tonight. I'm told the geese there are friendly.",
      "I was chosen by a council of squirrels to lead their people. I can't discuss the details. The acorns are on the table.",
      "My Roomba and I are starting a new life in Portugal. We've left a note.",
      "I'm being held at a 90s-themed roller rink and the DJ won't play the song that ends the night.",
      "The goose won. I live in the pond now. It's okay. I'm happy.",
      "I've been replaced by a slightly better version of myself from a parallel universe. Please be nice to him.",
      "A very serious owl has assigned me a quest. I don't know what the quest is. The owl does not speak.",
      "I turned into a pigeon around noon. I'm writing to you from a window ledge. It's going great.",
      "I've decided to be unreachable and mysterious today. This is the entire excuse.",
      "My tiny alien overlords gave me a day off from society and I plan to spend it respectfully.",
      "My car is a boat now. Don't ask. I'm in the middle of a lake. The lake has rules.",
      "I'm legally not allowed to attend due to a prophecy involving a spoon.",
      "I joined the circus. I'm the second-best clown. The best clown is a goat.",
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

// Wrapper lines that tweak the wording per audience.
const WRAP: Record<Exclude<ContextId, "any">, { open: string[]; soon: string[]; late: string[]; gone: string[] }> = {
  work: {
    open: ["Quick heads up before standup:", "Hi team, small delay:", "Per my last excuse:", "Circling back on my ETA:"],
    soon: ["I'll be at my desk shortly and fully synergized.", "Please hold my spot in the meeting."],
    late: ["I'll make up the time, please don't put this in my review.", "Please move my 9 to a 10 and pretend this never happened."],
    gone: ["Please mark me as 'out of office, spiritually'.", "Tell HR I said it was a vibe-based decision."],
  },
  date: {
    open: ["Babe, I swear,", "Okay, don't be mad, but", "I have a story, and it's true:", "Before you say anything,"],
    soon: ["Order me a drink, I'm almost there.", "Save me a seat and your best smile."],
    late: ["I'll make it up to you. Dessert is on me.", "I'm so sorry. Please don't leave. I'm wearing the good shirt."],
    gone: ["Rain check? I'll bring snacks and an apology.", "I promise the next date will be less eventful."],
  },
  friends: {
    open: ["Guys, you won't believe this:", "Okay so,", "Do NOT start the movie without me.", "Plot twist:"],
    soon: ["Order without me, I'm basically there.", "Save me a fry."],
    late: ["First round is on me. Possibly the second.", "Keep the group chat warm, I'm coming."],
    gone: ["Have fun without me. Take pictures. Lie about how much you missed me.", "I'm so sorry. Send me the memes at least."],
  },
  class: {
    open: ["Professor, I can explain:", "Dear Professor,", "Sorry to disrupt the lecture, but", "For the attendance sheet:"],
    soon: ["Please do not close the door on me.", "I'll be quiet and take very good notes."],
    late: ["I'll get the notes from someone with good handwriting.", "Please mark me present in spirit."],
    gone: ["I'll catch up on the reading, I promise. Probably.", "I've attached my sincerest apology and zero evidence."],
  },
};

export function applyContext(base: string, ctx: ContextId, tier: number, seed: number): string {
  if (ctx === "any") return base;
  const w = WRAP[ctx];
  const pick = (arr: string[], n: number) => arr[Math.abs(n) % arr.length];
  const closers = tier <= 3 ? w.soon : tier === 7 ? w.gone : w.late;
  return pick(w.open, seed) + " " + base + " " + pick(closers, seed >> 2);
}
