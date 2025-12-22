import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import LandingPageBuilderInteractive from './components/LandingPageBuilderInteractive';

export const metadata: Metadata = {
  title: 'Landing Page Builder - Landing Page Generator',
  description: 'Create professional business landing pages through form-based configuration with real-time preview and multiple export options.',
};

export default function LandingPageBuilderPage() {
  return (
    <>
      <Header currentPath="/landing-page-builder" />
      <main className="pt-16">
        <LandingPageBuilderInteractive />
      </main>
    </>
  );
}