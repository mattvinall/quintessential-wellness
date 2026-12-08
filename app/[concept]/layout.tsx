import { notFound } from 'next/navigation';
import { concepts, getConcept } from '@/lib/concepts';
import Header from '@/components/header';
import { Footer } from '@/components/footer';

export function generateStaticParams() { return concepts.map(c => ({ concept: c.slug })); }
export const dynamicParams = false;
export default async function ConceptLayout({ children, params }: { children: React.ReactNode; params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const selected = getConcept(concept);
  if (!selected) notFound();
  return <div className={`concept ${selected.slug}`}><Header slug={selected.slug} name={selected.name} />{children}<Footer slug={selected.slug} /></div>;
}
