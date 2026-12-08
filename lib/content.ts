export const clinic = {
  name: 'Quintessential Wellness',
  phone: '905-932-8236',
  tel: 'tel:+19059328236',
  address: '2287 King Street',
  locality: 'St. Catharines, Ontario',
  maps: 'https://www.google.com/maps?cid=2109995780958146152',
};

export const practitioners = [
  { id: 'lauren-quinn', name: 'Lauren Quinn, RMT', shortName: 'Lauren Quinn', practice: 'Registered massage therapy', business: 'Quintessential Wellness', href: '/massage-therapy/', booking: clinic.tel, bookingLabel: 'Call Lauren to book', method: 'Appointments by phone', description: 'Registered massage therapy with Lauren, the founder of Quintessential Wellness. Talk through your goals, preferred pressure and session length when you call.' },
  { id: 'naturopathic-care', name: 'Dr. Hailey Dick, ND', shortName: 'Dr. Hailey Dick', practice: 'Naturopathic care', business: 'HD Health', href: '/practitioners/#naturopathic-care', booking: 'https://doctorhaileynd.janeapp.com/locations/hd-health/book', bookingLabel: 'Book with HD Health', method: 'Book directly on Jane', description: 'Naturopathic consultations at Quintessential Wellness. Explore HD Health’s appointment types and current availability on its booking page.' },
  { id: 'skin-treatments', name: 'Sarah White', shortName: 'Sarah White', practice: 'Skin treatments', business: 'Skin Health Club', href: '/practitioners/#skin-treatments', booking: 'https://skinhealthclub.janeapp.com/locations/skin-health-club/book', bookingLabel: 'Book with Skin Health Club', method: 'Book directly on Jane', description: 'Skin consultations and facial treatments with Sarah at Skin Health Club. Visit her booking page for current services and appointments.' },
  { id: 'massage-reflexology', name: 'Massage & reflexology', shortName: 'Practitioner to be confirmed', practice: 'Massage & reflexology', business: '', href: '/practitioners/#massage-reflexology', booking: null, bookingLabel: null, method: 'Details being confirmed', description: 'Practitioner name, services and direct booking details are being confirmed. This profile will be completed before the site launches.' },
];

export const rates = [
  [15, 60], [30, 70], [45, 95], [60, 115], [75, 145], [90, 180], [120, 250],
];

export const massageFaq = [
  { question: 'Can I book massage online?', answer: 'Lauren handles her own appointments by phone. Call 905-932-8236 to discuss what you’re looking for and arrange a time.' },
  { question: 'Do I need to choose a technique?', answer: 'You can tell Lauren what you’d like to work on when you call. Ask about session length, pressure and treatment options before choosing your appointment.' },
  { question: 'What should I bring to my first visit?', answer: 'Ask Lauren about intake forms and what to bring when you book. Let her know if you have questions about access or getting comfortable on the treatment table.' },
  { question: 'Where do I park and enter?', answer: 'The clinic driveway is off Thirteenth Street, near King Street. Use the arrival guide on our Visit Us page, and call Lauren if you need help finding the entrance. Parking details are awaiting her confirmation.' },
];
