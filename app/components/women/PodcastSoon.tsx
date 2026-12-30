import { contactHref } from './brand';

/** What visitors can do while there are no episodes yet. */
export default function PodcastSoon() {
  return (
    <div className="pod-actions">
      <a className="btn ball" href={contactHref('tell me when the podcast starts')}>Tell me when it starts</a>
      <a className="more" href={contactHref('a woman you should interview')}>Suggest a guest</a>
    </div>
  );
}
