import { Radio } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="px-6 md:px-12 lg:px-24 py-12 relative"
      style={{
        background: "rgba(0,10,45,0.85)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, #ff5906, #0750ff, #06aff0, #42bc99)" }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ background: "linear-gradient(135deg, #0750ff, #06aff0)" }}>
                <Radio className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-white text-sm leading-tight">
                Как звучит<br />твоя Россия
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              Медиапроект о людях, городах и звуках.
              Виртуальное радиопутешествие по России.
            </p>
            {/* Brand color strip */}
            <div className="flex gap-1 mt-4">
              {["#00259c","#0750ff","#009aff","#e20613","#ff5906","#ff9e02","#00a19b","#06aff0","#42bc99"].map((c) => (
                <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm">Навигация</h4>
            <nav className="flex flex-col gap-2">
              {[["#episodes","Эпизоды"],["#collection","Коллекция"],["#about","О проекте"]].map(([href,label]) => (
                <a key={href} href={href}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.5)" }}>
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Platforms */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm">Платформы</h4>
            <nav className="flex flex-col gap-2">
              {["Apple Podcasts","Spotify","Яндекс Музыка","СберЗвук"].map((p) => (
                <a key={p} href="#"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.5)" }}>
                  {p}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm">Социальные сети</h4>
            <nav className="flex flex-col gap-2">
              {["Telegram","ВКонтакте","YouTube","Одноклассники"].map((s) => (
                <a key={s} href="#"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.5)" }}>
                  {s}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>
            © 2025 Как звучит твоя Россия. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm transition-colors hover:text-white"
              style={{ color: "rgba(255,255,255,0.38)" }}>
              Политика конфиденциальности
            </a>
            <a href="#" className="text-sm transition-colors hover:text-white"
              style={{ color: "rgba(255,255,255,0.38)" }}>
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
