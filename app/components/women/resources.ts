export interface ResourceLink {
  title: string;
  href: string;
}

export interface ResourceSpace {
  title: string;
  summary: string;
  items: ResourceLink[];
}

/** Add an article, news story or scholarship to `items`, and its space lists it as a link. */
export const RESOURCE_SPACES: ResourceSpace[] = [
  { title: 'Articles', summary: 'Simple advice on training, coaches and life in sport.', items: [] },
  { title: 'News', summary: 'What is happening in women’s sport around the world.', items: [] },
  { title: 'Scholarships', summary: 'Places that help athletes pay for their studies.', items: [] },
];
