import '../../home.css';
import Link from 'next/link';
import PrivacyRequest from './PrivacyRequest';
import PrivacyTopic from './PrivacyTopic';
import SiteFooter from './SiteFooter';
import WomenStrip from './WomenStrip';
import { privacySections } from './privacy';

/** Says in plain words what the consulting site does with visitors' details. */
export default function PrivacyPage({ direct }: { direct: boolean }) {
  return (
    <div className="bndh">
      <WomenStrip />
      <main className="wrap privacy">
        <Link className="back" href="/consulting">Back to consulting</Link>
        <h1>Your privacy</h1>
        {privacySections(direct).map((topic) => <PrivacyTopic key={topic.title} {...topic} />)}
        <PrivacyRequest />
      </main>
      <SiteFooter />
    </div>
  );
}
