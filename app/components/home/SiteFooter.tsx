import Link from 'next/link';
import LogoMark from './LogoMark';
import { emailHref } from './booking';

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <LogoMark size={26} />
        BNDH Consulting
        <span className="end">
          <Link href="/privacy">Privacy</Link>
          <a href={emailHref('Question for BNDH Consulting')}>Contact</a>
        </span>
      </div>
    </footer>
  );
}
