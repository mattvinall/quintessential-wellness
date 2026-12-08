import type { Metadata } from 'next';
import { Home } from '@/components/home';
export const metadata: Metadata = { title: 'Independent Wellness Practitioners in St. Catharines', description: 'Meet the independent practitioners at Quintessential Wellness: naturopathic care, skin treatments, massage therapy and reflexology at 2287 King Street, St. Catharines.' };
export default async function Page({ params }: { params: Promise<{ concept: string }> }) { const { concept } = await params; return <Home slug={concept} />; }
