import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BRAND } from '../../../components/women/brand';
import { findGuide, GUIDES } from '../../../components/women/guides';
import GuidePage from '../../../components/women/GuidePage';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findGuide((await params).slug);
  return item ? { title: `${item.title} | ${BRAND}`, description: item.summary } : {};
}

export default async function GuideRoute({ params }: Props) {
  const item = findGuide((await params).slug);
  if (!item) notFound();
  return <GuidePage guide={item} />;
}
