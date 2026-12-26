import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Globe, Mail, MapPin } from 'lucide-react';
import { EnergyWaves } from '@/components/animations/EnergyWaves';
import { Magnetic } from '@/components/animations/Magnetic';
import { SpaceBackground } from '@/components/animations/SpaceBackground';
import { Github, Linkedin } from '@/components/icons';
import { SOCIAL_LINKS, TAGLINE } from '@/utils/constants';

const social = [
  {
    label: 'GitHub',
    href: SOCIAL_LINKS.github,
    icon: Github,
    color: 'from-slate-700 to-slate-900',
  },
  {
    label: 'LinkedIn',
    href: SOCIAL_LINKS.linkedin,
    icon: Linkedin,
    color: 'from-blue-600 to-blue-800',
  },
  {
    label: 'Email',
    href: SOCIAL_LINKS.email,
    icon: Mail,
    color: 'from-emerald-600 to-emerald-800',
  },
];

const paths = [
  {
    href: '/fit',
    question: 'Hiring for a role?',
    action: 'Check my fit',
    detail: 'Paste the job description and see what my work supports, and what it does not.',
    color:
      'border-blue-400/60 bg-blue-600/80 shadow-lg shadow-blue-600/30 hover:bg-blue-600 hover:shadow-blue-500/50',
  },
  {
    href: '/sprint',
    question: 'Already have an AI agent?',
    action: 'Get it production-ready',
    detail: 'A three-week, fixed-price sprint that finds where it fails and fixes the worst.',
    color:
      'border-emerald-400/50 bg-emerald-400/10 hover:border-emerald-300 hover:bg-emerald-400/20',
  },
];

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  return (
    <EnergyWaves>
      <section className="relative flex min-h-svh items-center bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 pt-20 pb-10 text-white sm:pt-24 sm:pb-14">
        <SpaceBackground />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgb(59_130_246/0.16),transparent_38%),radial-gradient(circle_at_80%_62%,rgb(6_182_212/0.16),transparent_38%)]"
        />

        <div className="relative z-10 container mx-auto grid items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="max-w-3xl">
            <p className="mb-3 animate-rise pr-24 text-slate-300 sm:pr-44 sm:text-lg lg:pr-0">
              Hi, I’m Gabriel Santiago Murillo Barragán
            </p>

            <h1
              className="mb-4 animate-rise text-4xl leading-[1.05] font-bold tracking-tight sm:text-7xl"
              style={delay(0.08)}
            >
              <span className="animate-shimmer bg-linear-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-size-[200%_auto] bg-clip-text text-transparent">
                AI &amp; Data
              </span>
              <br />
              Engineer
            </h1>

            <p
              className="mb-4 animate-rise text-2xl font-bold text-balance text-emerald-400 md:text-4xl"
              style={delay(0.16)}
            >
              {TAGLINE}
            </p>

            <p
              className="mb-6 max-w-2xl animate-rise leading-relaxed text-slate-300 sm:text-lg"
              style={delay(0.24)}
            >
              I build multi-agent systems, the evals and guardrails that keep them honest, and the
              GCP data pipelines underneath. Biomedical engineer with three years of medical school.
            </p>

            <nav
              aria-label="Start here"
              className="mb-6 grid max-w-2xl animate-rise gap-3 sm:grid-cols-2 sm:gap-4"
              style={delay(0.32)}
            >
              {paths.map(({ href, question, action, detail, color }) => (
                <Magnetic key={href}>
                  <Link
                    href={href}
                    className={`group block h-full rounded-xl border p-4 transition duration-300 sm:p-5 ${color}`}
                  >
                    <span className="block text-sm text-slate-200">{question}</span>
                    <span className="mt-0.5 flex items-center text-lg font-semibold sm:text-xl">
                      {action}
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                    <span className="mt-1 hidden text-sm text-slate-200 sm:block">{detail}</span>
                  </Link>
                </Magnetic>
              ))}
            </nav>

            <div
              className="mb-6 flex animate-rise flex-wrap items-center gap-x-5 gap-y-3"
              style={delay(0.4)}
            >
              <p className="relative overflow-hidden rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-sm font-medium text-emerald-300">
                <span className="mr-2.5 inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
                Open to US remote roles and contracts
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/3 animate-sheen bg-linear-to-r from-transparent via-emerald-300/20 to-transparent"
                />
              </p>
              <p className="flex items-center gap-1.5 text-sm text-slate-300">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Bogotá, on US hours
              </p>
              <p className="flex items-center gap-1.5 text-sm text-slate-300">
                <Globe className="h-4 w-4" aria-hidden="true" />
                English C1
              </p>
            </div>

            <div className="flex animate-rise gap-4" style={delay(0.48)}>
              {social.map(({ label, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`flex h-12 w-12 items-center justify-center rounded-lg bg-linear-to-br ${color} shadow-lg ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div
            className="absolute top-0 right-6 h-20 w-20 animate-rise sm:h-36 sm:w-36 lg:relative lg:right-auto lg:mx-auto lg:h-80 lg:w-80"
            style={delay(0.2)}
          >
            <div className="absolute -inset-5 rounded-full bg-linear-to-br from-blue-500/30 to-cyan-500/30 blur-2xl" />
            <div className="absolute -inset-1 animate-orbit rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#3b82f6_25%,transparent_45%,#10b981_70%,#22d3ee)]" />
            <div className="absolute inset-0.5 overflow-hidden rounded-full bg-slate-900 lg:inset-1">
              <Image
                src="/img/profile_photo_new.webp"
                alt="Gabriel Santiago Murillo Barragán"
                fill
                preload
                sizes="(max-width: 1024px) 160px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </EnergyWaves>
  );
}
