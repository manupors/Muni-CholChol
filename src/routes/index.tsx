import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { News } from "@/components/News";
import { Announcements } from "@/components/Announcements";
import { Landscapes } from "@/components/Landscapes";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />
        <main>
          <Hero />
          <Services />
          <News />
          <Announcements />
          <Landscapes />
          <Faq />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </div>
  );
}
