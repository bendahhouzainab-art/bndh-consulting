import InitialsBall from './InitialsBall';
import { nextStory, type Story } from './stories';
import StoryText from './StoryText';
import WomenShell from './WomenShell';

export default function StoryPage({ story }: { story: Story }) {
  return (
    <WomenShell>
      <article className="w story">
        <InitialsBall name={story.name} />
        <StoryText story={story} next={nextStory(story.slug)} />
      </article>
    </WomenShell>
  );
}
