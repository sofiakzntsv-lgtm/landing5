"use client";

import { ArrowRight, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Large suitcase — decorative background layer, right side */}
      <div className="absolute right-[-4%] top-1/2 -translate-y-1/2 w-[55vw] max-w-[780px] min-w-[340px] pointer-events-none select-none z-0 opacity-90">
        <div className="relative w-full" style={{ paddingBottom: "110%" }}>
          <Image
            src="/key-visual.png"
            alt="Чемодан путешественника"
            fill
            className="object-contain object-right drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* Fade suitcase into background on left edge */}
      <div
        className="absolute inset-y-0 left-0 w-[45%] z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(0,26,90,1) 0%, rgba(0,26,90,0.6) 60%, transparent 100%)"
        }}
      />
      {/* Fade top/bottom */}
      <div
        className="absolute inset-x-0 top-0 h-24 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(0,26,90,0.7), transparent)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(0,26,90,0.8), transparent)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl xl:max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-full"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
          >
            <Radio className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.6)" }}>
            Радиопроект · Серебряный дождь
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.92] mb-8">
          <span className="text-white">Как звучит</span>
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, #06aff0 0%, #009aff 50%, #42bc99 100%)" }}
          >
            твоя Россия
          </span>
        </h1>

        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-xl" style={{ color: "rgba(255,255,255,0.72)" }}>
          Путешествие через всю страну в прямом эфире — от Калининграда до Камчатки.
          Каждый регион становится фрагментом большой карты России.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            className="group text-base px-8 py-6 font-semibold text-white border-0"
            style={{ background: "linear-gradient(90deg, #ff5906, #e20613)" }}
          >
            Начать радиопутешествие
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-base px-8 py-6 font-normal text-white"
            style={{ borderColor: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.07)" }}
          >
            О проекте
          </Button>
        </div>

        {/* Route hint */}
        <div className="mt-16 flex items-center gap-3 opacity-50">
          <div className="w-8 h-[1px] bg-white/40" />
          <span className="text-xs tracking-widest uppercase text-white/60">Калининград → Камчатка</span>
          <div className="w-8 h-[1px] bg-white/40" />
        </div>
      </div>
    </section>
  );
}
