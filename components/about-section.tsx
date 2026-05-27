export function AboutSection() {
  const features = [
    { number: "01", color: "#06aff0", title: "Культура",
      description: "Каждый регион откроется через свою культуру, через людей, искусство, спорт, кухню, природу и другие важные сферы жизни." },
    { number: "02", color: "#42bc99", title: "Голоса",
      description: "В прямом эфире на радио и в digital-среде мы соберём голоса, музыку, вкусы и истории, которые формируют единое полотно страны." },
    { number: "03", color: "#ff5906", title: "Единство",
      description: "Показать, как разные истории складываются в одну большую страну и формируют единство от Калининграда до Камчатки." },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24"
      style={{ background: "rgba(0,25,90,0.6)", backdropFilter: "blur(4px)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: "rgba(255,255,255,0.55)" }}>
              Миссия проекта
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-white">
              Услышать Россию через многообразие регионов
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>
              Дать возможность услышать Россию через многообразие регионов
              и голоса поколений, показать, как разные истории складываются
              в одну большую страну и формируют единство.
            </p>
          </div>

          <div className="space-y-8">
            {features.map((f) => (
              <div key={f.number} className="flex gap-6 group cursor-default">
                <span className="text-4xl font-bold shrink-0 transition-colors"
                  style={{ color: f.color, opacity: 0.85 }}>
                  {f.number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{f.title}</h3>
                  <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
