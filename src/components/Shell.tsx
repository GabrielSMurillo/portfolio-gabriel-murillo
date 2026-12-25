import Link from 'next/link';
import { site } from '@/data/site';

export function Header() {
  return (
    <header className="top wrap">
      <Link href="/" className="brand">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/resume">Résumé</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot wrap">
      <p>{site.fullName}, Bogotá</p>
      <p>
        <a href={`${site.github}/portfolio-gabriel-murillo`}>Source code of this site</a>
      </p>
    </footer>
  );
}
