// page.tsx là client component ('use client') nên không khai báo metadata được → khai báo ở layout
export { metadata } from './metadata';

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
