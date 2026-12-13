import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { plans, planFeatures } from '../../data/landing';
import { Button } from '../ui/Button';
import { SectionHeader } from './SectionHeader';
import styles from './Pricing.module.css';

function BillingToggle({ cycle, onChange }) {
  return (
    <fieldset className={styles.toggle}>
      <legend className="sr-only">Billing cycle</legend>
      {['monthly', 'yearly'].map((c) => (
        <label key={c} className={[styles.option, cycle === c && styles.optionActive].filter(Boolean).join(' ')}>
          <input type="radio" name="billing" value={c} checked={cycle === c} onChange={() => onChange(c)} className="sr-only" />
          {c === 'monthly' ? 'Monthly' : 'Yearly'}
          {c === 'yearly' && <span className={styles.save}>−20%</span>}
        </label>
      ))}
    </fieldset>
  );
}

function FeatureValue({ value }) {
  if (value === true) return <><Check aria-hidden="true" className={styles.yes} /><span className="sr-only">Included</span></>;
  if (value === false) return <><Minus aria-hidden="true" className={styles.no} /><span className="sr-only">Not included</span></>;
  return <span className={styles.qty}>{value}</span>;
}

/** Each plan is styled as a printed receipt — line items are the feature comparison. */
function PlanReceipt({ plan, cycle }) {
  const price = plan[cycle];
  const titleId = `plan-${plan.id}`;
  return (
    <article className={[styles.receipt, plan.recommended && styles.recommended].filter(Boolean).join(' ')} aria-labelledby={titleId}>
      {plan.recommended && <p className={styles.flag}>Recommended</p>}
      <header className={styles.rHeader}>
        <p className={styles.rBrand}>TABULO · ORDER</p>
        <h3 id={titleId} className={styles.planName}>{plan.name}</h3>
        <p className={styles.blurb}>{plan.blurb}</p>
      </header>

      <div className={styles.priceRow}>
        <p className={styles.price}>
          <span className={styles.currency}>$</span>
          <span key={price} className={styles.amount}>{price}</span>
        </p>
        <p className={styles.per}>
          {price === 0 ? 'free forever' : <>per seat / month<br />{cycle === 'yearly' ? `billed $${price * 12} yearly` : 'billed monthly'}</>}
        </p>
      </div>

      <table className={styles.items}>
        <caption className="sr-only">What’s included in {plan.name}</caption>
        <thead>
          <tr><th scope="col">Item</th><th scope="col">Inc.</th></tr>
        </thead>
        <tbody>
          {planFeatures.map((f) => (
            <tr key={f.label} className={f.values[plan.id] === false ? styles.muted : undefined}>
              <th scope="row">{f.label}</th>
              <td><FeatureValue value={f.values[plan.id]} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.total}>
        <span>TOTAL</span>
        <span>{price === 0 ? '$0.00' : `$${price}.00/mo`}</span>
      </div>

      <Button to="/signup" block size="lg" variant={plan.recommended ? 'ink' : 'secondary'}>{plan.cta}</Button>
      <div className={styles.barcode} aria-hidden="true" />
      <p className={styles.thanks}>Thank you for not chasing invoices</p>
    </article>
  );
}

export function Pricing() {
  const [cycle, setCycle] = useState('monthly');
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <div className="container">
        <SectionHeader
          id="pricing-title"
          number="04"
          eyebrow="Pricing"
          title={<>Simple pricing, <em>printed plainly.</em></>}
          lede="Start free. Upgrade when reminders and retainers start saving you hours each week."
        />
        <div className={styles.toggleRow}>
          <BillingToggle cycle={cycle} onChange={setCycle} />
          <p className={styles.note} aria-live="polite">
            {cycle === 'yearly' ? 'Showing yearly prices — two months free.' : 'Showing monthly prices.'}
          </p>
        </div>
        <div className={styles.grid}>
          {plans.map((p) => <PlanReceipt key={p.id} plan={p} cycle={cycle} />)}
        </div>
      </div>
    </section>
  );
}
