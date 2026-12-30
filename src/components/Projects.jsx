
import { motion } from "motion/react";

import {
  Cpu,
  Users,
  Wallet,
  House,
  ArrowUpRight,
} from "lucide-react";

// Featured portfolio projects

const projects = [
  {
    number: "01",
    title: "IoT Smart Solar Tracker",
    category: "IoT & Embedded Systems",
    status: "Research / Prototype",
    statusStyle:
      "border-amber-500/30 bg-amber-500/10 text-amber-400",

    icon: Cpu,

    description:
      "An IoT-based solar panel tracking and monitoring system focused on improving solar energy harvesting through intelligent panel positioning and performance monitoring.",

    highlights: [
      "Automated solar tracking concept",
      "Solar performance monitoring",
      "Monitoring dashboard",
    ],

    technologies: [
      "IoT",
      "Embedded Systems",
      "Solar Tracking",
      "Dashboard",
    ],
  },

  {
    number: "02",
    title: "Chama Pamoja",
    category: "Web Application",
    status: "In Development",
    statusStyle:
      "border-blue-500/30 bg-blue-500/10 text-blue-400",

    icon: Users,

    description:
      "A group management platform designed to support organized chama activities, member records, contribution tracking and access to group information.",

    highlights: [
      "Group information management",
      "Contribution records",
      "Database integration",
    ],

    technologies: [
      "PHP",
      "MySQL",
      "Web Development",
      "Database Design",
    ],
  },

  {
    number: "03",
    title: "Daily Expense Tracker",
    category: "Desktop Application",
    status: "Academic Project",
    statusStyle:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",

    icon: Wallet,

    description:
      "A desktop application developed to help students record, organize and monitor daily expenses through a simple interface backed by a relational database.",

    highlights: [
      "Expense recording",
      "Financial reports",
      "Database integration",
    ],

    technologies: [
      "VB.NET",
      "Microsoft Access",
      "Desktop Development",
    ],
  },

  {
    number: "04",
    title: "StudentsNest",
    category: "Web Platform",
    status: "Concept / Development",
    statusStyle:
      "border-amber-500/30 bg-amber-500/10 text-amber-400",

    icon: House,

    description:
      "A student accommodation platform concept connecting students with landlords, making it easier to discover available rooms, compare rental prices and contact property owners.",

    highlights: [
      "Accommodation listings",
      "Property and rent information",
      "Direct landlord communication",
    ],

    technologies: [
      "Laravel (planned)",
      "PHP",
      "MySQL",
      "Web Development",
    ],
  },
];

function Projects() {
  return (
    <section
      id="projects"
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
          03 / Featured Projects
        </p>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Things I've been
              <span className="text-blue-400">
                {" "}building.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              A collection of academic projects, software
              applications and technology solutions
              reflecting my development journey.
            </p>

          </div>

          <span className="text-sm font-medium text-zinc-500">
            04 Selected Projects
          </span>

        </div>

        {/* Project cards */}

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {projects.map((project, index) => {

            const Icon = project.icon;

            return (

              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900 sm:p-8"
              >

                {/* Card top */}

                <div className="flex items-start justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">

                    <Icon size={25} />

                  </div>

                  <span className="text-sm font-medium text-zinc-600">
                    {project.number}
                  </span>

                </div>

                {/* Project information */}

                <div className="mt-7">

                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-blue-400 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {project.description}
                  </p>

                </div>

                {/* Project highlights */}

                <div className="mt-6">

                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    Key Features
                  </p>

                  <ul className="space-y-2">

                    {project.highlights.map((highlight) => (

                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-sm text-zinc-300"
                      >

                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                        {highlight}

                      </li>

                    ))}

                  </ul>

                </div>

                {/* Technology badges */}

                <div className="mt-7 flex flex-wrap gap-2">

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

                <div className="mt-7 flex items-center justify-between border-t border-zinc-800 pt-5">

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${project.statusStyle}`}
                  >
                    {project.status}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-zinc-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                  />

                </div>

              </motion.article>

            );

          })}

        </div>

        {/* Closing statement */}

        <div className="mt-12 border-l-2 border-blue-500 pl-6">

          <p className="text-sm font-semibold text-white">
            More projects are in progress.
          </p>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">
            I'm continuously exploring new ideas, building
            applications and expanding my technical
            experience through practical development.
          </p>

        </div>

      </motion.div>

    </section>
  );
}

export default Projects;
