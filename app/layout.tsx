import type {Metadata} from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'ERP Dashboard - Business Management',
  description: 'Enterprise Resource Planning Dashboard modeled with Carbon Design System',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="font-sans antialiased text-[#161616] bg-[#f4f4f4] dark:text-[#f4f4f4] dark:bg-[#161616] min-h-screen selection:bg-[#0f62fe] selection:text-white transition-colors duration-300" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
