import Link from 'next/link';
import type { Story } from './stories';

export default function StoryCard({ story }: { story: Story }) {
  return (
    <li>
      <Link href={`/women/stories/${story.slug}`}>
        <h3>{story.name}</h3>
        <span>{story.sport}, {story.country}</span>
        <p>{story.headline}</p>
      </Link>
    </li>
  );
}
