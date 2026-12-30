import Link from 'next/link';
import type { NavLink } from '../home/content';
import Wordmark from './Wordmark';

export default function WomenHeader({ links }: { links: NavLink[] }) {
  return (
    <header className="w">
      <Link href="/women" className="brand">
        <Wordmark />
      </Link>
      <nav aria-label="Main">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
    </header>
  );
}
