import { certifications, education, LINKS } from "./data";
import { ArrowIcon, NewTabMark } from "./icons";

// The link text without "https://", so the row stays short.
const displayUrl = (url: string): string => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

type RailProps = { step: string; label: string; labelId?: string };

// The small numbered label in the left column of each row.
function Rail({ step, label, labelId }: RailProps) {
  return (
    <div className="closing-rail">
      <span className="closing-step">{step}</span>
      {labelId ? <h2 className="closing-label" id={labelId}>{label}</h2> : <span className="closing-label">{label}</span>}
    </div>
  );
}

function EducationRow() {
  return (
    <section className="closing-row" id="education" aria-labelledby="education-title">
      <Rail step="04" label="Education" labelId="education-title" />
      <div className="ledger">
        {education.map((item) => (
          <article key={item.degree}>
            <p className="ledger-label">{item.period}</p>
            <h3>{item.degree}</h3>
            <p className="ledger-meta">{item.school}</p>
          </article>
        ))}
        <article>
          <p className="ledger-label">Certifications</p>
          <ul className="cert-list">
            {certifications.map((cert) => <li key={cert.name}>{cert.name} <span>· {cert.issuer}</span></li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}

function ContactRow() {
  return (
    <section className="closing-row" id="contact" aria-labelledby="contact-title">
      <Rail step="05" label="Contact" />
      <div>
        <h2 className="contact-title" id="contact-title">Let&apos;s <em>talk.</em></h2>
        <p className="contact-lead">I&apos;m open to full-time AI Engineer and AI/ML Engineer roles, and email is the fastest way to reach me.</p>
        <a className="contact-email" href={`mailto:${LINKS.email}`}>{LINKS.email} <ArrowIcon /></a>
        <dl className="contact-facts">
          <div><dt>LinkedIn</dt><dd><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">{displayUrl(LINKS.linkedin).replace("linkedin.com/", "")} <NewTabMark /></a></dd></div>
          <div><dt>GitHub</dt><dd><a href={LINKS.github} target="_blank" rel="noopener noreferrer"><span><span className="fact-host">github.com/</span>{displayUrl(LINKS.github).replace("github.com/", "")}</span> <NewTabMark /></a></dd></div>
          <div><dt>Résumé</dt><dd><a href={LINKS.resume} target="_blank" rel="noopener noreferrer">View PDF <NewTabMark /></a></dd></div>
          <div><dt>Status</dt><dd><span className="status-dot" aria-hidden="true" />Open to roles</dd></div>
        </dl>
      </div>
    </section>
  );
}

// Sections 04 (Education) and 05 (Contact) share one screen.
export default function ClosingSection() {
  return (
    <div className="section view view-closing">
      <EducationRow />
      <ContactRow />
    </div>
  );
}
