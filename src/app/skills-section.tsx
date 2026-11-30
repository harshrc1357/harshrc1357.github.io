import { skillGroups, skillStages } from "./data";
import type { SkillItem } from "./data";

const itemKey = (item: SkillItem) => (typeof item === "string" ? item : item.name);

function SkillPill({ item }: { item: SkillItem }) {
  if (typeof item === "string") {
    return <li className="skill-pill">{item}</li>;
  }
  return (
    <li className="skill-pill skill-pill-detailed">
      <span>
        <b>{item.name}</b>
        <small>{item.details.join(" · ")}</small>
      </span>
    </li>
  );
}

function SkillList({ items }: { items: SkillItem[] }) {
  return (
    <ul className="skill-list">
      {items.map((item) => <SkillPill item={item} key={itemKey(item)} />)}
    </ul>
  );
}

export default function SkillsSection() {
  return (
    <section className="section content-section view" id="skills" aria-labelledby="skills-title" data-stacks-on-narrow>
      <div className="section-heading skills-heading">
        <p className="eyebrow">03 / Skills</p>
        <h2 id="skills-title">How I ship AI systems, <em>end to end.</em></h2>
      </div>
      {/* On phones and tablets the five stages, then the band groups, stack in one column. */}
      <div className="skills-stack">
        <div className="pipeline">
          <div className="pipeline-rail" aria-hidden="true"><span className="pipeline-pulse" /></div>
          <ol className="pipeline-stages">
            {skillStages.map((stage) => (
              <li className={`pipeline-stage tone-${stage.tone}`} key={stage.title}>
                <span className="pipeline-node" aria-hidden="true">{stage.step}</span>
                <article className="stage-card">
                  <h3>{stage.title}</h3>
                  <p>{stage.summary}</p>
                  <SkillList items={stage.items} />
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="stage-card skill-band tone-blue">
          {skillGroups.map((group) => (
            <div className={`band-group tone-${group.tone}`} key={group.label}>
              <h3>{group.label}</h3>
              <SkillList items={group.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
