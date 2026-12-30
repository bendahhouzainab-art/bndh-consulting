import GuideCard from './GuideCard';
import type { Guide } from './guides';

export default function GuideList({ id, title, guides }: { id: string; title: string; guides: Guide[] }) {
  return (
    <section id={id} className="w guides" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul className="res">
        {guides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}
      </ul>
    </section>
  );
}
