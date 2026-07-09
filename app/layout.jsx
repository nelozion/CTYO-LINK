import './globals.css';

export const metadata = {
  title: 'Cyto-Link Ltd. — UK ↔ Nigeria Cargo Specialists',
  description: 'Air and sea cargo shipping between the UK and Nigeria',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
