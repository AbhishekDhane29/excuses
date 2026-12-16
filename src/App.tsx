import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { applyContext, CONTEXTS, TIERS, type ContextId } from "./excuses";

const EMOJI = ["😅", "🙂", "🤨", "😬", "🫠", "🤯", "💀", "👻"];
const CONFETTI_COLORS = ["#ff4f2b", "#ffd23f", "#2bd47d", "#7c5cff", "#2bb6ff", "#ff7ad9"];

// Karma for lying. Starts at 0. Every excuse costs karma, and the worse the lie, the more it costs.
// Small lies are cheap. The unhinged ones are expensive. Karma never goes back up. sorry.
const KARMA_COST = [1, 2, 4, 7, 12, 20, 33, 55];

// Next birth. The more karma you lose, the worse your next life gets.
const BIRTHS: { min: number; being: string; emoji: string }[] = [
  { min: 0, being: "still human (barely)", emoji: "🙂" },
  { min: -9, being: "golden retriever", emoji: "🐶" },
  { min: -29, being: "house cat", emoji: "🐱" },
  { min: -69, being: "pigeon", emoji: "🐦" },
  { min: -139, being: "mosquito", emoji: "🦟" },
  { min: -249, being: "cockroach", emoji: "🪳" },
  { min: -Infinity, being: "a printer that says paper jam", emoji: "🖨️" },
];

function birthOf(karma: number) {
  return BIRTHS.find((b) => karma >= b.min) ?? BIRTHS[BIRTHS.length - 1];
}

// Shows negatives with a real minus sign: −42.
function fmtKarma(k: number) {
  return k < 0 ? "−" + Math.abs(k) : String(k);
}

const KARMA_KEY = "excuse-karma";

function readNum(key: string): number {
  try {
    const v = Number(localStorage.getItem(key));
    return Number.isFinite(v) && v <= 0 ? v : 0;
  } catch {
    return 0;
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode etc. karma is just vibes anyway */
  }
}

interface Current {
  tier: number;
  idx: number;
  seed: number;
}

export default function App() {
  const [tier, setTier] = useState(2);
  const [ctx, setCtx] = useState<ContextId>("any");
  const [current, setCurrent] = useState<Current | null>(null);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [shake, setShake] = useState(false);
  const [burst, setBurst] = useState(0);
  const [karma, setKarma] = useState(() => readNum(KARMA_KEY));
  const [delta, setDelta] = useState<{ n: number; id: number } | null>(null);
  const last = useRef<Record<number, number>>({});
  const timers = useRef<number[]>([]);
  const stageRef = useRef<HTMLElement>(null);
  const deltaId = useRef(0);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => save(KARMA_KEY, String(karma)), [karma]);


  const text = useMemo(() => {
    if (!current) return "";
    const base = TIERS[current.tier].excuses[current.idx];
    return applyContext(base, ctx, current.tier, current.seed);
  }, [current, ctx]);

  const generate = useCallback(() => {
    const bank = TIERS[tier].excuses;
    let idx = Math.floor(Math.random() * bank.length);
    // Never repeat the same excuse back to back.
    while (bank.length > 1 && idx === last.current[tier]) {
      idx = Math.floor(Math.random() * bank.length);
    }
    last.current[tier] = idx;
    const seed = Math.floor(Math.random() * 1000);
    const hasCard = current !== null;
    const el = stageRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight - 260) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setPhase("out");
    later(
      () => {
        setCurrent({ tier, idx, seed });
        setPhase("in");
        const cost = KARMA_COST[tier];
        setKarma((k) => k - cost);
        setDelta({ n: cost, id: ++deltaId.current });
        if (tier >= 5) {
          setShake(true);
          later(() => setShake(false), 700);
        }
        if (tier >= 6) setBurst((b) => b + 1);
      },
      hasCard ? 240 : 80,
    );
  }, [tier, current]);

  useEffect(() => {
    if (!delta) return;
    const id = window.setTimeout(() => setDelta(null), 1600);
    return () => clearTimeout(id);
  }, [delta]);

  const confetti = useMemo(
    () =>
      burst === 0
        ? []
        : Array.from({ length: 64 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 0.35,
            dur: 1.8 + Math.random() * 1.4,
            size: 8 + Math.random() * 8,
            rot: Math.random() * 720 - 360,
            drift: Math.random() * 160 - 80,
            color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          })),
    [burst],
  );

  useEffect(() => {
    if (burst === 0) return;
    const id = window.setTimeout(() => setBurst(0), 3600);
    return () => clearTimeout(id);
  }, [burst]);

  const birth = birthOf(karma);
  const birthIndex = BIRTHS.indexOf(birth);
  const rockBottom = birthIndex === BIRTHS.length - 1;

  return (
    <div className={"app" + (shake ? " shake" : "") + (rockBottom ? " bottom" : "")}>
      <header className="top">
        <div className="top-row">
          <span className="sticker karma" aria-live="polite">
            <span className="karma-emoji" aria-hidden="true">☯️</span>
            <span>
              karma <b className="karma-num" key={karma}>{fmtKarma(karma)}</b>
            </span>
            {delta && (
              <span className="karma-delta" key={delta.id} aria-hidden="true">−{delta.n}</span>
            )}
          </span>
          <span
            className={"sticker birth b" + birthIndex + (rockBottom ? " comic" : "")}
            key={birthIndex}
            aria-live="polite"
          >
            <span className="birth-label">next birth:</span>
            <span className="birth-emoji" aria-hidden="true">{birth.emoji}</span>
            <span className="birth-being">{birth.being}</span>
          </span>
        </div>
        <h1>
          Running late?
          <span className="h1-sub">Lie <em>better.</em></span>
        </h1>
        <p className="lede">Pick how late you are. The later you are, the weirder the excuse gets. your karma keeps score.</p>
      </header>

      <section className="stage" aria-label="Your excuse" ref={stageRef}>
        <div
          className={"card " + (phase === "out" ? "flip-out" : phase === "in" ? "flip-in" : "")}
        >
          {current ? (
            <>
              <div className="card-top">
                <span className="tag">{TIERS[current.tier].mood}</span>
                <span className="big-emoji" aria-hidden="true">{EMOJI[current.tier]}</span>
              </div>
              <p className="excuse" aria-live="polite">&ldquo;{text}&rdquo;</p>
              <p className="karma-hit">karma −{KARMA_COST[current.tier]} for this one</p>
            </>
          ) : (
            <div className="empty">
              <span className="big-emoji" aria-hidden="true">🎲</span>
              <p className="excuse placeholder">your excuse shows up here. hit the button</p>
            </div>
          )}
        </div>
      </section>

      <div className="pick">
        <section aria-labelledby="late-h">
          <h2 id="late-h" className="label">How late are you?</h2>
          <div className="chips" role="radiogroup" aria-labelledby="late-h">
            {TIERS.map((x, i) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={tier === i}
                className={"chip" + (tier === i ? " on" : "") + (i === 7 ? " wide" : "")}
                onClick={() => setTier(i)}
              >
                <span className="chip-emoji" aria-hidden="true">{EMOJI[i]}</span>
                <span>{x.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="ctx-h">
          <h2 id="ctx-h" className="label">Who are you lying to? <span className="opt">optional</span></h2>
          <div className="ctx" role="radiogroup" aria-labelledby="ctx-h">
            {CONTEXTS.map((c) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={ctx === c.id}
                className={"pill" + (ctx === c.id ? " on" : "")}
                onClick={() => setCtx(c.id)}
              >
                <span aria-hidden="true">{c.emoji}</span> {c.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <footer className="dock">
        <button className="go" onClick={generate}>
          {current ? "Another one 🔄" : "Generate excuse ✨"}
        </button>
        <p className="credit">made in figma. 0 auto layout. aligned by eye and vibes.</p>
      </footer>

      {confetti.length > 0 && (
        <div className="confetti" aria-hidden="true">
          {confetti.map((c) => (
            <i
              key={burst + "-" + c.id}
              style={{
                left: c.left + "%",
                width: c.size,
                height: c.size * 0.45,
                background: c.color,
                animationDelay: c.delay + "s",
                animationDuration: c.dur + "s",
                ["--rot" as string]: c.rot + "deg",
                ["--drift" as string]: c.drift + "px",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
