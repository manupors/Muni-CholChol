import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "¿Cuál es el horario de atención municipal?", a: "Lunes a viernes de 08:30 a 14:00 hrs en oficinas centrales." },
  { q: "¿Cómo obtengo una hora en el CESFAM?", a: "Puedes solicitarla presencialmente o llamando al teléfono del CESFAM Cholchol." },
  { q: "¿Dónde pago el permiso de circulación?", a: "En línea desde el portal municipal o en la Tesorería Municipal." },
  { q: "¿Cómo postulo a una beca municipal?", a: "Las postulaciones se abren cada año en marzo a través de la oficina DIDECO." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center">Preguntas Frecuentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-lg border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-card-foreground hover:bg-muted transition"
              >
                {f.q}
                <ChevronDown
                  size={18}
                  className={`transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
