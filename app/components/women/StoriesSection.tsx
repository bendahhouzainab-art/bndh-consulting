import type { Story } from './stories';
import StoryCard from './StoryCard';

export default function StoriesSection({ stories }: { stories: Story[] }) {
  return (
    <section id="stories" className="w st" aria-labelledby="stories-title">
      <h2 id="stories-title">Women who made it</h2>
      <ul className="cards">
        {stories.map((story) => <StoryCard key={story.slug} story={story} />)}
      </ul>
    </section>
  );
}
