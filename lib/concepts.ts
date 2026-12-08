export const concepts = [
  { slug: 'windowlight', name: 'Windowlight', number: '01', palette: 'Sea glass / sage / driftwood', style: 'Classic & editorial', description: 'An editorial image spread, layered address card and keyboard-operated practice browser.', font: 'Newsreader + Figtree' },
  { slug: 'common-ground', name: 'Common Ground', number: '02', palette: 'Sea glass / sage / driftwood', style: 'Coastal & contemporary', description: 'A sculpted image stack, featured naturopathic and skin practices, and a seven-day calendar.', font: 'Figtree' },
  { slug: 'stillwater', name: 'Stillwater', number: '03', palette: 'Sea glass / sage / driftwood', style: 'Immersive & understated', description: 'An immersive clinic scene, paper invitation, expandable profiles and a graphic hours timeline.', font: 'Gloock + Manrope' },
] as const;
export type ConceptSlug = typeof concepts[number]['slug'];
export function getConcept(slug: string) { return concepts.find(c => c.slug === slug); }
export function pathFor(slug: string, path = '') { return `/${slug}/${path ? `${path}/` : ''}`; }
