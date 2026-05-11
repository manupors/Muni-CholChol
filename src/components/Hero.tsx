import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/cholchol-hero.jpg";

const breakingNews = [
  "📢 Operativo de salud gratuito este sábado en la Plaza de Armas",
  "🚜 Postulaciones abiertas para PRODESAL 2026",
  "💧 Corte programado de agua en sector rural el día martes",
  "🎓 Becas municipales: revisa los requisitos en DIDECO",
  "🏛️ Nuevo horario de atención en oficinas municipales",
];

export function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % breakingNews.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-gradient-hero text-primary-foreground">
      <img
        src={heroImg}
        alt="Vista aérea de Cholchol al atardecer con rukas mapuche y cordillera"
        className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/0 to-background/80 dark:to-background/90" />
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* floating orbs */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-primary-glow/40 blur-3xl animate-float-slow" style={{ animationDelay: "3s" }} />

      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
            <Sparkles size={14} className="text-accent" />
            Comuna de Cholchol · Región de La Araucanía
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-extrabold leading-[1.05]">
            Una comuna <span className="text-gradient">cercana</span>,
            <br />
            digital e inclusiva.
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-white/85 leading-relaxed">
            Trámites en línea, noticias locales y un canal directo con tu municipio. Todo el poder de Cholchol, en un solo lugar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#servicios"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 font-semibold text-accent-foreground shadow-glow hover:scale-105 transition-transform"
            >
              Explorar servicios
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/15 transition"
            >
              Contáctanos
            </a>
          </div>

          {/* stats */}
          <div className="mt-14 grid grid-cols-3 gap-4 max-w-lg">
            {[
              { n: "12K+", l: "Habitantes" },
              { n: "45+", l: "Trámites en línea" },
              { n: "24/7", l: "Atención digital" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-4">
                <p className="text-2xl md:text-3xl font-bold font-display">{s.n}</p>
                <p className="text-xs text-white/70 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* breaking news ticker */}
      <div className="relative border-t border-white/10 bg-black/30 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
          <span className="shrink-0 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold tracking-wide">
            ÚLTIMA HORA
          </span>
          <p key={idx} className="text-sm md:text-base text-white animate-in fade-in slide-in-from-right-6 duration-700">
            {breakingNews[idx]}
          </p>
        </div>
      </div>
    </section>
  );
}
