"use client";

import { motion } from "framer-motion";

export const projects = [
  {
    title: "Front-End",
    description: "React.js, JavaScript, HTML5, CSS3, Styled-components, Tailwind CSS, Responsive Design",
  },
  {
    title: "Back-End",
    description: "Node.js, Express.js, Symfony, Nest.js, MySQL, API REST",
  },
  {
    title: "UX / UI",
    description: "Figma, Design System, prototypage",
  },
  {
    title: "Outils",
    description: "GitHub, Visual Studio Code, Jira, Cursor",
  }
];

export default function Projects() {
  return (
    <section id="competences" className="h-screen py-24 px-6 max-w-6xl mx-auto font-serif">
      <header className="text-center">
        <h2 className="text-4xl font-extrabold tracking-widest">COMPÉTENCES</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-2xl">
          Voici mes compétences.
        </p>
      </header>

      <div className="grid md:grid-cols-4 gap-8 mt-14">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="group relative p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:border-white/20 transition-all duration-300"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl" />

            <div className="relative">
              <h3 className="text-3xl font-bold mb-2 text-zinc-900 dark:text-white transition text-center">
                {project.title}
              </h3>
              <p className="text-zinc-700 dark:text-gray-400 text-xl mb-4 text-center">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}