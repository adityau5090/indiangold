import Navbar from '@/components/Navbar';
import './globals.css';
import { QueryProvider } from '@/components/provider/query-provider';
import { ClerkProvider } from '@clerk/nextjs';

export const metadata = {
  title: 'Indian Gold Health Care',
  description: 'Buy medicines with ease.',
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <Navbar />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        </QueryProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
