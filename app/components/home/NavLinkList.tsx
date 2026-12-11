import type { NavLink } from './content';

/** The in-page nav links as plain anchors; the caller supplies the surrounding <nav>. */
export default function NavLinkList({ links, onNavigate }: { links: NavLink[]; onNavigate?: () => void }) {
  return (
    <>
      {links.map((l) => (
        <a key={l.href} href={l.href} onClick={onNavigate}>
          {l.label}
        </a>
      ))}
    </>
  );
}
