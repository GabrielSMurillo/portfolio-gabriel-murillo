'use client';

import { useState } from 'react';
import { Colorado, DataCamp, DeepLearningAi, Github, Google, Ibm } from '@/components/icons';
import { Reveal, followPointer } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { certifications } from '@/data/certifications';
import type { Certification } from '@/types';
import { ArrowUpRight } from 'lucide-react';

const logoByIssuer: Record<
  Certification['issuer'],
  { Logo: React.ComponentType<{ className?: string }>; tile: string }
> = {
  DataCamp: { Logo: DataCamp, tile: 'bg-[#03ef62] text-[#05192d]' },
  // Microsoft issues it, but the certification is GitHub's.
  Microsoft: { Logo: Github, tile: 'bg-[#24292f] text-white' },
  Google: { Logo: Google, tile: 'bg-white' },
  'DeepLearning.AI': { Logo: DeepLearningAi, tile: 'bg-white text-[#ff4b61]' },
  IBM: { Logo: Ibm, tile: 'bg-white text-[#0f62fe] [&>svg]:size-9' },
  'University of Colorado': { Logo: Colorado, tile: 'bg-white' },
};

/** How many show on a phone before "Show all". Larger screens always show every one. */
const FIRST = 4;

export function Certifications() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div id="certifications" className="mx-auto mt-12 max-w-5xl scroll-mt-24 sm:mt-16">
      <Reveal className="mb-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight">Certifications</h3>
        <p className="mt-2 text-muted-foreground">Each one opens on the issuer’s site</p>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {certifications.map((cert, index) => {
          const { Logo, tile } = logoByIssuer[cert.issuer];
          return (
            <li
              key={cert.url}
              className={!expanded && index >= FIRST ? 'hidden sm:block' : undefined}
            >
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={followPointer}
                  className="group spotlight flex h-full items-center gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-lg border ${tile}`}
                  >
                    <Logo className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-snug font-semibold">{cert.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {cert.issuer} · <span className="whitespace-nowrap">{cert.issued}</span>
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
          );
        })}
      </ul>
      <Button
        variant="secondary"
        size="lg"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="mx-auto mt-6 flex sm:hidden"
      >
        {expanded
          ? 'Show fewer certifications'
          : `Show all ${certifications.length} certifications`}
      </Button>
    </div>
  );
}
