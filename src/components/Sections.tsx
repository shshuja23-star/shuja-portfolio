import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, projects, services, skills, type Project } from "../data/content";
import { projectIndex, scrollToId } from "../lib/scroll";
import type { Mode } from "../hooks/useMode";

const eyebrow = "text-xs font-medium uppercase tracking-[0.22em] text-brand";

/* ---------------------------------------------------------------- Hero */

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-svh items-end pb-24 md:items-center md:pb-0">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <p data-reveal className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_10px_var(--color-brand)]" aria-hidden="true" />
            {profile.availability}
          </p>
          <p data-reveal data-delay="0.04" className={`${eyebrow} mt-6`}>
            {profile.role}
          </p>
          <h1 data-reveal data-delay="0.08" className="mt-4 text-[clamp(2.8rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-tight">
            {profile.name.split(" ").slice(0, 1)}
            <br />
            <span className="text-gradient">{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p data-reveal data-delay="0.16" className="mt-6 text-2xl font-medium tracking-tight">
            {profile.headline}
          </p>
          <p data-reveal data-delay="0.2" className="mt-3 max-w-lg text-lg leading-relaxed text-muted">
            {profile.intro}
          </p>
          <div data-reveal data-delay="0.24" className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
            >
              View projects
            </button>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-full glass px-6 py-3 text-sm font-medium transition-colors hover:bg-white/10"
            >
              Get in touch
            </button>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center md:flex" aria-hidden="true">
        <span className="scroll-hint text-xs uppercase tracking-[0.3em] text-muted">Scroll</span>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- About */

export function About() {
  return (
    <section id="about" className="flex min-h-svh items-center py-28">
      <div className="mx-auto grid w-full max-w-6xl px-6 md:grid-cols-2">
        <div className="md:col-start-2">
          <div data-reveal className="flex items-center gap-5">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={96}
              height={96}
              className="h-24 w-24 flex-none rounded-full border-2 border-brand object-cover p-1"
            />
            <div>
              <p className={eyebrow}>About</p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">Clean code, premium finish.</h2>
              <p className="mt-1 text-sm text-muted">{profile.location}</p>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-lg leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
          </div>
          <div data-reveal className="mt-6 rounded-2xl glass bg-ink/50 p-5">
            <h3 className="text-sm font-semibold text-brand">{profile.problem.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{profile.problem.body}</p>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {profile.principles.map((p) => (
              <li key={p.title} data-reveal className="rounded-2xl glass p-4">
                <h3 className="text-sm font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
          <ul data-reveal className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {profile.credentials.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Skills */

export function Skills() {
  return (
    <section id="skills" className="flex min-h-svh items-center py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="md:max-w-[52%]">
          <p data-reveal className={eyebrow}>
            Skills
          </p>
          <h2 data-reveal className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Tools I build with.
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {skills.map((s) => (
              <li key={s.name} data-reveal className="rounded-2xl glass p-5 transition-colors hover:bg-white/[0.07]">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-muted">{s.note}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-6 rounded-2xl glass bg-ink/50 p-5">
            <h3 className="text-sm font-semibold text-brand">What I offer</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {services.items.map((i) => (
                <li key={i} className="rounded-full bg-white/[0.07] px-3 py-1 text-sm">
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-muted">{services.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Projects */

function ProjectExtras({ project }: { project: Project }) {
  if (!project.role && !project.note) return null;
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {project.role && (
        <p className="text-fg/90">
          <span className="text-brand">My role: </span>
          {project.role}
        </p>
      )}
      {project.note && <p className="text-muted">{project.note}</p>}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.code) {
    return <p className="text-sm text-muted">Links coming soon.</p>;
  }
  const cls = "rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:bg-white/10";
  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <a className={cls} href={project.live} target="_blank" rel="noreferrer">
          Live site
        </a>
      )}
      {project.code && (
        <a className={cls} href={project.code} target="_blank" rel="noreferrer">
          Source code
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-brand">
          {t}
        </li>
      ))}
    </ul>
  );
}

function SampleBadge() {
  return (
    <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-muted">Sample</span>
  );
}

export function Projects({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = projects.length;

  useEffect(() => {
    if (mode !== "3d" || !ref.current) return;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setActive(Math.round(projectIndex(self.progress, n))),
    });
    return () => st.kill();
  }, [mode, n]);

  if (mode === "static") {
    return (
      <section id="projects" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p data-reveal className={eyebrow}>
            Projects
          </p>
          <h2 data-reveal className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Selected work
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.id} data-reveal className="flex flex-col gap-4 rounded-3xl glass p-6">
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {p.sample && <SampleBadge />}
                </div>
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <p className="leading-relaxed text-muted">{p.description}</p>
                <ProjectExtras project={p} />
                <Tags tags={p.tags} />
                <ProjectLinks project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const current = projects[active];
  return (
    <section id="projects" ref={ref} style={{ height: `${(n + 1) * 100}vh` }} aria-label="Projects">
      <div className="pointer-events-none sticky top-0 flex h-svh flex-col justify-between px-6 pb-8 pt-24 md:px-16 md:pb-12 md:pt-28">
        <div className="mx-auto w-full max-w-6xl">
          <p className={eyebrow}>Projects</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Selected work</h2>
        </div>

        <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6">
          <div
            key={current.id}
            aria-live="polite"
            className="pointer-events-auto flex max-w-lg flex-col gap-3 rounded-3xl glass bg-ink/70 p-5 md:p-6"
          >
            <div className="flex items-center gap-3 text-sm text-muted">
              <span>
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              {current.sample && <SampleBadge />}
            </div>
            <h3 className="text-2xl font-semibold">{current.title}</h3>
            <p className="leading-relaxed text-muted">{current.description}</p>
            <ProjectExtras project={current} />
            <Tags tags={current.tags} />
            <ProjectLinks project={current} />
          </div>

          <ol className="hidden flex-col gap-3 md:flex" aria-hidden="true">
            {projects.map((p, i) => (
              <li key={p.id} className={`h-1.5 w-1.5 rounded-full transition-all ${i === active ? "scale-150 bg-brand" : "bg-white/25"}`} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Contact */

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (profile.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n- ${data.name} (${data.email})`);
    // Open a ready-to-send Gmail draft in a new tab (works without a desktop mail app).
    // If the browser blocks the popup, fall back to the visitor's default mail app.
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`;
    const win = window.open(gmail, "_blank");
    if (win) win.opener = null;
    else window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  const field =
    "w-full rounded-xl border border-line bg-white/[0.04] px-4 py-3 text-base text-fg placeholder:text-muted/70 focus:border-brand/60 focus:outline-none";

  return (
    <section id="contact" className="flex min-h-svh items-center py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="md:max-w-[52%]">
          <p data-reveal className={eyebrow}>
            Contact
          </p>
          <h2 data-reveal className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Let&apos;s build something.
          </h2>
          <p data-reveal className="mt-4 text-lg text-muted">
            Have a project or an opportunity in mind? Send a message and I&apos;ll get back to you.
          </p>
          <p data-reveal className="mt-3 text-sm text-muted">
            {profile.availability} &middot; {profile.timezone}
          </p>

          <form data-reveal onSubmit={submit} className="mt-8 space-y-3 rounded-3xl glass bg-ink/50 p-5 md:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Your email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="Your email" className={field} />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea name="message" required rows={4} placeholder="Tell me about your project" className={`${field} resize-none`} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03] disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              <p role="status" className="text-sm text-muted">
                {status === "sent" && (profile.formEndpoint ? "Thanks! Your message was sent." : "Opening a Gmail draft in a new tab. If it doesn't open, email me directly.")}
                {status === "error" && "Something went wrong. Please email me directly."}
              </p>
            </div>
          </form>

          <ul data-reveal className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a className="text-muted transition-colors hover:text-brand" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            {profile.github && (
              <li>
                <a className="text-muted transition-colors hover:text-brand" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <a className="text-muted transition-colors hover:text-brand" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            )}
            {profile.youtube && (
              <li>
                <a className="text-muted transition-colors hover:text-brand" href={profile.youtube} target="_blank" rel="noreferrer">
                  YouTube
                </a>
              </li>
            )}
            {profile.resume && (
              <li>
                <a className="text-muted transition-colors hover:text-brand" href={profile.resume} target="_blank" rel="noreferrer">
                  Resume
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Footer */

export function Footer({ mode, onToggle }: { mode: Mode; onToggle: () => void }) {
  return (
    <footer className="relative border-t border-line bg-ink/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-4">
          <button type="button" onClick={onToggle} className="rounded-full border border-line px-4 py-1.5 transition-colors hover:text-fg">
            {mode === "3d" ? "Switch to simple view" : "Enable 3D experience"}
          </button>
          <button type="button" onClick={() => scrollToId("hero")} className="transition-colors hover:text-fg">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
