import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://diligencede.com'),
  title: 'DiligenceDE | Data Engineering Consultancy',
  description: 'Engineering data platforms that turn complex data into business-ready intelligence. Azure, Databricks, Microsoft Fabric, Snowflake and modern data architecture.',
  applicationName: 'DiligenceDE',
  manifest: '/manifest.json',
  openGraph: { title: 'DiligenceDE | Engineering Data. Enabling Intelligence.', description: 'Modern data engineering and cloud data platform consulting.', url: 'https://diligencede.com', siteName: 'DiligenceDE', type: 'website' }
};
export const viewport: Viewport = { themeColor: '#090711', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
