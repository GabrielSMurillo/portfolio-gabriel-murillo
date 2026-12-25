import type { Metadata } from 'next';
import { PrintButton } from '@/components/PrintButton';
import { certifications, education, jobs } from '@/data/experience';
import { contactEmail, flagship, lakehouse, site, skills } from '@/data/site';

export const metadata: Metadata = {
  title: 'Résumé',
  description: `Résumé of ${site.fullName}, ${site.role}.`,
  alternates: { canonical: '/resume' },
};

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
const Site = ({ href }: { href: string }) => <a href={href}>{bare(href)}</a>;

export default function Resume() {
  return (
    <article className="resume wrap">
      <div className="no-print">
        <PrintButton />
      </div>
      <h1>{site.fullName}</h1>
      <p className="lead">AI and data engineer: LLM agents, evals and data pipelines</p>
      <p className="links">
        <span>Bogotá, Colombia (UTC-5)</span>
        {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        <Site href={site.linkedin} />
        <Site href={site.github} />
        <Site href={site.url} />
      </p>

      <h2>Experience</h2>
      {jobs.map((job) => (
        <section key={job.title}>
          <h3>
            {job.title}, <span>{job.org}</span>
          </h3>
          <p className="dates">{job.dates}</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Projects</h2>
      <ul>
        <li>
          <strong>Clinical trial evidence agent.</strong> Matches synthetic patients to clinical
          trials with PubMed evidence, and discards answers with unknown sources. Google ADK, MCP,
          FastAPI, Next.js. <Site href={flagship.demo} />
        </li>
        <li>
          <strong>Clinical records search.</strong> Tested dbt models over synthetic FHIR records,
          with keyword and embedding search scored in CI. <Site href={lakehouse.repo} />
        </li>
      </ul>

      <h2>Skills</h2>
      <ul>
        {skills.map((s) => (
          <li key={s.name}>
            <strong>{s.name}:</strong> {s.items}
          </li>
        ))}
        <li>
          <strong>Languages:</strong> Spanish (native), English (C1)
        </li>
      </ul>

      <h2>Education and certifications</h2>
      <ul>
        {education.map((e) => (
          <li key={e.title}>
            <strong>{e.title},</strong> {e.org}, {e.dates}
          </li>
        ))}
        <li>{certifications}</li>
      </ul>
    </article>
  );
}
