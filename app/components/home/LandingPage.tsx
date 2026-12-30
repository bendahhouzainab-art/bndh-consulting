import '../../home.css';
import AudienceSection from './AudienceSection';
import CtaBand from './CtaBand';
import HeroSplit from './HeroSplit';
import HowItWorksSection from './HowItWorksSection';
import MentoringSection from './MentoringSection';
import ResourcesSection from './ResourcesSection';
import SiteFooter from './SiteFooter';
import SportsSection from './SportsSection';
import WomenStrip from './WomenStrip';
import { AUDIENCE, BOOKING_POINTS, MENTOR_OPTIONS, NAV_LINKS, PATHS, RESOURCE_TABS, SPORTS, STEPS } from './content';

export default function LandingPage() {
  return (
    <div className="bndh">
      <WomenStrip />
      <HeroSplit links={NAV_LINKS} paths={PATHS} bookingPoints={BOOKING_POINTS} />
      <main className="wrap">
        <SportsSection sports={SPORTS} />
        <AudienceSection audience={AUDIENCE} />
        <MentoringSection options={MENTOR_OPTIONS} />
        <ResourcesSection tabs={RESOURCE_TABS} />
        <HowItWorksSection steps={STEPS} />
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  );
}
