
import { motion } from "motion/react";

import {
  Code2,
  Monitor,
  Database,
  Cpu,
} from "lucide-react";

// Skills organized into categories

const skillGroups = [
  {
    title: "Programming & Web",
    description:
      "Programming languages and web development fundamentals.",
    icon: Code2,
    skills: [
      "JavaScript",
      "HTML",
      "CSS",
      "PHP",
      "VB.NET",
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Modern tools for building responsive user interfaces.",
    icon: Monitor,
    skills: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Motion for React",
      "Lucide React",
    ],
  },
  {
    title: "Databases & Backend",
    description:
      "Working with application data and database systems.",
    icon: Database,
    skills: [
      "SQL",
      "MySQL",
      "Microsoft Access",
      "Laravel",
    ],
  },
  {
    title: "Systems & Technology",
    description:
      "Technical areas and tools developed through practical learning.",
    icon: Cpu,
    skills: [
      "Git & GitHub",
      "IoT",
      "Embedded Systems",
      "ICT Support",
      "Troubleshooting",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-800 py-24"
    >

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        {/* Section heading */}

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          02 / Technical Skills
        </p>

        <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">

          Technologies I work with
          <span className="text-blue-400">.</span>

        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">

          My technical toolkit includes programming
          languages, development frameworks, database
          technologies and tools used to build practical
          software solutions.

        </p>

        {/* Skill categories */}

        <div className="mt-12 grid gap-5 sm:grid-cols-2">

          {skillGroups.map((group, index) => {

            const Icon = group.icon;

            return (

              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900 sm:p-8"
              >

                {/* Icon and title */}

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">

                    <Icon size={24} />

                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>

                </div>

                {/* Description */}

                <p className="mt-5 text-sm leading-7 text-zinc-400">
                  {group.description}
                </p>

                {/* Individual skills */}

                <div className="mt-6 flex flex-wrap gap-2">

                  {group.skills.map((skill) => (

                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-blue-500/50 hover:text-blue-400"
                    >

                      {skill}

                    </span>

                  ))}

                </div>

              </motion.div>

            );

          })}

        </div>

        {/* Learning statement */}

        <div className="mt-12 border-l-2 border-blue-500 pl-6">

          <p className="text-sm font-semibold text-white">
            Always learning and improving
          </p>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">

            I continuously explore new technologies,
            strengthen my programming foundations and
            improve my ability to develop reliable
            technology solutions.

          </p>

        </div>

      </motion.div>

    </section>
  );
}

export default Skills;
