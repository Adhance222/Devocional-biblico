import type {Metadata} from 'next';
import Script from 'next/script';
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
        
        {/* Utmify Pixel Config */}
        <Script id="utmify-pixel-init" strategy="afterInteractive">
          {`window.pixelId = "6a2f6ebd7f3786d76835834f";`}
        </Script>
        
        {/* Utmify Scripts */}
        <Script 
          src="https://cdn.utmify.com.br/scripts/pixel/pixel.js" 
          strategy="afterInteractive"
        />
        <Script 
          src="https://cdn.utmify.com.br/scripts/utms/latest.js" 
          data-utmify-prevent-xcod-sck 
          data-utmify-prevent-subids 
          strategy="afterInteractive"
        />
      </head>
      <body className="font-body antialiased bg-background text-text selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
