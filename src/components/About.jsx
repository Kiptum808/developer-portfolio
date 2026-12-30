
import { motion } from "motion/react";

import {
  GraduationCap,
  Code2,
  Database,
  Cpu,
} from "lucide-react";

const focusAreas = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Computer Science student at The Catholic University of Eastern Africa.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Interested in building functional, responsive and user-focused applications.",
  },
  {
    icon: Database,
    title: "Database Systems",
    description:
      "Working with database design, integration and data-driven applications.",
  },
  {
    icon: Cpu,
    title: "Emerging Technology",
    description:
      "Exploring IoT, embedded systems and practical technology innovation.",
  },
];

function About() {
  return (
    <section
      id="about"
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
          01 / About Me
        </p>

        <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          A little about
          <span className="text-blue-400">
            {" "}who I am.
          </span>
        </h2>

        {/* About content */}

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Introduction */}

          <div>

            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Driven by curiosity, built around technology.
            </h3>

            <div className="mt-6 space-y-5 text-base leading-8 text-zinc-400">

              <p>
                I'm a Computer Science student at The Catholic
                University of Eastern Africa, passionate about
                technology and its ability to solve real-world
                problems.
              </p>

              <p>
                My interests include software development,
                database management, web technologies and
                information systems. I enjoy translating
                ideas into practical applications while
                continuously improving my technical skills.
              </p>

              <p>
                Through academic projects and industrial
                attachment experience in an ICT department,
                I have gained exposure to application
                development, computer systems, troubleshooting
                and technical support.
              </p>

              <p>
                I'm continuously learning, exploring emerging
                technologies and working towards becoming a
                well-rounded software developer.
              </p>

            </div>

          </div>

          {/* Focus areas */}

          <div className="grid gap-4 sm:grid-cols-2">

            {focusAreas.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-zinc-900"
                >

                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">

                    <Icon size={23} />

                  </div>

                  <h4 className="text-base font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    {item.description}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

        {/* Personal development statement */}

        <div className="mt-14 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 sm:p-8">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            My Approach
          </p>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">
            I believe in learning by building, solving
            meaningful problems and continuously improving
            through practical experience.
          </p>

        </div>

      </motion.div>

    </section>
  );
}

export default About;
