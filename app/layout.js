import Link from 'next/link';

import './globals.css';
import { ReproState } from './repro-state';

export const metadata = {
  title: 'Next Activity + :has() repro',
  description: 'Minimal reproduction for stale :has() matches after Activity hides a previous page.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <header className="hero">
            <p className="eyebrow">Next.js Activity + CSS :has() reproduction</p>
            <h1>This banner should only turn red while page A is visible.</h1>
            <p className="summary">
              Navigate from page A to page B with client-side routing. After the transition, page A is hidden with
              <code>display: none</code> but the layout-level <code>:has()</code> selector still matches it.
            </p>
            <nav className="nav">
              <Link href="/a">Open page A</Link>
              <Link href="/b">Open page B</Link>
            </nav>
          </header>

          <aside className="status-banner">
            Layout status: this stays red on page B after navigating from page A.
          </aside>

          <ReproState />

          <main className="card">{children}</main>
        </div>
      </body>
    </html>
  );
}
