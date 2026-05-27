"use client";

import { useEffect, useRef } from "react";

// Cities: xPx = left offset in 1440px canvas, yPct = % of page height
const CITIES = [
  { name: "Калининград",         xPx: 108,  yPct:  2.5, size: "sm" },
  { name: "Мурманск",            xPx: 445,  yPct:  4,   size: "sm" },
  { name: "Санкт-Петербург",     xPx: 382,  yPct:  8,   size: "lg" },
  { name: "Псков",               xPx: 315,  yPct:  9.5, size: "sm" },
  { name: "Архангельск",         xPx: 595,  yPct:  5.5, size: "sm" },
  { name: "Москва",              xPx: 488,  yPct: 13,   size: "xl" },
  { name: "Воронеж",             xPx: 548,  yPct: 17,   size: "sm" },
  { name: "Нижний Новгород",     xPx: 618,  yPct: 15,   size: "md" },
  { name: "Казань",              xPx: 698,  yPct: 19,   size: "md" },
  { name: "Самара",              xPx: 728,  yPct: 23,   size: "sm" },
  { name: "Волгоград",           xPx: 658,  yPct: 27,   size: "sm" },
  { name: "Краснодар",           xPx: 538,  yPct: 31,   size: "sm" },
  { name: "Сочи",                xPx: 508,  yPct: 34,   size: "sm" },
  { name: "Ростов-на-Дону",      xPx: 572,  yPct: 29,   size: "sm" },
  { name: "Уфа",                 xPx: 802,  yPct: 21,   size: "md" },
  { name: "Пермь",               xPx: 838,  yPct: 18,   size: "sm" },
  { name: "Екатеринбург",        xPx: 908,  yPct: 22,   size: "md" },
  { name: "Челябинск",           xPx: 892,  yPct: 25,   size: "sm" },
  { name: "Тюмень",              xPx: 962,  yPct: 24,   size: "sm" },
  { name: "Омск",                xPx: 1052, yPct: 28,   size: "md" },
  { name: "Новосибирск",         xPx: 1132, yPct: 32,   size: "lg" },
  { name: "Томск",               xPx: 1122, yPct: 29,   size: "sm" },
  { name: "Норильск",            xPx: 1108, yPct: 14,   size: "sm" },
  { name: "Красноярск",          xPx: 1252, yPct: 37,   size: "md" },
  { name: "Иркутск",             xPx: 1352, yPct: 45,   size: "md" },
  { name: "Улан-Удэ",            xPx: 1382, yPct: 51,   size: "sm" },
  { name: "Чита",                xPx: 1412, yPct: 57,   size: "sm" },
  { name: "Якутск",              xPx: 1302, yPct: 62,   size: "sm" },
  { name: "Магадан",             xPx: 1392, yPct: 69,   size: "sm" },
  { name: "Хабаровск",           xPx: 1392, yPct: 77,   size: "md" },
  { name: "Владивосток",         xPx: 1362, yPct: 84,   size: "lg" },
  { name: "Петропавловск-Камч.", xPx: 1422, yPct: 94,   size: "md" },
];

// Decorative city symbols (SVG paths, very subtle)
const CITY_SYMBOLS = [
  // Kremlin tower — near Moscow area
  { xPx: 650, yPct: 13, symbol: "kremlin", opacity: 0.045 },
  // Church domes — St Petersburg
  { xPx: 250, yPct: 8,  symbol: "domes",   opacity: 0.04  },
  // Mountains — Sochi/Caucasus
  { xPx: 430, yPct: 33, symbol: "mountain",opacity: 0.04  },
  // Taiga tree — Siberia
  { xPx: 1180, yPct: 35, symbol: "tree",   opacity: 0.04  },
  // Lighthouse — Vladivostok
  { xPx: 1250, yPct: 82, symbol: "ship",   opacity: 0.038 },
];

const SIZE_MAP = {
  sm: { r: 3,   fontSize: 8.5, opacity: 0.35 },
  md: { r: 4.5, fontSize: 9.5, opacity: 0.5  },
  lg: { r: 6.5, fontSize: 10.5,opacity: 0.68 },
  xl: { r: 9,   fontSize: 12,  opacity: 0.85 },
};

export function JourneyBackground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const H = 4200; // internal canvas height

  useEffect(() => {
    const update = () => {
      if (!svgRef.current) return;
      const docH = document.documentElement.scrollHeight;
      svgRef.current.style.height = `${docH}px`;
      svgRef.current.setAttribute("viewBox", `0 0 1440 ${H}`);
    };
    update();
    window.addEventListener("resize", update);
    setTimeout(update, 600);
    setTimeout(update, 1500);
    return () => window.removeEventListener("resize", update);
  }, []);

  const py = (pct: number) => (pct / 100) * H;

  // Route waypoints
  const route = `
    M 108 ${py(2.5)}
    C 240 ${py(3.5)} 340 ${py(6)} 382 ${py(8)}
    C 418 ${py(10.5)} 455 ${py(12)} 488 ${py(13)}
    C 525 ${py(14)} 570 ${py(14.5)} 618 ${py(15)}
    C 652 ${py(16.5)} 678 ${py(17.8)} 698 ${py(19)}
    C 745 ${py(20)} 778 ${py(20.5)} 802 ${py(21)}
    C 835 ${py(19.5)} 872 ${py(20.5)} 908 ${py(22)}
    C 930 ${py(23)} 950 ${py(23.5)} 962 ${py(24)}
    C 1000 ${py(26)} 1030 ${py(27)} 1052 ${py(28)}
    C 1088 ${py(30)} 1115 ${py(31)} 1132 ${py(32)}
    C 1185 ${py(34.5)} 1225 ${py(36)} 1252 ${py(37)}
    C 1295 ${py(41)} 1335 ${py(43.5)} 1352 ${py(45)}
    C 1368 ${py(48)} 1378 ${py(50)} 1382 ${py(51)}
    C 1398 ${py(54)} 1408 ${py(56)} 1412 ${py(57)}
    C 1408 ${py(60)} 1305 ${py(62)} 1302 ${py(62)}
    C 1348 ${py(65.5)} 1388 ${py(67.5)} 1392 ${py(69)}
    C 1396 ${py(73)} 1394 ${py(75)} 1392 ${py(77)}
    C 1382 ${py(80.5)} 1372 ${py(82.5)} 1362 ${py(84)}
    C 1382 ${py(87.5)} 1412 ${py(91)} 1422 ${py(94)}
  `;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Main gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 30% at 10% 8%, rgba(7,80,255,0.38) 0%, transparent 65%),
            radial-gradient(ellipse 50% 25% at 90% 55%, rgba(0,10,60,0.4) 0%, transparent 55%),
            linear-gradient(165deg, #0033b8 0%, #00259c 28%, #001a5a 55%, #000d30 100%)
          `,
        }}
      />

      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* SVG: route + cities + symbols */}
      <svg
        ref={svgRef}
        className="absolute top-0 left-0 w-full"
        viewBox={`0 0 1440 ${H}`}
        preserveAspectRatio="xMidYTop meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── CITY SYMBOLS (icons behind text) ── */}
        {/* Kremlin tower */}
        <g transform={`translate(${650}, ${py(13) - 80})`} opacity="0.045">
          <rect x="-18" y="0" width="36" height="55" fill="white" rx="2"/>
          <rect x="-22" y="50" width="44" height="8" fill="white"/>
          <polygon points="0,-20 -8,0 8,0" fill="white"/>
          <rect x="-3" y="-45" width="6" height="28" fill="white"/>
        </g>

        {/* Church domes — SPb area */}
        <g transform={`translate(${260}, ${py(8) - 70})`} opacity="0.04">
          <ellipse cx="0" cy="0" rx="16" ry="22" fill="white"/>
          <rect x="-4" y="20" width="8" height="30" fill="white"/>
          <ellipse cx="-28" cy="4" rx="11" ry="15" fill="white"/>
          <rect x="-32" y="17" width="8" height="22" fill="white"/>
          <ellipse cx="28" cy="4" rx="11" ry="15" fill="white"/>
          <rect x="24" y="17" width="8" height="22" fill="white"/>
        </g>

        {/* Mountains — south */}
        <g transform={`translate(${440}, ${py(33) - 60})`} opacity="0.04">
          <polygon points="0,-55 -45,0 45,0" fill="white"/>
          <polygon points="-38,-25 -70,0 -8,0" fill="white"/>
          <polygon points="38,-20 10,0 66,0" fill="white"/>
        </g>

        {/* Tree — Siberia */}
        <g transform={`translate(${1185}, ${py(35) - 55})`} opacity="0.04">
          <polygon points="0,-55 -22,0 22,0" fill="white"/>
          <polygon points="0,-38 -28,5 28,5" fill="white"/>
          <polygon points="0,-18 -32,12 32,12" fill="white"/>
          <rect x="-5" y="12" width="10" height="18" fill="white"/>
        </g>

        {/* Ship — Far East */}
        <g transform={`translate(${1258}, ${py(82) - 40})`} opacity="0.038">
          <path d="M -40 0 L -30 -25 L 30 -25 L 40 0 Z" fill="white"/>
          <rect x="-5" y="-48" width="10" height="25" fill="white"/>
          <rect x="-20" y="-42" width="40" height="5" fill="white"/>
        </g>

        {/* ── ROUTE ── */}
        {/* Glow */}
        <path d={route} stroke="rgba(255,89,6,0.055)" strokeWidth="26"
          fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Subtle halo */}
        <path d={route} stroke="rgba(6,175,240,0.07)" strokeWidth="14"
          fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Main dashed */}
        <path d={route} stroke="rgba(255,255,255,0.18)" strokeWidth="1.4"
          strokeDasharray="10 7" fill="none"
          strokeLinecap="round" strokeLinejoin="round"/>
        {/* Orange accent dots */}
        <path d={route} stroke="rgba(255,89,6,0.28)" strokeWidth="2.5"
          strokeDasharray="1 22" fill="none"
          strokeLinecap="round" strokeLinejoin="round"/>

        {/* ── CITIES ── */}
        {CITIES.map((city) => {
          const s = SIZE_MAP[city.size as keyof typeof SIZE_MAP];
          const cy = py(city.yPct);
          // Shift labels to avoid overlapping the route (right side mostly)
          const labelX = city.xPx + s.r + 5;
          return (
            <g key={city.name}>
              <circle cx={city.xPx} cy={cy} r={s.r + 6}
                fill="rgba(255,255,255,0.03)"/>
              <circle cx={city.xPx} cy={cy} r={s.r}
                fill="white" opacity={s.opacity}/>
              <circle cx={city.xPx} cy={cy} r={s.r * 0.4}
                fill="#009aff" opacity={0.85}/>
              <text x={labelX} y={cy + s.r * 0.45}
                fontSize={s.fontSize}
                fill={`rgba(255,255,255,${s.opacity * 0.88})`}
                fontFamily="system-ui, -apple-system, sans-serif"
                fontWeight={city.size === "xl" ? "600" : "400"}>
                {city.name}
              </text>
            </g>
          );
        })}

        {/* Start/End markers */}
        <circle cx={108} cy={py(2.5)} r={13}
          stroke="rgba(255,89,6,0.55)" strokeWidth="1.5" fill="none"/>
        <circle cx={108} cy={py(2.5)} r={4.5} fill="#ff5906"/>

        <circle cx={1422} cy={py(94)} r={13}
          stroke="rgba(255,89,6,0.55)" strokeWidth="1.5" fill="none"/>
        <circle cx={1422} cy={py(94)} r={4.5} fill="#ff5906"/>

        {/* Compass */}
        <g transform={`translate(1368, ${py(96)})`} opacity="0.1">
          <circle cx={0} cy={0} r={34} stroke="white" strokeWidth="1" fill="none"/>
          <circle cx={0} cy={0} r={24} stroke="white" strokeWidth="0.5" fill="none"/>
          <line x1={0} y1={-38} x2={0} y2={38} stroke="white" strokeWidth="1"/>
          <line x1={-38} y1={0} x2={38} y2={0} stroke="white" strokeWidth="1"/>
          <polygon points="0,-34 3,-9 0,-14 -3,-9" fill="white"/>
          <text x={-3.5} y={-41} fontSize={9.5} fill="white"
            fontFamily="system-ui">С</text>
        </g>
      </svg>

      {/* Left/right fade — so map doesn't compete with text columns */}
      <div
        className="absolute inset-y-0 left-0 w-[12%] pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(0,26,90,0.7), transparent)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-[8%] pointer-events-none"
        style={{ background: "linear-gradient(to left, rgba(0,26,90,0.5), transparent)" }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 120% 50% at 50% 20%, transparent 60%, rgba(0,10,45,0.35) 100%)"
        }}
      />
    </div>
  );
}
