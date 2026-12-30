import type { Metadata } from 'next';
import { BRAND, TAGLINE } from '../components/women/brand';
import WomenHome from '../components/women/WomenHome';

export const metadata: Metadata = { title: `${BRAND}: women in sport`, description: TAGLINE };

export default function WomenPage() {
  return <WomenHome />;
}
