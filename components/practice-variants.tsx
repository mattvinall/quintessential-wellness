'use client';

import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { practitioners } from '@/lib/content';
import { practiceOrder, services } from '@/lib/services';
import { pathFor } from '@/lib/concepts';
import { Action } from './ui';
import { Arrow, ArrowUp, Plus } from './icons';
import { LeafSprig } from './leaf-sprig';
import { CareArtwork } from './coastal-art';

const intro = 'Each practitioner runs their own practice and handles their own appointments. Choose who you’d like to see and book directly.';

function PracticePreview({ index, slug }: { index: number; slug: string }) {
  const p = practitioners[index];
  
  return <div className="practice-preview-content"><div className="preview-identity"><span className="preview-business">{p.business||'Independent practice'}</span>{index === 1 ? <img src="/assets/hailey.jpg" width={500} height={805} alt="Dr. Hailey Dick, ND" loading="lazy" /> : <CareArtwork index={index}/>}</div><div className="preview-biography"><p className="eyebrow">{p.practice}</p><h3>{p.name}</h3><p>{p.description}</p>{p.booking ? <Action href={p.booking} external={p.booking.startsWith('https:')}>{p.bookingLabel}</Action> : <p className="approval-note">Profile and booking details to be confirmed before launch.</p>}<Link className="text-link" href={pathFor(slug,services.find(s=>s.practitioner.id===p.id)!.path)}>Explore this service <ArrowUp /></Link></div></div>;
}

export function EditorialDirectory({ slug }: { slug: string }) {
  const [active, setActive] = useState(1);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);
  return <section className="editorial-directory wrap" id="practices"><div className="directory-intro"><div><p className="eyebrow">The collective</p><h2>Find your person.</h2></div><p>{intro}</p></div><div className="editorial-practice-browser"><div role="tablist" aria-label="Independent practices" aria-orientation="vertical" className="editorial-tabs">{practiceOrder.map((i,position)=>{const p=practitioners[i];return <button type="button" key={p.id} role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>{let next=i;if(event.key==='ArrowDown')next=practiceOrder[(position+1)%4];else if(event.key==='ArrowUp')next=practiceOrder[(position+3)%4];else if(event.key==='Home')next=practiceOrder[0];else if(event.key==='End')next=practiceOrder[3];else return;event.preventDefault();setActive(next);tabs.current[next]?.focus();}}><span><span className="editorial-tab-title">{p.practice}</span><small>{i===3?'Practitioner details to come':p.name}</small></span><Arrow /></button>})}</div>{practitioners.map((p,i)=><div role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={active!==i} tabIndex={0} key={p.id} className="editorial-tab-panel"><PracticePreview index={i} slug={slug} /></div>)}</div></section>;
}

export function RoomsDirectory({ slug }: { slug: string }) {
  const id = useId();
  return <section className="rooms-directory wrap" id="practices"><div className="rooms-directory-heading"><LeafSprig /><h2>Find your person.</h2><p>{intro}</p></div><div className="rooms-practices">{practiceOrder.map((i,position)=>{const p=practitioners[i];return <details key={p.id} name={`rooms-${id}`} open={position===0} className="room-practice"><summary><span className="room-number">0{position+1}</span><span><span className="room-service">{p.practice}</span><small>{i===3?'Practitioner details to come':p.name}</small></span><Plus /></summary><PracticePreview index={i} slug={slug} /></details>})}</div></section>;
}
