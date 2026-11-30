import type { ReactNode } from 'react';

export const metadata = {
  metadataBase: new URL('https://vittesh.com'),
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-build="20261025f">
      <body>
        {children}
        {/* Cloudflare Web Analytics: cookieless page-view counts. */}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "10ce158b46844861aac90a207aec16f7"}'
        />
      </body>
    </html>
  );
}
