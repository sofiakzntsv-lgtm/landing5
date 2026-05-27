export function IdeaSection() {
  const items = [
    { n: "01", color: "#06aff0", title: "Регионы",
      desc: "Каждый регион откроется через свою культуру, людей, искусство, спорт, кухню и природу" },
    { n: "02", color: "#42bc99", title: "Прямой эфир",
      desc: "На радио и в digital-среде мы соберём голоса, музыку и истории страны" },
    { n: "03", color: "#ff5906", title: "Единое полотно",
      desc: "Истории формируют единое полотно страны — от Калининграда до Камчатки" },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24"
      style={{ background: "rgba(0,15,60,0.5)", backdropFilter: "blur(4px)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: "rgba(255,255,255,0.55)" }}>
              Идея проекта
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-white">
              Команда Серебряного дождя
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.68)" }}>
              Команда Серебряного дождя будет знакомить слушателей с локальной
              историей и повседневной жизнью многочисленных регионов нашей
              большой страны.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>
              Россия огромная и многоголосая, каждый её уголок хранит свои
              истории, свои вкусы, своих героев. Чтобы по-настоящему
              почувствовать страну, нужно слушать её, разговаривать с ней,
              открывать её через людей и культуру.
            </p>
          </div>

          <div className="rounded-2xl p-8 space-y-6"
            style={{
              background: "rgba(0,37,156,0.42)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
            }}>
            {items.map((item) => (
              <div key={item.n} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: `${item.color}22`, border: `1.5px solid ${item.color}55` }}>
                  <span className="font-bold text-sm" style={{ color: item.color }}>{item.n}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                    {item.desc}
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
