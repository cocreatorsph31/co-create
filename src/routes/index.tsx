import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stack } from "@/components/Stack";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { Work } from "@/components/Work";
import { Portfolio } from "@/components/Portfolio";
import { Testimonials } from "@/components/Testimonials";
import { Booking } from "@/components/Booking";
import { Contact, Footer } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Portfolio />
          <Reveal>
            <Stack />
          </Reveal>
          <Services />
          <Experience />
          <Work />
          <Testimonials />
          <Booking />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

