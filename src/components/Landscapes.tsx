import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import balsa from "@/assets/paisaje-balsa.jpg";
import plaza from "@/assets/paisaje-plaza.jpg";
import puenteInv from "@/assets/paisaje-puente-invierno.jpg";
import puenteVer from "@/assets/paisaje-puente-verano.jpg";
import ruka from "@/assets/paisaje-ruka.jpg";
import muni from "@/assets/paisaje-municipalidad.png";
import puenteViejo from "@/assets/paisaje-puente-viejo.jpg";
import puenteAereo from "@/assets/paisaje-puente-aereo.jpg";

const SLIDES = [
  { src: plaza, title: "Plaza y frontis municipal", caption: "Vista aérea del corazón cívico de Cholchol." },
  { src: puenteAereo, title: "Río Cholchol", caption: "El puente nuevo y el antiguo conviviendo sobre el río." },
  { src: balsa, title: "Cruce en balsa", caption: "Tradición viva que une las riberas con bueyes y carga." },
  { src: ruka, title: "Ruka mapuche", caption: "Patrimonio ancestral que late en cada comunidad." },
  { src: muni, title: "Municipalidad de Cholchol", caption: "Arquitectura inspirada en la trapelacucha mapuche." },
  { src: puenteVer, title: "Río en verano", caption: "Aguas tranquilas y playas de ribera." },
  { src: puenteInv, title: "Puente en invierno", caption: "El puente bajo la lluvia y la niebla araucana." },
  { src: puenteViejo, title: "Puente antiguo", caption: "Madera y memoria sobre el río Cholchol." },
];

export function Landscapes() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 4500, stopOnInteraction: false })],
  );
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section id="paisajes" className="relative bg-gradient-hero text-primary-foreground py-24 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary-glow/40 blur-3xl animate-float-slow" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Paisajes</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold font-display">
            Postales de <span className="text-gradient">Cholchol</span>
          </h2>
          <p className="mt-3 text-white/80 max-w-2xl mx-auto">
            Recorre nuestra comuna a través de sus ríos, puentes, plaza y patrimonio mapuche.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-elegant" ref={emblaRef}>
            <div className="flex">
              {SLIDES.map((s, i) => (
                <div key={i} className="relative min-w-0 shrink-0 grow-0 basis-full md:basis-3/4 lg:basis-2/3 px-2">
                  <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                    <img
                      src={s.src}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
                      <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-widest">
                        <MapPin size={14} /> Cholchol
                      </div>
                      <h3 className="mt-1 font-display text-2xl md:text-3xl text-white">{s.title}</h3>
                      <p className="mt-1 text-white/85 text-sm md:text-base max-w-xl">{s.caption}</p>
                    </div>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <button
            aria-label="Anterior"
            onClick={() => emblaApi?.scrollPrev()}
            className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition flex items-center justify-center"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Siguiente"
            onClick={() => emblaApi?.scrollNext()}
            className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition flex items-center justify-center"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir a la imagen ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2 rounded-full transition-all ${selected === i ? "w-8 bg-accent" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
