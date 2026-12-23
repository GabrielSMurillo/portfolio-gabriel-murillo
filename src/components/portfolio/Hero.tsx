import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Globe, Mail, MapPin } from 'lucide-react';
import { EnergyWaves } from '@/components/animations/EnergyWaves';
import { Magnetic } from '@/components/animations/Magnetic';
import { SpaceBackground } from '@/components/animations/SpaceBackground';
import { Github, Linkedin } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { SOCIAL_LINKS } from '@/utils/constants';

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

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  return (
    <EnergyWaves>
      <section className="relative flex min-h-svh items-center bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 pt-24 pb-14 text-white">
        <SpaceBackground />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgb(59_130_246/0.16),transparent_38%),radial-gradient(circle_at_80%_62%,rgb(6_182_212/0.16),transparent_38%)]"
        />

        <div className="relative z-10 container mx-auto grid items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="max-w-3xl">
            <p className="mb-3 animate-rise text-lg text-slate-300">
              Hi, I’m Gabriel Santiago Murillo Barragán
            </p>

            <h1
              className="mb-5 animate-rise text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl xl:text-8xl"
              style={delay(0.08)}
            >
              <span className="animate-shimmer bg-linear-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-size-[200%_auto] bg-clip-text text-transparent">
                AI &amp; Data
              </span>
              <br />
              Engineer
            </h1>

            <p
              className="mb-5 animate-rise text-2xl font-bold text-balance text-emerald-400 md:text-4xl"
              style={delay(0.16)}
            >
              LLM agents that hold up in production
            </p>

            <p
              className="mb-6 max-w-2xl animate-rise text-lg leading-relaxed text-slate-300"
              style={delay(0.24)}
            >
              I build multi-agent systems, the evals and guardrails that keep them honest, and the
              GCP data pipelines underneath. Biomedical engineer with three years of medical school.
            </p>

            <div
              className="mb-7 flex animate-rise flex-wrap items-center gap-x-5 gap-y-3"
              style={delay(0.32)}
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

            <div className="mb-7 flex animate-rise flex-wrap gap-4" style={delay(0.4)}>
              <Magnetic>
                <Button size="lg" variant="glow" className="group" asChild>
                  <Link href="/projects/clinical-trial-evidence-agent">
                    Read the case study
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button size="lg" variant="glass" asChild>
                  <a href="https://clinical-trial-evidence-agent.vercel.app">
                    Try the live demo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </Magnetic>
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
            className="relative order-first mx-0 h-32 w-32 animate-rise sm:h-40 sm:w-40 lg:order-none lg:mx-auto lg:h-80 lg:w-80"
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
