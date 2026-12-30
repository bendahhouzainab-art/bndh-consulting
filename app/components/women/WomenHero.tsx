import { BRAND } from './brand';
import CutoutHeadline from './CutoutHeadline';
import HeroIntro from './HeroIntro';
import TennisBall from './TennisBall';

export default function WomenHero({ tagline }: { tagline: string }) {
  return (
    <div className="w hero">
      <TennisBall>
        <CutoutHeadline lines={BRAND.split(' ')} />
      </TennisBall>
      <HeroIntro tagline={tagline} />
    </div>
  );
}
