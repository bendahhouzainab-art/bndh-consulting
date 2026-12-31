import type { PrivacySection } from './privacy';

/** One topic on the privacy page: a heading, its text, and a link to read more if there is one. */
export default function PrivacyTopic({ title, paragraphs, link }: PrivacySection) {
  return (
    <section>
      <h2>{title}</h2>
      {paragraphs.map((text) => <p key={text}>{text}</p>)}
      {link && <p><a href={link.href}>{link.label}</a></p>}
    </section>
  );
}
