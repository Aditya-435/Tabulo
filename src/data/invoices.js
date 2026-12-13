// Seed data for the invoices table. Persisted to localStorage on first load.

const clients = [
  ['Northfold Studio', 'billing@northfold.co'],
  ['Halftone Press', 'accounts@halftone.press'],
  ['Okapi Coffee', 'finance@okapi.coffee'],
  ['Meridian Architects', 'ap@meridian.studio'],
  ['Lumen & Ash', 'hello@lumenash.com'],
  ['Parallel Co.', 'pay@parallel.co'],
  ['Juniper Health', 'invoices@juniper.health'],
  ['Foxglove Records', 'money@foxglove.fm'],
  ['Cobalt Bikes', 'ap@cobaltbikes.com'],
  ['Saffron Kitchen', 'owner@saffronkitchen.in'],
  ['Atlas Learning', 'finance@atlaslearn.org'],
  ['Pebble Robotics', 'billing@pebble.ai'],
];

const statuses = ['paid', 'paid', 'pending', 'overdue', 'paid', 'draft', 'pending', 'paid'];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function buildSeedInvoices() {
  const rand = seededRandom(42);
  const base = new Date('2026-12-10T10:00:00Z').getTime();
  return Array.from({ length: 34 }, (_, i) => {
    const [client, email] = clients[i % clients.length];
    const issued = new Date(base - i * 3.2 * 86400000 - Math.floor(rand() * 2) * 86400000);
    const due = new Date(issued.getTime() + 30 * 86400000);
    return {
      id: `INV-${String(1240 - i).padStart(4, '0')}`,
      client,
      email,
      amount: Math.round((400 + rand() * 9600) / 10) * 10,
      issued: issued.toISOString(),
      due: due.toISOString(),
      status: statuses[Math.floor(rand() * statuses.length)],
    };
  });
}

export const STATUS_OPTIONS = [
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'draft', label: 'Draft' },
];
