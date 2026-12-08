import type { Metadata } from 'next';
import { ServicesOverview } from '@/components/service-pages';
export const metadata:Metadata={title:'Wellness Services in St. Catharines',description:'Explore independent naturopathic care, skin treatments, massage therapy and reflexology at Quintessential Wellness on King Street. Book directly with each practitioner.'};
export default async function Page({params}:{params:Promise<{concept:string}>}){const {concept}=await params;return <ServicesOverview slug={concept}/>;}
