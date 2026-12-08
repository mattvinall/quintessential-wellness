import { practitioners } from '@/lib/content';
import { pathFor } from '@/lib/concepts';
import { Action } from './ui';
import { ArrowUp, Phone, practiceIcons } from './icons';
import { LeafSprig } from './leaf-sprig';
import { CoastalLines } from './coastal-art';

export function CollectiveBooking({ slug }: { slug: string }) {
  return <section className="collective-booking crafted-booking"><CoastalLines/><div className="wrap collective-booking-layout"><div className="collective-booking-copy"><p className="eyebrow">Make your next appointment</p><h2>Your care.<br/><em>Your connection.</em></h2><p>Each practice is independently run. Explore the services, get to know the practitioner and book directly with them.</p><Action href={pathFor(slug,'services')} quiet>Explore all services</Action><LeafSprig/></div><div className="collective-contacts">{[1,2,0].map((i,position)=>{const p=practitioners[i];const Icon=practiceIcons[i];return <a key={p.id} href={p.booking!} className={`contact-card contact-card-${i}`}><span className="contact-card-index">0{position+1}<span>Independent practice</span></span><span className="contact-identity-mark">{i===1?<img src="/assets/hailey.jpg" alt="" width={500} height={805} loading="lazy"/>:<Icon width={28} height={28}/>}</span><div className="contact-card-content"><span className="contact-practice">{p.business}</span><span className="contact-person">{p.name}</span><span className="contact-service">{p.practice}</span></div><span className="contact-route">{i===0?<><Phone/>Call to book</>:<>Book on Jane<ArrowUp/></>}</span></a>})}<p className="approval-note">Massage & reflexology practitioner and booking details are being confirmed.</p></div></div></section>;
}
