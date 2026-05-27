"use client";

import { useState } from "react";
import { Play, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface City {
  id: string;
  name: string;
  region: string;
  episode: number;
  duration: string;
  collected: boolean;
  // ✏️ Добавь путь к изображению города, например: image: "/cities/moscow.jpg"
  // Изображение будет показано как фон карточки
  image: string;
  color: string;
}

const cities: City[] = [
  {
    id: "moscow",
    name: "Москва",
    region: "Центральная Россия",
    episode: 1,
    duration: "24:30",
    collected: true,
    image: "", // 👈 вставь путь к фото, например "/cities/moscow.jpg"
    color: "bg-red-500/10 border-red-500/30 hover:border-red-500",
  },
  {
    id: "spb",
    name: "Санкт-Петербург",
    region: "Северо-Запад",
    episode: 2,
    duration: "28:15",
    collected: true,
    image: "",
    color: "bg-blue-500/10 border-blue-500/30 hover:border-blue-500",
  },
  {
    id: "kazan",
    name: "Казань",
    region: "Поволжье",
    episode: 3,
    duration: "22:45",
    collected: false,
    image: "",
    color: "bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500",
  },
  {
    id: "novosibirsk",
    name: "Новосибирск",
    region: "Сибирь",
    episode: 4,
    duration: "26:00",
    collected: false,
    image: "",
    color: "bg-cyan-500/10 border-cyan-500/30 hover:border-cyan-500",
  },
  {
    id: "vladivostok",
    name: "Владивосток",
    region: "Дальний Восток",
    episode: 5,
    duration: "25:30",
    collected: false,
    image: "",
    color: "bg-amber-500/10 border-amber-500/30 hover:border-amber-500",
  },
  {
    id: "kaliningrad",
    name: "Калининград",
    region: "Прибалтика",
    episode: 6,
    duration: "21:00",
    collected: false,
    image: "",
    color: "bg-indigo-500/10 border-indigo-500/30 hover:border-indigo-500",
  },
  {
    id: "sochi",
    name: "Сочи",
    region: "Юг России",
    episode: 7,
    duration: "23:45",
    collected: false,
    image: "",
    color: "bg-orange-500/10 border-orange-500/30 hover:border-orange-500",
  },
  {
    id: "yekaterinburg",
    name: "Екатеринбург",
    region: "Урал",
    episode: 8,
    duration: "27:00",
    collected: false,
    image: "",
    color: "bg-pink-500/10 border-pink-500/30 hover:border-pink-500",
  },
  {
    id: "nizhny",
    name: "Нижний Новгород",
    region: "Поволжье",
    episode: 9,
    duration: "24:00",
    collected: false,
    image: "",
    color: "bg-teal-500/10 border-teal-500/30 hover:border-teal-500",
  },
  {
    id: "krasnoyarsk",
    name: "Красноярск",
    region: "Сибирь",
    episode: 10,
    duration: "25:15",
    collected: false,
    image: "",
    color: "bg-rose-500/10 border-rose-500/30 hover:border-rose-500",
  },
  {
    id: "ufa",
    name: "Уфа",
    region: "Урал",
    episode: 11,
    duration: "22:30",
    collected: false,
    image: "",
    color: "bg-lime-500/10 border-lime-500/30 hover:border-lime-500",
  },
  {
    id: "murmansk",
    name: "Мурманск",
    region: "Крайний Север",
    episode: 12,
    duration: "26:45",
    collected: false,
    image: "",
    color: "bg-sky-500/10 border-sky-500/30 hover:border-sky-500",
  },
];

export function CitiesGridSection() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24" style={{ background: "rgba(0,15,55,0.55)", backdropFilter: "blur(2px)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
              Эпизоды
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-balance">
              12 городов, 12 историй
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md font-normal">
            Каждая карточка — это стикер-эпизод. Кликни, чтобы начать слушать и
            добавить стикер в свою коллекцию.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {cities.map((city) => (
            <button
              key={city.id}
              onMouseEnter={() => setHoveredCity(city.id)}
              onMouseLeave={() => setHoveredCity(null)}
              className={cn(
                "relative rounded-xl border-2 text-left transition-all duration-300 overflow-hidden",
                city.image ? "h-52" : "p-6",
                city.color,
                hoveredCity === city.id && "scale-[1.02] shadow-lg"
              )}
            >
              {/* Background image if provided */}
              {city.image && (
                <>
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    className="object-cover"
                  />
                  {/* Gradient overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </>
              )}

              {/* Content */}
              <div className={cn("relative z-10", city.image ? "absolute bottom-0 left-0 right-0 p-5" : "")}>
                {city.collected && (
                  <div className={cn(
                    "w-6 h-6 rounded-full bg-accent flex items-center justify-center",
                    city.image ? "absolute top-4 right-4" : "absolute top-3 right-3"
                  )}>
                    <Check className="w-4 h-4 text-accent-foreground" />
                  </div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    "text-xs font-medium tracking-wider uppercase",
                    city.image ? "text-white/70" : "text-muted-foreground"
                  )}>
                    Эпизод {city.episode}
                  </span>
                  <span className={cn("text-xs", city.image ? "text-white/50" : "text-muted-foreground")}>•</span>
                  <span className={cn("text-xs", city.image ? "text-white/70" : "text-muted-foreground")}>
                    {city.duration}
                  </span>
                </div>

                <h3 className={cn("text-xl font-semibold mb-1", city.image && "text-white")}>
                  {city.name}
                </h3>
                <p className={cn("text-sm font-normal", city.image ? "text-white/70" : "text-muted-foreground")}>
                  {city.region}
                </p>

                <div
                  className={cn(
                    "mt-3 flex items-center gap-2 text-sm font-medium transition-opacity",
                    city.image ? "text-white" : "",
                    hoveredCity === city.id ? "opacity-100" : "opacity-0"
                  )}
                >
                  <Play className="w-4 h-4" />
                  <span>Слушать</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
