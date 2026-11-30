import { LINKS, PORTRAIT_SRC, projects, stats } from "./data";
import type { Project } from "./data";
import ClosingSection from "./closing-section";
import ExperienceSection from "./experience-section";
import { NewTabMark } from "./icons";
import MoreToggle from "./more-toggle";
import SiteHeader from "./site-header";
import SkillsSection from "./skills-section";
import ViewFit from "./view-fit";

// A project with a private case study is "Private"; a project with a public repository is "Public".
function visibilityLabel(project: Project): string | null {
  if (project.note) return "Private";
  if (project.href) return "Public";
  return null;
}

function ProjectCard({ project }: { project: Project }) {
  const visibility = visibilityLabel(project);
  return (
    <article className={`project-card ${project.tone}`}>
      <div className="project-top">
        <span>{project.category}</span>
        {visibility && <span className="badge">{visibility}</span>}
      </div>
      {project.metric && project.label && (
        <p className="project-metric"><b>{project.metric}</b><span>{project.label}</span></p>
      )}
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <MoreToggle label={project.title}>
        <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="chips">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
      </MoreToggle>
      <div className="project-links">
        {project.href && (
          <a className="link-pill" href={project.href} target="_blank" rel="noopener noreferrer">
            View repository<span className="sr-only">: {project.title}</span> <NewTabMark />
          </a>
        )}
        {project.demo && (
          <a className="link-pill" href={project.demo} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only">: {project.title}</span> <NewTabMark />
          </a>
        )}
        {project.note && project.experienceId && (
          <a className="link-pill quiet-pill" href={`#${project.experienceId}`}>
            {project.note} · see role details <span aria-hidden="true">↓</span>
          </a>
        )}
      </div>
    </article>
  );
}

function Portrait() {
  return (
    <div className="portrait-wrap">
      <div className="portrait-glow" aria-hidden="true" />
      {/* A plain img keeps the static GitHub Pages export simple (next/image needs extra config there). */}
      <img className="portrait-frame portrait-image" src={PORTRAIT_SRC} alt="Portrait of Harsh Chauhan" width={340} height={425} />
      <div className="credential-card">
        <span aria-hidden="true">MS</span>
        <div><b>Data Science</b><small>Indiana University · 3.8 GPA</small></div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />

      <SiteHeader />

      <main id="content">
        <div className="view view-hero">
        <section className="hero section" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
          <p className="eyebrow"><i aria-hidden="true" /> Available for AI / ML engineering roles</p>
          <p className="hero-name">Harsh Chauhan <span>· AI Engineer</span></p>
          <h1 id="hero-title">AI systems<br />that work past<br />the <em>demo.</em></h1>
          <p className="hero-intro">
            I&apos;m an AI Engineer with 2 years of experience, most recently as the founding AI Engineer at a fintech startup.
            I take LLM agents and ML models from prototype to production, with a focus on evaluation, cost, and reliability.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={LINKS.resume} target="_blank" rel="noopener noreferrer">View résumé <NewTabMark /></a>
            <a className="button quiet" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
          </div>
          <ul className="socials" aria-label="Social profiles">
            <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub <NewTabMark /></a></li>
            <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <NewTabMark /></a></li>
            <li><a href={`mailto:${LINKS.email}`}>Email</a></li>
          </ul>
          </div>
          <Portrait />
        </section>

        <section className="impact-strip section" aria-label="Career highlights">
          {stats.map((stat) => (
            <div key={stat.value}><strong>{stat.value}</strong><span>{stat.label}</span></div>
          ))}
        </section>
        </div>

        <ExperienceSection />

        <section className="section content-section view" id="work" aria-labelledby="work-title">
          <div className="section-heading wide">
            <p className="eyebrow">02 / Selected work</p>
            <h2 id="work-title">Impact over <em>experiments.</em></h2>
            <p className="lede">I build systems that are evaluated, deployed, and designed for the people who rely on them.</p>
          </div>
          <p className="swipe-hint" aria-hidden="true">Swipe for more projects →</p>
          <div className="project-grid swipe">
            {projects.map((project) => <ProjectCard project={project} key={project.title} />)}
          </div>
        </section>

        <SkillsSection />

        <ClosingSection />
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Harsh Chauhan</span>
        <span className="footer-stack">Next.js · TypeScript · React</span>
      </footer>
      <ViewFit />
    </div>
  );
}
