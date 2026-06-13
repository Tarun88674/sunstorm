export const TICKET_CATEGORIES = [
  {
    label: 'VIP',
    value: 'VIP',
    price: 5000,
    note: 'Missing backend _id in the payload you shared',
  },
  {
    label: 'Gold',
    value: '6a270fdce342725caa22c7ab',
    price: 2000,
  },
  {
    label: 'General',
    value: '6a270fe9e342725caa22c7ac',
    price: 500,
  },
] as const;

export type TicketCategoryOption = (typeof TICKET_CATEGORIES)[number];
