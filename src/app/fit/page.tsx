import type { Metadata } from 'next';
import { SpaceBackground } from '@/components/animations/SpaceBackground';
import { FitCheck } from '@/components/FitCheck';
import Header from '@/components/portfolio/Header';

const TITLE = 'Compare a Job Description with My Profile';
const DESCRIPTION =
  'Paste a job description and see, requirement by requirement, what my public profile supports, with links to the evidence, and what it does not show.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/fit' },
  openGraph: { url: '/fit', title: TITLE, description: DESCRIPTION },
};

export default function FitPage() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="relative min-h-[calc(100svh-4rem)] overflow-x-clip bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white"
      >
        <SpaceBackground />
        <div className="relative z-10 mx-auto max-w-3xl px-6 pt-12 pb-32">
          <h1 className="mb-5 text-4xl leading-tight font-bold md:text-5xl">
            Does my profile fit your role?
          </h1>
          <p className="mb-8 text-lg text-slate-300">
            Paste a job description. An AI compares each requirement with what this site shows about
            me, links to the evidence, and says plainly what is missing.
          </p>
          <FitCheck />
        </div>
      </main>
    </>
  );
}
