import { projects } from '../../data/projects.js';
import { Link } from '../../lib/router.jsx';
import { ProjectMedia } from '../ui/Media.jsx';
import Reveal from '../ui/Reveal.jsx';
import './projects.css';

export const publicResults = (p) => (p.disclosure && !p.disclosure.approved ? [] : p.results || []);

/** Small pill labels on a card, like "sold out" / "30% off" on a shop item. */
function labelsFor(p) {
  const labels = [];
  if (p.visibility === 'summary-only') labels.push({ text: 'company work' });
  if (p.role) labels.push({ text: p.role.toLowerCase(), pink: true });
  return labels.slice(0, 2);
}

function Card({ project, index }) {
  const lead = publicResults(project)[0];
  const sub = [project.org, project.period].filter(Boolean).join(' · ');
  return (
    <Reveal as="li" className="pc" delay={(index % 3) * 80}>
      <Link to={`/projects/${project.slug}`} className="pc__link">
        <div className="pc__media" style={{ viewTransitionName: `media-${project.slug}` }}>
          <ProjectMedia project={project} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px" />
          <ul className="pc__labels">
            {labelsFor(project).map((l) => (
              <li key={l.text} className={`pill ${l.pink ? 'pill--pink' : ''}`}>
                {l.text}
              </li>
            ))}
          </ul>
        </div>
        <h3 className="pc__title">{project.title.toLowerCase()}</h3>
        {sub && <p className="pc__sub">{sub.toLowerCase()}</p>}
        <p className="pc__stat">{lead ? `${lead.value} ${lead.label}` : project.category.toLowerCase()}</p>
      </Link>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="projects-title" className="section__title">
            projects
          </h2>
          <p className="section__intro">
            robots built for the ocean, the moon, the operating room and the field, and the perception software that
            helps them see. tap one to open the case study.
          </p>
        </header>

        <ul className="pc-grid">
          {projects.map((p, i) => (
            <Card key={p.slug} project={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
