import Image from "next/image";

export default function About() {
  return (
    <section id="apropos" className="min-h-dvh py-16 px-4 max-w-5xl mx-auto scroll-mt-24 sm:py-24 sm:px-6">
        <header className="text-center">
        <h2 className="text-3xl font-extrabold tracking-widest sm:text-4xl">À PROPOS</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-lg sm:text-2xl">
          Voici qui je suis.
        </p>
      </header>
      <div className="flex justify-center mt-4">
        <Image
          src="/images/marwa1.jpg"
          alt="Marwa Frej"
          width={520}
          height={520}
          className="h-32 w-32 rounded-full object-cover sm:h-48 sm:w-48 md:h-64 md:w-64"
          priority
        />
      </div>
      <p className="mt-4 text-zinc-900 dark:text-gray-400 leading-relaxed text-base sm:text-xl md:text-2xl">
        Ingénieure en génie informatique, développeuse full stack avec 5 ans d’expérience, dont 4
        ans sur une solution SaaS B2B utilisée par plus de 400 clients et 2 000 utilisateurs. Je
        conçois des interfaces React performantes et accessibles, des API Symfony et NestJS
        fiables, et j’assure leur mise en production avec Docker. Autonome, à l’aise du besoin
        fonctionnel au déploiement.
      </p>
    </section>
  );
}
