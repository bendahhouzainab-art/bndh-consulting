import Link from 'next/link';
import Wordmark from './Wordmark';

export default function WomenFooter() {
  return (
    <footer>
      <div className="w">
        <Wordmark />
        <Link href="/consulting">BNDH Consulting</Link>
      </div>
    </footer>
  );
}
