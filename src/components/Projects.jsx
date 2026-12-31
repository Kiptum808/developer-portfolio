
import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  Cpu,
  Users,
  Wallet,
  House,
  Code2,
  ExternalLink,
  ArrowUpRight,
  Layers,
  Filter,
} from "lucide-react";

// Portfolio projects

const projects = [
  {
    id: 1,
    title: "IoT Smart Solar Tracker",

    category: "IoT",
    categoryLabel: "IoT & Embedded Systems",

    status: "Research / Prototype",
    featured: true,

    description:
      "An IoT-based solar panel tracking and monitoring system focused on improving solar energy harvesting through automated panel positioning and performance monitoring.",

    technologies: [
      "IoT",
      "Embedded Systems",
      "Sensors",
      "Microcontrollers",
      "Web Dashboard",
    ],

    icon: Cpu,

    image: "",
    github: "",
    demo: "",
  },

  {
    id: 2,
    title: "Chama Pamoja",

    category: "Web",
    categoryLabel: "Web Application",

    status: "In Development",
    featured: false,

    description:
      "A group management platform designed to support chama activities, including group information, member contributions and financial record management.",

    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],

    icon: Users,

    image: "",
    github: "",
    demo: "",
  },

  {
    id: 3,
    title: "Daily Expense Tracker",

    category: "Desktop",
    categoryLabel: "Desktop Application",

    status: "Academic Project",
    featured: false,

    description:
      "A VB.NET desktop application designed to help students record daily expenses, manage financial records and generate expense reports using database integration.",

    technologies: [
      "VB.NET",
      "Microsoft Access",
      "SQL",
      "Windows Forms",
    ],

    icon: Wallet,

    image: "",
    github: "",
    demo: "",
  },

  {
    id: 4,
    title: "StudentsNest",

    category: "Web",
    categoryLabel: "Web Platform",

    status: "Concept / Development",
    featured: false,

    description:
      "A student accommodation platform concept connecting students searching for rental housing with landlords advertising available rooms and properties.",

    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
    ],

    icon: House,

    image: "",
    github: "",
    demo: "",
  },
];

// Project filters

const filters = [
  "All",
  "Web",
  "Desktop",
  "IoT",
];

function Projects() {

  const [activeFilter, setActiveFilter] =
    useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeFilter
        );

  return (

    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-800 py-24"
    >

      {/* Section heading */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}>

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          03 / Selected Work
        </p>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Projects I've
              <span className="text-blue-400">
                {" "}worked on.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              A collection of software applications,
              academic projects and technology solutions
              reflecting my development journey.
            </p>

          </div>

          <div className="flex items-center gap-2 text-sm text-zinc-500">

            <Layers size={17} />

            {filteredProjects.length} Projects

          </div>

        </div>

      </motion.div>

      {/* Project filter controls */}

      <div className="mt-10 flex flex-wrap items-center gap-3">

        <Filter
          size={18}
          className="text-zinc-500"
        />

        {filters.map((filter) => (

          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
              activeFilter === filter
                ? "border-blue-500 bg-blue-500 text-white"
                : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-blue-500/50 hover:text-white"
            }`}
          >

            {filter}

          </button>

        ))}

      </div>

      {/* Filtered project cards */}

      <AnimatePresence mode="wait">

        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >

          {filteredProjects.map((project) => {

            const Icon = project.icon;

            return (

              <motion.article
                key={project.id}
                layout
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-colors duration-300 hover:border-blue-500/50 hover:bg-zinc-900"
              >

                {/* Project image or placeholder */}

                <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-zinc-800 bg-linear-to-br from-blue-500/10 via-zinc-900 to-zinc-950">

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                  ) : (

                    <div className="flex flex-col items-center gap-4">

                      <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6 text-blue-400 transition-transform duration-300 group-hover:scale-110">

                        <Icon size={45} strokeWidth={1.4}/>

                      </div>

                      <div className="text-center">

                        <p className="font-semibold text-zinc-300">
                          {project.title}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          Project preview
                        </p>

                      </div>

                    </div>

                  )}

                  {/* Project category */}

                  <span className="absolute left-4 top-4 rounded-full border border-zinc-700 bg-zinc-950/90 px-3 py-1.5 text-xs font-medium text-zinc-300">

                    {project.categoryLabel}

                  </span>

                  {/* Featured project badge */}

                  {project.featured && (

                    <span className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1.5 text-xs font-semibold text-blue-300">

                      Featured

                    </span>

                  )}

                </div>

                {/* Project details */}

                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  <div className="flex items-start justify-between gap-3">

                    <h3 className="text-xl font-bold text-white transition-colors group-hover:text-blue-400">

                      {project.title}

                    </h3>

                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-zinc-600 transition-colors group-hover:text-blue-400"
                    />

                  </div>

                  <p className="mt-4 text-sm leading-7 text-zinc-400">

                    {project.description}

                  </p>

                  {/* Technology badges */}

                  <div className="mt-6 flex flex-wrap gap-2">

                    {project.technologies.map((technology) => (

                      <span
                        key={technology}
                        className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400"
                      >

                        {technology}

                      </span>

                    ))}

                  </div>

                  {/* Project status */}

                  <div className="mt-6">

                    <span className="inline-flex rounded-full border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400">

                      {project.status}

                    </span>

                  </div>

                  {/* Project actions */}

                  <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-zinc-800 pt-5">

                    {project.github && (

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-blue-400"
                      >

                        <Code2 size={17}/>

                        Source Code

                      </a>

                    )}

                    {project.demo && (

                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-blue-400"
                      >

                        <ExternalLink size={17}/>

                        Live Demo

                      </a>

                    )}

                    {!project.github && !project.demo && (

                      <span className="text-xs text-zinc-600">

                        Links not published yet

                      </span>

                    )}

                  </div>

                </div>

              </motion.article>

            );

          })}

        </motion.div>

      </AnimatePresence>

    </section>

  );
}

export default Projects;
