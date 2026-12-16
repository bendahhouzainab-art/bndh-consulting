import Icon from './Icon';
import type { IconName } from './icons';

/** A resource card's title and meta line; success stories put them beside a sport avatar. */
export default function ResourceHeading({ title, meta, avatar }: { title: string; meta: string; avatar?: IconName }) {
  if (!avatar) {
    return (
      <>
        <b>{title}</b>
        <span className="meta">{meta}</span>
      </>
    );
  }
  return (
    <div className="who-row">
      <span className="avatar">
        <Icon name={avatar} />
      </span>
      <span>
        <b>{title}</b>
        <span className="meta">{meta}</span>
      </span>
    </div>
  );
}
