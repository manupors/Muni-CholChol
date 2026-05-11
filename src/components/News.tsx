import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import news3 from "@/assets/news-3.jpg";
import { ArrowUpRight } from "lucide-react";

const news = [
  { tag: "Cultura", title: "Festival Costumbrista 2026 reúne a más de 5.000 visitantes", date: "12 Abr 2026", img: news1 },
  { tag: "Obras", title: "Inauguran nueva pavimentación en sector rural Huelán", date: "08 Abr 2026", img: news2 },
  { tag: "Social", title: "Entrega de ayudas técnicas a adultos mayores", date: "02 Abr 2026", img: news3 },
];

export function News() {
  return (
    <section id="noticias" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Noticias</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold font-display text-foreground">
              Lo último en la comuna
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
            Ver todas <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {news.map((n, i) => (
            <article
              key={n.title}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 ${
                i === 0 ? "md:row-span-2 md:col-span-1" : ""
              }`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={n.img}
                  alt={n.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                  {n.tag}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground">{n.date}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-card-foreground group-hover:text-primary transition leading-tight">
                  {n.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Leer más <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
