import type { Metadata } from 'next';
import { VisitPage } from '@/components/interior-pages';
export const metadata: Metadata = { title: 'Visit Us: Directions, Driveway & Parking', description: 'Find Quintessential Wellness at 2287 King Street in St. Catharines. View the aerial arrival guide and follow the marked clinic driveway from Thirteenth Street.' };
export default async function Page({ params }: { params: Promise<{ concept: string }> }) { const { concept } = await params; return <VisitPage slug={concept} />; }
