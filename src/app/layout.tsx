import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Academia Kids — Devocional Infantil',
  description: 'Ensinar a Bíblia ao seu filho é mais divertido e fácil do que parece!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-text selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
