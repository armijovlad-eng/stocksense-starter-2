
export const metadata = { title: 'StockSense Starter' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui', margin: 0, padding: 24 }}>
        <nav style={{ display: 'flex', gap: 12 }}>
          <a href="/">Home</a>
          <a href="/learn">Learn</a>
          <a href="/coach">Coach</a>
        </nav>
        <main style={{ paddingTop: 16 }}>{children}</main>
      </body>
    </html>
  );
}
