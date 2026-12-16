import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { applyContext, CONTEXTS, TIERS, type ContextId } from "./excuses";

const EMOJI = ["😅", "🙂", "🤨", "😬", "🫠", "🤯", "💀", "👻"];
const CONFETTI_COLORS = ["#ff4f2b", "#ffd23f", "#2bd47d", "#7c5cff", "#2bb6ff", "#ff7ad9"];

// Karma for lying. Starts at 0. Every excuse costs karma, and the worse the lie, the more it costs.
// Small lies are cheap. The unhinged ones are expensive. Karma never goes back up. sorry.
const KARMA_COST = [1, 2, 4, 7, 12, 20, 33, 55];

const RANKS: { min: number; name: string }[] = [
  { min: 0, name: "honest-ish" },
  { min: -9, name: "white lie intern" },
  { min: -29, name: "stretching the truth" },
  { min: -69, name: "creative nonfiction" },
  { min: -139, name: "professional fibber" },
  { min: -249, name: "reality optional" },
  { min: -Infinity, name: "beyond redemption (comic sans era)" },
];

function rankOf(karma: number) {
  return RANKS.find((r) => karma >= r.min) ?? RANKS[RANKS.length - 1];
}

const KARMA_KEY = "excuse-karma";
const DESIGNER_KEY = "excuse-designer-mode";

function readNum(key: string): number {
  try {
    const v = Number(localStorage.getItem(key));
    return Number.isFinite(v) && v <= 0 ? v : 0;
  } catch {
    return 0;
  }
}
function readBool(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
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
  const [designer, setDesigner] = useState(() => readBool(DESIGNER_KEY));
  const last = useRef<Record<number, number>>({});
  const timers = useRef<number[]>([]);
  const stageRef = useRef<HTMLElement>(null);
  const deltaId = useRef(0);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => save(KARMA_KEY, String(karma)), [karma]);
  useEffect(() => {
    save(DESIGNER_KEY, designer ? "1" : "0");
    document.body.classList.toggle("designer", designer);
    return () => document.body.classList.remove("designer");
  }, [designer]);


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

  const rank = rankOf(karma);
  const rankIndex = RANKS.indexOf(rank);
  const rockBottom = rankIndex === RANKS.length - 1;

  return (
    <div className={"app" + (shake ? " shake" : "") + (designer ? " designer" : "") + (rockBottom ? " bottom" : "")}>
      <header className="top">
        <div className="top-row">
          <span
            className={"sticker karma r" + rankIndex + (rockBottom ? " comic" : "")}
            data-spec={"w: hug · r: 999 · rotate: -3°"}
            aria-live="polite"
          >
            <span className="karma-emoji" aria-hidden="true">☯️</span>
            <span>
              karma <b className="karma-num" key={karma}>{karma}</b> · {rank.name}
            </span>
            {delta && (
              <span className="karma-delta" key={delta.id} aria-hidden="true">−{delta.n}</span>
            )}
          </span>
          <button
            className={"designer-toggle" + (designer ? " on" : "")}
            aria-pressed={designer}
            onClick={() => setDesigner((d) => !d)}
            title="show the redlines. all of them."
          >
            <span aria-hidden="true">📐</span> designer mode
          </button>
        </div>
        <h1>
          Running late?
          <span className="h1-sub">Lie <em>better.</em></span>
        </h1>
        <p className="lede">Pick how late you are. The later you are, the weirder the excuse gets. your karma keeps score.</p>
        {designer && (
          <p className="dev-note" role="note">
            dev mode on. yes, the designer mode button is 1px off. we know. sorry.
          </p>
        )}
      </header>

      <section className="stage" aria-label="Your excuse" ref={stageRef}>
        <div
          className={"card " + (phase === "out" ? "flip-out" : phase === "in" ? "flip-in" : "")}
          data-spec={"padding: 24 · r: 24 · shadow: 5 5 0"}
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
          <div className="chips" role="radiogroup" aria-labelledby="late-h" data-spec={"gap: 8 (it's actually 9)"}>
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
          <div className="ctx" role="radiogroup" aria-labelledby="ctx-h" data-spec={"gap: 8 · min h: 46"}>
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
        <button className="go" onClick={generate} data-spec={"h: 64 · tap target: yes chef"}>
          {current ? "Another one 🔄" : "Generate excuse ✨"}
        </button>
        <p className="credit">made in figma. 0 auto layout. aligned by eye and vibes.</p>
      </footer>

      {designer && (
        <div className="spec-legend" aria-hidden="true">
          <i className="spec-swatch" /> redlines on. measurements are approximate. like your eta.
        </div>
      )}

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
