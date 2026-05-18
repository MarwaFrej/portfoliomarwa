import { motion } from "framer-motion";

export default function Formation() {
  const items = [
    {
      period: "2017-2020",
      title: "MASTER EN INGÉNIERIE INFORMATIQUE",
      description:
        "Formation à l'école nationale d’ingénieurs de Sfax ENIS.",
      imageSrc: "/images/enis.png",
      imageAlt: "ENIS",
    },
    {
      period: "2015-2017",
      title: "PRÉPARATOIRE AUX ETUDES D’INGÉNIEUR",
      description:
        "Préparatoire à l'Institut préparatoire aux études d'ingénieurs de Sfax IPEIS.",
      imageSrc: "/images/ipeis.png",
      imageAlt: "IPEIS",
    },
    {
      period: "2014",
      title: "BAC en mathématiques",
      description: "BAC en mathématiques au lycée Ali Bourguiba Mahares.",
      imageSrc: "/images/bac.jpeg",
      imageAlt: "BAC",
    },
  ];

  return (
    <section
      id="formation"
      className="min-h-dvh py-16 px-4 max-w-6xl mx-auto scroll-mt-24 font-serif sm:py-24 sm:px-6 lg:max-w-7xl"
    >
      <header className="text-center">
        <h2 className="text-3xl font-extrabold tracking-widest sm:text-4xl">FORMATION</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-lg sm:text-2xl">
          Voici mon parcours depuis mes débuts en développement web.
        </p>
      </header>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-zinc-200/60 md:block" />

        <div className="space-y-14">
          {items.map((item, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={`${item.period}-${item.title}`}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]"
              >
                <div className={`${isLeft ? "md:text-right" : "md:opacity-0"}`}>
                  {isLeft && (
                    <>
                      <div className="text-xl font-semibold text-zinc-900 dark:text-white sm:text-2xl md:text-3xl">
                        {item.period}
                      </div>
                      <div className="mt-1 text-lg font-bold text-zinc-900 dark:text-white sm:text-xl md:text-2xl">
                        {item.title}
                      </div>
                      <p className="mt-3 text-base leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg md:text-xl">
                        {item.description}
                      </p>
                    </>
                  )}
                </div>

                <div className="relative mx-auto">
        
                  <div className="pointer-events-none absolute left-1/2 top-[-56px] h-[calc(100%+112px)] w-px -translate-x-1/2 bg-zinc-200/60 md:hidden" />

                  <div className="relative grid h-36 w-36 place-items-center rounded-full border-4 border-gray-300 bg-white shadow-sm sm:h-44 sm:w-44 md:h-52 md:w-52">
                    <motion.img
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      viewport={{ once: true }}
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36 md:h-40 md:w-40"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 rounded-full ring-1 ring-black/5 dark:ring-white/5" />
                  </div>
                </div>

                <div className={`${!isLeft ? "md:text-left" : "md:opacity-0"}`}>
                  {!isLeft && (
                    <>
                      <div className="text-xl font-semibold text-zinc-900 dark:text-white sm:text-2xl md:text-3xl">
                        {item.period}
                      </div>
                      <div className="mt-1 text-lg font-bold text-zinc-900 dark:text-white sm:text-xl md:text-2xl">
                        {item.title}
                      </div>
                      <p className="mt-3 text-base leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg md:text-xl">
                        {item.description}
                      </p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

