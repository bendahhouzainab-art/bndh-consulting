import ResourceHeading from './ResourceHeading';
import ResourceTag from './ResourceTag';
import VideoThumb from './VideoThumb';
import type { ResourceItem } from './content';

/** One resource card; opens its link in a new tab when it has one, otherwise plain information. */
export default function ResourceCard({ item }: { item: ResourceItem }) {
  const body = (
    <>
      {item.duration ? <VideoThumb duration={item.duration} /> : null}
      <ResourceHeading title={item.title} meta={item.meta} avatar={item.avatar} />
      {item.body ? <p>{item.body}</p> : null}
      {item.quote ? <q>{item.quote}</q> : null}
      <ResourceTag label={item.tag} />
    </>
  );

  if (item.href) {
    return (
      <a className="res res-link" href={item.href} target="_blank" rel="noopener noreferrer">
        {body}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return <article className="res">{body}</article>;
}
