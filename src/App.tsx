import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { applyContext, CONTEXTS, TIERS, type ContextId } from "./excuses";

const EMOJI = ["😅", "🙂", "🤨", "😬", "🫠", "🤯", "💀", "👻"];
const CONFETTI_COLORS = ["#ff4f2b", "#ffd23f", "#2bd47d", "#7c5cff", "#2bb6ff", "#ff7ad9"];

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
  const [toast, setToast] = useState("");
  const [count, setCount] = useState(0);
  const last = useRef<Record<number, number>>({});
  const timers = useRef<number[]>([]);
  const stageRef = useRef<HTMLElement>(null);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const t = TIERS[tier];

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
        setCount((c) => c + 1);
        if (tier >= 5) {
          setShake(true);
          later(() => setShake(false), 700);
        }
        if (tier >= 6) setBurst((b) => b + 1);
      },
      hasCard ? 240 : 80,
    );
  }, [tier, current]);

  const flash = (msg: string) => {
    setToast(msg);
    later(() => setToast(""), 2200);
  };

  const copy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    flash("Copied. Go lie responsibly 📋");
  };

  const share = async () => {
    if (!text) return;
    const payload = {
      title: "Running Late Excuse Generator",
      text: "Running " + TIERS[current!.tier].label + " late: " + text,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (e) {
        if ((e as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(payload.text + " " + payload.url);
      flash("Link and excuse copied 🔗");
    } catch {
      flash("Couldn't share. Try Copy instead.");
    }
  };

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

  const hue = Math.round(t.believability * 1.2);

  return (
    <div className={"app" + (shake ? " shake" : "")}>
      <header className="top">
        <span className="sticker">⏰ {count === 0 ? "Zero lies told. Suspicious." : count + (count === 1 ? " lie told today" : " lies told today")}</span>
        <h1>
          Running late?
          <span className="h1-sub">Lie <em>better.</em></span>
        </h1>
        <p className="lede">Pick how late you are. The later you are, the weirder the excuse gets.</p>
      </header>

      <section className="stage" aria-label="Your excuse" ref={stageRef}>
        <div className={"card " + (phase === "out" ? "flip-out" : phase === "in" ? "flip-in" : "")}>
          {current ? (
            <>
              <div className="card-top">
                <span className="tag">{TIERS[current.tier].mood}</span>
                <span className="big-emoji" aria-hidden="true">{EMOJI[current.tier]}</span>
              </div>
              <p className="excuse" aria-live="polite">&ldquo;{text}&rdquo;</p>
            </>
          ) : (
            <div className="empty">
              <span className="big-emoji" aria-hidden="true">🎲</span>
              <p className="excuse placeholder">Your excuse will appear here. Brace yourself.</p>
            </div>
          )}
        </div>

        <div className="meter" style={{ ["--hue" as string]: hue }}>
          <div className="meter-row">
            <span className="label tiny">Believability</span>
            <span className="meter-verdict">{t.verdict}</span>
            <span className="meter-num">{t.believability}%</span>
          </div>
          <div className="bar" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={t.believability} aria-label="Believability">
            <div className="fill" style={{ width: Math.max(t.believability, 2) + "%" }} />
          </div>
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
        <div className="row2">
          <button className="ghost" onClick={copy} disabled={!current}>📋 Copy</button>
          <button className="ghost" onClick={share} disabled={!current}>↗ Share</button>
        </div>
      </footer>

      <div className={"toast" + (toast ? " show" : "")} role="status" aria-live="polite">{toast}</div>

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
