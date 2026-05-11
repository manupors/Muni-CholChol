import { useEffect, useState } from "react";
import { FileText, Building2, HeartPulse, GraduationCap, Tractor, Trash2, Search, Loader2, ArrowUpRight } from "lucide-react";

const ALL = [
  { icon: FileText, title: "Permiso de Circulación", desc: "Renueva tu permiso de circulación 100% en línea, sin filas.", color: "from-blue-500 to-cyan-500" },
  { icon: Building2, title: "Patentes Comerciales", desc: "Solicitud y renovación de patentes municipales.", color: "from-violet-500 to-purple-500" },
  { icon: HeartPulse, title: "Salud Municipal", desc: "Reserva hora médica en CESFAM y postas rurales.", color: "from-rose-500 to-pink-500" },
  { icon: GraduationCap, title: "Educación", desc: "Matrículas, becas y programas para estudiantes.", color: "from-amber-500 to-orange-500" },
  { icon: Tractor, title: "PRODESAL", desc: "Apoyo técnico al desarrollo agrícola local.", color: "from-emerald-500 to-green-600" },
  { icon: Trash2, title: "Aseo y Ornato", desc: "Retiro de residuos y mantención de áreas verdes.", color: "from-teal-500 to-cyan-600" },
];

export function Services() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<typeof ALL>([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setItems(ALL);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = items.filter(
    (i) =>
      i.title.toLowerCase().includes(query.toLowerCase()) ||
      i.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="servicios" className="relative bg-secondary py-24 overflow-hidden">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Servicios</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold font-display text-foreground">
            Trámites simples, <span className="text-gradient">resultados rápidos</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Encuentra y gestiona lo que necesitas con tu municipio en segundos.
          </p>
        </div>

        <div className="mt-10 max-w-2xl mx-auto relative">
          <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            placeholder="Buscar trámite (patente, permiso, salud...)"
            className="w-full rounded-full border border-input bg-card pl-14 pr-6 py-4 text-foreground shadow-soft outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition"
          />
        </div>

        {loading ? (
          <div className="mt-16 flex justify-center text-muted-foreground">
            <Loader2 className="animate-spin" /> <span className="ml-2">Cargando servicios...</span>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.title}
                  onMouseEnter={(e) => e.currentTarget.classList.add("scale-[1.04]", "shadow-elegant")}
                  onMouseLeave={(e) => e.currentTarget.classList.remove("scale-[1.04]", "shadow-elegant")}
                  className="group relative cursor-pointer rounded-3xl border border-border bg-gradient-card p-7 transition-all duration-500 overflow-hidden"
                >
                  <div className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${s.color} opacity-10 group-hover:opacity-30 group-hover:scale-150 transition-all duration-700`} />
                  <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-soft`}>
                    <Icon size={26} />
                  </div>
                  <h3 className="relative mt-5 text-xl font-semibold font-display text-card-foreground">{s.title}</h3>
                  <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <a href="#" className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Ir al trámite <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-12">
                No se encontraron trámites para "<span className="font-semibold">{query}</span>"
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
