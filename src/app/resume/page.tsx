import { Fragment } from 'react';
import type { Metadata } from 'next';
import Header from '@/components/portfolio/Header';
import { PrintButton } from '@/components/PrintButton';
import { certifications } from '@/data/certifications';
import { experiences } from '@/data/experience';
import { projects } from '@/data/projects';
import { skillBlocks } from '@/data/skills';
import { SITE_URL, SOCIAL_LINKS } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Résumé of Gabriel Santiago Murillo Barragán, AI and data engineer.',
  alternates: { canonical: '/resume' },
};

// Set in the hosting settings, where the contact form already reads it.
const email = process.env.CONTACT_EMAIL;
const links = [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github, SITE_URL];
const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

const jobs = experiences.filter((e) => e.type === 'work');
const certs = certifications.filter((c) => c.onResume);
const studies = experiences.filter((e) => e.type === 'education');

const h2 = 'mt-9 mb-3 border-b pb-1 text-xl font-bold print:mt-2 print:mb-1 print:text-[11.5pt]';
const list = 'list-disc space-y-1 pl-5 print:space-y-0';

export default function Resume() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="mx-auto max-w-4xl px-6 py-10 leading-relaxed print:max-w-none print:p-0 print:text-[9pt] print:leading-[1.3]"
      >
        <PrintButton />
        <h1 className="mt-6 text-3xl font-bold md:text-4xl print:mt-0 print:text-[18pt]">
          Gabriel Santiago Murillo Barragán
        </h1>
        <p className="mt-1 text-lg text-muted-foreground print:text-[10.5pt]">
          AI and data engineer: LLM agents, evals and data pipelines
        </p>
        <p className="mt-2 flex flex-wrap gap-x-5">
          <span>Bogotá, Colombia (UTC-5)</span>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {links.map((url) => (
            <a key={url} href={url} className="wrap-anywhere hover:underline">
              {bare(url)}
            </a>
          ))}
        </p>

        <h2 className={h2}>Experience</h2>
        {jobs.map((job) => (
          <section key={job.id} className="mt-4 break-inside-avoid print:mt-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3>
                <strong>{job.title}</strong>, {job.company}
              </h3>
              <p className="text-muted-foreground">
                {job.startDate} to {job.endDate?.replace('Present', 'present')}
              </p>
            </div>
            <ul className={list}>
              {job.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <h2 className={h2}>Projects</h2>
        <ul className={list}>
          {projects.slice(0, 2).map((p) => (
            <li key={p.id}>
              <strong>{p.title}.</strong> {p.description}{' '}
              <a href={p.demoUrl ?? p.githubUrl} className="wrap-anywhere underline">
                {bare(p.demoUrl ?? p.githubUrl)}
              </a>
            </li>
          ))}
        </ul>

        <h2 className={h2}>Skills</h2>
        <ul className={list}>
          {skillBlocks.map((block) => (
            <li key={block.id}>
              <strong>{block.title}:</strong> {block.skills.join(', ')}
            </li>
          ))}
          <li>
            <strong>Languages:</strong> Spanish (native), English (C1)
          </li>
        </ul>

        <h2 className={h2}>Education and certifications</h2>
        <ul className={list}>
          {studies.map((s) => (
            <li key={s.id}>
              <strong>{s.title},</strong> {s.company}, {s.startDate} to {s.endDate}
            </li>
          ))}
          <li>
            {certs.map((cert, index) => (
              <Fragment key={cert.url}>
                {index > 0 && ', '}
                <a href={cert.url} className="underline">
                  {cert.title}
                </a>
                {/* Named once per issuer, to keep the printed page short. */}
                {cert.issuer !== certs[index + 1]?.issuer &&
                  ` (${cert.issuer}, ${cert.issued.slice(-4)})`}
              </Fragment>
            ))}
          </li>
        </ul>
      </main>
    </>
  );
}
