import Link from 'next/link';
import ConsultingBand from './ConsultingBand';
import GuidePoint from './GuidePoint';
import type { Guide } from './guides';
import WomenShell from './WomenShell';

export default function GuidePage({ guide }: { guide: Guide }) {
  return (
    <WomenShell>
      <article className="w guide">
        <h1>{guide.title}</h1>
        <p className="lead">{guide.summary}</p>
        {guide.points.map((point) => <GuidePoint key={point.title} title={point.title} body={point.body} />)}
        <Link className="more" href={`/women#${guide.audience}`}>
          More for {guide.audience}
        </Link>
      </article>
      <ConsultingBand />
    </WomenShell>
  );
}
