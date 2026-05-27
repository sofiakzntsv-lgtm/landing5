import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ClosingSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 relative overflow-hidden">
      {/* Gradient backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(7,80,255,0.35) 0%, rgba(226,6,19,0.2) 50%, rgba(0,37,156,0.4) 100%)",
          backdropFilter: "blur(2px)",
        }}
      />
      {/* Decorative circles */}
      <div className="absolute -left-24 -top-24 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff5906, transparent 70%)" }} />
      <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #06aff0, transparent 70%)" }} />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-white">
          Одна страна,
          <br />
          <span className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, #ff5906, #ff9e02)" }}>
            миллион голосов
          </span>
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.72)" }}>
          Россия огромная и многоголосая, каждый её уголок хранит свои истории,
          свои вкусы, своих героев. Чтобы по-настоящему почувствовать страну,
          нужно слушать её, разговаривать с ней, открывать её через людей и культуру.
        </p>
        <Button
          size="lg"
          className="group text-base px-8 py-6 font-semibold text-white border-0"
          style={{ background: "linear-gradient(90deg, #ff5906, #e20613)" }}
        >
          Начать путешествие
          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
