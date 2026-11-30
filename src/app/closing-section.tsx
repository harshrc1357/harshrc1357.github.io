import { certifications, education, LINKS } from "./data";
import type { Education } from "./data";
import { ArrowIcon, NewTabMark } from "./icons";

// The link text without "https://", so the row stays short.
const displayUrl = (url: string): string => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

type RailProps = { step: string; label: string };

// The small numbered label in the left column of each row.
function Rail({ step, label }: RailProps) {
  return (
    <div className="closing-rail">
      <span className="closing-step">{step}</span>
      <span className="closing-label">{label}</span>
    </div>
  );
}

function DegreeEntry({ item }: { item: Education }) {
  return (
    <article className="edu-entry">
      <div className="edu-when">
        <p>{item.period}</p>
        <p className="edu-gpa">GPA {item.gpa}</p>
      </div>
      <div>
        <div className="edu-school">
          {/* Empty alt text: the school name beside the picture already says what it shows. */}
          <span className="edu-mark">
            <img src={item.logo} alt="" width={32} height={32} />
          </span>
          <div>
            <h3>{item.school}</h3>
            <p className="edu-degree">{item.degree}</p>
            <p className="edu-location">{item.location}</p>
          </div>
        </div>
        <h4 className="edu-label">Relevant coursework</h4>
        <ul className="edu-courses">
          {item.coursework.map((course) => <li key={course}>{course}</li>)}
        </ul>
      </div>
    </article>
  );
}

function EducationRow() {
  return (
    <section className="closing-row" aria-labelledby="education-title">
      <Rail step="04" label="Education" />
      <div>
        <h2 className="edu-title" id="education-title">Where the <em>fundamentals</em> came from.</h2>
        {education.map((item) => <DegreeEntry item={item} key={item.school} />)}
        <div className="edu-entry">
          <h3 className="edu-label">Certifications</h3>
          <ul className="cert-list">
            {certifications.map((cert) => <li key={cert.name}>{cert.name} <span>· {cert.issuer}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ContactRow() {
  return (
    <section className="closing-row" aria-labelledby="contact-title">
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

// Sections 04 (Education) and 05 (Contact) each have their own screen.
// The nav links jump to the full screen (the view), so the id goes on the view, not on the section inside it.
export default function ClosingSection() {
  return (
    <>
      <div className="section view view-closing" id="education" data-stacks-on-narrow>
        <EducationRow />
      </div>
      <div className="section view view-closing" id="contact">
        <ContactRow />
      </div>
    </>
  );
}
