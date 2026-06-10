import { Metadata } from 'next';
import { ResourcesPage } from '@/components/resources/resources-page';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Plainspoken posts on running a serious operation — engineering, operations, marketing, compliance, and Colorado-specific guides from Peregrine IO.',
  alternates: { canonical: 'https://peregrineio.com/resources' },
};

export default function Resources() {
  return <ResourcesPage />;
}
