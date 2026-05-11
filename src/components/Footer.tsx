import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-gradient-hero text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur"><img src={logo} alt="Logo Municipalidad de Cholchol" className="h-10 w-10 object-contain" /></div>
            <div>
              <p className="font-display font-bold text-lg leading-tight">Municipalidad</p>
              <p className="text-sm text-white/70 leading-tight">de Cholchol</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-white/80 leading-relaxed">
            Trabajando por el desarrollo, la identidad y el bienestar de nuestra comunidad mapuche y chilena.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="Red social" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-accent hover:text-accent-foreground hover:border-accent transition">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contacto</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /><span>José Joaquín Pérez 449, Cholchol</span></li>
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 shrink-0" /><span>+56 45 273 4200</span></li>
            <li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 shrink-0" /><span>contacto@municholchol.cl</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Enlaces</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#servicios" className="hover:text-accent transition">Servicios</a></li>
            <li><a href="#noticias" className="hover:text-accent transition">Noticias</a></li>
            <li><a href="#contacto" className="hover:text-accent transition">Contacto</a></li>
            <li><a href="#" className="hover:text-accent transition">Transparencia</a></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/60">
        © 2026 Ilustre Municipalidad de Cholchol — Todos los derechos reservados.
      </div>
    </footer>
  );
}
