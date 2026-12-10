import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Dim } from "../components/Overlays";
import { Sfx } from "../components/Sfx";
import { Sparkle } from "../assets";
import { fmtDE, rand, usePop, useScene } from "../lib/anim";
import { BRAND, FONT_DISPLAY, FONT_TEXT, LINE } from "../lib/theme";
import { Stage, StageSpec } from "./Stage";

export type VerdictKind = "UNMÖGLICH" | "KNAPP" | "REALISTISCH";
const COL: Record<string, string> = { UNMÖGLICH: "#D62839", KNAPP: "#F08A1C", REALISTISCH: "#2FA36B" };

type Cue = string | number;

/** Folgen-Aufruf vor der Endzahl (Regel 5, Teil 1): große Karte bis zum Stempel, danach kleines Abzeichen oben. */
const FollowCard: React.FC<{ start: number; hit: number; text?: string; goal?: string; badge?: boolean }> = ({ start, hit, text, goal, badge = true }) => {
  const frame = useCurrentFrame();
  const p = usePop(start, 12);
  if (frame < start) return null;
  const big = frame < hit;
  const [have, want] = (goal ?? "").split("/").map((x) => parseInt(x.replace(/\D/g, ""), 10));
  const share = have && want ? Math.min(1, have / want) : 0;
  const pulse = 1 + Math.sin(frame / 5) * 0.03;
  if (!big && !badge) return null;
  if (!big) {
    // kleines Abzeichen über der Rechenzeile
    return (
      <div style={{ position: "absolute", left: 60, top: 252, display: "flex", gap: 12, alignItems: "center", zIndex: 33, transform: "rotate(-2deg)" }}>
        <div style={{ background: BRAND.signature, color: BRAND.ink, border: `4px solid ${BRAND.ink}`, borderRadius: 14, fontFamily: FONT_DISPLAY, fontSize: 40, letterSpacing: 2, padding: "0 18px" }}>+ FOLGEN</div>
        {goal && <div style={{ background: BRAND.ink, color: "#fff", border: `4px solid ${BRAND.signature}`, borderRadius: 14, fontFamily: FONT_DISPLAY, fontSize: 40, letterSpacing: 2, padding: "0 18px" }}>🧮 ZIEL {goal}</div>}
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 90, width: 810, top: 560, transform: `scale(${Math.min(1.05, p)})`, opacity: Math.min(1, p * 2), zIndex: 32 }}>
      <Sfx name="pop" at={start} />
      <div style={{ position: "absolute", inset: 0, transform: "translate(14px,16px)", borderRadius: 40, background: BRAND.signature, border: `5px solid ${BRAND.ink}` }} />
      <div style={{ position: "relative", borderRadius: 40, background: "#171433", border: `5px solid ${BRAND.ink}`, padding: "40px 44px 40px", textAlign: "center", color: "#fff" }}>
        <div style={{ display: "inline-block", transform: `scale(${pulse})`, background: BRAND.signature, color: BRAND.ink, border: `6px solid ${BRAND.ink}`, borderRadius: 22, fontFamily: FONT_DISPLAY, fontSize: 110, letterSpacing: 4, padding: "0 40px", lineHeight: 1.15 }}>+ FOLGEN</div>
        {text && <div style={{ fontFamily: FONT_TEXT, fontWeight: 900, fontSize: 50, lineHeight: 1.15, marginTop: 26, color: "#F3EEFF" }}>{text}</div>}
        {goal && (
          <div style={{ marginTop: 30 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, letterSpacing: 2, color: BRAND.signature }}>🧮 ZIEL: {goal} FOLLOWER</div>
            <div style={{ height: 34, borderRadius: 17, border: `5px solid #fff`, marginTop: 12, overflow: "hidden", background: "rgba(255,255,255,.12)" }}>
              <div style={{ height: "100%", width: `${Math.round(share * interpolate(frame - start, [6, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * 1000) / 10}%`, background: BRAND.signature }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/** Kommentar-Aufgabe als letzter Satz (Regel 5, Teil 3): Karte „JETZT DU: …? 👇“. */
const TaskCard: React.FC<{ start: number; text: string; top?: number }> = ({ start, text, top = 930 }) => {
  const frame = useCurrentFrame();
  const p = usePop(start, 11);
  if (frame < start) return null;
  const bob = Math.sin(frame / 6) * 10;
  return (
    <div style={{ position: "absolute", left: 80, width: 830, top, transform: `scale(${Math.min(1.05, p)}) rotate(-1.5deg)`, opacity: Math.min(1, p * 2), zIndex: 34 }}>
      <Sfx name="pop" at={start} />
      <div style={{ position: "relative", borderRadius: 36, background: BRAND.signature, border: `6px solid ${BRAND.ink}`, padding: "58px 40px 30px", textAlign: "center", boxShadow: "12px 14px 0 rgba(28,24,48,.55)" }}>
        <div style={{ position: "absolute", top: -40, left: 34, transform: "rotate(-5deg)", background: BRAND.ink, color: "#fff", border: `5px solid #fff`, fontFamily: FONT_DISPLAY, fontSize: 56, letterSpacing: 4, padding: "2px 28px", borderRadius: 14 }}>JETZT DU</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: text.length > 34 ? 66 : 80, lineHeight: 1.06, color: BRAND.ink, textTransform: "uppercase" }}>{text}</div>
        <div style={{ position: "absolute", right: -10, bottom: -96, fontSize: 130, transform: `translateY(${bob}px) rotate(8deg)` }}>👇</div>
      </div>
    </div>
  );
};

/** Urteil: Stempel knallt ins Bild (Schütteln, Blitz, Sound-Logo), die Serienfiguren reagieren darunter.
 *  Optional (Regel 5): `follow` = Folgen-Aufruf vor dem Stempel, `task` = „JETZT DU“-Karte am Schluss (ersetzt `sub`). */
export const VerdictScene: React.FC<{ s: { stage?: StageSpec; verdict: VerdictKind | string; at?: string | number; calc?: string; sub?: string; follow?: { at: Cue; text?: string; goal?: string; badge?: boolean }; task?: { at: Cue; text: string; top?: number } } }> = ({ s }) => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const hit = typeof s.at === "number" ? s.at : at(s.at, 20);
  const followAt = s.follow ? (typeof s.follow.at === "number" ? s.follow.at : at(s.follow.at, 0)) : -1;
  const taskAt = s.task ? (typeof s.task.at === "number" ? s.task.at : at(s.task.at, hit + 60)) : Infinity;
  const k = frame - hit;
  const col = COL[s.verdict] ?? BRAND.stamp;
  const scale = k < 0 ? 0 : k < 6 ? interpolate(k, [0, 6], [3.2, 0.94]) : k < 12 ? interpolate(k, [6, 12], [0.94, 1.0]) : 1;
  const shake = k >= 0 && k < 14 ? Math.sin(k * 2.6) * (14 - k) * 1.6 : 0;
  const flash = k >= 5 && k < 11 ? interpolate(k, [5, 11], [0.8, 0]) : 0;
  const calcP = usePop(Math.max(0, s.follow ? hit - 6 : hit - 40), 11);
  const subOut = interpolate(frame, [taskAt - 6, taskAt], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      {s.stage && <Stage spec={s.stage} />}
      <Dim amount={0.35} />
      {s.calc && (
        <div style={{ position: "absolute", left: 70, width: 860, top: 330, textAlign: "center", fontFamily: FONT_DISPLAY, fontSize: Math.min(80, 1650 / s.calc.length), whiteSpace: "nowrap", color: "#fff", WebkitTextStroke: `12px ${BRAND.ink}`, paintOrder: "stroke fill", transform: `scale(${Math.min(1.05, calcP)})`, opacity: Math.min(1, calcP * 2), zIndex: 14 }}>{s.calc}</div>
      )}
      <Sfx name="stamp" at={hit} volume={0.9} />
      <div style={{ position: "absolute", left: 40, width: 890, top: 560, display: "flex", justifyContent: "center", zIndex: 30 }}>
        {k >= 0 && (
          <div style={{
            transform: `translate(${shake}px, ${Math.abs(shake) * 0.4}px) rotate(-8deg) scale(${scale})`,
            border: `20px solid ${col}`, color: col, background: "rgba(255,248,234,.94)", borderRadius: 30, padding: "10px 60px 0",
            fontFamily: FONT_DISPLAY, fontSize: s.verdict.length > 9 ? 140 : s.verdict.length > 7 ? 170 : 220, letterSpacing: 6, lineHeight: 1.08, whiteSpace: "nowrap",
            boxShadow: `0 0 0 8px ${BRAND.ink}, 14px 20px 0 8px rgba(28,24,48,.5)`,
          }}>
            {s.verdict}
            <div style={{ position: "absolute", inset: 14, border: `6px solid ${col}`, borderRadius: 16, opacity: 0.5 }} />
          </div>
        )}
      </div>
      {s.follow && <FollowCard start={followAt} hit={hit} text={s.follow.text} goal={s.follow.goal} badge={s.follow.badge} />}
      {s.task && <TaskCard start={taskAt} text={s.task.text} top={s.task.top} />}
      {s.sub && k > 10 && subOut > 0 && (
        <div style={{ position: "absolute", left: 70, width: 860, top: 890, textAlign: "center", fontFamily: FONT_TEXT, fontWeight: 900, fontSize: 52, color: "#fff", WebkitTextStroke: `9px ${BRAND.ink}`, paintOrder: "stroke fill", opacity: Math.min(1, (k - 10) / 8) * subOut, zIndex: 30 }}>{s.sub.split("\n").map((l, i) => <div key={i}><span style={{ background: "rgba(28,24,48,.82)", borderRadius: 18, padding: "4px 22px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", lineHeight: 1.45 }}>{l}</span></div>)}</div>
      )}
      {/* Funkeln um den Stempel */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, zIndex: 31, pointerEvents: "none" }}>
        {k >= 6 && k < 40 && Array.from({ length: 6 }, (_, i) => {
          const a = rand(i + 3) * Math.PI * 2, d = 340 + rand(i) * 120 + k * 3;
          return <Sparkle key={i} x={500 + Math.cos(a) * d * 0.9} y={720 + Math.sin(a) * d * 0.35} s={interpolate(k, [6, 40], [1, 0.2]) * (0.7 + rand(i + 9))} opacity={interpolate(k, [6, 40], [1, 0])} />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash, zIndex: 40, pointerEvents: "none" }} />
    </>
  );
};
