import Link from 'next/link';
import { unstable_ViewTransition as ViewTransition } from 'react'

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="container mx-auto p-4 h-full">
      <ViewTransition name="heading">
        <h1 className="text-xl font-medium inline-block">View Transition</h1>
      </ViewTransition>
      <div className="flex justify-between items-center mb-8">
        <Link href="/" className="text-blue-gray-500 hover:underline">
          ← Back
        </Link>
      </div>
      {children}
    </main>
  );
}
