import type { Metadata } from 'next';

// page.tsx là client component ('use client') nên không khai báo metadata được → khai báo ở layout
export const metadata: Metadata = { title: 'Pricing' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
