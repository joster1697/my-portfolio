import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jorge Luis Mendoza Sánchez | Senior Tech Lead & Full Stack Developer',
  description: 'Explora mi portafolio interactivo de software. Guiado por AURA, una interfaz NPC autónoma con Vercel AI SDK, tarjetas flotantes y telemetría en vivo.',
  keywords: ['Jorge Luis Mendoza', 'Senior Tech Lead', 'Full Stack Developer', 'React', 'Next.js', 'AWS', 'Kinari', 'MyLnker', 'Home Assistant', 'AURA NPC'],
  authors: [{ name: 'Jorge Luis Mendoza Sánchez' }],
  creator: 'Jorge Luis Mendoza Sánchez',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
