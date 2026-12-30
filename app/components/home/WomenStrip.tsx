import Link from 'next/link';
import Wordmark from '../women/Wordmark';

/** Thin bar above the consulting site that leads to the women in sport platform. */
export default function WomenStrip() {
  return (
    <Link className="women-strip" href="/women">
      <Wordmark /> Stories and help for women in sport
    </Link>
  );
}
