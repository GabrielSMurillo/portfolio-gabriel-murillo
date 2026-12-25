import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AgentStrip } from '@/components/AgentStrip';
import { CopyButton } from '@/components/CopyButton';
import { education, jobs } from '@/data/experience';
import { contactEmail, earlierWork, flagship, lakehouse, site } from '@/data/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const person = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: site.fullName,
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    image: `${site.url}/img/profile_photo_new.webp`,
    sameAs: [site.github, site.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de los Andes' },
    address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  },
};

const series = [
  { key: 'keyword', name: 'Keyword' },
  { key: 'meaning', name: 'Embeddings' },
  { key: 'both', name: 'Both combined' },
] as const;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="hero wrap">
        <div>
          <h1>I build LLM agents that hold up in production</h1>
          <p className="lead">
            I’m an AI and data engineer. I build the agents, the evals and guardrails that keep them
            reliable, and the Google Cloud pipelines that feed them. I trained as a biomedical
            engineer and completed three years of medical school.
          </p>
          <div className="actions">
            <Link className="button primary" href={flagship.caseStudy}>
              Read the case study
            </Link>
            <Link className="button" href="/resume">
              Résumé
            </Link>
          </div>
        </div>
        <figure>
          <Image
            src="/img/profile_photo_new.webp"
            alt="Gabriel Murillo smiling, in a grey jacket"
            width={768}
            height={887}
            sizes="(max-width: 700px) 96px, 216px"
            preload
          />
          <figcaption>Based in Bogotá, on US hours. Open to remote roles and contracts.</figcaption>
        </figure>
      </section>

      <section className="paper" aria-labelledby="strip-title">
        <div className="wrap">
          <h2 id="strip-title">See where a bad request stops</h2>
          <p className="intro">
            These are recorded runs of my clinical trial agent. Each beat is a step that passed.
          </p>
          <AgentStrip />
          <p className="note">
            Patients and trials here are synthetic. Runs were recorded without a language model so
            they can be repeated, and I wrote the made-up answer myself to test the source check.{' '}
            <a href={flagship.demo}>Try it with the live model</a>
          </p>
        </div>
      </section>

      <section id="work" className="band wrap" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>

        <article className="project">
          <div>
            <h3>Clinical trial evidence agent</h3>
            <p>
              Matches a synthetic patient to recruiting clinical trials and summarizes the related
              PubMed research. Rules decide who qualifies, the model explains why, and an answer
              with an unknown source is thrown away.
            </p>
            <p>
              All 13 eval cases and more than 50 tests pass in CI. The case study also covers what
              those tests do not prove.
            </p>
            <p className="stack">Google ADK, MCP, FastAPI, Next.js, Cloud Run</p>
            <div className="actions">
              <Link className="button primary" href={flagship.caseStudy}>
                Read the case study
              </Link>
              <a className="button" href={flagship.demo}>
                Live demo
              </a>
              <a className="button" href={flagship.repo}>
                Code
              </a>
            </div>
          </div>
          <Image
            className="shot"
            src="/img/clinical-agent.webp"
            alt="The agent’s screen: patient settings on the left, checks passed and a cited summary on the right"
            width={1200}
            height={675}
            sizes="(max-width: 960px) 100vw, 640px"
          />
        </article>

        <article className="project">
          <div>
            <h3>Clinical records search</h3>
            <p>
              Turns synthetic hospital records in FHIR format into tested tables, then searches them
              by keyword, by meaning, or both. The correct answers come from SQL, so CI can score
              every change.
            </p>
            <p>
              Combining both methods gave the best average, but embeddings alone did better on
              everyday wording such as “broken collarbone”.
            </p>
            <p className="stack">Python, dbt, DuckDB, FHIR R4, FastAPI</p>
            <div className="actions">
              <a className="button" href={lakehouse.repo}>
                Code and results
              </a>
            </div>
          </div>
          <figure className="chart">
            <figcaption>Share of correct records found in the top five results</figcaption>
            <ul className="key" aria-hidden="true">
              {series.map((s) => (
                <li key={s.key} data-series={s.key}>
                  {s.name}
                </li>
              ))}
            </ul>
            <dl>
              {lakehouse.recall.map((row) => (
                <div key={row.group}>
                  <dt>{row.group}</dt>
                  {series.map((s) => (
                    <dd key={s.key} data-series={s.key}>
                      <span className="sr">{s.name}: </span>
                      <i style={{ width: `${row[s.key] * 100}%` }} />
                      {Math.round(row[s.key] * 100)}%
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </figure>
        </article>

        <h3 className="sub">Earlier projects in health</h3>
        <ul className="cols">
          {earlierWork.map((p) => (
            <li key={p.title}>
              <h4>
                <a href={p.repo}>{p.title}</a>
              </h4>
              <p>{p.body}</p>
              <p className="stack">{p.stack}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint" aria-labelledby="hiring-title">
        <div className="band wrap">
          <h2 id="hiring-title">If you are hiring for</h2>
          <ul className="cols">
            <li>
              <h3>AI engineer</h3>
              <p>
                I work on a multi-agent platform in production. I built its SQL agent, wrote evals
                from real failures, and added the guardrail that protects personal data.
              </p>
              <p>
                <Link href={flagship.caseStudy}>How I design an agent</Link>
              </p>
            </li>
            <li>
              <h3>Forward deployed engineer</h3>
              <p>
                I ship tools that support teams use, and I have led teams and taught more than 100
                students. I can explain a system as well as build it.
              </p>
              <p>
                <a href={flagship.demo}>Something I shipped that you can try</a>
              </p>
            </li>
            <li>
              <h3>Senior data engineer</h3>
              <p>
                I build event-driven pipelines into BigQuery, and I have led a small analytics team
                and built the dashboard its clients read.
              </p>
              <p>
                <a href={lakehouse.repo}>A tested data model in public</a>
              </p>
            </li>
          </ul>
          <p className="freelance">
            I also take short contracts to get an existing agent ready for production: evals,
            guardrails, cost limits and tracing.
          </p>
        </div>
      </section>

      <section id="experience" className="band wrap" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.title}>
              <p className="dates">{job.dates}</p>
              <div>
                <h3>{job.title}</h3>
                <p className="org">{job.org}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          {education.map((e) => (
            <li key={e.title}>
              <p className="dates">{e.dates}</p>
              <div>
                <h3>{e.title}</h3>
                <p className="org">{e.org}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="paper contact" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title">Tell me what you need to ship</h2>
          {contactEmail && (
            <a className="email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          )}
          <div className="actions">
            {contactEmail && <CopyButton text={contactEmail} />}
            <a className="button" href={site.linkedin}>
              {contactEmail ? 'LinkedIn' : 'Message me on LinkedIn'}
            </a>
            <a className="button" href={site.github}>
              GitHub
            </a>
          </div>
          <p>I work in English (C1) and Spanish (native). Bogotá is on UTC-5 all year.</p>
        </div>
      </section>
    </>
  );
}
