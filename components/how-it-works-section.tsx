import { MapPin, Headphones, Sticker, Briefcase } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    { icon: MapPin,     color: "#06aff0", title: "Выбери город",   description: "Кликни на карточку города, чтобы начать эпизод" },
    { icon: Headphones, color: "#009aff", title: "Слушай историю", description: "Погрузись в звуковой портрет города и его жителей" },
    { icon: Sticker,    color: "#42bc99", title: "Получи стикер",  description: "Каждый прослушанный эпизод — новый стикер в коллекцию" },
    { icon: Briefcase,  color: "#ff5906", title: "Собери чемодан", description: "Заполни чемодан путешественника стикерами всех городов" },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-widest uppercase mb-4 block"
            style={{ color: "rgba(255,255,255,0.55)" }}>
            Как это работает
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Твоё радиопутешествие
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative group">
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-full w-full h-[1px] hidden lg:block"
                  style={{ background: "rgba(255,255,255,0.12)" }} />
              )}
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all group-hover:scale-110"
                  style={{
                    background: `${step.color}20`,
                    border: `1.5px solid ${step.color}50`,
                  }}
                >
                  <step.icon className="w-7 h-7 transition-colors"
                    style={{ color: step.color }} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
