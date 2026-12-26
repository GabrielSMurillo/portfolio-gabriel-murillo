'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { Github } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { SOCIAL_LINKS } from '@/utils/constants';

const sections = ['projects', 'about', 'skills', 'experience'];
const linkClass =
  'relative py-2 text-sm font-medium text-white/75 transition-colors hover:text-white aria-[current]:text-white';

function ThemeButton() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className="text-white hover:bg-white/10 hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

/** Pass `home` on the home page, where the header sits over the hero and tracks sections. */
export default function Header({ home = false }: { home?: boolean }) {
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((current) => (current === e.target.id ? '' : current));
        }
      },
      { rootMargin: '-45% 0px -50%' }
    );
    for (const id of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [home]);

  const solid = !home || scrolled || open;

  return (
    <header
      className={`${home ? 'fixed' : 'sticky'} top-0 z-50 w-full text-white transition-colors duration-300 print:hidden ${
        solid ? 'bg-slate-950/90 shadow-lg shadow-slate-950/20 backdrop-blur-md' : ''
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-xl font-bold whitespace-nowrap lg:gap-2.5"
        >
          <Image
            src="/img/logo.svg"
            alt=""
            width={40}
            height={40}
            preload
            className="size-8 lg:size-10"
          />
          Gabriel Murillo
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-3 md:flex lg:gap-7">
          {sections.map((id) => (
            <Link
              key={id}
              href={`/#${id}`}
              className={`${linkClass} capitalize`}
              aria-current={active === id ? 'location' : undefined}
            >
              {id}
              {active === id && (
                <m.span
                  layoutId="active-section"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-cyan-400"
                />
              )}
            </Link>
          ))}
          <Link href="/resume" className={linkClass}>
            Résumé
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeButton />
          <Button variant="glass" size="sm" className="hidden lg:inline-flex" asChild>
            <a href={SOCIAL_LINKS.github}>
              <Github className="mr-2 h-3.5 w-3.5" />
              GitHub
            </a>
          </Button>
          <Button
            variant="success"
            size="sm"
            className="hidden animate-glow md:inline-flex"
            asChild
          >
            <Link href="/#contact">
              <Mail className="mr-2 h-3.5 w-3.5" />
              Contact me
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 px-6 md:hidden"
            onClick={() => setOpen(false)}
          >
            <div className="flex flex-col py-3">
              {sections.map((id) => (
                <Link key={id} href={`/#${id}`} className="py-3 font-medium capitalize">
                  {id}
                </Link>
              ))}
              <Link href="/resume" className="py-3 font-medium">
                Résumé
              </Link>
              <Link href="/#contact" className="py-3 font-medium text-emerald-300">
                Contact me
              </Link>
            </div>
          </m.nav>
        )}
      </AnimatePresence>

      <m.div
        aria-hidden="true"
        className="h-0.5 origin-left bg-linear-to-r from-cyan-400 via-blue-500 to-emerald-400"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
