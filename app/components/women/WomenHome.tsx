import { TAGLINE } from './brand';
import ConsultingBand from './ConsultingBand';
import { EPISODES } from './episodes';
import GuideList from './GuideList';
import { guidesFor } from './guides';
import PodcastSection from './PodcastSection';
import { STORIES } from './stories';
import StoriesSection from './StoriesSection';
import Wave from './Wave';
import WomenHero from './WomenHero';
import WomenShell from './WomenShell';

export default function WomenHome() {
  return (
    <WomenShell>
      <WomenHero tagline={TAGLINE} />
      <Wave />
      <StoriesSection stories={STORIES} />
      <PodcastSection episodes={EPISODES} />
      <GuideList id="athletes" title="For athletes" guides={guidesFor('athletes')} />
      <Wave tone="coral" />
      <GuideList id="parents" title="For parents" guides={guidesFor('parents')} />
      <ConsultingBand />
    </WomenShell>
  );
}
