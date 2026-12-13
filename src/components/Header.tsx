import { useEffect, useState } from "react";
import { profile } from "../data/content";
import { SECTION_IDS, scrollToId } from "../lib/scroll";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full glass px-5 py-2.5 md:mt-5">
        <a href="#hero" onClick={go("hero")} className="text-[15px] font-semibold tracking-tight">
          {profile.shortName}
          <span className="text-brand">.</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={go(l.id)}
              aria-current={active === l.id ? "true" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                active === l.id ? "bg-white/10 text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-5 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mx-3 mt-2 flex flex-col rounded-3xl glass bg-ink/80 p-2 md:hidden">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="rounded-2xl px-4 py-3 text-base text-fg active:bg-white/10">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
