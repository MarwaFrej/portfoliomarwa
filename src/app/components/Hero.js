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
  "/images/java.png",
  "/images/spring.png",
  "/images/postgres.jpg",
];

export default function Hero() {
  const linkedinUrl =
    "https://fr.linkedin.com/in/marwa-frej-748987177?trk=people-guest_people_search-card";
  const email = "marwafrej48@gmail.com";
  const githubUrl = "https://github.com/MarwaFrej"

  return (
    <section className="hero-bg relative font-serif flex min-h-dvh items-center justify-center bg-center bg-no-repeat px-4 pb-24 pt-28 sm:px-6 sm:pb-8 sm:pt-0">
      <header className="fixed inset-x-0 top-0 z-30">
        <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 sm:items-end sm:justify-end sm:px-6 sm:py-4">
          <ThemeToggle />
          <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-base sm:gap-x-6 sm:gap-y-2 sm:text-2xl">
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
        <div className="h-px w-full bg-white/10" />
      </header>

      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col items-center gap-1 text-center font-serif text-sm sm:bottom-6 sm:left-auto sm:right-6 sm:items-end sm:gap-2 sm:text-left sm:text-2xl">
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="hover:text-lime-900 transition-colors"
        >
          Github
        </a>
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
          className="break-all text-lime-900 hover:text-lime-900 transition-colors sm:break-normal"
        >
          {email}
        </a>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-2 text-center sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold font-serif sm:text-6xl lg:text-8xl"
        >
          Bonjour ! Je suis <span className="text-lime-900">Marwa.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-base sm:mt-4 sm:text-2xl lg:text-4xl"
        >
          Développeuse Full Stack
        </motion.p>

        <motion.div className="mx-auto mt-8 grid max-w-xs grid-cols-3 gap-2 sm:mt-14 sm:max-w-2xl sm:grid-cols-5 sm:gap-3 md:max-w-3xl md:gap-4">
          {images.map((image, index) => (
            <motion.img
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              src={image}
              alt=""
              key={index}
              className="mx-auto h-11 w-11 rounded-full object-cover sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
