
import { motion } from "motion/react";

import {
  ArrowRight,
  ArrowDown,
  ExternalLink,
} from "lucide-react";

import { profile } from "../data/portfolio";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-64px)] scroll-mt-16 items-center px-6 py-20 sm:px-10 lg:min-h-screen lg:px-12"
    >

      <div className="mx-auto w-full max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Introduction label */}

          <p className="mb-7 text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">
            Computer Science Student · Kenya
          </p>

          {/* Main heading */}

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">

            Hi, I'm

            <br />

            <span className="bg-linear-to-r from-sky-300 via-blue-400 to-blue-600 bg-clip-text text-transparent">
              {profile.name}
            </span>

          </h1>

          {/* Professional title */}

          <h2 className="mt-8 max-w-4xl text-xl font-medium leading-relaxed text-zinc-300 sm:text-2xl lg:text-3xl">

            {profile.role}

          </h2>

          {/* Introduction */}

          <p className="mt-7 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">

            {profile.introduction}

          </p>

          {/* Action buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-zinc-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-400"
            >

              View My Work

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />

            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-xl border border-zinc-700 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400"
            >

              Get in Touch

            </a>

          </div>

          {/* Social links */}

          <div className="mt-12 flex items-center gap-5">

            <span className="text-sm text-zinc-500">
              Find me on
            </span>

            {profile.socialLinks?.github && (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-zinc-400 transition-colors hover:text-blue-400"
              >
                <ExternalLink size={21} />
              </a>
            )}

            {profile.socialLinks?.linkedin && (
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-zinc-400 transition-colors hover:text-blue-400"
              >
                <ExternalLink size={21} />
              </a>
            )}

          </div>

        </motion.div>

        {/* Scroll indicator */}

        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-full border border-zinc-700 p-3 text-zinc-400 transition-colors hover:border-blue-400 hover:text-blue-400 lg:block"
        >

          <ArrowDown size={21} />

        </motion.a>

      </div>

    </section>
  );
}

export default Hero;
