import type { SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement>;
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
export function Arrow(props: Props) { return <svg {...base} {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>; }
export function ArrowUp(props: Props) { return <svg {...base} {...props}><path d="M6 18 18 6M6 6h12v12" /></svg>; }
export function Pin(props: Props) { return <svg {...base} {...props}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>; }
export function Phone(props: Props) { return <svg {...base} {...props}><path d="m8 3 3 5-3 3a14 14 0 0 0 5 5l3-3 5 3c-1 5-4 6-8 4A23 23 0 0 1 4 11C2 7 3 4 8 3Z" /></svg>; }
export function Plus(props: Props) { return <svg {...base} {...props}><path d="M5 12h14M12 5v14" /></svg>; }
export function MassageIcon(props: Props) { return <svg {...base} {...props}><path d="M3 14h18M6 14v5m12-5v5M4 10h9a3 3 0 0 1 3 3M17 9h2a2 2 0 0 1 2 2v3" /><circle cx="5" cy="6" r="2" /></svg>; }
export function LeafIcon(props: Props) { return <svg {...base} {...props}><path d="M20 4C8 2 3 8 6 15c7 4 14-1 14-11ZM4 20 16 8" /></svg>; }
export function SkinIcon(props: Props) { return <svg {...base} {...props}><path d="M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z" /><path d="M8 15a4 4 0 0 0 4 4" /></svg>; }
export function ReflexIcon(props: Props) { return <svg {...base} {...props}><path d="M8 3c-2 2-1 5 0 7s0 4-2 7c-2 4 5 6 8 2 2-3-1-6 0-8s3-7 0-8" /><path d="M10 7h2m-2 5h2m-3 5h3" /></svg>; }
export function Clock(props: Props) { return <svg {...base} {...props}><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></svg>; }
export function FormIcon(props: Props) { return <svg {...base} {...props}><path d="M14 3H5v18h14V8l-5-5Z" /><path d="M14 3v6h5M8 13h8M8 17h6" /></svg>; }
export const practiceIcons = [MassageIcon, LeafIcon, SkinIcon, ReflexIcon];
