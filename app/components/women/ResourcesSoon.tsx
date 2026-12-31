import type { ResourceSpace } from './resources';
import ResourceSpaceCard from './ResourceSpaceCard';

/** Athletic resources, one column per space. */
export default function ResourcesSoon({ spaces }: { spaces: ResourceSpace[] }) {
  return (
    <section id="resources" className="w resources" aria-labelledby="resources-title">
      <h2 id="resources-title">Athletic resources</h2>
      <ul className="res">
        {spaces.map((space) => <ResourceSpaceCard key={space.title} space={space} />)}
      </ul>
    </section>
  );
}
