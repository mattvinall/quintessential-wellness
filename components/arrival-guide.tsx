import { clinic } from '@/lib/content';
import { pathFor } from '@/lib/concepts';
import { Pin, Arrow, Phone } from './icons';
import { CoastalLines } from './coastal-art';
import { Action } from './ui';

// Geometry recovered unchanged from the deployed review arrival guide.
// The image is real Ontario aerial imagery, not an AI-generated map.
export function ArrivalGuide({ compact = false }: { compact?: boolean }) {
  return <figure className={`arrival-guide ${compact ? 'compact' : ''}`}>
    <div className="arrival-card-heading"><span><Pin width={17} height={17}/>2287 King Street</span><span>Arrival guide</span></div><div className="arrival-image"><img src="/assets/clinic-aerial.jpg" width={1100} height={975} alt="Actual aerial of King Street and Thirteenth Street. The arrow follows Thirteenth Street and turns into the clinic driveway toward the parking area." loading="lazy" />
      <svg className="arrival-overlay" viewBox="0 0 1100 975" aria-hidden="true" focusable="false">
        <path className="route-halo" d="M278 744 L276 300 Q276 246 328 238 L427 222 M398 204 L427 222 L405 250" />
        <path className="route-arrow" d="M278 744 L276 300 Q276 246 328 238 L427 222 M398 204 L427 222 L405 250" />
        <g className="map-label" transform="translate(40 642) rotate(-90)"><rect width="388" height="68" rx="12" /><text x="21" y="47">Thirteenth Street</text></g>
        <g className="map-label" transform="translate(550 821)"><rect width="236" height="68" rx="12" /><text x="22" y="47">King Street</text></g>
        <g className="map-label main-label" transform="translate(325 112)"><rect width="360" height="74" rx="12" /><text x="22" y="50">Clinic driveway</text></g>
      </svg>
    </div>
    <figcaption><strong>Clinic driveway & parking access</strong><span>Enter from Thirteenth Street, following the arrow.</span><small>Aerial imagery © King’s Printer for Ontario. <a href="https://www.ontario.ca/page/open-government-licence-ontario">Open Government Licence – Ontario</a>.</small></figcaption>
  </figure>;
}

export function VisitSection({ slug }: { slug: string }) {
  return <section className="home-visit crafted-arrival"><CoastalLines/><div className="wrap visit-grid"><div className="visit-copy"><p className="eyebrow">A little help finding us</p><h2>Your first visit<br/><em>starts here.</em></h2><div className="visit-address"><Pin width={22} height={22}/><p><strong>{clinic.address}</strong><br/>St. Catharines, Ontario</p></div><div className="arrival-route-note"><span>01</span><p>The clinic driveway and main door are reached from <strong>Thirteenth Street.</strong></p><Arrow/></div><Action href={pathFor(slug, 'visit')}>Directions & parking</Action><div className="arrival-help"><a href={clinic.maps}>Open in Google Maps <Arrow width={16} height={16}/></a><a href={clinic.tel}><Phone width={15} height={15}/>{clinic.phone}</a></div></div><div className="arrival-map-composition"><span className="map-side-label" aria-hidden="true">King Street / Thirteenth Street</span><ArrivalGuide compact/></div></div></section>;
}
