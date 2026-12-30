import Link from 'next/link';
import type { Guide } from './guides';

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <li>
      <Link href={`/women/guides/${guide.slug}`}>
        <h3>{guide.title}</h3>
        <p>{guide.summary}</p>
      </Link>
    </li>
  );
}
