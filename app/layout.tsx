import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '../components/theme-provider';
// import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ClinicFlow - Gestion de cabinet médical tout-en-un',
  description: 'La solution SaaS complète pour gérer votre cabinet médical en toute simplicité. Prenez rendez-vous, gérez les dossiers patients et plus encore.',
  keywords: ['médecin', 'cabinet médical', 'gestion de cabinet', 'rendez-vous', 'santé', 'télémédecine'],
  authors: [{ name: 'ClinicFlow Team' }],
  creator: 'ClinicFlow',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://clinicflow.app',
    title: 'ClinicFlow - Gestion de cabinet médical',
    description: 'La solution SaaS complète pour gérer votre cabinet médical en toute simplicité.',
    siteName: 'ClinicFlow',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClinicFlow - Gestion de cabinet médical',
    description: 'La solution SaaS complète pour gérer votre cabinet médical en toute simplicité.',
    creator: '@clinicflow',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
