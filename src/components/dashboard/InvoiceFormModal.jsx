import { useEffect, useState } from 'react';
import { Modal, Button, Input, Select } from '../ui';
import { useForm } from '../../hooks/useForm';
import { validators } from '../../lib/validation';
import { STATUS_OPTIONS } from '../../data/invoices';
import styles from './InvoiceFormModal.module.css';

const RULES = {
  client: [validators.required('Client name'), validators.minLength('Client name', 2)],
  email: validators.email,
  amount: [validators.required('Amount'), validators.positiveNumber('Amount')],
  issued: validators.required('Issue date'),
  due: [validators.required('Due date'), (v, all) => (all.issued && v && v < all.issued ? 'Due date can’t be before the issue date.' : '')],
  status: validators.required('Status'),
};

const toDateInput = (iso) => (iso ? iso.slice(0, 10) : '');
const today = () => new Date().toISOString().slice(0, 10);
const plus30 = () => new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);

function toForm(inv) {
  if (!inv) return { client: '', email: '', amount: '', issued: today(), due: plus30(), status: 'draft' };
  return { client: inv.client, email: inv.email, amount: String(inv.amount), issued: toDateInput(inv.issued), due: toDateInput(inv.due), status: inv.status };
}

export function InvoiceFormModal({ open, invoice, onClose, onSubmit }) {
  const isEdit = !!invoice;
  const [saving, setSaving] = useState(false);
  const form = useForm(toForm(invoice), RULES);

  useEffect(() => {
    if (open) { form.reset(toForm(invoice)); setSaving(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, invoice]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.validateAll()) return;
    setSaving(true);
    const v = form.values;
    const ok = await onSubmit({
      client: v.client.trim(),
      email: v.email.trim(),
      amount: Math.round(Number(v.amount) * 100) / 100,
      issued: new Date(v.issued).toISOString(),
      due: new Date(v.due).toISOString(),
      status: v.status,
    });
    if (!ok) setSaving(false);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? `Edit ${invoice.id}` : 'New invoice'}
      description={isEdit ? 'Update the details below. Changes are saved to this browser.' : 'Add the basics — you can add line items later.'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="invoice-form" loading={saving}>{isEdit ? 'Save changes' : 'Create invoice'}</Button>
        </>
      }
    >
      <form id="invoice-form" className={styles.form} onSubmit={submit} noValidate>
        <Input label="Client name" placeholder="Northfold Studio" autoComplete="organization" {...form.field('client')} className={styles.full} />
        <Input label="Billing email" type="email" placeholder="billing@client.com" autoComplete="email" {...form.field('email')} className={styles.full} />
        <Input label="Amount (USD)" type="number" inputMode="decimal" min="0" step="0.01" placeholder="2400" {...form.field('amount')} />
        <Select label="Status" options={STATUS_OPTIONS} {...form.field('status')} />
        <Input label="Issue date" type="date" {...form.field('issued')} />
        <Input label="Due date" type="date" {...form.field('due')} />
      </form>
    </Modal>
  );
}
