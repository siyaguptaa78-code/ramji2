import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the official RAMJI247 Privacy Policy covering data encryption, user confidentiality, cookie transparency, and 18+ compliance standards.',
  keywords: ['RAMJI247 privacy policy', 'sports platform data protection', 'user privacy'],
  alternates: {
    canonical: 'https://www.ramji247id.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | RAMJI247',
    description: 'Read the official RAMJI247 Privacy Policy covering data encryption, user confidentiality, and 18+ compliance standards.',
    url: 'https://www.ramji247id.com/privacy-policy',
    siteName: 'RAMJI247',
    images: [
      {
        url: '/images/logo.png',
        width: 1000,
        height: 216,
        alt: 'RAMJI247 Official Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | RAMJI247',
    description: 'Read the official RAMJI247 Privacy Policy covering data encryption, user confidentiality, and 18+ compliance standards.',
    images: ['/images/logo.png'],
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
