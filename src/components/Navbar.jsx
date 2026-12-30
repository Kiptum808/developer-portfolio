
import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  House,
  UserRound,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

import { profile } from "../data/portfolio";

const navLinks = [
  { name: "Home", href: "#home", icon: House },
  { name: "About", href: "#about", icon: UserRound },
  { name: "Projects", href: "#projects", icon: BriefcaseBusiness },
  { name: "Skills", href: "#skills", icon: Code2 },
  { name: "Experience", href: "#experience", icon: GraduationCap },
  { name: "Contact", href: "#contact", icon: Mail },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Automatically detect the visible section

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigation = (section) => {
    setActiveSection(section);
    setIsOpen(false);
  };

  const navigationItems = (
    <div className="flex flex-col gap-2">

      {navLinks.map((link) => {
        const Icon = link.icon;
        const isActive = activeSection === link.href.slice(1);

        return (
          <a
            key={link.name}
            href={link.href}
            onClick={() =>
              handleNavigation(link.href.slice(1))
            }
            className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-white text-zinc-950"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            <Icon size={19} strokeWidth={1.8} />

            {link.name}

          </a>
        );
      })}

    </div>
  );

  return (
    <>

      {/* DESKTOP SIDEBAR */}

      <aside className="fixed inset-y-0 left-0 z-50 hidden w-67.5 flex-col border-r border-zinc-800 bg-[#09090b] px-6 py-8 lg:flex">

        {/* Logo */}

        <a
          href="#home"
          onClick={() => handleNavigation("home")}
          className="mb-14 text-2xl font-bold tracking-tight text-white"
        >
          portfolio
          <span className="text-blue-500">.</span>
        </a>

        {/* Navigation */}

        <nav aria-label="Main navigation">
          {navigationItems}
        </nav>

        {/* Social links */}

        <div className="mt-auto border-t border-zinc-800 pt-6">

          <p className="mb-4 text-xs uppercase tracking-widest text-zinc-500">
            Connect with me
          </p>

          <div className="flex items-center gap-5">

            {profile.socialLinks?.github && (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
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
                aria-label="LinkedIn"
                className="text-zinc-400 transition-colors hover:text-blue-400"
              >
                <ExternalLink size={21} />
              </a>
            )}

          </div>

          <p className="mt-6 text-xs text-zinc-600">
            Based in Kenya
          </p>

        </div>

      </aside>


      {/* MOBILE NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-xl lg:hidden">

        <div className="flex h-16 items-center justify-between px-6">

          <a
            href="#home"
            onClick={() => handleNavigation("home")}
            className="text-xl font-bold text-white"
          >
            portfolio
            <span className="text-blue-500">.</span>
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            className="rounded-lg border border-zinc-800 p-2 text-white"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

        <AnimatePresence>

          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-zinc-800"
            >

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-2 px-6 py-5"
              >
                {navigationItems}
              </nav>

            </motion.div>
          )}

        </AnimatePresence>

      </header>

    </>
  );
}

export default Navbar;
