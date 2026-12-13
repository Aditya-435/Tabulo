import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, X, RotateCcw } from 'lucide-react';
import { api } from '../lib/api';
import { useAsync } from '../hooks/useAsync';
import { useToast } from '../context/ToastContext';
import { formatCurrencyExact, formatDate } from '../lib/format';
import { STATUS_OPTIONS } from '../data/invoices';
import { PageHeader } from '../components/dashboard/PageHeader';
import { InvoiceFormModal } from '../components/dashboard/InvoiceFormModal';
import {
  Card, Button, Input, Select, Table, Pagination, StatusBadge, Tooltip, ConfirmDialog,
  EmptyState, ErrorState, Skeleton, SkeletonGroup,
} from '../components/ui';
import styles from './Invoices.module.css';

const PAGE_SIZE = 8;

function compare(a, b, key) {
  const x = a[key];
  const y = b[key];
  if (typeof x === 'number') return x - y;
  return String(x).localeCompare(String(y));
}

function TableSkeleton() {
  return (
    <SkeletonGroup label="Loading invoices" className={styles.skeleton}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={styles.skelRow}>
          <Skeleton width={80} /><Skeleton width="30%" /><Skeleton width={90} /><Skeleton width={70} height={22} radius={12} /><Skeleton width={60} />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export default function Invoices() {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const { status, data: invoices, error, reload, setData } = useAsync(() => api.listInvoices(), []);

  const [query, setQuery] = useState(params.get('q') || '');
  const [statusFilter, setStatusFilter] = useState('');
  const [sort, setSort] = useState({ key: 'issued', dir: 'desc' });
  const [page, setPage] = useState(1);
  const [formState, setFormState] = useState({ open: params.get('new') === '1', invoice: null });
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Keep in sync with the global top-bar search.
  useEffect(() => { setQuery(params.get('q') || ''); }, [params]);
  useEffect(() => { setPage(1); }, [query, statusFilter, sort]);
  useEffect(() => {
    if (params.get('new') === '1') {
      setFormState({ open: true, invoice: null });
      const next = new URLSearchParams(params);
      next.delete('new');
      setParams(next, { replace: true });
    }
  }, [params, setParams]);

  const filtered = useMemo(() => {
    if (!invoices) return [];
    const q = query.trim().toLowerCase();
    return invoices
      .filter((inv) => (!statusFilter || inv.status === statusFilter))
      .filter((inv) => !q || inv.client.toLowerCase().includes(q) || inv.id.toLowerCase().includes(q) || inv.email.toLowerCase().includes(q))
      .sort((a, b) => (sort.dir === 'asc' ? 1 : -1) * compare(a, b, sort.key));
  }, [invoices, query, statusFilter, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const totals = useMemo(() => {
    const t = { outstanding: 0, overdue: 0 };
    (invoices || []).forEach((i) => {
      if (i.status === 'pending' || i.status === 'overdue') t.outstanding += i.amount;
      if (i.status === 'overdue') t.overdue += 1;
    });
    return t;
  }, [invoices]);

  const onSort = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));
  const clearFilters = () => { setQuery(''); setStatusFilter(''); setParams({}, { replace: true }); };

  const handleSave = async (values) => {
    try {
      if (formState.invoice) {
        const updated = await api.updateInvoice(formState.invoice.id, values);
        setData((list) => list.map((i) => (i.id === updated.id ? updated : i)));
        toast.success('Invoice updated', `${updated.id} for ${updated.client} was saved.`);
      } else {
        const created = await api.createInvoice(values);
        setData((list) => [created, ...list]);
        toast.success('Invoice created', `${created.id} for ${created.client} is ready.`);
      }
      setFormState({ open: false, invoice: formState.invoice });
      return true;
    } catch (err) {
      toast.error('Couldn’t save invoice', err.message);
      return false;
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.deleteInvoice(toDelete.id);
      setData((list) => list.filter((i) => i.id !== toDelete.id));
      toast.success('Invoice deleted', `${toDelete.id} has been removed.`);
      setToDelete(null);
    } catch (err) {
      toast.error('Couldn’t delete invoice', err.message);
    } finally {
      setDeleting(false);
    }
  };

  const restoreSamples = () => {
    api.resetInvoices();
    reload();
    toast.info('Sample data restored', '34 example invoices are back.');
  };

  const columns = [
    { key: 'id', header: 'Invoice', sortable: true, render: (r) => <span className={`mono ${styles.id}`}>{r.id}</span> },
    {
      key: 'client', header: 'Client', sortable: true,
      render: (r) => (<div className={styles.client}><strong>{r.client}</strong><span>{r.email}</span></div>),
    },
    { key: 'issued', header: 'Issued', sortable: true, render: (r) => <span className="tabular">{formatDate(r.issued)}</span> },
    { key: 'due', header: 'Due', sortable: true, render: (r) => <span className="tabular">{formatDate(r.due)}</span> },
    { key: 'amount', header: 'Amount', sortable: true, align: 'right', render: (r) => <strong className="tabular">{formatCurrencyExact(r.amount)}</strong> },
    { key: 'status', header: 'Status', sortable: true, render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', srHeader: 'Actions', align: 'right',
      render: (r) => (
        <div className={styles.rowActions}>
          <Tooltip content="Edit"><Button variant="ghost" size="sm" iconOnly iconLeft={<Pencil />} onClick={() => setFormState({ open: true, invoice: r })}>{`Edit ${r.id}`}</Button></Tooltip>
          <Tooltip content="Delete"><Button variant="ghost" size="sm" iconOnly iconLeft={<Trash2 />} className={styles.del} onClick={() => setToDelete(r)}>{`Delete ${r.id}`}</Button></Tooltip>
        </div>
      ),
    },
  ];

  const hasFilters = query || statusFilter;

  return (
    <>
      <PageHeader
        eyebrow="Billing"
        title="Invoices"
        description={status === 'success'
          ? `${invoices.length} invoices · ${formatCurrencyExact(totals.outstanding)} outstanding · ${totals.overdue} overdue`
          : 'Every invoice you’ve sent, drafted or been paid for.'}
        actions={<Button iconLeft={<Plus />} onClick={() => setFormState({ open: true, invoice: null })}>New invoice</Button>}
      />

      <Card padding="none" className={styles.card}>
        <div className={styles.toolbar}>
          <Input
            label="Search invoices"
            hideLabel
            type="search"
            size="sm"
            placeholder="Search by client, email or number"
            icon={<Search />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.search}
          />
          <Select
            label="Filter by status"
            hideLabel
            size="sm"
            placeholder="All statuses"
            options={STATUS_OPTIONS}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.filter}
          />
          {hasFilters && <Button variant="ghost" size="sm" iconLeft={<X />} onClick={clearFilters}>Clear</Button>}
          <p className={styles.count} aria-live="polite">
            {status === 'success' && `${filtered.length} result${filtered.length === 1 ? '' : 's'}`}
          </p>
        </div>

        {status === 'loading' && <TableSkeleton />}
        {status === 'error' && <ErrorState title="Invoices didn’t load" description={error?.message} onRetry={reload} />}

        {status === 'success' && invoices.length === 0 && (
          <EmptyState
            mark="0"
            title="No invoices yet"
            description="Create your first invoice and it’ll show up here — or bring back the sample data to explore."
            action={<>
              <Button iconLeft={<Plus />} onClick={() => setFormState({ open: true, invoice: null })}>Create invoice</Button>
              <Button variant="secondary" iconLeft={<RotateCcw />} onClick={restoreSamples}>Restore samples</Button>
            </>}
          />
        )}

        {status === 'success' && invoices.length > 0 && filtered.length === 0 && (
          <EmptyState
            mark="?"
            title="No matching invoices"
            description={`Nothing matches${query ? ` “${query}”` : ''}${statusFilter ? ` with status “${statusFilter}”` : ''}. Try a different search or clear the filters.`}
            action={<Button variant="secondary" iconLeft={<X />} onClick={clearFilters}>Clear filters</Button>}
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <Table
            caption="Invoices"
            columns={columns}
            rows={rows}
            sort={sort}
            onSort={onSort}
            footer={<Pagination page={safePage} pageCount={pageCount} total={filtered.length} pageSize={PAGE_SIZE} onPage={setPage} />}
          />
        )}
      </Card>

      <InvoiceFormModal
        open={formState.open}
        invoice={formState.invoice}
        onClose={() => setFormState((s) => ({ ...s, open: false }))}
        onSubmit={handleSave}
      />
      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this invoice?"
        description={toDelete ? `${toDelete.id} for ${toDelete.client} (${formatCurrencyExact(toDelete.amount)}) will be permanently removed. This can’t be undone.` : ''}
        confirmLabel="Delete invoice"
      />
    </>
  );
}
