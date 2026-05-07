import Image from "next/image";

export default function About() {
  return (
    <section id="apropos" className="h-screen py-24 px-6 max-w-5xl mx-auto scroll-mt-24">
        <header className="text-center">
        <h2 className="text-4xl font-extrabold tracking-widest">À PROPOS</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-2xl">
          Voici qui je suis.
        </p>
      </header>
      <div className="flex justify-center mt-4">
        <Image
          src="/images/marwa1.jpg"
          alt="Marwa Frej"
          width={520}
          height={520}
          className="h-40 w-40 rounded-full object-cover sm:h-130 sm:w-130"
          priority
        />
      </div>
      <p className="mt-4 text-zinc-900 dark:text-gray-400 leading-relaxed text-3xl">
        Ingénieure informatique polyvalente, je dispose d’une expérience significative
        dans le développement web, aussi bien côté back-end que front-end, +3 ans d’expérience sur des applications SaaS. Mon
        parcours m’a permis d’acquérir une vision globale des projets, de la conception
        à la mise en production, ainsi qu’une capacité d’adaptation aux différents
        environnements techniques et besoins métier.
      </p>
    </section>
  );
}
