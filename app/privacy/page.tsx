import type { Metadata } from 'next';
import PrivacyPage from '../components/home/PrivacyPage';
import { BOOKING_ACCESS_KEY } from '../components/home/sendBooking';

export const metadata: Metadata = {
  title: 'Privacy | BNDH Consulting',
  description: 'What BNDH Consulting asks for when you book, why, and how to have your details deleted.',
};

export default function PrivacyRoute() {
  return <PrivacyPage direct={BOOKING_ACCESS_KEY !== ''} />;
}
