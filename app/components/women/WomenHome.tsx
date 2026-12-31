import { TAGLINE } from './brand';
import ConsultingBand from './ConsultingBand';
import { EPISODES } from './episodes';
import PodcastSection from './PodcastSection';
import { RESOURCE_SPACES } from './resources';
import ResourcesSoon from './ResourcesSoon';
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
      <ResourcesSoon spaces={RESOURCE_SPACES} />
      <ConsultingBand />
    </WomenShell>
  );
}
