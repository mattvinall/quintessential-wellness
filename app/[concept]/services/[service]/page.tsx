import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services } from '@/lib/services';
import { IndividualService } from '@/components/service-pages';
export const dynamicParams=false;
export function generateStaticParams(){return services.filter(s=>s.slug!=='massage-therapy').map(s=>({service:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{concept:string;service:string}>}):Promise<Metadata>{const {service}=await params;const s=services.find(s=>s.slug===service);return {title:s?`${s.title} in St. Catharines`:'Wellness services',description:s?.practitioner.description};}
export default async function Page({params}:{params:Promise<{concept:string;service:string}>}){const {concept,service}=await params;if(!services.some(s=>s.slug===service&&s.slug!=='massage-therapy'))notFound();return <IndividualService slug={concept} serviceSlug={service}/>;}
