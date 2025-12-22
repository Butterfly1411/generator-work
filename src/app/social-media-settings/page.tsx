import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import SocialMediaSettingsPage from './components/SocialMediaSettingsPage';

export const metadata: Metadata = {
  title: 'Social Media Settings - Landing Page Generator',
  description: 'Manage all your social media profiles and links in one place with full editing capabilities.',
};

export default function SocialMediaSettings() {
  return (
    <>
      <Header currentPath="/social-media-settings" />
      <main className="pt-16">
        <SocialMediaSettingsPage />
      </main>
    </>
  );
}