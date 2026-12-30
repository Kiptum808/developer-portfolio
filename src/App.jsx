
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { profile } from "./data/portfolio";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

const sections = [
  {
    id: "about",
    title: "About Me",
    description:
      "My academic background, personal interests and journey in Computer Science.",
  },
  {
    id: "projects",
    title: "Featured Projects",
    description:
      "A showcase of my software development and technology projects.",
  },
  {
    id: "skills",
    title: "Technical Skills",
    description:
      "Programming languages, frameworks, databases and development tools.",
  },
  {
    id: "experience",
    title: "Experience & Education",
    description:
      "My academic background and practical ICT industrial attachment experience.",
  },
  {
    id: "contact",
    title: "Get In Touch",
    description:
      "Let's connect and discuss technology, development and opportunities.",
  },
];

function App() {
 return (
  <div className="min-h-screen bg-zinc-950 text-zinc-100">

    {/* Keyboard accessibility */}

    <a
      href="#main-content"
      className="sr-only fixed left-4 top-4 z-100 rounded-lg bg-blue-500 px-4 py-3 font-semibold text-white focus:not-sr-only"
    >
      Skip to main content
    </a>

    {/* Navigation */}

    <Navbar />

    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6"
    ></main>

      <main className="min-h-screen lg:ml-67.5">

        {/* Hero */}

        <Hero />

        {/* Remaining sections */}

        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">

          


{sections.map((section, index) => {

  if (section.id === "about") {
    return <About key={section.id} />;
  }

  if (section.id === "skills") {
    return <Skills key={section.id} />;
  }

  if (section.id === "projects") {
    return <Projects key={section.id} />;
  }
  if (section.id === "experience") {
  return <Experience key={section.id} />;
  }

  if (section.id === "contact") {
    return <Contact key={section.id} />;
  }

  return (
    <section
      key={section.id}
      id={section.id}
      className="scroll-mt-20 border-t border-zinc-800 py-24"
    >

      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        0{index + 1} / Portfolio
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {section.title}
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
        {section.description}
      </p>

      <p className="mt-8 text-sm text-zinc-600">
        Section content will be added in the next development stages.
      </p>

    </section>
  );

})}



        </div>

        {/* Footer */}

        <footer className="border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-500">

          © {new Date().getFullYear()} {profile.name}.
          Built with React.

        </footer>

      </main>

    </div>
  );
}

export default App;
