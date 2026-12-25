import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band wrap">
      <h1>This page does not exist</h1>
      <p className="lead">The link may be old. Everything is on the home page.</p>
      <Link className="button primary" href="/">
        Go to the home page
      </Link>
    </section>
  );
}
