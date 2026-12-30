
import { motion } from "motion/react";

import {
  GraduationCap,
  BriefcaseBusiness,
  Wrench,
  MonitorCog,
  ShieldCheck,
  Headset,
  Building2,
} from "lucide-react";

// Industrial attachment responsibilities

const responsibilities = [
  {
    icon: Wrench,
    title: "Hardware Maintenance & Troubleshooting",
    description:
      "Practical exposure to computer hardware maintenance, identifying technical faults and troubleshooting equipment-related issues.",
  },
  {
    icon: MonitorCog,
    title: "Systems & Software Administration",
    description:
      "Exposure to software installation, system configuration, maintenance and routine computer administration.",
  },
  {
    icon: ShieldCheck,
    title: "Laboratory Security & Access",
    description:
      "Understanding laboratory security practices, controlled access and responsible use of ICT facilities.",
  },
  {
    icon: Headset,
    title: "IT Support & Helpdesk Operations",
    description:
      "Supporting users with technical issues, troubleshooting common problems and assisting with ICT service delivery.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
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
          04 / Experience & Education
        </p>

        <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          My journey
          <span className="text-blue-400">
            {" "}so far.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
          My academic background and practical experience
          have helped me develop technical knowledge,
          problem-solving skills and an understanding
          of real-world ICT operations.
        </p>

        {/* Timeline */}

        <div className="relative mt-14 space-y-10">

          {/* Timeline vertical line */}

          <div className="absolute bottom-10 left-4.75 top-8 hidden w-px bg-zinc-800 sm:block" />

          {/* Industrial attachment */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative sm:pl-16"
          >

            {/* Timeline icon */}

            <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 sm:flex">

              <BriefcaseBusiness size={20} />

            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-blue-500/40 sm:p-8">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                    Industrial Experience
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                    ICT Industrial Attachment
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">

                    <Building2 size={16} />

                    Eldoret National Polytechnic

                  </div>

                  <p className="mt-2 text-sm text-zinc-500">
                    ICT Department
                  </p>

                </div>

                <span className="w-fit rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-400">
                  Industrial Attachment
                </span>

              </div>

              <div className="mt-7 border-t border-zinc-800 pt-6">

                <h4 className="text-sm font-semibold text-white">
                  Areas of Practical Experience
                </h4>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">

                  {responsibilities.map((item, index) => {

                    const Icon = item.icon;

                    return (

                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.1,
                        }}
                        className="flex gap-4"
                      >

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-blue-400">

                          <Icon size={19} />

                        </div>

                        <div>

                          <h5 className="text-sm font-semibold leading-6 text-zinc-200">
                            {item.title}
                          </h5>

                          <p className="mt-2 text-sm leading-7 text-zinc-400">
                            {item.description}
                          </p>

                        </div>

                      </motion.div>

                    );

                  })}

                </div>

              </div>

            </div>

          </motion.div>

          {/* Education */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative sm:pl-16"
          >

            {/* Timeline icon */}

            <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 sm:flex">

              <GraduationCap size={21} />

            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-blue-500/40 sm:p-8">

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Education
              </p>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                Computer Science
              </h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">

                <Building2 size={16} />

                The Catholic University of Eastern Africa

              </div>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400">

                Pursuing Computer Science studies with
                an interest in software development,
                database systems, computer networks
                and emerging technologies.

              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                {[
                  "Software Development",
                  "Database Systems",
                  "Computer Networks",
                  "Information Technology",
                ].map((area) => (

                  <span
                    key={area}
                    className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400"
                  >
                    {area}
                  </span>

                ))}

              </div>

            </div>

          </motion.div>

        </div>

      </motion.div>

    </section>
  );
}

export default Experience;
