import { LeafSprig } from './leaf-sprig';
import { practiceIcons } from './icons';

/** Original vector artwork: window light, leaf contours and the four kinds of care. */
export function CoastalLines({ className = '' }: { className?: string }) {
  return <svg className={`coastal-lines ${className}`} viewBox="0 0 1000 760" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth=".8">{Array.from({length:12},(_,i)=><path key={i} d={`M${-170+i*37} 760C${80+i*34} 585 ${120+i*29} 280 ${520+i*32} -40`} />)}</g></svg>;
}

export function CareArtwork({ index, className = '' }: { index: number; className?: string }) {
  const Icon=practiceIcons[index];
  return <div className={`care-art care-art-${index} ${className}`} aria-hidden="true"><CoastalLines /><div className="care-art-disc"><div className="care-art-disc-inner"><Icon width={76} height={76}/></div></div><LeafSprig className="care-art-leaf"/><span className="care-art-word">{index===1?'Naturopathic care':index===2?'Skin health':index===0?'Massage therapy':'Reflexology'}</span></div>;
}

export function WindowMark({className=''}:{className?:string}) {
  return <svg className={`window-mark ${className}`} viewBox="0 0 140 160" fill="none" aria-hidden="true"><path d="M18 145V65a52 52 0 0 1 104 0v80H18Z"/><path d="M70 13v132M18 82h104M18 145l52-63 52 63M70 82l-52 35m52-35 52 35"/></svg>;
}
