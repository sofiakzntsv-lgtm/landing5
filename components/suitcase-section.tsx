"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

// ✏️ Чтобы добавить стикер: укажи image: "/stickers/имя-файла.png"
// Файл клади в папку public/stickers/
// collected: true — стикер получен (показывается); false — пустая ячейка с обводкой
const STICKERS = [
  { id: "moscow",        name: "Москва",        image: "/stickers/moscow.png",       collected: true  },
  { id: "spb",           name: "Санкт-Петербург",image: "/stickers/spb.png",          collected: true  },
  { id: "vladivostok",   name: "Владивосток",   image: "/stickers/vladivostok.png",  collected: true  },
  { id: "pyatigorsk",    name: "Пятигорск",     image: "/stickers/pyatigorsk.png",   collected: true  },
  { id: "kazan",         name: "Казань",        image: "",                           collected: false },
  { id: "novosibirsk",   name: "Новосибирск",   image: "",                           collected: false },
  { id: "kaliningrad",   name: "Калининград",   image: "",                           collected: false },
  { id: "sochi",         name: "Сочи",          image: "",                           collected: false },
  { id: "yekaterinburg", name: "Екатеринбург",  image: "",                           collected: false },
  { id: "nizhny",        name: "Нижний Новгород",image: "",                          collected: false },
  { id: "krasnoyarsk",   name: "Красноярск",    image: "",                           collected: false },
  { id: "murmansk",      name: "Мурманск",      image: "",                           collected: false },
];

// Accent colors for empty slots — cycle through brand palette
const EMPTY_COLORS = [
  "rgba(7,80,255,0.18)",
  "rgba(0,154,255,0.18)",
  "rgba(0,161,155,0.18)",
  "rgba(66,188,153,0.18)",
  "rgba(255,89,6,0.15)",
  "rgba(6,175,240,0.18)",
  "rgba(226,6,19,0.14)",
  "rgba(255,158,2,0.15)",
];

export function SuitcaseSection() {
  const collected = STICKERS.filter((s) => s.collected).length;
  const total = STICKERS.length;

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium tracking-widest uppercase mb-4 block"
            style={{ color: "rgba(255,255,255,0.55)" }}>
            Твоя коллекция
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-white">
            Чемодан путешественника
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.62)" }}>
            Собери все {total} стикеров и открой финальный эпизод — историю о том,
            что объединяет все города России.
          </p>
        </div>

        {/* Suitcase card */}
        <div
          className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
          style={{
            background: "rgba(0,37,156,0.5)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Decorative corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 opacity-30"
            style={{ border: "2px solid #ff5906", borderRight: "none", borderBottom: "none", borderRadius: "4px 0 0 0" }}/>
          <div className="absolute top-4 right-4 w-8 h-8 opacity-30"
            style={{ border: "2px solid #ff5906", borderLeft: "none", borderBottom: "none", borderRadius: "0 4px 0 0" }}/>
          <div className="absolute bottom-4 left-4 w-8 h-8 opacity-30"
            style={{ border: "2px solid #ff5906", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 4px" }}/>
          <div className="absolute bottom-4 right-4 w-8 h-8 opacity-30"
            style={{ border: "2px solid #ff5906", borderLeft: "none", borderTop: "none", borderRadius: "0 0 4px 0" }}/>

          {/* Handle */}
          <div className="flex justify-center mb-8">
            <div
              className="w-28 h-5 rounded-full"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
            />
          </div>

          {/* Stickers grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
            {STICKERS.map((sticker, i) => {
              const emptyBg = EMPTY_COLORS[i % EMPTY_COLORS.length];

              if (sticker.collected && sticker.image) {
                // ── Collected with image ──
                return (
                  <div key={sticker.id} className="relative aspect-square rounded-xl overflow-hidden group"
                    style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.35), 0 0 0 2px rgba(255,255,255,0.18)" }}>
                    {/* White background to frame the sticker nicely */}
                    <div className="absolute inset-0 rounded-xl" style={{ background: "#f0f4ff" }} />
                    <Image
                      src={sticker.image}
                      alt={sticker.name}
                      fill
                      className="object-contain p-1 rounded-xl relative z-10"
                    />
                    {/* City name tooltip on hover */}
                    <div className="absolute inset-x-0 bottom-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.7))", padding: "10px 4px 4px" }}>
                      <span className="text-[9px] font-medium text-white text-center block truncate px-1">
                        {sticker.name}
                      </span>
                    </div>
                  </div>
                );
              }

              // ── Empty slot ──
              return (
                <div key={sticker.id}
                  className="relative aspect-square rounded-xl flex flex-col items-center justify-center gap-1"
                  style={{
                    background: emptyBg,
                    border: "1.5px dashed rgba(255,255,255,0.22)",
                  }}>
                  {/* Placeholder question mark */}
                  <span style={{ fontSize: "22px", opacity: 0.25 }}>?</span>
                  <span className="text-[9px] text-center px-1 leading-tight"
                    style={{ color: "rgba(255,255,255,0.35)" }}>
                    {sticker.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Progress */}
          <div className="mt-8 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">Прогресс коллекции</span>
              <span className="text-sm font-semibold" style={{ color: "#ff5906" }}>
                {collected} / {total}
              </span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.1)" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(collected / total) * 100}%`,
                  background: "linear-gradient(90deg, #ff5906, #ff9e02)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
