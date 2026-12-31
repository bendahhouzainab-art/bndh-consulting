import type { ResourceLink } from './resources';

/** The links inside one resource space. */
export default function ResourceLinks({ items }: { items: ResourceLink[] }) {
  return (
    <ul className="res-links">
      {items.map((item) => (
        <li key={item.href}><a href={item.href}>{item.title}</a></li>
      ))}
    </ul>
  );
}
