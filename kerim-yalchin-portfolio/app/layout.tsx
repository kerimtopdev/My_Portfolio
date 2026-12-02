import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kerim Yalchin | Senior Software Engineer',
  description: 'Kerim Yalchin — senior software engineer specialising in Python, enterprise backend services, cloud architecture and integrations.',
  openGraph: { title: 'Kerim Yalchin | Senior Software Engineer', description: 'Enterprise backend services, cloud infrastructure and reliable systems integration.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
