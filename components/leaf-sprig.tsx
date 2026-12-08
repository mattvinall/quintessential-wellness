import type { SVGProps } from 'react';

// Original companion artwork. The supplied script logo remains unchanged.
export function LeafSprig(props: SVGProps<SVGSVGElement>) {
  return <svg width="320" height="360" viewBox="0 0 320 360" fill="none" aria-hidden="true" {...props}>
    <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M56 336C88 298 96 253 126 211S195 124 258 44" />
      <path d="M92 276C40 270 37 220 33 203c39 5 66 24 59 73ZM125 220c-45-8-55-50-55-77 38 10 66 33 55 77ZM164 169c-30-23-30-68-18-91 27 22 39 59 18 91ZM203 119c-13-34 2-65 24-83 15 31 6 62-24 83ZM224 91c25-3 49-23 57-54-31 4-50 20-57 54Z" />
      <path d="M99 260c44 7 81-12 95-43-40-4-75 10-95 43ZM141 202c46 12 80-9 96-42-43-8-75 7-96 42ZM183 145c41 13 77-2 100-27-38-17-73-6-100 27Z" />
      <path d="M91 272 48 220m78-2-43-55m81 5-13-73m52 22 22-63m-1 36 43-41M102 258l74-31m-32-26 75-30m-32-28 77-21" strokeWidth=".7" />
    </g>
  </svg>;
}
