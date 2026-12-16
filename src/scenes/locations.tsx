import React from "react";
import { useCurrentFrame } from "remotion";
import { useScene, useVideo } from "../lib/anim";
import { H, W } from "../lib/theme";
import {
  Armchair, BarCounter, BottleShelf, Bookshelf, Brownstone, CoffeeTable, FloorBoards, Frame, Highrise, Hydrant, Lamp, Mirror, Moon, NeonSign,
  PendantLamp, Plant, Rug, Skyline, Sofa, Stool, Streetlamp, Taxi, TrashCan, TV, Window, Cloud, Booth, shade, GrandPiano, Palm, Coupe, GasPump, MotelSign, Bed, PoolTable, Door, Boat, Dock, Microscope, Whiteboard, PrintingPress, Dragon,
} from "../assets";

/** Jeder Schauplatz hat drei Ebenen: Back (Hintergrund), Mid (Mittelgrund), Fore (angeschnittener Vordergrund). */
type Loc = { Back: React.FC<{ p: Pal }>; Mid: React.FC<{ p: Pal }>; Fore: React.FC<{ p: Pal }>; floorY: number };
type Pal = (key: string, fallback: string) => string;

export const FLOOR_Y = 1560; // Fußpunkt der Figuren

const Gradient: React.FC<{ id: string; a: string; b: string; y1?: number; y2?: number }> = ({ id, a, b, y1 = 0, y2 = H }) => (
  <>
    <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y1} x2="0" y2={y2}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x="-80" y="-80" width={W + 160} height={H + 160} fill={`url(#${id})`} />
  </>
);

/* ---------------- Wohnung ---------------- */
const Apartment: Loc = {
  floorY: 1500,
  Back: ({ p }) => {
    const wall = p("wall", "#C8895A"), wallD = p("wallDark", "#8B5A3A");
    return (
      <g>
        <Gradient id="apWall" a={shade(wall, 0.04)} b={wallD} y2={1500} />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 84 - 20} y="-80" width="30" height="1700" fill={shade(wall, -0.04)} opacity=".55" />)}
        <ellipse cx="300" cy="900" rx="520" ry="560" fill={p("lamp", "#FFD98A")} opacity=".12" />
        <Window x={300} y={1040} w={380} h={520} sky={[p("skyTop", "#26335F"), p("skyBottom", "#E88F4B")]} />
        <Frame x={800} y={1010} w={190} h={250} color={p("amber", "#E8A33D")} />
        <Frame x={960} y={880} w={110} h={140} color={shade(p("amber", "#E8A33D"), -0.15)} />
        <rect x="-20" y="1440" width={W + 40} height="64" fill={shade(wall, -0.2)} stroke="#1C1830" strokeWidth="4" />
        <FloorBoards y={1500} h={H - 1500} color={p("floor", "#7A4A2B")} />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <Bookshelf x={110} y={1500} s={1.0} color={p("wood", "#7A4B2B")} />
      <TV x={620} y={1500} s={0.62} />
      <Sofa x={850} y={1560} s={0.95} color={p("sofa", "#B5524A")} />
      <Rug x={520} y={1760} w={720} color={p("rug", "#9C4A3A")} color2={p("amber", "#E8A33D")} />
    </g>
  ),
  Fore: ({ p }) => (
    <g>
      <Lamp x={1040} y={2000} s={2.3} />
      <Plant x={-10} y={2010} s={1.9} />
    </g>
  ),
};

/* ---------------- Bar (MacLaren's-artig, ohne Original-Elemente) ---------------- */
const Bar: Loc = {
  floorY: 1500,
  Back: ({ p }) => {
    const wood = p("wood", "#6E3F24");
    return (
      <g>
        <Gradient id="barWall" a={shade(wood, -0.18)} b={shade(wood, -0.34)} y2={1500} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 140} 0 V1500`} stroke="#1C1830" strokeOpacity=".25" strokeWidth="4" />)}
        <ellipse cx="540" cy="760" rx="620" ry="640" fill={p("lamp", "#FFD98A")} opacity=".12" />
        <BottleShelf x={540} y={1130} w={980} color={wood} />
        <Mirror x={300} y={470} w={320} h={210} />
        <NeonSign x={790} y={440} text="BAR" color={p("neon", "#FF5B6E")} />
        {[160, 540, 920].map((x) => <PendantLamp key={x} x={x} y={-10} drop={330} />)}
        <FloorBoards y={1500} h={H - 1500} color={p("floor", "#4A2A18")} line="#2F1A0F" />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <BarCounter x={540} y={1500} w={1240} color={p("wood", "#6E3F24")} color2={shade(p("wood", "#6E3F24"), -0.2)} />
    </g>
  ),
  Fore: ({ p }) => (
    <g>
      <Stool x={60} y={2060} s={2.2} color={p("stool", "#B5524A")} />
      <Stool x={1030} y={2080} s={2.4} color={p("stool", "#B5524A")} />
    </g>
  ),
};

/* ---------------- Straße / Fassade am Abend ---------------- */
const Street: Loc = {
  floorY: 1600,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="stSky" a={p("skyTop", "#26335F")} b={p("skyBottom", "#E88F4B")} y2={1300} />
        <Moon x={860} y={430} s={1.3} />
        <Cloud x={220 + f * 0.25} y={520} s={1.1} color="#F7D9B4" />
        <Cloud x={700 - f * 0.15} y={720} s={0.8} color="#F7D9B4" />
        <Skyline x={540} y={1420} w={1500} color="#2B3463" seed={3} maxH={900} />
        <Skyline x={420} y={1440} w={1500} color="#1B2347" seed={9} maxH={640} />
        <Highrise x={140} y={1440} w={200} h={1000} color="#3B4876" />
      </g>
    );
  },
  Mid: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Brownstone x={250} y={1470} floors={5} color={p("brick", "#9B4F36")} w={460} />
        <Brownstone x={720} y={1470} floors={4} color={shade(p("brick", "#9B4F36"), -0.12)} w={420} />
        <Streetlamp x={990} y={1500} s={1.15} />
        <rect x="-40" y="1470" width={W + 80} height="170" fill="#B9B2A6" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 150} 1470 V1640`} stroke="#1C1830" strokeOpacity=".25" strokeWidth="3" />)}
        <rect x="-40" y="1640" width={W + 80} height="400" fill="#3B3F4C" stroke="#1C1830" strokeWidth="5" />
        <path d="M0 1790 H1080" stroke="#F4E7CF" strokeWidth="8" strokeDasharray="70 50" />
        <Taxi x={(f * 3.2) % 1700 - 300} y={1880} s={1.15} />
      </g>
    );
  },
  Fore: () => (
    <g>
      <Hydrant x={1010} y={2050} s={2.6} />
      <TrashCan x={40} y={2040} s={2.4} />
    </g>
  ),
};

/* ---------------- Meer (gemeinsam für Strandhaus & Terrasse) ---------------- */
const Ocean: React.FC<{ p: Pal; y: number; h: number; x?: number; w?: number }> = ({ p, y, h, x = -80, w = W + 160 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={p("sea", "#2E8FB8")} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${x - 60 + ((f * (0.6 + i * 0.15)) % 120)} ${y + 24 + i * (h / 6)} q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`} fill="none" stroke="#fff" strokeOpacity={0.25 - i * 0.02} strokeWidth="5" />
      ))}
    </g>
  );
};

/* ---------------- Strandhaus Malibu (Wohnzimmer mit Glasfront) ---------------- */
const BeachHouse: Loc = {
  floorY: 1500,
  Back: ({ p }) => {
    const wall = p("wall", "#E9D7B5");
    return (
      <g>
        <Gradient id="bhWall" a={shade(wall, 0.05)} b={shade(wall, -0.12)} y2={1500} />
        {/* Glasfront zum Meer */}
        <g>
          <defs><linearGradient id="bhSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p("skyTop", "#7EC8E8")} /><stop offset="1" stopColor={p("skyBottom", "#FFD9A0")} /></linearGradient></defs>
          <rect x="60" y="420" width="960" height="900" fill="url(#bhSky)" stroke="#1C1830" strokeWidth="6" />
          <circle cx="780" cy="840" r="90" fill="#FFE7A8" opacity=".9" />
          <Ocean p={p} y={980} h={340} x={63} w={954} />
          {[300, 540, 780].map((x) => <rect key={x} x={x - 9} y="420" width="18" height="900" fill={p("trim", "#F6EFE2")} stroke="#1C1830" strokeWidth="5" />)}
          <rect x="44" y="404" width="992" height="30" fill={p("trim", "#F6EFE2")} stroke="#1C1830" strokeWidth="6" />
          <rect x="44" y="1310" width="992" height="40" fill={p("trim", "#F6EFE2")} stroke="#1C1830" strokeWidth="6" />
        </g>
        <rect x="-20" y="1440" width={W + 40} height="64" fill={shade(wall, -0.25)} stroke="#1C1830" strokeWidth="4" />
        <FloorBoards y={1500} h={H - 1500} color={p("floor", "#B98A5A")} />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <GrandPiano x={830} y={1520} s={1.05} />
      <Sofa x={240} y={1560} s={0.95} color={p("sofa", "#D8C7A6")} />
      <Rug x={520} y={1760} w={760} color={p("rug", "#3F6E8C")} color2={p("amber", "#E8C27A")} />
    </g>
  ),
  Fore: () => (
    <g>
      <Plant x={-10} y={2010} s={1.9} />
      <Lamp x={1040} y={2000} s={2.3} />
    </g>
  ),
};

/* ---------------- Terrasse am Strand ---------------- */
const Deck: Loc = {
  floorY: 1560,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="dkSky" a={p("skyTop", "#7EC8E8")} b={p("skyBottom", "#FFD9A0")} y2={1100} />
        <circle cx="300" cy="760" r="120" fill="#FFE7A8" opacity=".95" />
        <Cloud x={700 + f * 0.2} y={420} s={1.1} color="#FFFFFF" />
        <Cloud x={200 - f * 0.12} y={560} s={0.8} color="#FFFFFF" />
        <Ocean p={p} y={1000} h={420} />
        <path d="M-80 1400 Q300 1360 600 1400 T1160 1390 V1500 H-80Z" fill={p("sand", "#EBD3A0")} stroke="#1C1830" strokeWidth="5" />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <Palm x={960} y={1480} s={1.5} />
      {/* Holzdeck mit Geländer */}
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill={p("deck", "#A9774A")} stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-40 ${1540 + i * 48} H${W + 40}`} stroke="#1C1830" strokeOpacity=".25" strokeWidth="4" />)}
      <rect x="-40" y="1300" width={W + 80} height="22" rx="6" fill={p("trim", "#F6EFE2")} stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96 - 10} y="1320" width="16" height="180" fill={p("trim", "#F6EFE2")} stroke="#1C1830" strokeWidth="4" />)}
    </g>
  ),
  Fore: () => (
    <g>
      <Plant x={1030} y={2030} s={2.0} />
    </g>
  ),
};

/* ---------------- Einfahrt vor dem Strandhaus ---------------- */
const Driveway: Loc = {
  floorY: 1600,
  Back: ({ p }) => (
    <g>
      <Gradient id="dwSky" a={p("skyTop", "#7EC8E8")} b={p("skyBottom", "#FFD9A0")} y2={1300} />
      <Palm x={110} y={1460} s={1.7} />
      {/* Hausfassade */}
      <rect x="250" y="760" width="900" height="720" fill={p("wall", "#E9D7B5")} stroke="#1C1830" strokeWidth="6" />
      <path d="M220 770 L700 600 L1180 770Z" fill={p("roof", "#7A8C99")} stroke="#1C1830" strokeWidth="6" />
      {[380, 640, 900].map((x) => <rect key={x} x={x} y="860" width="190" height="230" fill="#9FD7F2" stroke="#1C1830" strokeWidth="6" />)}
      <rect x="560" y="1170" width="420" height="310" fill={p("garage", "#D2C3A4")} stroke="#1C1830" strokeWidth="6" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M560 ${1230 + i * 62} H980`} stroke="#1C1830" strokeOpacity=".3" strokeWidth="4" />)}
    </g>
  ),
  Mid: () => (
    <g>
      <rect x="-40" y="1480" width={W + 80} height={H - 1480} fill="#C9C2B4" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 120 - 40} 1480 L${i * 160 - 300} ${H}`} stroke="#1C1830" strokeOpacity=".15" strokeWidth="4" />)}
    </g>
  ),
  Fore: () => (
    <g>
      <Plant x={-20} y={2030} s={2.0} />
    </g>
  ),
};


/* ================= Supernatural ================= */
/** Landstraße im Mittleren Westen, Abenddämmerung: Felder, Strommasten, Straße. */
const Highway: Loc = {
  floorY: 1640,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="hwSky" a={p("skyTop", "#2E3A6B")} b={p("skyBottom", "#F09A5A")} y2={1250} />
        <circle cx="760" cy="1150" r="150" fill="#FFD27A" opacity=".9" />
        <Cloud x={260 + f * 0.2} y={520} s={1.2} color="#F6C29A" />
        <Cloud x={840 - f * 0.12} y={700} s={0.8} color="#F6C29A" />
        <path d="M-80 1200 Q260 1150 540 1190 T1160 1180 V1420 H-80Z" fill={p("hill", "#5B6B4A")} stroke="#1C1830" strokeWidth="5" />
        <rect x="-80" y="1300" width={W + 160} height="200" fill={p("field", "#8C8A4E")} />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(${((i * 260 - f * 3) % 1560 + 1560) % 1560 - 240} 0)`}>
            <path d="M0 1420 V1000 M-50 1040 H50" stroke="#3A2A20" strokeWidth="12" />
          </g>
        ))}
        <path d="M-80 1022 Q540 1060 1160 1022" fill="none" stroke="#3A2A20" strokeWidth="3" opacity=".6" />
      </g>
    );
  },
  Mid: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect x="-40" y="1480" width={W + 80} height={H - 1480} fill={p("road", "#3E3E48")} stroke="#1C1830" strokeWidth="5" />
        <rect x="-40" y="1480" width={W + 80} height="24" fill={p("field", "#8C8A4E")} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 220 - f * 14) % 1760 + 1760) % 1760 - 300} y="1720" width="120" height="18" rx="6" fill="#F2D35A" />)}
      </g>
    );
  },
  Fore: () => <g />,
};

/** Tankstelle an der Landstraße. */
const GasStation: Loc = {
  floorY: 1620,
  Back: ({ p }) => (
    <g>
      <Gradient id="gsSky" a={p("skyTop", "#2E3A6B")} b={p("skyBottom", "#F09A5A")} y2={1250} />
      <Cloud x={240} y={520} s={1.1} color="#F6C29A" />
      <rect x="-80" y="1250" width={W + 160} height="300" fill={p("field", "#8C8A4E")} />
      {/* Shop */}
      <rect x="540" y="980" width="560" height="440" fill={p("shop", "#E8DCC0")} stroke="#1C1830" strokeWidth="6" />
      <rect x="600" y="1080" width="240" height="200" fill="#FFE6A8" stroke="#1C1830" strokeWidth="6" />
      <rect x="880" y="1100" width="140" height="320" fill="#8A5A3A" stroke="#1C1830" strokeWidth="6" />
      {/* Dach über den Säulen */}
      <rect x="-60" y="760" width="760" height="90" fill={p("canopy", "#C8423A")} stroke="#1C1830" strokeWidth="6" />
      <rect x="-60" y="850" width="760" height="22" fill="#FFF8EA" stroke="#1C1830" strokeWidth="5" />
      {[80, 560].map((x) => <rect key={x} x={x} y="872" width="34" height="560" fill="#D9D4CA" stroke="#1C1830" strokeWidth="5" />)}
      <rect x="-60" y="1420" width={W + 120} height="200" fill="#B9B3A6" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => (
    <g>
      <GasPump x={330} y={1440} s={1.2} />
      <rect x="-40" y="1560" width={W + 80} height={H - 1560} fill="#A8A296" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 200 - 40} 1560 L${i * 260 - 300} ${H}`} stroke="#1C1830" strokeOpacity=".12" strokeWidth="4" />)}
    </g>
  ),
  Fore: () => <g />,
};

/** Billig-Motel bei Nacht: Zimmertüren, Leuchtschild, Parkplatz. */
const Motel: Loc = {
  floorY: 1640,
  Back: ({ p }) => (
    <g>
      <Gradient id="mtSky" a={p("night", "#141A3A")} b={p("nightLow", "#3A3466")} y2={1200} />
      <Moon x={820} y={380} s={1.1} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 131) % 700 + 120} r="3" fill="#fff" opacity=".6" />)}
      <rect x="-60" y="900" width={W + 120} height="560" fill={p("motel", "#D9B98A")} stroke="#1C1830" strokeWidth="6" />
      <path d="M-80 900 H1160 L1120 840 H-40Z" fill={p("motelRoof", "#7A3A2E")} stroke="#1C1830" strokeWidth="6" />
      {[40, 300, 560, 820].map((x, i) => (
        <g key={x}>
          <Door x={x + 70} y={1460} w={120} h={330} color={["#3E6E8E", "#7A3A2E", "#3E6E8E", "#7A3A2E"][i]} />
          <rect x={x + 150} y="1040" width="90" height="120" fill={i === 1 ? "#FFD98A" : "#2B2F4A"} stroke="#1C1830" strokeWidth="5" />
          <text x={x + 70} y="1110" textAnchor="middle" fontFamily="Anton" fontSize="40" fill="#1C1830">{i + 6}</text>
        </g>
      ))}
      <rect x="-60" y="1460" width={W + 120} height="40" fill="#8E8576" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => (
    <g>
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#4A4852" stroke="#1C1830" strokeWidth="5" />
      {[100, 420, 740].map((x) => <path key={x} d={`M${x} 1520 L${x - 80} ${H}`} stroke="#F4F0E4" strokeWidth="10" opacity=".6" />)}
    </g>
  ),
  Fore: () => (
    <g>
      <MotelSign x={980} y={1900} s={1.0} />
    </g>
  ),
};

/** Motelzimmer: Tapete, zwei Betten, Notizen an der Wand. */
const MotelRoom: Loc = {
  floorY: 1560,
  Back: ({ p }) => {
    const wall = p("wallpaper", "#A88E5A");
    return (
      <g>
        <Gradient id="mrWall" a={shade(wall, 0.05)} b={shade(wall, -0.25)} y2={1500} />
        {Array.from({ length: 10 }, (_, i) => Array.from({ length: 14 }, (_, j) => (
          <path key={i + "-" + j} d={`M${i * 120 + (j % 2) * 60} ${j * 110} q20 -30 40 0 q-20 30 -40 0Z`} fill={shade(wall, -0.18)} opacity=".6" />
        )))}
        <Window x={790} y={1000} w={300} h={380} sky={[p("night", "#141A3A"), p("nightLow", "#3A3466")]} skyline={false} />
        {/* Zeitungsausschnitte an der Wand */}
        {[[150, 640, -4], [300, 600, 3], [230, 780, 2], [380, 760, -3]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-60" y="-75" width="120" height="150" fill="#F4EEDC" stroke="#1C1830" strokeWidth="4" />
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M-44 ${-50 + k * 24} H44`} stroke="#1C1830" strokeOpacity=".35" strokeWidth="5" />)}
          </g>
        ))}
        <path d="M150 640 L300 600 L380 760 L230 780Z" fill="none" stroke="#D62839" strokeWidth="4" />
        <rect x="-20" y="1460" width={W + 40} height="50" fill={shade(wall, -0.35)} stroke="#1C1830" strokeWidth="4" />
        <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill={p("carpet", "#6E5A4A")} stroke="#1C1830" strokeWidth="5" />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <Bed x={210} y={1640} s={1.0} color={p("spread", "#8E5A3A")} />
    </g>
  ),
  Fore: () => <g />,
};

/** Diner: Theke, Kuchenvitrine, Karo-Boden. */
const Diner: Loc = {
  floorY: 1560,
  Back: ({ p }) => (
    <g>
      <Gradient id="dnWall" a={p("dinerWall", "#E9E2CF")} b={shade(p("dinerWall", "#E9E2CF"), -0.15)} y2={1500} />
      <rect x="-40" y="880" width={W + 80} height="60" fill={p("dinerStripe", "#C8423A")} stroke="#1C1830" strokeWidth="5" />
      <NeonSign x={540} y={720} text="DINER" color="#5BC8E8" />
      {[180, 900].map((x) => <PendantLamp key={x} x={x} y={-10} drop={300} />)}
      <BarCounter x={540} y={1480} w={1240} color={p("counter", "#5BA8B8")} color2={shade(p("counter", "#5BA8B8"), -0.25)} />
      {Array.from({ length: 12 }, (_, i) => Array.from({ length: 6 }, (_, j) => (
        <rect key={i + "-" + j} x={i * 100 - 40} y={1500 + j * 80} width="100" height="80" fill={(i + j) % 2 ? "#1C1830" : "#F4F0E4"} />
      )))}
    </g>
  ),
  Mid: () => <g />,
  Fore: () => (
    <g>
      <Stool x={70} y={2060} s={2.2} color="#C8423A" />
      <Stool x={1010} y={2080} s={2.4} color="#C8423A" />
    </g>
  ),
};

/** Billardkneipe: dunkles Holz, Neonschild, Tisch im Mittelgrund. */
const PoolHall: Loc = {
  floorY: 1600,
  Back: ({ p }) => {
    const wood = p("wood", "#4A2E20");
    return (
      <g>
        <Gradient id="phWall" a={shade(wood, -0.1)} b={shade(wood, -0.4)} y2={1500} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 140} 0 V1500`} stroke="#1C1830" strokeOpacity=".3" strokeWidth="4" />)}
        {p("poolSigns", "on") !== "off" && <NeonSign x={300} y={560} text="POOL" color="#FF5B6E" />}
        {p("poolSigns", "on") !== "off" && <NeonSign x={800} y={700} text="BEER" color="#F6C945" />}
        <ellipse cx="540" cy="1200" rx="560" ry="300" fill="#FFD98A" opacity=".14" />
        <FloorBoards y={1500} h={H - 1500} color={p("floor", "#3A2418")} line="#24160E" />
      </g>
    );
  },
  Mid: () => (
    <g>
      <PendantLamp x={540} y={-10} drop={900} />
      <PoolTable x={540} y={1500} s={1.25} />
    </g>
  ),
  Fore: () => <g />,
};

/* ================= Dexter ================= */
/** Forensik-Labor: kühles Licht, Blutspuren-Tafel, Arbeitstisch mit Mikroskop. */
const Lab: Loc = {
  floorY: 1600,
  Back: ({ p }) => (
    <g>
      <Gradient id="lbWall" a={p("labWall", "#DCE6EA")} b={shade(p("labWall", "#DCE6EA"), -0.2)} y2={1500} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 150} y="0" width="140" height="40" fill="#F4FAFC" opacity=".8" />)}
      {/* Tafel mit Blutspritzer-Mustern (stilisiert) */}
      <rect x="560" y="560" width="440" height="560" fill="#FFFFFF" stroke="#1C1830" strokeWidth="6" />
      {[[660, 700, 30], [720, 760, 14], [800, 690, 20], [880, 820, 26], [700, 900, 18], [860, 960, 12], [760, 1000, 22]].map(([x, y, r], i) => (
        <g key={i}><circle cx={x} cy={y} r={r} fill="#C8323A" /><path d={`M${x} ${y} l${r * 1.6} ${r * 0.9}`} stroke="#C8323A" strokeWidth={r / 2} strokeLinecap="round" /></g>
      ))}
      {[[660, 700], [880, 820], [700, 900]].map(([x, y], i) => <path key={i} d={`M${x} ${y} L${780} ${1080}`} stroke="#2B4F8C" strokeWidth="3" strokeDasharray="10 8" />)}
      <rect x="-40" y="1240" width={W + 80} height="60" fill="#B9C6CC" stroke="#1C1830" strokeWidth="5" />
      <rect x="-40" y="1300" width={W + 80} height="260" fill="#8FA2AC" stroke="#1C1830" strokeWidth="5" />
      <Microscope x={860} y={1240} s={1.0} />
      <rect x="-40" y="1560" width={W + 80} height={H - 1560} fill={p("labFloor", "#9AA8AE")} stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Wohnanlage in Miami: zweistöckig, Außengang, Pool, Palmen. */
const Condo: Loc = {
  floorY: 1640,
  Back: ({ p }) => (
    <g>
      <Gradient id="cdSky" a={p("skyTop", "#5EC2E6")} b={p("skyBottom", "#FFE3B0")} y2={1200} />
      <circle cx="860" cy="360" r="90" fill="#FFE7A8" />
      <Cloud x={260} y={420} s={1.0} color="#FFFFFF" />
      <rect x="-40" y="640" width={W + 80} height="820" fill={p("condo", "#F2E6CF")} stroke="#1C1830" strokeWidth="6" />
      <path d="M-60 640 H1140 L1100 600 H-20Z" fill={p("condoRoof", "#D98A5A")} stroke="#1C1830" strokeWidth="6" />
      {/* Außengang mit Geländer (2. Stock) */}
      <rect x="-40" y="1010" width={W + 80} height="24" fill="#FFFFFF" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${i * 48 - 20} 1034 V1110`} stroke="#1C1830" strokeWidth="4" />)}
      <rect x="-40" y="1110" width={W + 80} height="18" fill="#FFFFFF" stroke="#1C1830" strokeWidth="5" />
      {[90, 360, 630, 900].map((x, i) => (
        <g key={x}>
          <rect x={x} y="780" width="110" height="200" fill={i === 1 ? "#5A7A8E" : "#E0D2B6"} stroke="#1C1830" strokeWidth="5" />
          <rect x={x + 140} y="800" width="100" height="90" fill="#9FD7F2" stroke="#1C1830" strokeWidth="5" />
          <rect x={x} y="1200" width="110" height="200" fill="#E0D2B6" stroke="#1C1830" strokeWidth="5" />
        </g>
      ))}
      <text x="415" y="760" textAnchor="middle" fontFamily="Anton" fontSize="34" fill="#1C1830">10B</text>
      <rect x="-40" y="1460" width={W + 80} height="80" fill="#E8DFCC" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => (
    <g>
      <rect x="-40" y="1540" width={W + 80} height={H - 1540} fill="#E8DFCC" stroke="#1C1830" strokeWidth="5" />
      <Palm x={1010} y={1560} s={1.25} />
      <rect x="120" y="1700" width="840" height="200" rx="20" fill="#5EC2E6" stroke="#1C1830" strokeWidth="6" />
      <path d="M180 1760 q40 -16 80 0 t80 0 M520 1820 q40 -16 80 0 t80 0" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="6" />
    </g>
  ),
  Fore: () => <g />,
};

/** Marina: Steg, Wasser, Masten im Hintergrund. */
const Marina: Loc = {
  floorY: 1560,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="mrSky" a={p("skyTop", "#5EC2E6")} b={p("skyBottom", "#FFE3B0")} y2={1100} />
        <Cloud x={300 + f * 0.2} y={400} s={1.1} color="#FFFFFF" />
        <Skyline x={540} y={1060} w={1300} color="#9DB4C6" seed={5} maxH={360} />
        {[120, 260, 820, 980].map((x) => <path key={x} d={`M${x} 1060 V700`} stroke="#E8ECEF" strokeWidth="8" />)}
        <rect x="-40" y="1060" width={W + 80} height={H - 1060} fill={p("sea", "#2E8FB8")} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${((i * 230 + f * 2) % 1300) - 150} ${1120 + (i % 4) * 90} q30 -18 60 0 t60 0`} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />)}
      </g>
    );
  },
  Mid: () => (
    <g>
      <Dock x={540} y={1560} w={1300} />
      <rect x="-40" y="1600" width={W + 80} height={H - 1600} fill="#2A7CA4" />
    </g>
  ),
  Fore: () => <g />,
};

/** Offenes Meer vor Miami: Horizont, Wellen. */
const OpenSea: Loc = {
  floorY: 1560,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="osSky" a={p("skyTop", "#5EC2E6")} b={p("skyBottom", "#FFE3B0")} y2={1000} />
        <circle cx="820" cy="560" r="110" fill="#FFE7A8" />
        <Cloud x={240 - f * 0.15} y={420} s={1.0} color="#FFFFFF" />
        <Skyline x={160} y={990} w={420} color="#B6C6D4" seed={2} maxH={120} />
        <rect x="-40" y="990" width={W + 80} height={H - 990} fill={p("sea", "#2E8FB8")} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${((i * 190 - f * 4) % 1300 + 1300) % 1300 - 150} ${1050 + (i % 6) * 140} q30 -18 60 0 t60 0`} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="7" strokeLinecap="round" />)}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Breaking Bad ================= */
/** Wüste bei Albuquerque: Tafelberge, Gestrüpp, Sand. */
const Desert: Loc = {
  floorY: 1620,
  Back: ({ p }) => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="dsSky" a={p("skyTop", "#4FA3D8")} b={p("skyBottom", "#F6D9A8")} y2={1200} />
        <circle cx="820" cy="380" r="100" fill="#FFF1C2" />
        <Cloud x={220 + f * 0.15} y={420} s={0.9} color="#FFFFFF" />
        <path d="M-80 1150 L120 1150 L170 960 L420 960 L470 1150 L700 1150 L760 1020 L960 1020 L1010 1150 L1160 1150 V1300 H-80Z" fill={p("mesa", "#C46A42")} stroke="#1C1830" strokeWidth="6" strokeLinejoin="round" />
        <path d="M170 1010 H420 M760 1060 H960" stroke="#1C1830" strokeOpacity=".25" strokeWidth="6" />
        <rect x="-80" y="1250" width={W + 160} height={H - 1250} fill={p("sand", "#E3B97A")} stroke="#1C1830" strokeWidth="5" />
        {[[120, 1420], [880, 1380], [420, 1700], [980, 1760], [60, 1820]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse cx="0" cy="0" rx="60" ry="22" fill="#8C8A4E" stroke="#1C1830" strokeWidth="4" />
            <ellipse cx="-20" cy="-14" rx="30" ry="16" fill="#9C9A5A" stroke="#1C1830" strokeWidth="3" />
          </g>
        ))}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Lagerraum: Betonwand, Rolltor, Neonröhre. */
const Storage: Loc = {
  floorY: 1640,
  Back: ({ p }) => (
    <g>
      <Gradient id="sgWall" a={p("concrete", "#9A9AA2")} b={shade(p("concrete", "#9A9AA2"), -0.35)} y2={1500} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-40 ${200 + i * 220} H${W + 40}`} stroke="#1C1830" strokeOpacity=".15" strokeWidth="4" />)}
      <rect x="140" y="80" width="800" height="26" rx="10" fill="#F4FAFC" stroke="#1C1830" strokeWidth="5" />
      <ellipse cx="540" cy="400" rx="560" ry="420" fill="#F4FAFC" opacity=".12" />
      {/* Rolltor oben angeschnitten */}
      <rect x="-40" y="160" width={W + 80} height="160" fill="#C8C8CE" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-40 ${190 + i * 28} H${W + 40}`} stroke="#1C1830" strokeOpacity=".3" strokeWidth="4" />)}
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill={p("floorC", "#7A7A82")} stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Men-of-Letters-Bunker: dunkles Holz, Bücherregale, leuchtender Kartentisch. */
const Bunker: Loc = {
  floorY: 1620,
  Back: ({ p }) => (
    <g>
      <Gradient id="bkWall" a={p("bunkerWall", "#4A3A2C")} b={shade(p("bunkerWall", "#4A3A2C"), -0.4)} y2={1500} />
      {[160, 920].map((x) => <Bookshelf key={x} x={x} y={1300} s={1.6} color="#5A3A22" />)}
      {[300, 780].map((x) => <PendantLamp key={x} x={x} y={-10} drop={420} />)}
      <ellipse cx="540" cy="1360" rx="520" ry="200" fill="#FFD98A" opacity=".14" />
      {/* Kartentisch mit Leuchtfläche */}
      <rect x="140" y="1300" width="800" height="70" rx="10" fill="#6E4A2E" stroke="#1C1830" strokeWidth="6" />
      <rect x="170" y="1310" width="740" height="40" rx="6" fill="#BFE6F2" opacity=".85" />
      <path d="M260 1330 q60 -10 120 0 t120 0 M560 1325 q50 8 100 0 t100 4" stroke="#2B4F8C" strokeWidth="4" fill="none" opacity=".6" />
      <path d="M180 1370 V1500 M900 1370 V1500" stroke="#1C1830" strokeWidth="26" />
      <path d="M180 1370 V1500 M900 1370 V1500" stroke="#6E4A2E" strokeWidth="18" />
      <FloorBoards y={1500} h={H - 1500} color="#3A2A1E" line="#24180E" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Gefängniszelle: Ziegelwand, Pritsche, Gitter im Vordergrund. */
const Cell: Loc = {
  floorY: 1620,
  Back: () => (
    <g>
      <Gradient id="clWall" a="#8C8C96" b="#55555F" y2={1500} />
      {Array.from({ length: 18 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
        <rect key={r + "-" + c} x={c * 170 - 60 + (r % 2) * 85} y={r * 84} width="160" height="76" rx="6" fill="#9A9AA4" opacity=".35" />
      )))}
      <rect x="760" y="520" width="200" height="140" fill="#2B3463" stroke="#1C1830" strokeWidth="6" />
      {[800, 850, 900].map((x) => <path key={x} d={`M${x} 520 V660`} stroke="#1C1830" strokeWidth="10" />)}
      <rect x="620" y="1280" width="440" height="60" rx="8" fill="#D9D4CA" stroke="#1C1830" strokeWidth="5" />
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#6A6A72" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => (
    <g>
      {[30, 150, 527, 905, 1025].map((x) => <rect key={x} x={x} y="-40" width="26" height={H + 80} fill="#3A3A44" stroke="#1C1830" strokeWidth="5" opacity=".9" />)}
      <rect x="-40" y="260" width={W + 80} height="26" fill="#3A3A44" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
};

/* ================= The Big Bang Theory ================= */
/** Wohnung 4A: warme Wände, Whiteboards, Fenster, Sofa. */
const Apt4A: Loc = {
  floorY: 1560,
  Back: ({ p }) => {
    const wall = p("wall4a", "#C9A27A");
    return (
      <g>
        <Gradient id="a4Wall" a={shade(wall, 0.05)} b={shade(wall, -0.3)} y2={1500} />
        <Window x={230} y={1000} w={300} h={420} sky={[p("skyTop", "#3E5C8A"), p("skyBottom", "#E8A26A")]} />
        <Whiteboard x={720} y={900} w={420} h={260} />
        <Whiteboard x={760} y={1240} w={300} h={200} />
        <Frame x={460} y={760} w={120} h={160} color="#2B4F8C" />
        <rect x="-20" y="1460" width={W + 40} height="50" fill={shade(wall, -0.35)} stroke="#1C1830" strokeWidth="4" />
        <FloorBoards y={1500} h={H - 1500} color={p("floor4a", "#8A5A3A")} />
      </g>
    );
  },
  Mid: ({ p }) => (
    <g>
      <Sofa x={540} y={1620} s={1.5} color={p("sofa4a", "#6E5A3A")} />
    </g>
  ),
  Fore: () => <g />,
};

/** Treppenhaus: Stufen, Geländer, Aufzug mit „Außer Betrieb“. */
const Stairwell: Loc = {
  floorY: 1620,
  Back: ({ p }) => {
    const wall = p("stairWall", "#D9C8A6");
    return (
      <g>
        <Gradient id="swWall" a={shade(wall, 0.05)} b={shade(wall, -0.3)} y2={1500} />
        {/* Aufzug */}
        <rect x="620" y="720" width="360" height="760" fill="#9AA2AC" stroke="#1C1830" strokeWidth="6" />
        <path d="M800 720 V1480" stroke="#1C1830" strokeWidth="6" />
        <g transform="translate(800 1000) rotate(-6)">
          <rect x="-150" y="-60" width="300" height="120" fill="#FFF8EA" stroke="#1C1830" strokeWidth="5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Anton" fontSize="40" fill="#D62839">AUSSER</text>
          <text x="0" y="40" textAnchor="middle" fontFamily="Anton" fontSize="40" fill="#D62839">BETRIEB</text>
        </g>
        {/* Treppe links */}
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-40 + i * 50} y={1460 - i * 70} width="560" height="70" fill={shade(wall, -0.15 - i * 0.01)} stroke="#1C1830" strokeWidth="4" />)}
        <path d="M-40 1380 L460 820" stroke="#5A3A22" strokeWidth="18" strokeLinecap="round" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-20 + i * 60} ${1358 - i * 67} V${1450 - i * 70}`} stroke="#5A3A22" strokeWidth="8" />)}
        <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#8A7A62" stroke="#1C1830" strokeWidth="5" />
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Restaurant: warme Säulen, Hängelampen, Nischen. */
const Restaurant: Loc = {
  floorY: 1580,
  Back: ({ p }) => {
    const wall = p("restWall", "#C88A4A");
    return (
      <g>
        <Gradient id="rsWall" a={shade(wall, 0.1)} b={shade(wall, -0.35)} y2={1500} />
        {[120, 540, 960].map((x) => (
          <g key={x}>
            <rect x={x - 50} y="300" width="100" height="1200" fill="#E8D2A8" stroke="#1C1830" strokeWidth="5" />
            <rect x={x - 70} y="280" width="140" height="40" fill="#D9BE8A" stroke="#1C1830" strokeWidth="5" />
          </g>
        ))}
        {[330, 750].map((x) => <PendantLamp key={x} x={x} y={-10} drop={520} />)}
        <ellipse cx="540" cy="900" rx="560" ry="500" fill="#FFD98A" opacity=".12" />
        <Booth x={330} y={1500} s={1.4} color="#7A2E3A" />
        <Booth x={750} y={1500} s={1.4} color="#7A2E3A" />
        <FloorBoards y={1500} h={H - 1500} color="#5A3A22" line="#3A2414" />
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Squid Game ================= */
/** Schlafsaal: weiße Halle, Etagenbetten bis zur Decke, Sparschwein hängt oben. */
const Dorm: Loc = {
  floorY: 1640,
  Back: () => (
    <g>
      <Gradient id="dmWall" a="#E9EEF0" b="#B9C4C8" y2={1500} />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(1080 0) scale(-1 1)" : ""}>
          {Array.from({ length: 6 }, (_, r) => (
            <g key={r}>
              <rect x="-40" y={300 + r * 190} width="380" height="24" fill="#3E9C8A" stroke="#1C1830" strokeWidth="4" />
              <rect x="-40" y={276 + r * 190} width="360" height="24" fill="#F4F2EC" stroke="#1C1830" strokeWidth="3" />
              {[20, 160, 300].map((x) => <path key={x} d={`M${x} ${324 + r * 190} V${470 + r * 190}`} stroke="#2E7A6A" strokeWidth="10" />)}
            </g>
          ))}
          <path d="M340 260 V1500" stroke="#2E7A6A" strokeWidth="12" />
        </g>
      ))}
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#C9CFD2" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Spielfeld: Wand mit gemaltem Himmel, sandiger Boden. */
const GameField: Loc = {
  floorY: 1660,
  Back: () => (
    <g>
      <Gradient id="gfSky" a="#7CC6EC" b="#CDEBF7" y2={1300} />
      {[[200, 400], [700, 300], [900, 620], [380, 760]].map(([x, y], i) => <Cloud key={i} x={x} y={y} s={1.1} color="#FFFFFF" />)}
      <path d="M-40 1260 Q300 1200 540 1250 T1120 1240 V1320 H-40Z" fill="#7BAA5A" stroke="#1C1830" strokeWidth="5" />
      <rect x="-40" y="1300" width={W + 80} height={H - 1300} fill="#E3C79A" stroke="#1C1830" strokeWidth="5" />
      <path d="M-40 1420 H1120" stroke="#C8423A" strokeWidth="8" strokeDasharray="30 18" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Haus des Geldes ================= */
/** Druckerei der Münze: Industriehalle, laufende Druckmaschine. */
const PrintRoom: Loc = {
  floorY: 1640,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="prWall" a="#5A606C" b="#2E323A" y2={1500} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 150 - 20} y="0" width="120" height="60" fill="#FFF6D6" opacity=".25" />)}
        <ellipse cx="540" cy="700" rx="600" ry="420" fill="#FFF6D6" opacity=".06" />
        <PrintingPress x={540} y={1300} s={1.1} phase={f / 6} />
        <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#3E4450" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 200 - 40} 1500 L${i * 260 - 300} ${H}`} stroke="#F6C945" strokeOpacity=".25" strokeWidth="6" />)}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Prison Break ================= */
/** Tattoo-Studio: dunkelrote Wände, Vorlagen, Liege, Lampe. */
const TattooStudio: Loc = {
  floorY: 1620,
  Back: () => (
    <g>
      <Gradient id="tsWall" a="#6E2A2E" b="#3A1618" y2={1500} />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${80 + (i % 4) * 240} ${380 + Math.floor(i / 4) * 300}) rotate(${(i % 3) - 1})`}>
          <rect x="-90" y="-110" width="180" height="220" fill="#F4EEDC" stroke="#1C1830" strokeWidth="4" />
          <path d={`M-50 -40 q50 -60 100 0 q-50 60 -100 0 M-30 40 h60`} stroke="#1C1830" strokeWidth="5" fill="none" />
        </g>
      ))}
      <PendantLamp x={540} y={-10} drop={480} />
      <rect x="160" y="1340" width="760" height="70" rx="20" fill="#2A2A2A" stroke="#1C1830" strokeWidth="5" />
      <path d="M240 1410 V1500 M840 1410 V1500" stroke="#1C1830" strokeWidth="18" />
      <FloorBoards y={1500} h={H - 1500} color="#2A1E1A" line="#140E0C" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Laser-Praxis: weiß, klinisch, Liege. */
const Clinic: Loc = {
  floorY: 1620,
  Back: () => (
    <g>
      <Gradient id="clnWall" a="#F2F6F8" b="#C9D6DC" y2={1500} />
      {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 300} y="420" width="220" height="300" rx="10" fill="#DCEFF6" stroke="#1C1830" strokeWidth="5" />)}
      <rect x="-40" y="1240" width={W + 80} height="24" fill="#B9C6CC" stroke="#1C1830" strokeWidth="4" />
      <rect x="560" y="1350" width="460" height="60" rx="16" fill="#E8ECEF" stroke="#1C1830" strokeWidth="5" />
      <path d="M620 1410 V1500 M960 1410 V1500" stroke="#1C1830" strokeWidth="14" />
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#DCE3E6" stroke="#1C1830" strokeWidth="5" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Haus des Geldes: Tresor ================= */
/** Goldtresor: Stahlwände, Regale mit Barren, runde Tresortür. */
const Vault: Loc = {
  floorY: 1640,
  Back: () => (
    <g>
      <Gradient id="vtWall" a="#4A5260" b="#232830" y2={1500} />
      {Array.from({ length: 4 }, (_, r) => (
        <g key={r}>
          <rect x="-40" y={360 + r * 260} width={W + 80} height="20" fill="#7A8494" stroke="#1C1830" strokeWidth="4" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${i * 110 + 10} ${356 + r * 260} l10 -40 h70 l10 40Z`} fill="#F2C94C" stroke="#1C1830" strokeWidth="3" />
          ))}
        </g>
      ))}
      <circle cx="900" cy="300" r="160" fill="#8A96A6" stroke="#1C1830" strokeWidth="8" opacity=".9" />
      <circle cx="900" cy="300" r="40" fill="#C9D1DA" stroke="#1C1830" strokeWidth="6" />
      {[0, 60, 120, 180, 240, 300].map((d) => <path key={d} d={`M900 300 L${900 + 110 * Math.cos((d * Math.PI) / 180)} ${300 + 110 * Math.sin((d * Math.PI) / 180)}`} stroke="#1C1830" strokeWidth="10" />)}
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#3A404A" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 160 - 40} 1500 L${i * 200 - 260} ${H}`} stroke="#F2C94C" strokeOpacity=".12" strokeWidth="6" />)}
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Game of Thrones ================= */
/** Meereen: Wüstenhimmel, Stufenpyramide, Hügel mit Weide. */
const Meereen: Loc = {
  floorY: 1640,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="mrnSky" a="#E8A25A" b="#F8E2B0" y2={1250} />
        <circle cx="820" cy="420" r="110" fill="#FFF1C2" />
        <Cloud x={260 + f * 0.15} y={360} s={0.9} color="#FFF4DC" />
        {/* Stufenpyramide */}
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={260 + i * 50} y={700 + i * 90} width={560 - i * 100} height="90" fill={i % 2 ? "#C9A06A" : "#D9B27A"} stroke="#1C1830" strokeWidth="5" />)}
        <path d="M-80 1240 Q300 1160 540 1220 T1160 1200 V1400 H-80Z" fill="#B9A060" stroke="#1C1830" strokeWidth="5" />
        <rect x="-80" y="1360" width={W + 160} height={H - 1360} fill="#C9B07A" stroke="#1C1830" strokeWidth="5" />
        {[[120, 1500], [900, 1460], [460, 1820]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="70" ry="22" fill="#9AA05A" stroke="#1C1830" strokeWidth="4" />)}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};


/* ---------------- Krankenzimmer (Florida-Look) ---------------- */
const Hospital: Loc = {
  floorY: 1560,
  Back: ({ p }) => (
    <g>
      <Gradient id="hspWall" a="#BFE6E2" b="#7FC3BE" y2={1500} />
      <Window x={300} y={1300} w={400} h={460} skyline={false} sky={[p("skyTop", "#3B2A6B"), p("skyBottom", "#FF7A9C")]} />
      <Palm x={230} y={1300} s={0.6} />
      <Palm x={390} y={1300} s={0.48} />
      {/* Vorhangschiene + Vorhang */}
      <rect x="560" y="260" width="560" height="14" rx="7" fill="#E8ECEF" stroke="#1C1830" strokeWidth="4" />
      <path d="M980 274 Q1010 700 960 1500 H1120 V274Z" fill="#F4D6E0" stroke="#1C1830" strokeWidth="5" />
      <path d="M1010 300 Q1030 800 1000 1480 M1060 300 Q1075 800 1050 1480" stroke="#1C1830" strokeOpacity=".2" strokeWidth="6" fill="none" />
      {/* Monitor mit EKG */}
      <rect x="560" y="1000" width="230" height="160" rx="14" fill="#1F2A3A" stroke="#1C1830" strokeWidth="6" />
      <path d="M575 1085 H620 L635 1040 L655 1130 L670 1065 L685 1085 H775" stroke="#5DE08A" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M675 1160 V1440" stroke="#1C1830" strokeWidth="10" />
      <rect x="-40" y="1440" width={W + 80} height="64" fill="#5FA8A2" stroke="#1C1830" strokeWidth="4" />
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#E6E1D6" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 150} 1500 L${i * 190 - 120} ${H}`} stroke="#1C1830" strokeOpacity=".18" strokeWidth="4" />)}
      {Array.from({ length: 5 }, (_, i) => <path key={"h" + i} d={`M-40 ${1580 + i * 80} H${W + 40}`} stroke="#1C1830" strokeOpacity=".18" strokeWidth="4" />)}
    </g>
  ),
  Mid: () => (
    <g>
      {/* Krankenhausbett (Seitenansicht, ca. 2 m bei Figur 700) */}
      <g transform="translate(400 1680)">
        <rect x="-330" y="-300" width="30" height="300" rx="8" fill="#C9D6DC" stroke="#1C1830" strokeWidth="5" />
        <rect x="320" y="-230" width="30" height="230" rx="8" fill="#C9D6DC" stroke="#1C1830" strokeWidth="5" />
        <rect x="-310" y="-200" width="640" height="60" rx="10" fill="#C9D6DC" stroke="#1C1830" strokeWidth="5" />
        <rect x="-300" y="-250" width="620" height="60" rx="18" fill="#F4F6F8" stroke="#1C1830" strokeWidth="5" />
        <rect x="-290" y="-292" width="150" height="54" rx="22" fill="#FFFFFF" stroke="#1C1830" strokeWidth="5" />
        <path d="M-120 -250 H320 V-200 H-120Z" fill="#7FB4D8" stroke="#1C1830" strokeWidth="5" />
        <circle cx="-260" cy="-10" r="18" fill="#3B3F4C" stroke="#1C1830" strokeWidth="4" />
        <circle cx="290" cy="-10" r="18" fill="#3B3F4C" stroke="#1C1830" strokeWidth="4" />
      </g>
      {/* Infusionsständer */}
      <g transform="translate(70 1620)">
        <path d="M0 0 V-640 M-40 -640 H40" stroke="#9AA6AE" strokeWidth="12" strokeLinecap="round" />
        <rect x="-34" y="-630" width="56" height="100" rx="14" fill="#DDF3FF" stroke="#1C1830" strokeWidth="5" />
        <path d="M-6 -530 Q-10 -300 60 -240" stroke="#1C1830" strokeWidth="4" fill="none" />
        <path d="M-60 0 H60" stroke="#9AA6AE" strokeWidth="12" strokeLinecap="round" />
      </g>
    </g>
  ),
  Fore: () => <g />,
};

/* ---------------- Schließfächer (Besucherzentrum im Sumpf) ---------------- */
const Lockers: Loc = {
  floorY: 1620,
  Back: ({ p }) => (
    <g>
      <Gradient id="lkWall" a="#E9D8B4" b="#B99A6A" y2={1500} />
      <Window x={540} y={560} w={760} h={300} skyline={false} sky={["#7FB89A", "#3E6E4E"]} />
      {[-0.5, 0.5].map((k) => <path key={k} d={`M${540 + k * 600} 560 q30 -120 60 0 q-10 -80 40 -60`} stroke="#2F5A3A" strokeWidth="10" fill="none" />)}
      <rect x="-40" y="660" width={W + 80} height="16" fill="#8A6A44" stroke="#1C1830" strokeWidth="4" />
      {/* Schließfachreihe */}
      {Array.from({ length: 7 }, (_, i) => {
        const x = 20 + i * 150, n = 14 + i;
        return (
          <g key={i}>
            <rect x={x} y="760" width="140" height="740" fill={n === 17 ? p("accent", "#E8B84C") : "#5E8C8A"} stroke="#1C1830" strokeWidth="5" />
            <rect x={x + 10} y="772" width="120" height="350" rx="6" fill={n === 17 ? "#F2CC6A" : "#6E9E9C"} stroke="#1C1830" strokeWidth="4" />
            <rect x={x + 10} y="1136" width="120" height="350" rx="6" fill={n === 17 ? "#F2CC6A" : "#6E9E9C"} stroke="#1C1830" strokeWidth="4" />
            {[0, 1, 2].map((k) => <path key={k} d={`M${x + 35} ${800 + k * 18} H${x + 105}`} stroke="#1C1830" strokeOpacity=".4" strokeWidth="4" />)}
            <rect x={x + 96} y="950" width="14" height="40" rx="4" fill="#C9D6DC" stroke="#1C1830" strokeWidth="3" />
            <text x={x + 70} y="1080" textAnchor="middle" fontFamily="Anton" fontSize="44" fill="#1C1830">{n}</text>
          </g>
        );
      })}
      <rect x="-40" y="1500" width={W + 80} height={H - 1500} fill="#8C7A62" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-40 ${1560 + i * 70} H${W + 40}`} stroke="#1C1830" strokeOpacity=".2" strokeWidth="4" />)}
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= SpongeBob ================= */
/** Burger-Restaurant unter Wasser: Holzplanken, Bullaugen, Bestelltresen, aufsteigende Blasen. */
const KrustyKrab: Loc = {
  floorY: 1620,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="kkWall" a="#D9A866" b="#A8743E" y2={1520} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 100 - 20} 0 V1520`} stroke="#1C1830" strokeOpacity=".18" strokeWidth="5" />)}
        {[200, 540, 880].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="520" r="128" fill="#8A6A3A" stroke="#1C1830" strokeWidth="6" />
            <circle cx={cx} cy="520" r="100" fill="#3FA9D6" stroke="#1C1830" strokeWidth="6" />
            <path d={`M${cx - 60} 470 Q${cx - 40} 440 ${cx - 10} 450`} stroke="#fff" strokeOpacity=".5" strokeWidth="8" fill="none" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={k} cx={cx + 112 * Math.cos(k * 0.785)} cy={520 + 112 * Math.sin(k * 0.785)} r="7" fill="#E8C24C" stroke="#1C1830" strokeWidth="3" />)}
          </g>
        ))}
        {/* Bestelltresen */}
        <rect x="-40" y="980" width={W + 80} height="40" fill="#6A4A2A" stroke="#1C1830" strokeWidth="5" />
        <rect x="-40" y="1020" width={W + 80} height="500" fill="#B88850" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-40 ${1080 + i * 80} H${W + 40}`} stroke="#1C1830" strokeOpacity=".2" strokeWidth="5" />)}
        <rect x="640" y="760" width="300" height="220" rx="16" fill="#E8EEF2" stroke="#1C1830" strokeWidth="6" />
        <text x="790" y="840" textAnchor="middle" fontFamily="Anton" fontSize="54" fill="#1C1830">BURGER</text>
        <text x="790" y="920" textAnchor="middle" fontFamily="Anton" fontSize="48" fill="#D62839">2,00 $</text>
        <rect x="-40" y="1520" width={W + 80} height={H - 1520} fill="#5E8CA8" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-40 ${1580 + i * 60} H${W + 40}`} stroke="#1C1830" strokeOpacity=".15" strokeWidth="4" />)}
        {Array.from({ length: 10 }, (_, i) => {
          const y = 1700 - ((f * (1.4 + (i % 3) * 0.5) + i * 190) % 1800);
          return <circle key={i} cx={60 + i * 104 + Math.sin((f + i * 20) / 18) * 12} cy={y} r={8 + (i % 4) * 5} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="4" />;
        })}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Harry Potter ================= */
/** Zaubererbank: Marmorhalle, Säulen, hoher Schaltertresen, goldene Leuchter. */
const Gringotts: Loc = {
  floorY: 1640,
  Back: () => (
    <g>
      <Gradient id="grWall" a="#F2E8D6" b="#CDBB98" y2={1520} />
      {[90, 360, 720, 990].map((x, i) => (
        <g key={i}>
          <rect x={x - 50} y="160" width="100" height="1360" fill="#EFE4CE" stroke="#1C1830" strokeWidth="5" />
          {[0, 1, 2].map((k) => <path key={k} d={`M${x - 30 + k * 30} 190 V1500`} stroke="#1C1830" strokeOpacity=".12" strokeWidth="5" />)}
          <rect x={x - 66} y="140" width="132" height="34" fill="#E2D2B2" stroke="#1C1830" strokeWidth="5" />
          <rect x={x - 66} y="1490" width="132" height="34" fill="#E2D2B2" stroke="#1C1830" strokeWidth="5" />
        </g>
      ))}
      {[225, 855].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 160 V300`} stroke="#1C1830" strokeWidth="5" />
          <path d={`M${x - 90} 330 Q${x} 400 ${x + 90} 330 Z`} fill="#E8B84C" stroke="#1C1830" strokeWidth="5" />
          {[-80, -40, 0, 40, 80].map((d) => <g key={d}><rect x={x + d - 5} y="296" width="10" height="34" fill="#FFF8EA" stroke="#1C1830" strokeWidth="3" /><ellipse cx={x + d} cy="288" rx="6" ry="10" fill="#FFD23F" /></g>)}
        </g>
      ))}
      {/* Schaltertresen */}
      <rect x="-40" y="1060" width={W + 80} height="30" fill="#4A2E1E" stroke="#1C1830" strokeWidth="5" />
      <rect x="-40" y="1090" width={W + 80} height="430" fill="#7A4A2E" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 190 - 10} y="1130" width="150" height="340" rx="8" fill="none" stroke="#1C1830" strokeOpacity=".35" strokeWidth="5" />)}
      {[[160, 1060], [520, 1060], [880, 1060]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 50} y={y - 70} width="100" height="70" fill="#F4EAD0" stroke="#1C1830" strokeWidth="4" />
          <ellipse cx={x + 70} cy={y - 10} rx="26" ry="10" fill="#E8B84C" stroke="#1C1830" strokeWidth="3" />
          <ellipse cx={x + 70} cy={y - 22} rx="26" ry="10" fill="#F2C94C" stroke="#1C1830" strokeWidth="3" />
        </g>
      ))}
      <rect x="-40" y="1520" width={W + 80} height={H - 1520} fill="#E6DCC6" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 9 }, (_, i) => Array.from({ length: 5 }, (_, r) => (r + i) % 2 ? <rect key={i + "-" + r} x={i * 130 - 40} y={1520 + r * 84} width="130" height="84" fill="#CDBF9F" /> : null))}
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Zauberstabladen: Regale bis zur Decke voller schmaler Schachteln. */
const WandShop: Loc = {
  floorY: 1640,
  Back: () => (
    <g>
      <Gradient id="wsWall" a="#5A3E2A" b="#2E1E14" y2={1520} />
      {Array.from({ length: 9 }, (_, r) => (
        <g key={r}>
          <rect x="-40" y={200 + r * 140} width={W + 80} height="16" fill="#7A5236" stroke="#1C1830" strokeWidth="4" />
          {Array.from({ length: 12 }, (_, i) => {
            const c = ["#8C6A4A", "#6E8A7A", "#9A7A5A", "#5E6E8A", "#A88A60"][(i * 3 + r) % 5];
            const h = 100 - ((i * 7 + r * 3) % 4) * 6;
            return <rect key={i} x={i * 92 + (r % 2) * 20 - 10} y={200 + r * 140 - h} width="80" height={h} rx="4" fill={c} stroke="#1C1830" strokeWidth="3" />;
          })}
        </g>
      ))}
      <path d="M900 140 L960 1520 M1000 140 L1060 1520" stroke="#A87A4E" strokeWidth="14" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${902 + i * 5} ${240 + i * 110} H${1004 + i * 5}`} stroke="#A87A4E" strokeWidth="10" />)}
      <rect x="-40" y="1520" width={W + 80} height={H - 1520} fill="#4A3222" stroke="#1C1830" strokeWidth="5" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-40 ${1580 + i * 66} H${W + 40}`} stroke="#000" strokeOpacity=".25" strokeWidth="4" />)}
      <path d="M-40 0 L420 0 L120 1520 L-40 1520Z" fill="#FFE9B0" opacity=".08" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/** Große Halle: Sternenhimmel-Decke, hohe Bogenfenster, schwebende Kerzen, lange Tafel. */
const GreatHall: Loc = {
  floorY: 1640,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="ghSky" a="#141A3A" b="#3A3060" y2={900} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 137) % W} cy={(i * 89) % 820 + 20} r={2 + (i % 3)} fill="#FFF8EA" opacity={0.4 + ((i + Math.floor(f / 8)) % 4) * 0.15} />)}
        <rect x="-40" y="880" width={W + 80} height="640" fill="#6E665E" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 8 }, (_, r) => Array.from({ length: 9 }, (_, i) => <rect key={r + "-" + i} x={i * 140 - 40 + (r % 2) * 70} y={880 + r * 80} width="140" height="80" fill="none" stroke="#1C1830" strokeOpacity=".22" strokeWidth="4" />))}
        {[180, 900].map((x, i) => (
          <g key={i}>
            <path d={`M${x - 90} 1400 V1000 Q${x} 860 ${x + 90} 1000 V1400Z`} fill="#3E5A8A" stroke="#1C1830" strokeWidth="6" />
            <path d={`M${x} 900 V1400 M${x - 90} 1150 H${x + 90}`} stroke="#1C1830" strokeWidth="5" />
          </g>
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const x = 120 + i * 105, y = 420 + (i % 3) * 120 + Math.sin((f + i * 17) / 22) * 14;
          return <g key={i}><rect x={x - 9} y={y} width="18" height="60" fill="#FFF8EA" stroke="#1C1830" strokeWidth="3" /><ellipse cx={x} cy={y - 10} rx="8" ry="14" fill="#FFD23F" /><circle cx={x} cy={y - 10} r="30" fill="#FFD23F" opacity=".12" /></g>;
        })}
        <rect x="-40" y="1300" width={W + 80} height="40" fill="#8A5A34" stroke="#1C1830" strokeWidth="5" />
        <rect x="-40" y="1340" width={W + 80} height="180" fill="#5E3A22" stroke="#1C1830" strokeWidth="5" />
        {[100, 330, 560, 790, 1000].map((x, i) => <ellipse key={i} cx={x} cy="1300" rx="44" ry="12" fill="#E8B84C" stroke="#1C1830" strokeWidth="3" />)}
        <rect x="-40" y="1520" width={W + 80} height={H - 1520} fill="#5A524A" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-40 ${1580 + i * 66} H${W + 40}`} stroke="#000" strokeOpacity=".2" strokeWidth="4" />)}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ================= Friends ================= */
/** Café-Wand: Backstein, hohe Fenster, Hängelampen (eigener Stil, ohne Original-Logo). */
const CafeWall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Gradient id={id} a="#9A5238" b="#6A3424" y2={1500} />
    {Array.from({ length: 22 }, (_, r) => (
      <g key={r}>
        <path d={`M-40 ${r * 68} H${W + 40}`} stroke="#3A1A10" strokeOpacity=".35" strokeWidth="5" />
        {Array.from({ length: 9 }, (_, c) => <path key={c} d={`M${c * 140 + (r % 2) * 70 - 30} ${r * 68} V${r * 68 + 68}`} stroke="#3A1A10" strokeOpacity=".3" strokeWidth="5" />)}
      </g>
    ))}
    <ellipse cx="540" cy="760" rx="640" ry="640" fill="#FFD98A" opacity=".14" />
  </g>
);

const MenuBoard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-200" y="-150" width="400" height="300" rx="14" fill="#24382E" stroke="#1C1830" strokeWidth="8" />
    <rect x="-186" y="-136" width="372" height="272" rx="8" fill="none" stroke="#8A6A3A" strokeWidth="6" />
    <text x="0" y="-70" textAnchor="middle" fontFamily="Anton" fontSize="50" fill="#F4F0E4" letterSpacing="4">KAFFEE</text>
    {["LATTE", "ESPRESSO", "TEE", "MUFFINS"].map((t, i) => <text key={t} x={i % 2 ? 30 : -160} y={i < 2 ? 10 : 80} fontFamily="Anton" fontSize="40" fill="#F4F0E4">{t}</text>)}
  </g>
);

/** Café mit orangem Sofa (Friends-Stammcafé, eigener Stil). */
const CentralPerk: Loc = {
  floorY: 1560,
  Back: () => (
    <g>
      <CafeWall id="cpWall" />
      <Window x={250} y={1080} w={330} h={600} sky={["#5E8CC8", "#C8DDEA"]} skyline />
      <Window x={830} y={1080} w={330} h={600} sky={["#5E8CC8", "#C8DDEA"]} skyline />
      <rect x="380" y="600" width="320" height="110" rx="16" fill="#2E5A3A" stroke="#1C1830" strokeWidth="7" />
      <text x="540" y="678" textAnchor="middle" fontFamily="Anton" fontSize="66" fill="#F4F0E4" letterSpacing="8">CAFÉ</text>
      {[140, 540, 940].map((x) => <PendantLamp key={x} x={x} y={-10} drop={340} />)}
      <FloorBoards y={1500} h={H - 1500} color="#6A4028" line="#3A2214" />
      <Rug x={540} y={1700} w={900} color="#7A3A4A" color2="#E8A33D" />
    </g>
  ),
  Mid: () => (
    <g>
      <Sofa x={540} y={1600} s={1.9} color="#D9782E" />
    </g>
  ),
  Fore: () => (
    <g>
      <Plant x={-20} y={2010} s={2.0} />
      <Lamp x={1060} y={2000} s={2.2} />
    </g>
  ),
};

/** Café-Theke mit Preistafel und Espressomaschine. */
const CentralPerkBar: Loc = {
  floorY: 1560,
  Back: () => (
    <g>
      <CafeWall id="cpbWall" />
      <MenuBoard x={230} y={760} />
      <Shelf />
      {[180, 900].map((x) => <PendantLamp key={x} x={x} y={-10} drop={300} />)}
      <FloorBoards y={1500} h={H - 1500} color="#6A4028" line="#3A2214" />
    </g>
  ),
  Mid: () => (
    <g>
      <BarCounter x={540} y={1560} w={1240} color="#7A4A2A" color2="#5A3420" />
      <g transform="translate(860 1284)">
        <rect x="-110" y="-190" width="220" height="190" rx="14" fill="#C9CED6" stroke="#1C1830" strokeWidth="7" />
        <rect x="-90" y="-170" width="180" height="60" rx="8" fill="#8D949E" stroke="#1C1830" strokeWidth="5" />
        <path d="M-50 -110 V-70 M50 -110 V-70" stroke="#1C1830" strokeWidth="14" />
        <circle cx="0" cy="-140" r="16" fill="#D62839" stroke="#1C1830" strokeWidth="5" />
      </g>
    </g>
  ),
  Fore: () => (
    <g>
      <Stool x={60} y={2060} s={2.2} color="#2E5A3A" />
      <Stool x={1030} y={2080} s={2.4} color="#2E5A3A" />
    </g>
  ),
};

const Shelf: React.FC = () => (
  <g>
    <rect x="600" y="620" width="420" height="24" fill="#7A4A2A" stroke="#1C1830" strokeWidth="6" />
    <rect x="600" y="820" width="420" height="24" fill="#7A4A2A" stroke="#1C1830" strokeWidth="6" />
    {[640, 720, 800, 880, 960].map((x, i) => <g key={x} transform={`translate(${x} 620) scale(.55)`}><path d="M-56 -104 H56 Q54 -20 40 -6 Q34 0 24 0 H-24 Q-34 0 -40 -6 Q-54 -20 -56 -104Z" fill={["#F4F0E4", "#E8D9B8", "#D9E6EE", "#F2D7C8", "#F4F0E4"][i]} stroke="#1C1830" strokeWidth="8" /></g>)}
    {[660, 760, 860, 960].map((x, i) => <rect key={x} x={x - 30} y={740} width="60" height="80" rx="6" fill={["#8A5A3A", "#C8423A", "#5E8A5A", "#E8A33D"][i]} stroke="#1C1830" strokeWidth="5" />)}
  </g>
);


/* ================= Maxton Hall ================= */
/** Flur im Haus der Familie Bell: Tapete, Treppe links mit Liftschiene, Fenster, Familienfotos (eigener Stil). */
const STEP_W = 66, STEP_H = 64, STEP_X0 = 540, STEP_N = 9;
const BellHouse: Loc = {
  floorY: 1600,
  Back: () => (
    <g>
      <Gradient id="bhWall" a="#E2C79C" b="#B8946A" y2={1560} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 72 - 10} y="-80" width="14" height="1660" fill="#C9A878" opacity=".45" />)}
      {Array.from({ length: 16 }, (_, i) => Array.from({ length: 12 }, (_, r) => <circle key={i + "-" + r} cx={i * 72 + 26} cy={r * 130 + 40} r="7" fill="#A8845A" opacity=".35" />))}
      <ellipse cx="760" cy="700" rx="520" ry="560" fill="#FFD98A" opacity=".14" />
      <Window x={820} y={1010} w={300} h={400} sky={["#8FA6C0", "#DCE3EA"]} skyline={false} />
      {/* Reihenhäuser hinterm Fenster */}
      {[700, 790, 880, 950].map((x, i) => <g key={x}><rect x={x - 44} y={900 + (i % 2) * 20} width="88" height={110 - (i % 2) * 20} fill="#9A5A44" opacity=".9" /><path d={`M${x - 50} ${900 + (i % 2) * 20} L${x} ${860 + (i % 2) * 20} L${x + 50} ${900 + (i % 2) * 20}Z`} fill="#4A5468" /></g>)}
      <rect x="-20" y="1500" width={W + 40} height="60" fill="#8A6A48" stroke="#1C1830" strokeWidth="4" />
      <FloorBoards y={1560} h={H - 1560} color="#7A5234" line="#4A3020" />
      <Rug x={760} y={1760} w={640} color="#5E7A5A" color2="#E8C47A" />
    </g>
  ),
  Mid: () => (
    <g>
      {/* Treppe nach links oben, Wangen-Seitenansicht */}
      {Array.from({ length: STEP_N }, (_, i) => (
        <rect key={i} x={-80} y={1560 - (i + 1) * STEP_H} width={STEP_X0 - i * STEP_W + 80} height={STEP_H} fill={i % 2 ? "#9A6A42" : "#A87448"} stroke="#1C1830" strokeWidth="5" />
      ))}
      {Array.from({ length: STEP_N }, (_, i) => <rect key={"t" + i} x={STEP_X0 - i * STEP_W - 8} y={1560 - (i + 1) * STEP_H - 8} width="16" height="12" fill="#6A4428" />)}
      {/* Liftschiene parallel zur Treppe */}
      <path d={`M${STEP_X0 + 40} 1470 L${STEP_X0 - STEP_N * STEP_W - 40} ${1470 - ((STEP_N * STEP_W + 80) * STEP_H) / STEP_W}`} stroke="#1C1830" strokeWidth="26" strokeLinecap="round" />
      <path d={`M${STEP_X0 + 40} 1470 L${STEP_X0 - STEP_N * STEP_W - 40} ${1470 - ((STEP_N * STEP_W + 80) * STEP_H) / STEP_W}`} stroke="#B9C0C8" strokeWidth="14" strokeLinecap="round" />
      <path d={`M${STEP_X0 + 40} 1470 V1560`} stroke="#1C1830" strokeWidth="18" />
    </g>
  ),
  Fore: () => <g />,
};

/** Elite-Internat von außen: Schloss aus Sandstein, Türme, Spitzbogenfenster, Rasen, Kiesweg (ohne Wappen, ohne Schriftzug). */
const MaxtonHall: Loc = {
  floorY: 1660,
  Back: () => {
    const f = useCurrentFrame();
    const stone = "#BDB09A", stoneD = "#9A8C74", slate = "#4A5468";
    const Win: React.FC<{ x: number; y: number; w?: number; h?: number; lit?: boolean }> = ({ x, y, w = 56, h = 110, lit }) => (
      <g>
        <path d={`M${x - w / 2} ${y} V${y - h + w / 2} Q${x} ${y - h - w / 3} ${x + w / 2} ${y - h + w / 2} V${y}Z`} fill={lit ? "#F2C66A" : "#2E3A4E"} stroke="#1C1830" strokeWidth="5" />
        <path d={`M${x} ${y} V${y - h + 6} M${x - w / 2} ${y - h * 0.45} H${x + w / 2}`} stroke="#1C1830" strokeWidth="3" opacity=".6" />
      </g>
    );
    return (
      <g>
        <Gradient id="mhSky" a="#7F98B8" b="#DCE3EA" y2={1100} />
        <Cloud x={200 + f * 0.2} y={300} s={1.2} color="#F2F4F7" />
        <Cloud x={820 - f * 0.12} y={420} s={0.9} color="#F2F4F7" />
        {/* Seitenflügel */}
        <rect x="-60" y="760" width={W + 120} height="660" fill={stone} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={i * 52 - 60} y="730" width="30" height="34" fill={stone} stroke="#1C1830" strokeWidth="5" />)}
        {[60, 190, 320, 760, 890, 1020].map((x, i) => <g key={x}><Win x={x} y={1010} lit={i % 3 === 1} /><Win x={x} y={1300} lit={i % 2 === 0} /></g>)}
        {/* Seitentürme */}
        {[140, 940].map((x) => (
          <g key={x}>
            <rect x={x - 90} y="520" width="180" height="900" fill={stoneD} stroke="#1C1830" strokeWidth="6" />
            <path d={`M${x - 110} 530 L${x} 300 L${x + 110} 530Z`} fill={slate} stroke="#1C1830" strokeWidth="6" />
            <Win x={x} y={720} w={60} h={120} lit />
          </g>
        ))}
        {/* Mittelturm mit Tor */}
        <rect x="380" y="440" width="320" height="980" fill={stoneD} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={380 + i * 56} y="404" width="34" height="40" fill={stoneD} stroke="#1C1830" strokeWidth="5" />)}
        <circle cx="540" cy="580" r="62" fill="#F4F0E4" stroke="#1C1830" strokeWidth="6" />
        <path d="M540 580 V538 M540 580 L568 596" stroke="#1C1830" strokeWidth="6" strokeLinecap="round" />
        <Win x={480} y={870} w={60} h={130} lit /><Win x={600} y={870} w={60} h={130} />
        <path d="M450 1420 V1230 Q540 1110 630 1230 V1420Z" fill="#4A2E1C" stroke="#1C1830" strokeWidth="6" />
        <path d="M540 1150 V1420" stroke="#1C1830" strokeWidth="5" />
        {/* Efeu */}
        {[[-20, 1100], [300, 1250], [800, 1180], [1060, 1050]].map(([x, y], i) => <g key={i}>{Array.from({ length: 7 }, (_, j) => <circle key={j} cx={x + (j % 3) * 30} cy={y + j * 40} r="26" fill={j % 2 ? "#4E7A3A" : "#5E8A46"} opacity=".9" />)}</g>)}
        {/* Rasen und Kiesweg */}
        <rect x="-60" y="1420" width={W + 120} height={H - 1400} fill="#6E9A4E" stroke="#1C1830" strokeWidth="5" />
        <path d={`M450 1420 H630 L900 ${H + 20} H180Z`} fill="#D6C8A4" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={300 + ((i * 97) % 480)} cy={1480 + ((i * 53) % 420)} r="4" fill="#A89A78" />)}
      </g>
    );
  },
  Mid: () => (
    <g>
      {[60, 1020].map((x) => <g key={x}><ellipse cx={x} cy="1470" rx="110" ry="60" fill="#3E6A30" stroke="#1C1830" strokeWidth="6" /><ellipse cx={x - 20} cy="1452" rx="50" ry="22" fill="#5E8A46" opacity=".7" /></g>)}
    </g>
  ),
  Fore: () => <g />,
};


/* ================= Schöne Bescherung ================= */
/** Punkte in gleichem Abstand entlang einer Linienfolge (für Lichterketten). */
const alongPath = (pts: [number, number][], gap: number) => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(len / gap));
    for (let k = 0; k < n; k++) out.push([x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n]);
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const rectPath = (x: number, y: number, w: number, h: number): [number, number][] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const BULB_COLS = ["#FFE7A3", "#FFF4D6", "#FFD36B", "#FF6B5E", "#7FD0FF", "#8EE08A"];

/** Schaltzustand der Lichter in der aktuellen Szene: Szenenfeld `lightsOn` (Wort/Frame, ab dann an; fehlt = immer an) und `lightsOff` (ab dann aus). */
function useLights() {
  const { index, at } = useScene();
  const v = useVideo();
  const f = useCurrentFrame();
  const sc: any = v.scenes[index] ?? {};
  const cue = (c: any) => (typeof c === "number" ? c : at(c, 0));
  const onAt = sc.lightsOn === undefined ? -999 : sc.lightsOn === false ? Infinity : cue(sc.lightsOn);
  const offAt = sc.lightsOff === undefined ? Infinity : cue(sc.lightsOff);
  if (f >= offAt) { const k = f - offAt; return k < 8 && k % 3 === 0 ? 0.6 : 0; }
  if (f < onAt) return 0;
  const k = f - onAt;
  if (k < 14) return [0, 1, 0, 0.3, 1, 1, 0, 1][k % 8] ?? 1; // Flackern beim Einstecken
  return 1;
}

const GRIS = {
  roof: [[110, 820], [540, 470], [970, 820]] as [number, number][],
  eave: [[60, 830], [1020, 830]] as [number, number][],
  wins: [[170, 900, 190, 210], [445, 900, 190, 210], [720, 900, 190, 210], [170, 1170, 190, 200], [720, 1170, 190, 200]] as [number, number, number, number][],
  door: [445, 1160, 190, 260] as [number, number, number, number],
};

const GriswoldBulbs: React.FC<{ on: number }> = ({ on }) => {
  const f = useCurrentFrame();
  const lines: [number, number][][] = [
    GRIS.roof, GRIS.eave,
    [[80, 830], [80, 1420]], [[1000, 830], [1000, 1420]],
    ...GRIS.wins.map(([x, y, w, h]) => rectPath(x - 14, y - 14, w + 28, h + 28)),
    rectPath(GRIS.door[0] - 16, GRIS.door[1] - 16, GRIS.door[2] + 32, GRIS.door[3] + 16),
    [[540, 470], [540, 820]], [[320, 650], [320, 830]], [[760, 650], [760, 830]],
  ];
  const pts = lines.flatMap((l) => alongPath(l, 24));
  return (
    <g>
      {on > 0 && <ellipse cx="540" cy="980" rx="720" ry="640" fill="url(#grGlow)" opacity={on} />}
      {pts.map(([x, y], i) => {
        const c = BULB_COLS[i % BULB_COLS.length];
        const tw = 0.7 + 0.3 * Math.sin(f / 5 + i * 1.7);
        return (
          <g key={i}>
            {on > 0 && <circle cx={x} cy={y} r="15" fill={c} opacity={0.28 * on * tw} />}
            <circle cx={x} cy={y} r="6.5" fill={on > 0 ? c : "#4A4E5E"} stroke="#1C1830" strokeWidth="2" opacity={on > 0 ? 0.6 + 0.4 * tw : 1} />
          </g>
        );
      })}
    </g>
  );
};

/** Vorstadthaus der Griswolds bei Nacht im Schnee, mit Lichterketten (eigene Zeichnung, kein Filmbild). */
const Griswold: Loc = {
  floorY: 1680,
  Back: () => {
    const f = useCurrentFrame();
    const on = useLights();
    return (
      <g>
        <defs>
          <radialGradient id="grGlow"><stop offset="0" stopColor="#FFD98A" stopOpacity=".55" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
        </defs>
        <Gradient id="grSky" a="#0B1030" b="#2B3A6E" y2={1300} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 131) % 440 + 20} r={i % 5 === 0 ? 3.5 : 2} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
        <circle cx="900" cy="230" r="70" fill="#F4F0E4" opacity=".9" />
        {/* Nachbarhäuser */}
        <rect x="-120" y="1010" width="200" height="420" fill="#2A3150" stroke="#1C1830" strokeWidth="5" />
        <rect x="1010" y="1000" width="200" height="430" fill="#2A3150" stroke="#1C1830" strokeWidth="5" />
        {/* Haus */}
        <rect x="80" y="820" width="920" height="600" fill={on > 0 ? "#6E5A4E" : "#3C3448"} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M80 ${850 + i * 48} H1000`} stroke="#1C1830" strokeOpacity=".18" strokeWidth="4" />)}
        <path d="M60 830 L540 450 L1020 830Z" fill="#2E2A3E" stroke="#1C1830" strokeWidth="6" />
        <path d="M90 812 L540 462 L990 812 L970 822 L540 490 L110 822Z" fill="#F4F6FA" />
        {GRIS.wins.map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill={on > 0 ? "#F6C870" : "#1E2440"} stroke="#1C1830" strokeWidth="6" />
            <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke="#1C1830" strokeWidth="4" />
            <rect x={x - 12} y={y + h} width={w + 24} height="16" fill="#F4F6FA" stroke="#1C1830" strokeWidth="4" />
          </g>
        ))}
        <rect x={GRIS.door[0]} y={GRIS.door[1]} width={GRIS.door[2]} height={GRIS.door[3]} fill="#6A2A2A" stroke="#1C1830" strokeWidth="6" />
        <circle cx={GRIS.door[0] + GRIS.door[2] / 2} cy={GRIS.door[1] + 90} r="46" fill="none" stroke="#3E7A3A" strokeWidth="18" />
        <circle cx={GRIS.door[0] + GRIS.door[2] - 34} cy={GRIS.door[1] + 150} r="8" fill="#E8C47A" />
        <GriswoldBulbs on={on} />
        {/* Schnee am Boden */}
        <rect x="-80" y="1420" width={W + 160} height={H - 1400} fill={on > 0 ? "#E8ECF6" : "#9AA4C0"} stroke="#1C1830" strokeWidth="5" />
        <path d={`M-80 1440 Q200 1400 420 1440 T900 1430 T${W + 80} 1440`} fill="none" stroke="#fff" strokeWidth="10" opacity=".7" />
        <path d={`M440 1420 L380 ${H + 20} H700 L640 1420Z`} fill={on > 0 ? "#C9CFDC" : "#7A84A0"} />
      </g>
    );
  },
  Mid: () => {
    const on = useLights();
    const f = useCurrentFrame();
    return (
      <g>
        {/* Büsche mit Lichtern */}
        {[150, 930].map((x, j) => (
          <g key={x}>
            <ellipse cx={x} cy="1440" rx="130" ry="70" fill="#24402E" stroke="#1C1830" strokeWidth="6" />
            <path d={`M${x - 120} 1440 Q${x} 1350 ${x + 120} 1440`} fill="#F4F6FA" opacity=".85" />
            {Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI, bx = x + Math.cos(a) * 110, by = 1450 - Math.sin(a) * 55;
              const c = BULB_COLS[(i + j) % BULB_COLS.length];
              return <circle key={i} cx={bx} cy={by} r="7" fill={on > 0 ? c : "#4A4E5E"} stroke="#1C1830" strokeWidth="2" opacity={on > 0 ? 0.7 + 0.3 * Math.sin(f / 4 + i) : 1} />;
            })}
          </g>
        ))}
      </g>
    );
  },
  Fore: () => {
    const f = useCurrentFrame();
    return (
      <g>
        {Array.from({ length: 46 }, (_, i) => {
          const x = (i * 197 + Math.sin((f + i * 30) / 30) * 40) % 1160 - 40;
          const y = ((f * (2 + (i % 4)) + i * 211) % 2000) - 60;
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3) * 2} fill="#fff" opacity=".85" />;
        })}
      </g>
    );
  },
};

/* ================= Kevin – Allein zu Haus ================= */
/** Backsteinhaus in verschneiter Vorstadt bei Nacht (eigene Zeichnung, kein Filmbild). */
const McHouse: Loc = {
  floorY: 1680,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="mcSky" a="#0B1030" b="#2B3A6E" y2={1300} />
        {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 131) % 420 + 20} r={i % 5 === 0 ? 3.5 : 2} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
        <rect x="-120" y="1010" width="200" height="420" fill="#2A3150" stroke="#1C1830" strokeWidth="5" />
        <rect x="1010" y="1000" width="200" height="430" fill="#2A3150" stroke="#1C1830" strokeWidth="5" />
        {/* Backsteinfassade */}
        <rect x="80" y="820" width="920" height="600" fill="#8E3B2E" stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M80 ${850 + i * 38} H1000`} stroke="#5E2218" strokeOpacity=".55" strokeWidth="3" />)}
        {Array.from({ length: 15 }, (_, r) => Array.from({ length: 12 }, (_, c) => <path key={`${r}-${c}`} d={`M${80 + c * 80 + (r % 2) * 40} ${812 + r * 38 + 38} v38`} stroke="#5E2218" strokeOpacity=".4" strokeWidth="3" />))}
        <path d="M60 830 L540 470 L1020 830Z" fill="#2E2A3E" stroke="#1C1830" strokeWidth="6" />
        <path d="M90 812 L540 482 L990 812 L970 822 L540 510 L110 822Z" fill="#F4F6FA" />
        {/* Schornstein */}
        <rect x="780" y="540" width="90" height="170" fill="#8E3B2E" stroke="#1C1830" strokeWidth="6" />
        <rect x="770" y="530" width="110" height="26" fill="#F4F6FA" stroke="#1C1830" strokeWidth="5" />
        {GRIS.wins.map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x - 26} y={y} width="22" height={h} fill="#1F3A2A" stroke="#1C1830" strokeWidth="4" />
            <rect x={x + w + 4} y={y} width="22" height={h} fill="#1F3A2A" stroke="#1C1830" strokeWidth="4" />
            <rect x={x} y={y} width={w} height={h} fill="#F6C870" stroke="#F4F0E4" strokeWidth="10" />
            <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1C1830" strokeWidth="4" />
            <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke="#F4F0E4" strokeWidth="6" />
          </g>
        ))}
        <rect x={GRIS.door[0] - 20} y={GRIS.door[1] - 20} width={GRIS.door[2] + 40} height={GRIS.door[3] + 20} fill="#F4F0E4" stroke="#1C1830" strokeWidth="6" />
        <rect x={GRIS.door[0]} y={GRIS.door[1]} width={GRIS.door[2]} height={GRIS.door[3]} fill="#1F3A2A" stroke="#1C1830" strokeWidth="6" />
        <circle cx={GRIS.door[0] + GRIS.door[2] / 2} cy={GRIS.door[1] + 90} r="46" fill="none" stroke="#3E7A3A" strokeWidth="18" />
        <circle cx={GRIS.door[0] + GRIS.door[2] / 2} cy={GRIS.door[1] + 52} r="10" fill="#C8323A" />
        <circle cx={GRIS.door[0] + GRIS.door[2] - 34} cy={GRIS.door[1] + 150} r="8" fill="#E8C47A" />
        <rect x="-80" y="1420" width={W + 160} height={H - 1400} fill="#E8ECF6" stroke="#1C1830" strokeWidth="5" />
        <path d={`M-80 1440 Q200 1400 420 1440 T900 1430 T${W + 80} 1440`} fill="none" stroke="#fff" strokeWidth="10" opacity=".7" />
        <path d={`M440 1420 L380 ${H + 20} H700 L640 1420Z`} fill="#C9CFDC" />
      </g>
    );
  },
  Mid: () => (
    <g>
      {[150, 930].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="1440" rx="130" ry="70" fill="#24402E" stroke="#1C1830" strokeWidth="6" />
          <path d={`M${x - 120} 1440 Q${x} 1350 ${x + 120} 1440`} fill="#F4F6FA" opacity=".9" />
        </g>
      ))}
    </g>
  ),
  Fore: () => {
    const f = useCurrentFrame();
    return (
      <g>
        {Array.from({ length: 40 }, (_, i) => {
          const x = (i * 197 + Math.sin((f + i * 30) / 30) * 40) % 1160 - 40;
          const y = ((f * (2 + (i % 4)) + i * 211) % 2000) - 60;
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3) * 2} fill="#fff" opacity=".85" />;
        })}
      </g>
    );
  },
};

/** Diele mit Treppe: grüne Tapete, Holztreppe, Haustür, Kranz (eigene Zeichnung). */
const McHall: Loc = {
  floorY: 1600,
  Back: () => (
    <g>
      <Gradient id="mhWall" a="#2F5A3E" b="#1E3A28" y2={1500} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 96 + 20} 0 V1500`} stroke="#C9A85A" strokeOpacity=".18" strokeWidth="10" />)}
      <rect x="-20" y="1180" width={W + 40} height="320" fill="#F4F0E4" opacity=".14" />
      <rect x="-20" y="1170" width={W + 40} height="16" fill="#E8DCC0" stroke="#1C1830" strokeWidth="4" />
      {/* Treppe nach oben rechts */}
      <path d="M520 1500 L1100 760 V1500Z" fill="#6A3E24" stroke="#1C1830" strokeWidth="6" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 540 + i * 66, y = 1480 - i * 84;
        return <g key={i}><rect x={x} y={y - 20} width="560" height="22" fill="#8A5634" stroke="#1C1830" strokeWidth="4" /><rect x={x} y={y + 2} width="560" height="62" fill="#F4F0E4" stroke="#1C1830" strokeWidth="4" /></g>;
      })}
      {/* Geländer */}
      <path d="M500 1200 L1080 460" stroke="#5A3420" strokeWidth="22" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${530 + i * 66} ${1190 - i * 84} V${1470 - i * 84}`} stroke="#F4F0E4" strokeWidth="10" />)}
      <rect x="486" y="1180" width="34" height="320" fill="#5A3420" stroke="#1C1830" strokeWidth="5" />
      {/* Haustür links mit Kranz */}
      <rect x="70" y="760" width="300" height="740" fill="#F4F0E4" stroke="#1C1830" strokeWidth="6" />
      <rect x="100" y="800" width="240" height="700" fill="#1F3A2A" stroke="#1C1830" strokeWidth="6" />
      <circle cx="220" cy="980" r="70" fill="none" stroke="#3E7A3A" strokeWidth="26" />
      <circle cx="220" cy="920" r="14" fill="#C8323A" />
      <circle cx="320" cy="1180" r="12" fill="#E8C47A" stroke="#1C1830" strokeWidth="3" />
      <FloorBoards y={1500} h={H - 1500} color="#5A3A24" line="#3A2418" />
    </g>
  ),
  Mid: () => <g />,
  Fore: () => <g />,
};

/* ---------------- Klötzchen-Welt (Minecraft-artig, eigene Zeichnung) ---------------- */
const BLK = 90; // Kantenlänge eines Blocks
const Block: React.FC<{ x: number; y: number; top: string; side: string; grass?: boolean; seed?: number }> = ({ x, y, top, side, grass, seed = 0 }) => (
  <g>
    <rect x={x} y={y} width={BLK} height={BLK} fill={side} stroke="#1C1830" strokeWidth="4" />
    {grass && <rect x={x} y={y} width={BLK} height={24} fill={top} stroke="#1C1830" strokeWidth="4" />}
    {grass && <path d={`M${x + 12} ${y + 24} v10 M${x + 46} ${y + 24} v14 M${x + 70} ${y + 24} v8`} stroke={top} strokeWidth="10" />}
    {[0, 1, 2].map((k) => <rect key={k} x={x + ((seed * 37 + k * 29) % 62) + 6} y={y + 30 + ((seed * 23 + k * 17) % 46)} width="12" height="12" fill="#000" opacity=".12" />)}
  </g>
);
const HILL = [8, 8, 7, 7, 7, 8, 9, 9, 8, 8, 7, 7, 8]; // Höhe in Blöcken je Spalte (von unten)
const BlockWorld: Loc = {
  floorY: 1560,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <Gradient id="bwSky" a="#6FB6FF" b="#BFE3FF" y2={1300} />
        <rect x="800" y="170" width="150" height="150" fill="#FFF1A8" stroke="#1C1830" strokeWidth="5" />
        <rect x="826" y="196" width="98" height="98" fill="#FFE066" />
        {[[120, 260, 260], [560, 360, 200]].map(([cx, cy, w], i) => (
          <g key={i} transform={`translate(${((cx + f * 0.6) % 1300) - 150} 0)`}>
            <rect x="0" y={cy} width={w} height="50" fill="#fff" opacity=".92" />
            <rect x={w * 0.25} y={cy - 40} width={w * 0.45} height="40" fill="#fff" opacity=".92" />
          </g>
        ))}
        {/* ferne Hügel */}
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80 - 40} y={1080 - ((i * 7) % 4) * 40} width="80" height="400" fill="#7FB27A" opacity=".55" />)}
        {/* Bäume */}
        {[150, 930].map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y={1080 - i * 40} width="44" height="230" fill="#7A5332" stroke="#1C1830" strokeWidth="4" />
            <rect x={x - 110} y={900 - i * 40} width="220" height="180" fill="#3E8A3A" stroke="#1C1830" strokeWidth="5" />
            <rect x={x - 66} y={830 - i * 40} width="132" height="80" fill="#3E8A3A" stroke="#1C1830" strokeWidth="5" />
          </g>
        ))}
        {/* Boden aus Blöcken */}
        {HILL.map((n, c) => Array.from({ length: n }, (_, r) => {
          const y = 1920 - (r + 1) * BLK + 40;
          const top = r === n - 1;
          return <Block key={`${c}-${r}`} x={c * BLK - 45} y={y} top="#5DBB4A" side={top ? "#8A5A36" : r < 3 ? "#7E7E86" : "#8A5A36"} grass={top} seed={c * 7 + r} />;
        }))}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};

const ORE = [[1, 2, "#4EE2DC"], [3, 5, "#2A2A30"], [9, 3, "#4EE2DC"], [7, 6, "#D8A35A"], [10, 8, "#4EE2DC"], [2, 9, "#2A2A30"], [6, 1, "#D8A35A"], [11, 5, "#2A2A30"]] as const;
const Mine: Loc = {
  floorY: 1560,
  Back: () => {
    const f = useCurrentFrame();
    return (
      <g>
        <rect x="-80" y="-80" width={W + 160} height={H + 160} fill="#2E2E36" />
        {Array.from({ length: 13 }, (_, c) => Array.from({ length: 22 }, (_, r) => (
          <rect key={`${c}-${r}`} x={c * BLK - 45} y={r * BLK - 20} width={BLK} height={BLK} fill={(c * 5 + r * 3) % 7 === 0 ? "#45454F" : "#3A3A44"} stroke="#1C1830" strokeWidth="3" />
        )))}
        {ORE.map(([c, r, col], i) => (
          <g key={i}>
            {col === "#4EE2DC" && <circle cx={c * BLK} cy={r * BLK + 25 + 380} r="80" fill="#4EE2DC" opacity={0.12 + 0.06 * Math.sin(f / 8 + i)} />}
            {[[14, 18], [50, 12], [30, 50], [62, 58], [12, 64]].map(([dx, dy], k) => (
              <rect key={k} x={c * BLK - 45 + dx} y={r * BLK - 20 + 380 + dy} width="18" height="18" fill={col} stroke="#1C1830" strokeWidth="2" />
            ))}
          </g>
        ))}
        {/* Fackeln */}
        {[200, 880].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="760" r="120" fill="#FFB347" opacity={0.16 + 0.05 * Math.sin(f / 3 + i)} />
            <rect x={x - 9} y="760" width="18" height="70" fill="#7A5332" stroke="#1C1830" strokeWidth="3" />
            <rect x={x - 12} y="736" width="24" height="26" fill="#FFD24A" stroke="#1C1830" strokeWidth="3" />
          </g>
        ))}
        {/* Höhlenboden */}
        {Array.from({ length: 13 }, (_, c) => Array.from({ length: 4 }, (_, r) => (
          <Block key={`f${c}-${r}`} x={c * BLK - 45} y={1560 + r * BLK} top="#5A5A64" side="#55555F" seed={c + r} />
        )))}
      </g>
    );
  },
  Mid: () => <g />,
  Fore: () => <g />,
};


/* ================= Oxford (Maxton Hall, Staffel 3) ================= */
/** Universitätsstadt: honigfarbene College-Fassaden, Kuppelbau, Türmchen, Rasen-Quad. Ohne Wappen, Schilder, echte Gebäudenamen. */
const Oxford: Loc = {
  floorY: 1660,
  Back: () => {
    const f = useCurrentFrame();
    const stone = "#D9B97A", stoneD = "#B8955A", stoneL = "#E8CF98", lead = "#5C6678";
    const Win: React.FC<{ x: number; y: number; w?: number; h?: number; lit?: boolean }> = ({ x, y, w = 50, h = 100, lit }) => (
      <g>
        <path d={`M${x - w / 2} ${y} V${y - h + w / 2} Q${x} ${y - h - w / 3} ${x + w / 2} ${y - h + w / 2} V${y}Z`} fill={lit ? "#F2C66A" : "#2E3A4E"} stroke="#1C1830" strokeWidth="5" />
        <path d={`M${x} ${y} V${y - h + 6} M${x - w / 2} ${y - h * 0.45} H${x + w / 2}`} stroke="#1C1830" strokeWidth="3" opacity=".6" />
      </g>
    );
    const Spire: React.FC<{ x: number; base: number; h: number; w: number }> = ({ x, base, h, w }) => (
      <g>
        <rect x={x - w / 2} y={base - h * 0.45} width={w} height={h * 0.45 + 40} fill={stoneD} stroke="#1C1830" strokeWidth="6" />
        <path d={`M${x - w / 2 - 8} ${base - h * 0.45} L${x} ${base - h} L${x + w / 2 + 8} ${base - h * 0.45}Z`} fill={stoneL} stroke="#1C1830" strokeWidth="6" />
        {[-1, 1].map((d) => <path key={d} d={`M${x + d * (w / 2)} ${base - h * 0.45} l${d * 10} -50 l${d * 10} 50Z`} fill={stoneL} stroke="#1C1830" strokeWidth="4" />)}
        <Win x={x} y={base - h * 0.2} w={w * 0.45} h={w * 0.9} lit />
      </g>
    );
    return (
      <g>
        <Gradient id="oxSky" a="#8FA9C9" b="#F1E6D2" y2={1150} />
        <Cloud x={180 + f * 0.18} y={260} s={1.1} color="#FBF6EC" />
        <Cloud x={860 - f * 0.1} y={400} s={0.8} color="#FBF6EC" />
        {/* ferne Türme */}
        {[[90, 980, 520, 70], [300, 980, 600, 60], [880, 980, 560, 66], [1010, 980, 480, 60]].map(([x, b, h, w], i) => <Spire key={i} x={x} base={b} h={h} w={w} />)}
        {/* Kuppelbau in der Mitte */}
        <rect x="330" y="760" width="420" height="300" fill={stone} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={346 + i * 52} y="790" width="18" height="250" fill={stoneL} stroke="#1C1830" strokeWidth="3" />)}
        <rect x="350" y="700" width="380" height="64" fill={stoneD} stroke="#1C1830" strokeWidth="6" />
        <path d="M370 700 Q540 470 710 700Z" fill={lead} stroke="#1C1830" strokeWidth="6" />
        <path d="M440 700 Q540 520 640 700" fill="none" stroke="#1C1830" strokeWidth="3" opacity=".5" />
        <rect x="515" y="500" width="50" height="60" fill={stoneL} stroke="#1C1830" strokeWidth="5" />
        <path d="M505 500 Q540 440 575 500Z" fill={lead} stroke="#1C1830" strokeWidth="5" />
        {/* College-Front mit Zinnen */}
        <rect x="-60" y="1040" width={W + 120} height="390" fill={stone} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={i * 52 - 60} y="1010" width="30" height="34" fill={stone} stroke="#1C1830" strokeWidth="5" />)}
        {[70, 200, 330, 750, 880, 1010].map((x, i) => <Win key={x} x={x} y={1260} lit={i % 2 === 1} />)}
        {/* Torbogen */}
        <rect x="420" y="1060" width="240" height="370" fill={stoneD} stroke="#1C1830" strokeWidth="6" />
        <path d="M465 1430 V1270 Q540 1170 615 1270 V1430Z" fill="#4A2E1C" stroke="#1C1830" strokeWidth="6" />
        <path d="M540 1210 V1430" stroke="#1C1830" strokeWidth="5" />
        {/* Rasen-Quad und Weg */}
        <rect x="-60" y="1430" width={W + 120} height={H - 1410} fill="#79A456" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-60 ${1470 + i * 50} H${W + 60}`} stroke="#6E9A4E" strokeWidth="18" opacity=".5" />)}
        <path d={`M465 1430 H615 L860 ${H + 20} H220Z`} fill="#D9CBA6" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 34 }, (_, i) => <rect key={i} x={300 + ((i * 89) % 460)} y={1470 + ((i * 47) % 420)} width="26" height="14" rx="5" fill="#BFAF88" />)}
      </g>
    );
  },
  Mid: () => (
    <g>
      {[40, 1040].map((x) => <g key={x}><rect x={x - 14} y="1330" width="28" height="140" fill="#5A3A22" stroke="#1C1830" strokeWidth="5" /><circle cx={x} cy="1300" r="110" fill="#4E7A3A" stroke="#1C1830" strokeWidth="6" /><circle cx={x - 30} cy="1270" r="50" fill="#5E8A46" opacity=".8" /></g>)}
      {[180, 900].map((x) => <g key={x}><rect x={x - 70} y="1500" width="140" height="18" rx="6" fill="#7A4B2B" stroke="#1C1830" strokeWidth="5" /><rect x={x - 60} y="1518" width="12" height="40" fill="#1C1830" /><rect x={x + 48} y="1518" width="12" height="40" fill="#1C1830" /></g>)}
    </g>
  ),
  Fore: () => <g />,
};


/** Vorstadthaus in Los Angeles bei Sonne: zweistöckig, weiße Fenster, Rasen, Palme, Maklerschild ohne Schrift (eigene Zeichnung, kein Serienbild). */
const Dunphy: Loc = {
  floorY: 1700,
  Back: () => {
    const f = useCurrentFrame();
    const wall = "#E9DCC2", wallD = "#CDBB98", roof = "#5A6272", trim = "#FBFAF6";
    const Win: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 150, h = 170 }) => (
      <g>
        <rect x={x - w / 2 - 22} y={y} width="22" height={h} fill="#3E5A7A" stroke="#1C1830" strokeWidth="4" />
        <rect x={x + w / 2} y={y} width="22" height={h} fill="#3E5A7A" stroke="#1C1830" strokeWidth="4" />
        <rect x={x - w / 2} y={y} width={w} height={h} fill="#A9CBE6" stroke="#1C1830" strokeWidth="6" />
        <path d={`M${x} ${y} V${y + h} M${x - w / 2} ${y + h / 2} H${x + w / 2}`} stroke={trim} strokeWidth="8" />
        <path d={`M${x - w / 2 + 14} ${y + 14} L${x - 20} ${y + h / 2 - 20}`} stroke="#fff" strokeWidth="8" opacity=".55" />
        <rect x={x - w / 2 - 12} y={y + h} width={w + 24} height="16" fill={trim} stroke="#1C1830" strokeWidth="4" />
      </g>
    );
    return (
      <g>
        <Gradient id="dnSky" a="#5FA8E0" b="#CDE8F6" y2={1200} />
        <circle cx="900" cy="260" r="90" fill="#FFE27A" opacity=".95" />
        <circle cx="900" cy="260" r="150" fill="#FFE27A" opacity=".18" />
        <Cloud x={180 + f * 0.25} y={330} s={1.1} color="#FFFFFF" />
        <Cloud x={700 - f * 0.15} y={470} s={0.8} color="#FFFFFF" />
        {/* Hügel mit Nachbarhäusern */}
        <path d={`M-80 1000 Q300 900 620 980 T${W + 80} 960 V1200 H-80Z`} fill="#9DBF7A" />
        {/* Haus */}
        <rect x="90" y="820" width="900" height="620" fill={wall} stroke="#1C1830" strokeWidth="6" />
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M90 ${850 + i * 46} H990`} stroke={wallD} strokeWidth="4" opacity=".7" />)}
        <path d="M50 830 L300 640 H780 L1030 830Z" fill={roof} stroke="#1C1830" strokeWidth="6" />
        <path d="M60 822 H1020" stroke={trim} strokeWidth="14" />
        <rect x="430" y="560" width="70" height="120" fill="#B86A4E" stroke="#1C1830" strokeWidth="5" />
        <Win x={220} y={890} /><Win x={540} y={890} /><Win x={860} y={890} />
        <Win x={220} y={1170} /><Win x={860} y={1170} />
        {/* Vordach und Tür */}
        <path d="M400 1130 H680 L700 1160 H380Z" fill={roof} stroke="#1C1830" strokeWidth="5" />
        <rect x="395" y="1160" width="16" height="280" fill={trim} stroke="#1C1830" strokeWidth="4" />
        <rect x="669" y="1160" width="16" height="280" fill={trim} stroke="#1C1830" strokeWidth="4" />
        <rect x="470" y="1190" width="140" height="250" fill="#2F4E7A" stroke="#1C1830" strokeWidth="6" />
        <rect x="490" y="1215" width="100" height="90" fill="#24406A" stroke="#1C1830" strokeWidth="3" />
        <circle cx="590" cy="1330" r="8" fill="#E8C47A" stroke="#1C1830" strokeWidth="2" />
        {/* Hecken */}
        {[130, 250, 830, 950].map((x) => <ellipse key={x} cx={x} cy="1430" rx="80" ry="48" fill="#4E7A3A" stroke="#1C1830" strokeWidth="5" />)}
        {/* Rasen und Weg */}
        <rect x="-80" y="1440" width={W + 160} height={H - 1420} fill="#7DB257" stroke="#1C1830" strokeWidth="5" />
        {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${(i * 131) % 1080} ${1500 + ((i * 71) % 400)} l8 -22 l8 22`} stroke="#5E9440" strokeWidth="4" fill="none" />)}
        <path d={`M470 1440 H610 L760 ${H + 20} H320Z`} fill="#D9CBB0" stroke="#1C1830" strokeWidth="5" />
      </g>
    );
  },
  Mid: () => (
    <g>
      {/* Maklerschild ohne Schrift: Haus-Symbol */}
      <rect x="884" y="1360" width="14" height="300" fill="#FBFAF6" stroke="#1C1830" strokeWidth="4" />
      <rect x="884" y="1380" width="150" height="14" fill="#FBFAF6" stroke="#1C1830" strokeWidth="4" />
      <rect x="914" y="1394" width="12" height="30" fill="#1C1830" /><rect x="994" y="1394" width="12" height="30" fill="#1C1830" />
      <rect x="890" y="1424" width="140" height="100" rx="8" fill="#D62839" stroke="#1C1830" strokeWidth="5" />
      <path d="M925 1500 V1470 L960 1442 L995 1470 V1500Z" fill="#FBFAF6" stroke="#1C1830" strokeWidth="4" />
    </g>
  ),
  Fore: () => (
    <g>
      <Palm x={-30} y={1980} s={1.6} />
    </g>
  ),
};

export const LOCATIONS: Record<string, Loc> = { dunphy: Dunphy, oxford: Oxford, blockworld: BlockWorld, mine: Mine, griswold: Griswold, krustykrab: KrustyKrab, gringotts: Gringotts, wandshop: WandShop, greathall: GreatHall, hospital: Hospital, lockers: Lockers, apartment: Apartment, bar: Bar, street: Street, beachhouse: BeachHouse, deck: Deck, driveway: Driveway, highway: Highway, gasstation: GasStation, motel: Motel, motelroom: MotelRoom, diner: Diner, poolhall: PoolHall, lab: Lab, condo: Condo, marina: Marina, sea: OpenSea, desert: Desert, storage: Storage, bunker: Bunker, cell: Cell, apt4a: Apt4A, stairwell: Stairwell, restaurant: Restaurant, dorm: Dorm, gamefield: GameField, printroom: PrintRoom, tattoostudio: TattooStudio, clinic: Clinic, vault: Vault, meereen: Meereen, centralperk: CentralPerk, centralperkbar: CentralPerkBar, bellhouse: BellHouse, maxtonhall: MaxtonHall, mchouse: McHouse, mchall: McHall };

/** Schlichter Datenhintergrund (dunkel, mit Muster) – ebenfalls bildfüllend. */
export const Backdrop: React.FC<{ a?: string; b?: string; dots?: string }> = ({ a = "#1D2A52", b = "#0F1630", dots = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Gradient id="bdGrad" a={a} b={b} />
      {Array.from({ length: 14 }, (_, r) => Array.from({ length: 8 }, (_, c) => (
        <circle key={r + "-" + c} cx={c * 150 + (r % 2) * 75 - 20 + Math.sin((f + r * 9) / 40) * 6} cy={r * 150 + 20} r="4" fill={dots} opacity=".08" />
      )))}
      <circle cx="900" cy="300" r="380" fill="#FFFFFF" opacity=".03" />
      <circle cx="120" cy="1500" r="460" fill="#FFFFFF" opacity=".03" />
    </g>
  );
};
