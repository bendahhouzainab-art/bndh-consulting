import LogoMark from './LogoMark';
import MobileMenu from './MobileMenu';
import NavLinkList from './NavLinkList';
import type { NavLink } from './content';

export default function SiteHeader({ links }: { links: NavLink[] }) {
  return (
    <header>
      <a className="brand" href="#">
        <LogoMark size={42} /> BNDH Consulting
      </a>
      <nav aria-label="Main">
        <NavLinkList links={links} />
      </nav>
      <MobileMenu links={links} />
    </header>
  );
}
