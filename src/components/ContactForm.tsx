import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Phone, Mail, Send } from "lucide-react";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [success, setSuccess] = useState(false);

  const errors = {
    name: form.name.trim().length < 3 ? "El nombre debe tener al menos 3 caracteres" : "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "Email inválido" : "",
    message: form.message.trim().length < 10 ? "El mensaje debe tener al menos 10 caracteres" : "",
  };
  const isValid = !errors.name && !errors.email && !errors.message;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setTimeout(() => setSuccess(false), 6000);
  };

  const fieldClass = (hasError: boolean, show: boolean) =>
    `w-full rounded-xl border bg-background px-4 py-3.5 text-foreground outline-none transition focus:ring-4 ${
      hasError && show
        ? "border-destructive focus:ring-destructive/20"
        : "border-input focus:border-primary focus:ring-primary/15"
    }`;

  return (
    <section id="contacto" className="relative bg-background py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Contacto</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold font-display text-foreground">
            Hablemos.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Escríbenos y te responderemos a la brevedad.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5 max-w-6xl mx-auto">
          {/* info card */}
          <aside className="lg:col-span-2 rounded-3xl bg-gradient-hero p-8 text-primary-foreground shadow-elegant relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
            <h3 className="font-display text-2xl font-bold relative">Información de contacto</h3>
            <p className="mt-2 text-white/80 text-sm relative">Visítanos o llámanos en horario de atención.</p>

            <ul className="mt-8 space-y-5 relative">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><MapPin size={18} /></span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/60">Dirección</p>
                  <p className="text-sm font-medium">José Joaquín Pérez 449, Cholchol</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><Phone size={18} /></span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/60">Teléfono</p>
                  <p className="text-sm font-medium">+56 45 273 4200</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><Mail size={18} /></span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/60">Email</p>
                  <p className="text-sm font-medium">contacto@municholchol.cl</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 pt-6 border-t border-white/15 relative">
              <p className="text-xs uppercase tracking-wider text-white/60">Horario</p>
              <p className="text-sm font-medium mt-1">Lun a Vie · 08:30 a 14:00 hrs</p>
            </div>
          </aside>

          {/* form */}
          <div className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-soft">
            {success && (
              <div role="alert" className="mb-6 flex items-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-700 dark:text-green-400 animate-in fade-in slide-in-from-top-2">
                <CheckCircle2 size={20} />
                <span className="text-sm font-medium">¡Mensaje enviado correctamente! Pronto te contactaremos.</span>
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">Nombre</label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onBlur={() => setTouched({ ...touched, name: true })}
                  className={fieldClass(!!errors.name, touched.name)}
                  placeholder="Tu nombre completo"
                />
                {touched.name && errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onBlur={() => setTouched({ ...touched, email: true })}
                  className={fieldClass(!!errors.email, touched.email)}
                  placeholder="tu@email.com"
                />
                {touched.email && errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">Mensaje</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onBlur={() => setTouched({ ...touched, message: true })}
                  className={fieldClass(!!errors.message, touched.message)}
                  placeholder="¿En qué podemos ayudarte?"
                />
                {touched.message && errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={!isValid}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow py-4 font-semibold text-primary-foreground shadow-soft transition hover:shadow-elegant disabled:cursor-not-allowed disabled:opacity-50 disabled:from-muted-foreground disabled:to-muted-foreground"
              >
                Enviar mensaje
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
