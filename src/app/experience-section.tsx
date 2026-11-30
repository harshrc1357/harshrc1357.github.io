import { experiences } from "./data";
import type { Experience } from "./data";
import MoreToggle from "./more-toggle";
import ResultItem from "./result-item";

// Text between ** markers renders in bold, so each metric stands out inside its sentence.
function renderHighlight(text: string) {
  return text.split("**").map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part));
}

function RoleColumn({ item }: { item: Experience }) {
  return (
    <div className={`role-column tone-${item.tone}`} id={item.id}>
      <div className="role-meta">
        <span className="role-status">{item.status}</span>
        <span className="role-period">{item.period}</span>
        <span className="role-setting">{item.setting}</span>
      </div>
      <article className="role-card">
        <h3>{item.role}</h3>
        <p className="role-company">{item.company}</p>
        <p className="role-summary">{item.summary}</p>
        <ul className="role-results">
          {item.highlights.map((highlight, index) => (
            <ResultItem
              key={highlight.text}
              isPinned={index === 0}
              kind={highlight.kind}
              short={renderHighlight(highlight.short)}
              full={renderHighlight(highlight.text)}
            />
          ))}
        </ul>
        <MoreToggle label={item.role}>
          <ul className="role-tags">
            {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </MoreToggle>
      </article>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section className="section content-section view" id="experience" aria-labelledby="experience-title">
      <div className="section-heading experience-heading">
        <p className="eyebrow">01 / Experience</p>
        <h2 id="experience-title">Where I&apos;ve <em>shipped.</em></h2>
      </div>
      <p className="swipe-hint" aria-hidden="true">Swipe for more roles →</p>
      <div className="role-grid swipe">
        {experiences.map((item) => <RoleColumn item={item} key={item.id} />)}
      </div>
    </section>
  );
}
