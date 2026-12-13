// Mock analytics for the Overview page.

export const kpis = [
  { id: 'revenue', label: 'Revenue', value: 84230, format: 'currency', delta: 12.4, period: 'vs. Nov', goodWhenUp: true },
  { id: 'outstanding', label: 'Outstanding', value: 21460, format: 'currency', delta: -8.1, period: 'vs. Nov', goodWhenUp: false },
  { id: 'clients', label: 'Active clients', value: 48, format: 'number', delta: 6.7, period: 'vs. Nov', goodWhenUp: true },
  { id: 'dtp', label: 'Avg. days to pay', value: 11.2, format: 'days', delta: -18.3, period: 'vs. Nov', goodWhenUp: false },
];

export const revenueSeries = [
  { month: 'Jan', revenue: 41200 },
  { month: 'Feb', revenue: 44800 },
  { month: 'Mar', revenue: 43100 },
  { month: 'Apr', revenue: 51900 },
  { month: 'May', revenue: 55400 },
  { month: 'Jun', revenue: 52300 },
  { month: 'Jul', revenue: 60100 },
  { month: 'Aug', revenue: 58800 },
  { month: 'Sep', revenue: 66500 },
  { month: 'Oct', revenue: 71200 },
  { month: 'Nov', revenue: 74900 },
  { month: 'Dec', revenue: 84230 },
];

export const invoicesPerWeek = [
  { week: 'W41', count: 18 },
  { week: 'W42', count: 22 },
  { week: 'W43', count: 19 },
  { week: 'W44', count: 27 },
  { week: 'W45', count: 24 },
  { week: 'W46', count: 31 },
  { week: 'W47', count: 28 },
  { week: 'W48', count: 34 },
  { week: 'W49', count: 30 },
  { week: 'W50', count: 37 },
];

const now = Date.now();
const ago = (mins) => new Date(now - mins * 60000).toISOString();

export const activity = [
  { id: 1, type: 'paid', text: 'Northfold Studio paid', ref: 'INV-1240', amount: 4820, at: ago(12) },
  { id: 2, type: 'sent', text: 'Invoice sent to Okapi Coffee', ref: 'INV-1238', amount: 1260, at: ago(55) },
  { id: 3, type: 'reminder', text: 'Reminder sent to Halftone Press', ref: 'INV-1229', amount: 3400, at: ago(180) },
  { id: 4, type: 'viewed', text: 'Meridian Architects viewed', ref: 'INV-1237', amount: 7150, at: ago(320) },
  { id: 5, type: 'paid', text: 'Lumen & Ash paid', ref: 'INV-1233', amount: 2280, at: ago(1440) },
  { id: 6, type: 'overdue', text: 'Parallel Co. is 3 days overdue', ref: 'INV-1221', amount: 5600, at: ago(2900) },
];

export const notifications = [
  { id: 1, title: 'Payment received', body: 'Northfold Studio paid INV-1240 · $4,820', at: ago(12), unread: true },
  { id: 2, title: 'Invoice overdue', body: 'Parallel Co. is 3 days late on INV-1221', at: ago(2900), unread: true },
  { id: 3, title: 'Weekly summary ready', body: 'You invoiced $18,400 last week', at: ago(4400), unread: false },
];
