import './globals.css';

export const metadata = {
  title: 'FixMeserias RO - Electricieni, Instalatori, Meseriași de încredere',
  description: 'Găsește rapid electricieni, instalatori și meseriași verificați în România. Cerere mai mare decât ofertă - rezolvăm problema.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}