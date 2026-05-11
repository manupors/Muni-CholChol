import { useEffect, useState } from "react";
import avisos from "@/assets/avisos.png";
import homenaje from "@/assets/homenaje.png";
import ev1 from "@/assets/evento-1.jpeg";
import ev2 from "@/assets/evento-2.jpeg";
import ev3 from "@/assets/evento-3.jpeg";
import ev4 from "@/assets/evento-4.jpeg";
import ev5 from "@/assets/evento-5.jpeg";
import ev6 from "@/assets/evento-6.jpeg";
import ev7 from "@/assets/evento-7.jpeg";
import { Megaphone, Award, ArrowUpRight, X } from "lucide-react";

const EVENT_PHOTOS = [
  { src: ev7, caption: "Escultura trapelacucha instalada en el frontis municipal" },
  { src: ev1, caption: "Presentación cultural mapuche durante la ceremonia" },
  { src: ev6, caption: "Develación de la placa conmemorativa" },
  { src: ev3, caption: "Dirigentes homenajeados con sus distinciones" },
  { src: ev4, caption: "Reconocimiento al Comité Pro-Comuna" },
  { src: ev5, caption: "Vecinos históricos junto al alcalde Álvaro Labraña" },
  { src: ev2, caption: "Familias y dirigentes sociales reconocidos" },
];

const STORY_PARAGRAPHS = [
  "Por primera vez en la historia de la comuna el municipio, liderado por el alcalde, Álvaro Labraña, rindió homenaje a los vecinos que trabajaron durante años para lograr que Cholchol fuera un territorio autónomo y se independizara de Nueva Imperial en el año 2004.",
  "En una emotiva ceremonia el municipio de Cholchol, encabezado por el alcalde, Álvaro Labraña, rindió homenaje a los vecinos y dirigentes sociales, que, con su compromiso y esfuerzo, formaron parte fundamental del proceso que permitió la creación de la comuna hace más de dos décadas.",
  "El significativo evento que se llevó a cabo en dependencias del edificio municipal reunió a diversas autoridades, entre ellas, los senadores José García Ruminot y Jaime Quintana, la directora del Fosis Tamara Torres, los concejales Bernardita Viscarra, Ismel Cayul, Andrés Navarrete y Gonzalo Troppa, además de los representantes de organizaciones sociales y vecinos, quienes reconocieron el legado de aquellos líderes que formaron parte del Comité “Pro-Restitución de la Comuna de Cholchol”, quienes lucharon por la autonomía administrativa de la zona.",
  "Durante la ceremonia de reconocimiento, el alcalde Labraña entregó distinciones a quienes lideraron históricas gestiones y movilizaciones para lograr que Cholchol se independizara de Nueva Imperial y fuera oficialmente reconocida como comuna el 12 de abril del año 2004. Además, durante la jornada, se realizó un reconocimiento póstumo a líderes que ya no están presentes físicamente y que fueron actores claves para lograr el anhelado sueño de convertir a Cholchol en comuna.",
  "La máxima autoridad comunal, Álvaro Labraña, destacó en su discurso la importancia de honrar a quienes “con visión, perseverancia y amor por esta tierra, marcaron un antes y un después en la historia de Cholchol”. Asimismo, invitó a las nuevas generaciones a inspirarse en el legado de los dirigentes sociales para seguir construyendo un futuro de progreso y unidad.",
];

const QUOTES = [
  {
    text: "Como municipio estamos pagando una deuda histórica con nuestros vecinos. Hoy es un día donde marcamos un hito, reconociendo a quienes hicieron posible que Cholchol se transformara en una comuna. Mi compromiso es mantener el legado de estos hombres y mujeres que lucharon para que Cholchol se convirtiera en lo que es hoy: una comuna con identidad, historia y esperanza.",
    author: "Álvaro Labraña",
    role: "Alcalde de Cholchol",
  },
  {
    text: "Altamente agradecida. Esto motiva a los dirigentes, a las personas a soñar y a pensar que se puede contar con el apoyo de la autoridad. Este reconocimiento nos llega tarde, pero nos sorprende gratamente y nos motiva aún más a seguir luchando por nuestro Cholchol.",
    author: "María Ignacia Manríquez",
    role: "Dirigenta social, Comité Procomuna",
  },
  {
    text: "Estoy muy emocionada, porque esto se pudo haber hecho muchos años atrás y se valora. Fue un acto muy significativo. Feliz de que se haga justicia y de que nos reconozcan en vida.",
    author: "Elisa Manríquez",
    role: "Miembro del Comité de Adelanto",
  },
];

const CLOSING =
  "La ceremonia finalizó en el frontis de la municipalidad, donde se instaló una escultura a gran escala de una trapelacucha, figura representativa del pueblo mapuche, junto a una placa conmemorativa en honor al Comité Procomuna, agradeciendo su aporte al desarrollo de Cholchol.";

function StoryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-title"
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-0 md:p-6 animate-in fade-in duration-200"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <article className="relative z-10 w-full max-w-4xl max-h-[100dvh] md:max-h-[92vh] overflow-y-auto bg-card text-card-foreground md:rounded-3xl shadow-elegant border border-border animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        {/* Hero image */}
        <div className="relative h-64 md:h-96 overflow-hidden bg-primary md:rounded-t-3xl">
          <img
            src={ev7}
            alt="Escultura trapelacucha en el frontis de la Municipalidad de Cholchol"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur text-foreground hover:bg-background transition shadow-soft"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase tracking-wide">
              <Award size={12} /> Crónica municipal
            </span>
          </div>
        </div>

        <div className="px-6 md:px-12 pt-8 pb-12">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">12 Abril 2026 · Comunicaciones Cholchol</p>
          <h2
            id="story-title"
            className="mt-3 font-display text-3xl md:text-4xl font-extrabold leading-[1.1] text-foreground"
          >
            Municipio reconoce a dirigentes sociales que lucharon para que Cholchol sea comuna
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/90">
            <p className="text-lg font-medium text-foreground">{STORY_PARAGRAPHS[0]}</p>
            {STORY_PARAGRAPHS.slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Quotes */}
          <div className="mt-10 space-y-5">
            {QUOTES.map((q) => (
              <blockquote
                key={q.author}
                className="relative rounded-2xl border-l-4 border-accent bg-secondary/60 pl-6 pr-5 py-5"
              >
                <p className="text-foreground italic leading-relaxed">“{q.text}”</p>
                <footer className="mt-3 text-sm">
                  <span className="font-semibold text-foreground">{q.author}</span>
                  <span className="text-muted-foreground"> · {q.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <p className="mt-10 text-base leading-relaxed text-foreground/90">{CLOSING}</p>

          {/* Photo gallery */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-bold text-foreground">Galería del evento</h3>
            <p className="mt-1 text-sm text-muted-foreground">{EVENT_PHOTOS.length} fotografías oficiales</p>
            <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-3">
              {EVENT_PHOTOS.map((photo, i) => (
                <figure
                  key={i}
                  className="group relative overflow-hidden rounded-xl border border-border aspect-[4/3] bg-secondary"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <button
              onClick={onClose}
              className="rounded-full bg-primary text-primary-foreground px-6 py-2.5 font-semibold hover:opacity-90 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export function Announcements() {
  const [open, setOpen] = useState(false);

  return (
    <section id="avisos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Comunicados</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold font-display text-foreground">
            Avisos y reconocimientos
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Información oficial y momentos importantes de Cholchol.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Featured: homenaje */}
          <article className="group relative rounded-3xl overflow-hidden border border-border bg-gradient-card shadow-soft hover:shadow-elegant transition-all duration-500">
            <div className="relative h-64 overflow-hidden bg-primary">
              <img
                src={ev3}
                alt="Reconocimiento a dirigentes sociales que lucharon para que Cholchol sea comuna"
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase tracking-wide">
                <Award size={12} /> Destacado
              </span>
            </div>
            <div className="p-7">
              <p className="text-xs text-muted-foreground">Crónica municipal</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-card-foreground leading-tight">
                Municipio reconoce a dirigentes que lucharon para que Cholchol sea comuna
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Por primera vez en la historia, el alcalde Álvaro Labraña rindió homenaje a quienes hicieron posible la
                independencia administrativa de Cholchol en el año 2004.
              </p>
              <button
                onClick={() => setOpen(true)}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
              >
                Leer crónica completa <ArrowUpRight size={16} />
              </button>
            </div>
          </article>

          {/* Avisos */}
          <article className="group relative rounded-3xl overflow-hidden border border-border bg-gradient-card shadow-soft hover:shadow-elegant transition-all duration-500">
            <div className="relative h-64 overflow-hidden bg-primary">
              <img
                src={avisos}
                alt="Avisos municipales: concurso público, retiro de ramas, concurso literario y patentes"
                loading="lazy"
                className="w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase tracking-wide">
                <Megaphone size={12} /> Avisos
              </span>
            </div>
            <div className="p-7">
              <p className="text-xs text-muted-foreground">Comunicaciones vigentes</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-card-foreground leading-tight">
                Concursos, retiro de ramas y patentes 2026
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><span className="text-accent">▸</span> Concurso público — Apoyo familiar integral</li>
                <li className="flex gap-2"><span className="text-accent">▸</span> Retiro de ramas — Martes 5 de mayo</li>
                <li className="flex gap-2"><span className="text-accent">▸</span> Concurso literario "Cholchol en 100 palabras"</li>
                <li className="flex gap-2"><span className="text-accent">▸</span> Renovación patentes de alcoholes ene–jun 2026</li>
              </ul>
              <a href="#" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                Ver todos los avisos <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </div>

      <StoryModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
