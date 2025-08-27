import Link from 'next/link';
import { unstable_ViewTransition as ViewTransition } from 'react'

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <section>
      <header className="container mx-auto p-4" role="banner">
        <nav aria-label="Main navigation" role="navigation">
            <ViewTransition name="heading">
              <h1 className="text-xl font-medium inline-block">View Transition Blog</h1>
            </ViewTransition>
            <Link 
              href="/" 
              className="hover:underline py-2 transition-colors block"
              aria-label="Return to blog homepage"
            >
              ← Back to Home
            </Link>
        </nav>
      </header>
      <main id="main-content" className="container mx-auto p-4" role="main">
        {children}
      </main>
      </section>
  );
}
