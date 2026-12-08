import type { Metadata } from 'next';
import { MassagePage } from '@/components/interior-pages';
export const metadata: Metadata = { title: 'Massage Therapy with Lauren Quinn, RMT', description: 'Registered massage therapy with Lauren Quinn, RMT, in St. Catharines. View published session rates, Lauren’s hours and first-visit information. Call 905-932-8236 to book.' };
export default async function Page({ params }: { params: Promise<{ concept: string }> }) { const { concept } = await params; return <MassagePage slug={concept} />; }
