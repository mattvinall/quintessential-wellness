import type { Metadata } from 'next';
import { PractitionersPage } from '@/components/interior-pages';
export const metadata: Metadata = { title: 'Meet the Practitioners', description: 'Meet Lauren Quinn, RMT, HD Health and Skin Health Club at Quintessential Wellness. Find each independent practitioner’s services and direct booking information.' };
export default async function Page({ params }: { params: Promise<{ concept: string }> }) { const { concept } = await params; return <PractitionersPage slug={concept} />; }
