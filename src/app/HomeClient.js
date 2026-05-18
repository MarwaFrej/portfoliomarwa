"use client";

import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import About from "@/app/components/About";
import Formation from "@/app/components/Formation";
import Contact from "@/app/components/Contact";

export default function HomeClient() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Formation />
      <Contact />
    </main>
  );
}
