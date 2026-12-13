// A tiny fake API. Adds latency, persists to localStorage, and can simulate
// failures (toggle in Settings → "Simulate network errors") so the error UI is testable.
import { storage } from './storage';
import { buildSeedInvoices } from '../data/invoices';
import { kpis, revenueSeries, invoicesPerWeek, activity } from '../data/dashboard';

const INVOICES_KEY = 'tabulo:invoices';
export const FAIL_KEY = 'tabulo:simulate-errors';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function request(fn, ms = 650) {
  await wait(ms + Math.random() * 250);
  if (storage.get(FAIL_KEY, false)) {
    throw new Error('We couldn’t reach the server. Check your connection and try again.');
  }
  return fn();
}

function readInvoices() {
  let list = storage.get(INVOICES_KEY, null);
  if (!list) {
    list = buildSeedInvoices();
    storage.set(INVOICES_KEY, list);
  }
  return list;
}

export const api = {
  getOverview: () => request(() => ({ kpis, revenueSeries, invoicesPerWeek, activity }), 900),

  listInvoices: () => request(() => readInvoices()),

  createInvoice: (data) =>
    request(() => {
      const list = readInvoices();
      const maxNum = list.reduce((m, inv) => Math.max(m, Number(inv.id.split('-')[1])), 1000);
      const invoice = { ...data, id: `INV-${String(maxNum + 1).padStart(4, '0')}` };
      storage.set(INVOICES_KEY, [invoice, ...list]);
      return invoice;
    }, 450),

  updateInvoice: (id, data) =>
    request(() => {
      const list = readInvoices().map((inv) => (inv.id === id ? { ...inv, ...data } : inv));
      storage.set(INVOICES_KEY, list);
      return list.find((inv) => inv.id === id);
    }, 450),

  deleteInvoice: (id) =>
    request(() => {
      storage.set(INVOICES_KEY, readInvoices().filter((inv) => inv.id !== id));
      return id;
    }, 450),

  resetInvoices: () => {
    storage.set(INVOICES_KEY, buildSeedInvoices());
  },
};
