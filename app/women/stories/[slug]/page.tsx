import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BRAND } from '../../../components/women/brand';
import { findStory, STORIES } from '../../../components/women/stories';
import StoryPage from '../../../components/women/StoryPage';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return STORIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findStory((await params).slug);
  return item ? { title: `${item.name} | ${BRAND}`, description: item.headline } : {};
}

export default async function StoryRoute({ params }: Props) {
  const item = findStory((await params).slug);
  if (!item) notFound();
  return <StoryPage story={item} />;
}
