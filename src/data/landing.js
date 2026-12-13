// Marketing copy & content for the landing page. Kept out of components so
// sections stay presentational.

export const navLinks = [
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
];

export const stats = [
  { value: '$412M', label: 'invoiced through Tabulo' },
  { value: '9 days', label: 'faster average payment' },
  { value: '14,800', label: 'studios & freelancers' },
  { value: '99.98%', label: 'uptime over 24 months' },
];

// Fictional customer wordmarks, each set in a different style.
export const logos = [
  { name: 'Northfold', style: 'serif' },
  { name: 'PARALLEL/CO', style: 'mono' },
  { name: 'okapi', style: 'round' },
  { name: 'Studio Meridian', style: 'italic' },
  { name: 'HALFTONE', style: 'wide' },
  { name: 'Lumen & Ash', style: 'serif' },
];

export const features = [
  { icon: 'FileText', title: 'Invoices in 40 seconds', body: 'Start from a template, pull in tracked hours, send. Line items, taxes and discounts are calculated as you type.' },
  { icon: 'BellRing', title: 'Polite, persistent reminders', body: 'Tabulo nudges late clients on a schedule you set, in a tone you approve — so you never have to write the awkward email.' },
  { icon: 'CreditCard', title: 'Get paid any way', body: 'Cards, bank transfer and wallets on every invoice. Payouts land in your account in as little as one business day.' },
  { icon: 'LineChart', title: 'Cash-flow you can read', body: 'See what’s due, what’s late and what’s coming next month at a glance — no spreadsheet archaeology.' },
  { icon: 'Repeat', title: 'Retainers on autopilot', body: 'Recurring invoices go out on the right day with the right amount, and pause themselves when a contract ends.' },
  { icon: 'Users', title: 'Built for small teams', body: 'Give your producer, accountant or partner their own seat with exactly the permissions they need.' },
];

export const steps = [
  { title: 'Bring your clients', body: 'Import from a CSV or your old tool. Tabulo cleans up duplicates and fills in missing details.' },
  { title: 'Send the invoice', body: 'Pick a template, add line items and hit send. Clients get a clean page they can pay in two taps.' },
  { title: 'Let reminders work', body: 'Overdue? Tabulo follows up for you on day 1, 7 and 14 — and stops the moment money arrives.' },
  { title: 'Watch it land', body: 'Payments reconcile automatically, and your dashboard updates the second a client pays.' },
];

export const testimonials = [
  {
    quote: 'We used to chase invoices on Fridays. Now Fridays are for actual work. Our average days-to-pay dropped from 38 to 11.',
    name: 'Maya Okonkwo',
    role: 'Founder, Northfold Studio',
  },
  {
    quote: 'It’s the first finance tool that looks like someone cared about it. Clients have actually complimented our invoices.',
    name: 'Tomás Herrera',
    role: 'Creative Director, Halftone',
  },
  {
    quote: 'Setting up retainers took ten minutes. I haven’t thought about recurring billing since, which is exactly the point.',
    name: 'Priya Raman',
    role: 'Independent brand designer',
  },
];

export const faqs = [
  { q: 'Is there really a free plan?', a: 'Yes. Sketch is free forever for up to 5 active clients and unlimited invoices. You only pay standard card processing fees when clients pay by card.' },
  { q: 'Can I switch plans later?', a: 'Any time. Upgrades take effect immediately and are prorated; downgrades apply at the end of your current billing period.' },
  { q: 'Which currencies do you support?', a: 'You can invoice in 36 currencies and get paid out in 12. Exchange rates are shown to your client before they pay.' },
  { q: 'How do automatic reminders work?', a: 'You choose the schedule and approve the wording once. Tabulo sends reminders from your address and stops as soon as an invoice is paid.' },
  { q: 'Is my financial data secure?', a: 'All data is encrypted in transit and at rest, and card payments are handled by a PCI-DSS Level 1 certified processor. We never sell your data.' },
  { q: 'Do you offer discounts for non-profits?', a: 'Registered non-profits and student studios get 50% off any paid plan. Write to us from your organisation’s email address.' },
];

export const plans = [
  {
    id: 'sketch',
    name: 'Sketch',
    blurb: 'For freelancers finding their feet.',
    monthly: 0,
    yearly: 0,
    cta: 'Start free',
  },
  {
    id: 'studio',
    name: 'Studio',
    blurb: 'For studios that bill every week.',
    monthly: 24,
    yearly: 19,
    cta: 'Start 14-day trial',
    recommended: true,
  },
  {
    id: 'atelier',
    name: 'Atelier',
    blurb: 'For teams with a finance person.',
    monthly: 59,
    yearly: 47,
    cta: 'Talk to us',
  },
];

// Feature comparison matrix: value per plan id. true/false or a short string.
export const planFeatures = [
  { label: 'Active clients', values: { sketch: '5', studio: 'Unlimited', atelier: 'Unlimited' } },
  { label: 'Invoices & quotes', values: { sketch: true, studio: true, atelier: true } },
  { label: 'Card & bank payments', values: { sketch: true, studio: true, atelier: true } },
  { label: 'Automatic reminders', values: { sketch: false, studio: true, atelier: true } },
  { label: 'Recurring invoices', values: { sketch: false, studio: true, atelier: true } },
  { label: 'Custom branding', values: { sketch: false, studio: true, atelier: true } },
  { label: 'Team seats', values: { sketch: '1', studio: '3', atelier: '10' } },
  { label: 'Accounting sync', values: { sketch: false, studio: false, atelier: true } },
  { label: 'Priority support', values: { sketch: false, studio: false, atelier: true } },
];

export const footerLinks = [
  { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Integrations'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { title: 'Resources', links: ['Help centre', 'Invoice templates', 'Guides', 'Status'] },
];
