import Link from 'next/link';
import { clinic } from '@/lib/content';
import { pathFor } from '@/lib/concepts';
import { ArrowUp } from './icons';
import { services } from '@/lib/services';

export function Footer({ slug }: { slug: string }) {
  return <footer className="site-footer"><div className="wrap footer-top">
    <div><Link href={pathFor(slug)} className="brand" aria-label="Quintessential Wellness home"><img src="/assets/quintessential-logo.png" alt="Quintessential Wellness" width={500} height={100} /></Link><p>Independent practices.<br />A shared space on King Street.</p></div>
    <div className="footer-address"><p>{clinic.address}<br />St. Catharines, Ontario<br />L2R 6P7</p><Link href={pathFor(slug, 'visit')} className="text-link">Directions & parking <ArrowUp /></Link></div>
    <nav aria-label="Footer navigation"><Link href={pathFor(slug, 'practitioners')}>Practitioners</Link>{services.map(s=><Link href={pathFor(slug,s.path)} key={s.slug}>{s.title}</Link>)}<Link href={pathFor(slug, 'visit')}>Visit Us</Link></nav>
  </div><div className="wrap footer-bottom"><p>Each practitioner manages their own appointments, fees and care.</p><p>Local design preview. Content subject to approval.</p></div></footer>;
}
