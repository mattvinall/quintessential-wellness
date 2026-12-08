import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow, ArrowUp, Plus } from './icons';

export function Action({ href, children, quiet = false, external = false, className = '' }: { href: string; children: ReactNode; quiet?: boolean; external?: boolean; className?: string }) {
  const content = <>{children}{external ? <ArrowUp /> : <Arrow />}</>;
  const props = { className: `${quiet ? 'text-link' : 'button'} ${className}`.trim() };
  return href.startsWith('/') ? <Link href={href} {...props}>{content}</Link> : <a href={href} {...props}>{content}</a>;
}

export function ClinicPhoto({ variant = 'treatment', className = '', priority = false }: { variant?: 'treatment' | 'waiting' | 'shared'; className?: string; priority?: boolean }) {
  const photos = {
    treatment: {src:'/assets/clinic-windowlight-v2.webp',width:1672,height:941,alt:'AI clinic concept: a professional massage treatment room with large windows, white linen and oak cabinetry'},
    waiting: {src:'/assets/waiting-room.jpg',width:800,height:1000,alt:'AI clinic concept: a bright professional waiting area with chairs beside large windows'},
    shared: {src:'/assets/shared-clinic.webp',width:1672,height:941,alt:'AI clinic concept: the shared clinic waiting area and reception, with professional seating beside large windows'},
  };
  const photo=photos[variant];
  return <figure className={`clinic-photo ${className}`}><div className="photo-crop"><img {...photo} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'}/></div><figcaption>AI clinic concept · Real photographs to follow.</figcaption></figure>;
}

export function Faq({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return <section className="faq-section wrap"><h2>{title}</h2><div className="faq-list">{items.map(item => <details key={item.question}><summary>{item.question}<Plus /></summary><div className="faq-answer"><p>{item.answer}</p></div></details>)}</div></section>;
}
