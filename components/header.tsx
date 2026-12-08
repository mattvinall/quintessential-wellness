'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { pathFor } from '@/lib/concepts';
import { ArrowUp } from './icons';
import { services } from '@/lib/services';

export default function Header({ slug, name }: { slug: string; name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { setOpen(false); if(servicesMenu.current) servicesMenu.current.open=false; }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { if(servicesMenu.current?.open) {servicesMenu.current.open=false; servicesMenu.current.querySelector('summary')?.focus();} else if(open) {setOpen(false); menuButton.current?.focus();} } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const links = [['Practitioners', 'practitioners'], ['Visit Us', 'visit']];
  return <header className="site-header">
    <div className="review-bar"><span>{name} <span className="review-context">/ Local design preview</span></span><Link href="/">Compare the designs <ArrowUp width={14} height={14} /></Link></div>
    <div className="nav-wrap wrap">
      <Link href={pathFor(slug)} className="brand" aria-label="Quintessential Wellness home"><img src="/assets/quintessential-logo.png" alt="Quintessential Wellness" width={500} height={100} /></Link>
      <button ref={menuButton} type="button" className={`menu-toggle ${open ? 'is-open' : ''}`} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><span className="menu-lines" aria-hidden="true"><i /><i /></span></button>
      <nav id="main-navigation" aria-label="Main navigation" className={open ? 'is-open' : ''} onClick={event => { if ((event.target as HTMLElement).closest('a')) {setOpen(false); if(servicesMenu.current) servicesMenu.current.open=false;} }}>
        <details className="services-menu" ref={servicesMenu}><summary>Services <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.5" /></svg></summary><div className="services-dropdown"><Link href={pathFor(slug,'services')}>All services <ArrowUp width={16} height={16}/></Link>{services.map(s=><Link key={s.slug} href={pathFor(slug,s.path)}>{s.title}<small>{s.practitioner.business||'Details to come'}</small></Link>)}</div></details>
        {links.map(([label, path]) => <Link key={path} href={pathFor(slug, path)} aria-current={pathname?.includes(`/${path}`) ? 'page' : undefined}>{label}</Link>)}
        <Link href={pathFor(slug, 'practitioners')} className="nav-book">Book a visit <ArrowUp width={17} height={17} /></Link>
      </nav>
    </div>
  </header>;
}
