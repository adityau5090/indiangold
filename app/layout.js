import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'MediShop - Your Online Pharmacy',
  description: 'Buy medicines online with ease.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
      </body>
    </html>
  );
}
