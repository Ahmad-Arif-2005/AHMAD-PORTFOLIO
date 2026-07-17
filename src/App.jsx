import { useState } from "react";
import {
  Mail,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

// lucide-react 1.0 dropped brand icons (GitHub, LinkedIn, etc.), so these are simple inline replacements
const Github = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55 0-.27-.01-1.17-.01-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12c0-6.27-5.23-11.5-11.5-11.5z" />
  </svg>
);

const Linkedin = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
  </svg>
);

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const PROJECTS = [
  {
    tag: "Full-stack · FastAPI · Flutter",
    title: "Smart Qari",
    blurb:
      "A Quran Hifz revision app born out of my own memorization journey. FastAPI + PostgreSQL backend seeded with real Tanzil metadata (114 surahs, 6236 ayahs, 16 integrity checks), Flutter + Riverpod frontend with audio recording for revision tracking.",
    stack: ["FastAPI", "PostgreSQL", "Flutter", "Riverpod", "Firebase"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=700&q=80",
  },
  {
    tag: "Full-stack · React · FastAPI",
    title: "LibraEase",
    blurb:
      "Library room booking automation for FAST-NUCES's Insignia portal, built by reverse-engineering an undocumented API — MD5-hashed auth, real room IDs, hour-slot booking logic. FastAPI + MongoDB backend, React/Vite frontend.",
    stack: ["FastAPI", "MongoDB", "React", "Vite"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
  },
  {
    tag: "Full-stack · React · Voting",
    title: "OmniVote",
    blurb:
      "A digital voting platform built to explore secure, transparent election flows end to end — from ballot design to result tallying. React/Vite frontend with a focus on clean, auditable UX.",
    stack: ["React", "Vite", "JavaScript"],
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&q=80",
  },
  {
    tag: "Machine Learning",
    title: "Scam Detection System",
    blurb:
      "An ML-based classifier trained to flag scam and fraudulent text patterns, built around real-world feature engineering and evaluation — precision and recall mattered more than a flashy demo here.",
    stack: ["Python", "scikit-learn", "Pandas"],
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=700&q=80",
  },
  {
    tag: "OOP · C++",
    title: "Banking System",
    blurb:
      "A complete banking system built in C++ as an OOP course project — accounts, transactions, and balance management modeled with proper class hierarchies, encapsulation, and clean object design.",
    stack: ["C++", "OOP"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80",
  },
  {
    tag: "C++ · Game Dev",
    title: "Candy Crush",
    blurb:
      "A match-3 puzzle game built from scratch in C++ as a semester project — grid logic, match detection, and scoring implemented without any game engine.",
    stack: ["C++"],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=700&q=80",
  },
  {
    tag: "C++ · Game Dev",
    title: "Space Shooter",
    blurb:
      "A 2D space shooter built in C++ as a semester project — game loop, collision detection, and enemy spawning handled from the ground up.",
    stack: ["C++"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80",
  },
];

const SKILLS = [
  "Python",
  "C++",
  "JavaScript",
  "FastAPI",
  "React",
  "MongoDB",
  "PostgreSQL",
  "scikit-learn",
  "Keras",
  "PyTorch",
  "Git",
  "REST APIs",
];


const FORMSPREE_ENDPOINT = "https://formspree.io/f/mykrepel";

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError("Something went wrong. Please try again or email me directly.");
      }
    } catch {
      setError("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0D] text-white font-[system-ui]">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0D]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#hero" className="text-lg font-bold tracking-tight">
            AHMAD<span className="text-[#FF7A1A]"></span>
          </a>

          <nav className="hidden gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a    
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/60 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#FF7A1A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#FF8F3D] md:inline-flex"
          >
            Let's talk <ArrowRight size={16} />
          </a>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-white/60"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FF7A1A] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Let's talk
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#FF7A1A]">
              <span className="h-2 w-2 rounded-full bg-[#FF7A1A]" />
              Available for work
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Hi, I'm <span className="text-[#FF7A1A]">Ahmad Arif</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">
              Backend & full-stack developer with an{" "}
              <span className="font-semibold text-white">AI/ML edge</span>.
              I build systems that are seeded with real data, tested end to
              end, and shipped — not just demoed.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0A0D] transition hover:bg-white/90"
              >
                View my work <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:border-white/50"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold">7+</p>
                <p className="mt-1 text-sm text-white/40">Projects shipped</p>
              </div>
              <div>
                <p className="text-3xl font-bold">3</p>
                <p className="mt-1 text-sm text-white/40">Internships</p>
              </div>
              <div>
                <p className="text-3xl font-bold">3rd</p>
                <p className="mt-1 text-sm text-white/40">Year, BS CS</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-72 w-72 overflow-hidden rounded-[2rem] ring-1 ring-white/10 md:h-96 md:w-96">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
              alt="Ahmad at work — code on screen"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-transparent to-transparent" />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0A0A0D] px-4 py-2 text-xs font-semibold shadow-sm">
              FAST-NUCES Lahore · BS CS
            </span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-white/10 bg-[#0E0E12]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#FF7A1A]">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Selected work
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#131318] transition hover:border-[#FF7A1A]/60"
              >
                <div className="h-40 w-full overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/40">
                    {p.tag}
                  </p>
                  <h3 className="mt-3 flex items-center gap-1.5 text-xl font-bold">
                    {p.title}
                    <ArrowUpRight
                      size={18}
                      className="text-[#FF7A1A] opacity-0 transition group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {p.blurb}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#FF7A1A]">
          Toolbox
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Stack & tools
        </h2>
        <p className="mt-4 max-w-xl text-white/60">
          The languages and frameworks I reach for most, from backend APIs to
          the ML side of things.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-[#FF7A1A] hover:text-[#FF7A1A]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-t border-white/10 bg-[#0E0E12]">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-[0.85fr_1.15fr] md:py-28">
          <div className="h-56 w-full overflow-hidden rounded-2xl ring-1 ring-white/10 md:h-full">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80"
              alt="Ahmad's development workspace"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FF7A1A]">
              About me
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              A bit about who I am
            </h2>

            <p className="mt-6 leading-relaxed text-white/60">
              I'm a Computer Science student at FAST-NUCES Lahore, currently
              in my third year, building backend systems and full-stack
              products with an AI/ML core. I recently wrapped up a backend
              development internship at{" "}
              <span className="font-semibold text-white">
                Linked Matrix
              </span>{" "}
              and am starting a backend role at{" "}
              <span className="font-semibold text-white">
                Hoop Interactive
              </span>
              , alongside a DevOps internship at{" "}
              <span className="font-semibold text-white">Dafi Labs</span>.
            </p>

            <p className="mt-4 leading-relaxed text-white/60">
              Outside of coursework, my proudest achievement is completing
              Hifz-e-Quran — memorizing the Quran in full. That experience
              directly shaped my flagship project, Smart Qari, an app built
              to help others revise and retain their memorization with the
              same discipline it took me to learn it.
            </p>

            <p className="mt-4 leading-relaxed text-white/60">
              I work daily on Ubuntu, live in VS Code, and care about code
              that's clean enough to hand off without a walkthrough.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FF7A1A]">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Let's work together
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-white/60">
              Open to backend, full-stack, and AI/ML internships or
              collaborations. Drop a message and I'll get back to you.
            </p>

            <div className="mt-8 flex flex-col gap-4 text-sm font-medium">
              <a
                href="mailto:ahmad.arif20005@gmail.com"
                className="flex items-center gap-3 text-white/80 transition hover:text-[#FF7A1A]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Mail size={16} />
                </span>
                ahmad.arif20005@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/ahmad-arif-478a06371"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-white/80 transition hover:text-[#FF7A1A]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Linkedin size={16} />
                </span>
                linkedin.com/in/ahmad-arif-478a06371
              </a>
              <a
                href="https://github.com/Ahmad-Arif-2005"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-white/80 transition hover:text-[#FF7A1A]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Github size={16} />
                </span>
                github.com/Ahmad-Arif-2005
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#131318] p-7"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF7A1A]/10 blur-3xl" />
            {sent ? (
              <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <p className="text-lg font-bold">Message sent</p>
                <p className="mt-2 text-sm text-white/60">
                  Thanks for reaching out — I'll reply soon.
                </p>
              </div>
            ) : (
              <div className="relative flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-white/40">
                      Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF7A1A]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-white/40">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF7A1A]"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-white/40">
                    Subject
                  </label>
                  <input
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF7A1A]"
                    placeholder="Internship opportunity"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-white/40">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF7A1A]"
                    placeholder="Tell me a bit about the role or project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7A1A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#FF8F3D] disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send message"}{" "}
                  {!sending && <ArrowRight size={16} />}
                </button>
                {error && (
                  <p className="text-sm font-medium text-red-400">{error}</p>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0E0E12] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} Muhammad Ahmad Arif. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}