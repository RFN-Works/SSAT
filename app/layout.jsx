import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { company } from '@/data/company';

export const metadata = {
  title: {
    default: `${company.short} — ${company.fullName}`,
    template: `%s | ${company.short}`,
  },
  description: company.description,
  // PLACEHOLDER: add metadataBase + canonical + OG image once the final domain is known.
};

export const viewport = {
  themeColor: '#081019',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
