import { ProjectGallery } from "./ProjectGallery.tsx";
import { useState, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import {
  CodeXml,
  Sun,
  Moon,
  Download,
  Menu,
  X,
  ArrowDown,
  Mail,
  Github,
  Linkedin,
  UserRound,
  Layers3,
  Server,
  Monitor,
  Database,
  BriefcaseBusiness,
  FolderGit2,
  Workflow,
  Boxes,
  ChartNoAxesCombined,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
  ArrowUp,
  type LucideIcon,
} from "lucide-react";
import { portfolios, languages, type Language } from "./data/portfolioData.ts";
import { ProfileCard } from "./ProfileCard.tsx";

function Link({
  href,
  label,
  icon: Icon,
  compact = false,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  compact?: boolean;
}) {
  const content = (
    <>
      <Icon size={20} />
      {!compact && label}
    </>
  );
  return href ? (
    <a
      className="link"
      aria-label={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : null;
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}
function Heading({ title, icon: Icon }: { title: string; icon: LucideIcon }) {
  return (
    <h2>
      <Icon />
      {title}
    </h2>
  );
}
export function App({ lang }: { lang: Language }) {
  const d = portfolios[lang];
  const u = d.ui;
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const update = () => {
      const current = sections.filter(
        (el) => el.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      const last = current.at(-1);
      const id =
        last?.id === "stack" &&
        last.getBoundingClientRect().top ===
          document.getElementById("sobre")?.getBoundingClientRect().top &&
        location.hash !== "#stack"
          ? "sobre"
          : last?.id;
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "contato"
          : id || "",
      );
    };
    update();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
    });
    sections.slice(1).forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  function switchLanguage(next: Language) {
    try {
      localStorage.setItem("portfolio.language", next);
    } catch {}
    location.assign(languages[next] + location.search + location.hash);
  }
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);
  function toggleTheme() {
    document.documentElement.classList.toggle("light", !light);
    try {
      localStorage.setItem("theme", !light ? "light" : "dark");
    } catch {}
    setLight(!light);
  }
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(d.email);
      setFeedback(u.copied);
    } catch {
      setFeedback(u.error);
    }
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="wrap flex h-18 items-center justify-between gap-3">
          <a
            href="#inicio"
            className="flex items-center gap-2 font-bold tracking-tight sm:text-lg"
            onClick={() => setOpen(false)}
          >
            <CodeXml className="accent" size={29} strokeWidth={2.6} />
            {d.name}
          </a>
          <nav className={open ? "flex" : "hidden lg:flex"}>
            {Object.entries(d.nav).map(([id, text]) => (
              <a
                aria-current={active === id ? "location" : undefined}
                key={id}
                href={"#" + id}
                onClick={() => setOpen(false)}
              >
                {text}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <label className="language">
              <Globe size={16} />
              {lang === "en" ? "EN" : "PT-BR"}
              <ChevronDown size={14} />
              <select
                aria-label={d.language}
                value={lang}
                onChange={(e) => switchLanguage(e.target.value as Language)}
              >
                <option lang="pt-BR" value="pt-BR">
                  Português (Brasil)
                </option>
                <option lang="en" value="en">
                  English
                </option>
              </select>
            </label>
            <button aria-label={u.theme} onClick={toggleTheme}>
              {light ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <a
              download={d.resume}
              href={d.resume}
              className="btn small"
              aria-label={u.resume}
            >
              <Download size={16} />
              <span className="hidden sm:inline">{u.resume}</span>
            </a>
            <button
              className="lg:hidden"
              aria-label={u.menu}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap" onClick={() => setOpen(false)}>
        <section id="inicio" className="hero">
          <div>
            <span className="status">
              <i />
              {d.status}
            </span>
            <h1>{d.name}</h1>
            <p className="role">{d.role}</p>
            <p className="summary">{d.summary}</p>
            <div className="flex flex-wrap gap-3">
              <a className="btn primary" href="#projetos">
                {u.projects}
                <ArrowDown size={18} />
              </a>
              <a className="btn" href="#contato">
                <Mail size={18} />
                {u.contact}
              </a>
            </div>
            <div className="mt-7 flex gap-6">
              <Link compact href={d.github} icon={Github} label={u.github} />
              <Link
                compact
                href={d.linkedin}
                icon={Linkedin}
                label={u.linkedin}
              />
              <Link
                compact
                href={"mailto:" + d.email}
                icon={Mail}
                label={u.email}
              />
            </div>
          </div>
          {d.photo ? (
            <img
              className="mx-auto aspect-square w-3/4 rounded-full object-cover"
              src={d.photo}
              alt={d.name}
            />
          ) : (
            <ProfileCard data={d} />
          )}
        </section>
        <div className="split grid gap-12 md:grid-cols-2 lg:gap-24">
          <section id="sobre">
            <Heading title={d.aboutTitle} icon={UserRound} />
            {d.about.map((text) => (
              <p key={text} className="mb-4">
                {text}
              </p>
            ))}
          </section>
          <section id="stack">
            <Heading title={d.stackTitle} icon={Layers3} />
            {d.stack.map(({ name, items }, i) => {
              const Icon = [Server, Monitor, Database][i] ?? Boxes;
              return (
                <div className="mb-6" key={name}>
                  <h3 className="mb-3 flex items-center gap-2">
                    <Icon size={18} className="accent" />
                    {name}
                  </h3>
                  <Tags items={items} />
                </div>
              );
            })}
          </section>
        </div>
        <section id="experiencia">
          <Heading icon={BriefcaseBusiness} title={d.experienceTitle} />
          <ol>
            {d.experiences.map((e) => (
              <li key={e.role + e.period}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3>
                    {e.role} · {e.company}
                  </h3>
                  <small>{e.period}</small>
                </div>
                <p className="my-4 max-w-3xl">{e.description}</p>
                <Tags items={e.tags} />
              </li>
            ))}
          </ol>
        </section>
        <section id="projetos">
          <Heading icon={FolderGit2} title={d.projectsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {d.projects.map((p, i) => {
              const Icon = [Workflow, Boxes, ChartNoAxesCombined][i] ?? CodeXml;
              return (
                <article key={p.name}>
                  {p.images?.length ? (
                    <ProjectGallery images={p.images} name={p.name} lang={lang} />
                  ) : p.image ? (
                    <img src={p.image} alt={p.name} loading="lazy" />
                  ) : (
                    <div className="preview">
                      <Icon size={68} strokeWidth={1.3} />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <h3>{p.name}</h3>
                    <p className="flex-1">{p.description}</p>
                    <Tags items={p.tags} />
                    <div className="mt-3 flex flex-wrap justify-between gap-3 text-sm">
                      <Link href={p.code} label={u.code} icon={Github} />
                      <Link href={p.demo} label={u.demo} icon={ExternalLink} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="contato" className="text-center">
          <h2 className="justify-center">{d.contactTitle}</h2>
          <p className="mx-auto max-w-lg">{d.invite}</p>
          <div className="my-6 flex flex-wrap items-center justify-center gap-4">
            <a href={"mailto:" + d.email}>{d.email}</a>
            <button className="btn" onClick={copy}>
              {feedback === u.copied ? <Check size={17} /> : <Copy size={17} />}
              <span aria-live="polite">{feedback || u.copy}</span>
            </button>
          </div>
          <div className="flex justify-center gap-6">
            <Link href={d.whatsapp} icon={MessageCircle} label={u.whatsapp} />
            <Link href={d.linkedin} icon={Linkedin} label={u.linkedin} />
          </div>
        </section>
        <footer className="flex items-center justify-between gap-5 py-7 text-sm">
          © {new Date().getFullYear()} {d.name}. {u.rights}
          <a href="#inicio" aria-label={u.top}>
            <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}
