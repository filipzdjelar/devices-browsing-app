import type { Metadata } from 'next';
import './globals.css';
import Header from './components/Header';

export const metadata: Metadata = {
  title: 'Device details',
  description: 'Browse device details',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black/[0.02] text-black">
        <Header />
        <main className="mx-auto max-w-5xl">{children}</main>
      </body>
    </html>
  );
}
