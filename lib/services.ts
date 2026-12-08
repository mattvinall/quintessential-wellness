import { practitioners } from './content';
export const practiceOrder = [1, 2, 0, 3];
export const services = [
  { slug: 'naturopathic-care', title: 'Naturopathic care', practitioner: practitioners[1], path: 'services/naturopathic-care' },
  { slug: 'skin-treatments', title: 'Skin treatments', practitioner: practitioners[2], path: 'services/skin-treatments' },
  { slug: 'massage-therapy', title: 'Massage therapy', practitioner: practitioners[0], path: 'massage-therapy' },
  { slug: 'massage-reflexology', title: 'Massage & reflexology', practitioner: practitioners[3], path: 'services/massage-reflexology' },
];
