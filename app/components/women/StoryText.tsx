import Link from 'next/link';
import type { Story } from './stories';

export default function StoryText({ story, next }: { story: Story; next: Story }) {
  return (
    <div>
      <h1>{story.name}</h1>
      <p className="meta">{story.sport}, {story.country}</p>
      <p className="lead">{story.headline}</p>
      {story.paragraphs.map((text) => <p key={text}>{text}</p>)}
      <p className="takeaway">{story.takeaway}</p>
      <Link className="btn" href={`/women/stories/${next.slug}`}>Next: {next.name}</Link>
      <Link className="more" href="/women#stories">All stories</Link>
    </div>
  );
}
