"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const images = [
	"/images/react.jpg",
	"/images/js.png",
	"/images/html.jpg",
	"/images/css.jpg",
	"/images/tailwind.png",
	"/images/node.jpg",
	"/images/symfony.png",
	"/images/nest.jpg",
	"/images/mysql.png",
	"/images/api.jpg",
	"/images/figma.png",
	"/images/git.png",
	"/images/vs.png",
	"/images/jira.png",
	"/images/cursor.png",
];

export default function Hero() {
  const linkedinUrl = "https://fr.linkedin.com/in/marwa-frej-748987177?trk=people-guest_people_search-card";
  const email = "marwafrej48@gmail.com";

  return (
    <section className="hero-bg relative font-serif flex h-screen items-center justify-center bg-center bg-no-repeat bg-[length:100%]">
      <header className="fixed inset-x-0 top-0 z-30 ">
        <div className="flex w-full items-end justify-end px-6 py-4">
					<ThemeToggle />
          <div className="ml-auto flex flex-wrap items-end justify-end gap-x-6 gap-y-2">
            <nav className="flex flex-wrap items-end justify-end gap-x-6 gap-y-2 text-2xl">
            <Link href="#apropos" className="hover:text-lime-900 transition-colors">
              À propos
            </Link>
            <Link href="#competences" className="hover:text-lime-900 transition-colors">
              Compétences
            </Link>
            <Link href="#formation" className="hover:text-lime-900 transition-colors">
              Formation
            </Link>
            <Link href="#contact" className="hover:text-lime-900 transition-colors">
              Contact	
            </Link>
            </nav>
          </div>
        </div>
        <div className="h-px w-full bg-white/10" />
      </header>

      <div className="absolute bottom-6 right-6 z-20 hidden font-serif flex-col items-end gap-2 text-2xl sm:flex">
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="hover:text-lime-900 transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${email}`}
          className="hover:text-lime-900 transition-colors text-lime-900"
        >
          {email}
        </a>
      </div>

      <div className="relative z-10 px-6 pt-16 text-center sm:pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-8xl font-serif"
        >
          Bonjour ! Je suis <span className="text-lime-900">Marwa.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg sm:text-4xl"
        >
          Développeuse Full Stack
        </motion.p>

				<div className="grid grid-cols-5 gap-4 mt-14">
					{images.map((image, index) => (
						<motion.img
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.15 }}
							viewport={{ once: true }}
							src={image}
							alt="image"
							key={index} className="h-20 w-20 rounded-full object-cover sm:h-20 sm:w-20" />
					))}
				</div>
      </div>
    </section>
		
  );
}