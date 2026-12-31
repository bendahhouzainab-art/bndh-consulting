import ResourceLinks from './ResourceLinks';
import type { ResourceSpace } from './resources';

/** One space in the resources section: what it is for, then its links once it has any. */
export default function ResourceSpaceCard({ space }: { space: ResourceSpace }) {
  return (
    <li>
      <h3>{space.title}</h3>
      <p>{space.summary}</p>
      {space.items.length > 0 && <ResourceLinks items={space.items} />}
    </li>
  );
}
