import type { Metadata } from 'next';
import { fetchProject } from '@/services/server';

// page.tsx là client component ('use client') nên không khai báo metadata được → khai báo ở layout
type Props = { params: Promise<{ id: string }>; children: React.ReactNode };

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { id } = await params;
  const project = await fetchProject(id);
  return { title: `${project?.name || `Project ${id}`} — Details` };
}

export default function Layout({ children }: Props) {
  return children;
}
