import { useRef, type ReactNode } from "react";
import {
  DEFAULT_SECTION_ORDER,
  type Resume,
  type SectionKey,
} from "./types";
import { useOnePageFit } from "./useOnePageFit";

/**
 * Printable resume, a faithful port of the "Jake Gutierrez" LaTeX template
 * (https://github.com/jakegut/resume).
 *
 * All typography & spacing live in resume.css under `.resume-doc`; this file
 * is only the structure:
 *
 *   Name (Huge small caps, centered)
 *   phone · email · linkedin · github            ← \small, icons, links underlined
 *   website                                       ← own centered line
 *   ── Education ─────────────────────────────    ← \large bold small caps + rule
 *   **Institution**                 **dates**
 *   *Degree in Major*               *Location*
 *   ── Experience ────────────────────────────
 *   **Company (linked)**            **dates**
 *   *Title*                         *Location*
 *     • bullet (\small)
 *   ── Projects ──────────────────────────────
 *   **__Name__** | *tech*             **__Link__**
 *     • bullet
 *   ── Achievements ──────────────────────────
 *     **__Title__**: description
 *   ── Technical Skills ──────────────────────
 *     **Languages**: …
 */
export default function ResumeDocument({
  resume,
}: {
  resume: Resume;
}) {
  const c = resume.contact ?? {};
  const ref = useRef<HTMLElement>(null);
  // Auto-fit: tighten spacing in fixed steps until the sheet is one page.
  const fit = useOnePageFit(ref, [resume]);

  return (
    <article
      id="resume-doc"
      ref={ref}
      data-fit={fit}
      className="resume-doc resume-sheet"
    >
      <header>
        <h1 className="resume-name">{resume.name}</h1>
        <div className="resume-contact">
          {contactItems(c).map((node, i) => (
            <span key={i} className="contents">
              {node}
            </span>
          ))}
        </div>
      </header>

      {(resume.sectionOrder ?? DEFAULT_SECTION_ORDER).map((key) =>
        renderSection(key, resume),
      )}
    </article>
  );
}

/** "github.com/x" → "https://github.com/x"; leaves mailto/https alone. */
export function href(url: string): string {
  const u = url.trim();
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  return "https://" + u.replace(/^\/+/, "");
}

/** Prefer explicit start/end when present, else fall back to legacy `dates`. */
export function rangeOf(o: {
  startDate?: string;
  endDate?: string;
  dates?: string;
}): string {
  const s = (o.startDate || "").trim();
  const e = (o.endDate || "").trim();
  if (s && e) return `${s} – ${e}`;
  if (s || e) return s || e;
  return (o.dates || "").trim();
}

function renderSection(key: SectionKey, resume: Resume) {
  switch (key) {
    case "education":
      if (!resume.education?.length) return null;
      return (
        <section key={key}>
          <h2>Education</h2>
          {resume.education.map((e, i) => {
            const degreeLine =
              e.major && !e.degree.toLowerCase().includes(e.major.toLowerCase())
                ? [e.degree, e.major].filter(Boolean).join(" in ")
                : e.degree || e.major || "";
            return (
              <div className="resume-entry" key={i}>
                <div className="resume-row">
                  <span className="l">{e.institution}</span>
                  <span className="r">{rangeOf(e)}</span>
                </div>
                {(degreeLine || e.location || e.gpa) && (
                  <div className="resume-row sub">
                    <span className="l">
                      {degreeLine}
                      {e.gpa && <> · GPA {e.gpa}</>}
                    </span>
                    <span className="r">{e.location}</span>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      );
    case "experience":
      if (!resume.experience?.length) return null;
      return (
        <section key={key}>
          <h2>Experience</h2>
          {resume.experience.map((e, i) => (
            <div className="resume-entry" key={i}>
              <div className="resume-row">
                <span className="l">
                  {e.url ? (
                    <a className="ul" href={href(e.url)}>
                      {e.company}
                    </a>
                  ) : (
                    e.company
                  )}
                </span>
                <span className="r">{rangeOf(e)}</span>
              </div>
              {(e.role || e.location) && (
                <div className="resume-row sub">
                  <span className="l">{e.role}</span>
                  <span className="r">{e.location}</span>
                </div>
              )}
              <Bullets items={e.bullets} />
            </div>
          ))}
        </section>
      );
    case "projects":
      if (!resume.projects?.length) return null;
      return (
        <section key={key}>
          <h2>Projects</h2>
          {resume.projects.map((p, i) => {
            const primary = p.liveDemo || p.github || p.link || "";
            const both = Boolean(p.github && p.liveDemo);
            return (
              <div className="resume-entry" key={i}>
                <div className="resume-proj">
                  <span>
                    {primary ? (
                      <a className="name" href={href(primary)}>
                        {p.name}
                      </a>
                    ) : (
                      <span className="name">{p.name}</span>
                    )}
                    {p.tech && (
                      <>
                        {" "}
                        | <span className="tech">{p.tech}</span>
                      </>
                    )}
                  </span>
                  {primary && (
                    <span className="r">
                      {both ? (
                        <>
                          <a href={href(p.github!)}>Code</a>
                          {" | "}
                          <a href={href(p.liveDemo!)}>Live</a>
                        </>
                      ) : (
                        <a href={href(primary)}>Link</a>
                      )}
                    </span>
                  )}
                </div>
                <Bullets items={p.bullets} />
              </div>
            );
          })}
        </section>
      );
    case "achievements":
      if (!resume.achievements?.length) return null;
      return (
        <section key={key}>
          <h2>Achievements</h2>
          <div className="resume-list">
            {resume.achievements.map((a, i) => (
              <p key={i} className="resume-ach">
                <strong>
                  {a.url ? (
                    <a className="ul" href={href(a.url)}>
                      {a.title}
                    </a>
                  ) : (
                    a.title
                  )}
                </strong>
                {a.description && <>: {a.description}</>}
              </p>
            ))}
          </div>
        </section>
      );
    case "skills":
      if (!resume.skills?.length) return null;
      return (
        <section key={key}>
          <h2>Technical Skills</h2>
          <div className="resume-list">
            {resume.skills.map((s, i) => (
              <p key={i}>
                <strong>{s.label}</strong>: {s.items.join(", ")}
              </p>
            ))}
          </div>
        </section>
      );
  }
}

function Bullets({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="bul">
      {items.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  );
}

/* Contact icons: Font Awesome Free (CC BY 4.0). */
const PhoneIcon = () => (
  <svg viewBox="0 0 512 512" aria-hidden="true">
    <path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z" />
  </svg>
);
const EnvelopeIcon = () => (
  <svg viewBox="0 0 512 512" aria-hidden="true">
    <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 448 512" aria-hidden="true">
    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
  </svg>
);
const GitHubIcon = () => (
  <svg viewBox="0 0 496 512" aria-hidden="true">
    <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z" />
  </svg>
);
/** Ordered list of visible contact items, used by the header renderer. */
function contactItems(c: {
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}): ReactNode[] {
  const out: ReactNode[] = [];
  if (c.phone)
    out.push(
      <span className="ci">
        <PhoneIcon />
        {c.phone}
      </span>,
    );
  if (c.email)
    out.push(
      <span className="ci">
        <EnvelopeIcon />
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </span>,
    );
  if (c.linkedin)
    out.push(
      <span className="ci">
        <LinkedInIcon />
        <a href={href(c.linkedin)}>{c.linkedin}</a>
      </span>,
    );
  if (c.github)
    out.push(
      <span className="ci">
        <GitHubIcon />
        <a href={href(c.github)}>{c.github}</a>
      </span>,
    );
  if (c.website)
    out.push(
      <span className="ci website">
        <a href={href(c.website)}>{c.website}</a>
      </span>,
    );
  return out;
}
