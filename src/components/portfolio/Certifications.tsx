'use client';

import { Reveal, followPointer } from '@/components/Reveal';
import { certifications } from '@/data/certifications';
import type { Certification } from '@/types';
import { ArrowUpRight, Award } from 'lucide-react';

const colorByIssuer: Record<Certification['issuer'], string> = {
  DataCamp: 'from-emerald-500 to-teal-600',
  Microsoft: 'from-violet-500 to-indigo-600',
  Google: 'from-blue-500 to-cyan-500',
};

export function Certifications() {
  return (
    <div id="certifications" className="mx-auto mt-16 max-w-5xl scroll-mt-24">
      <Reveal className="mb-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight">Certifications</h3>
        <p className="mt-2 text-muted-foreground">Each one opens on the issuer’s site</p>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <li key={cert.url}>
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={followPointer}
                className="group spotlight flex h-full items-center gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br ${colorByIssuer[cert.issuer]}`}
                >
                  <Award className="size-5 text-white" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug font-semibold">{cert.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {cert.issuer} · {cert.issued}
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
