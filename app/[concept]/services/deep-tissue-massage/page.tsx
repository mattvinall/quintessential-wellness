import type { Metadata } from 'next';
import { DeepTissuePage } from '@/components/interior-pages';
export const metadata: Metadata = { title: 'Deep Tissue Massage in St. Catharines', description: 'Explore deep tissue massage with Lauren Quinn, RMT, at Quintessential Wellness, 2287 King Street in St. Catharines. Call Lauren to discuss pressure, session length and booking.' };
export default async function Page({ params }: { params: Promise<{ concept: string }> }) { const { concept } = await params; return <DeepTissuePage slug={concept} />; }
