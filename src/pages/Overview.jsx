import { Plus, Download } from 'lucide-react';
import { api } from '../lib/api';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PageHeader } from '../components/dashboard/PageHeader';
import { KpiCard, KpiCardSkeleton } from '../components/dashboard/KpiCard';
import { RevenueChart, InvoicesBarChart } from '../components/dashboard/Charts';
import { ActivityList } from '../components/dashboard/ActivityList';
import { Card, CardHeader, Button, Skeleton, SkeletonGroup, ErrorState, EmptyState } from '../components/ui';
import styles from './Overview.module.css';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

function OverviewSkeleton() {
  return (
    <SkeletonGroup label="Loading overview">
      <div className={styles.kpis}>{[0, 1, 2, 3].map((i) => <KpiCardSkeleton key={i} />)}</div>
      <div className={styles.charts}>
        {[0, 1].map((i) => (
          <Card key={i}><Skeleton width="40%" height={18} /><Skeleton height={240} style={{ marginTop: 24 }} /></Card>
        ))}
      </div>
      <Card className={styles.activityCard}>
        <Skeleton width="30%" height={18} />
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} height={40} style={{ marginTop: 16 }} />)}
      </Card>
    </SkeletonGroup>
  );
}

export default function Overview() {
  const { user } = useAuth();
  const toast = useToast();
  const { status, data, error, reload } = useAsync(() => api.getOverview(), []);

  return (
    <>
      <PageHeader
        eyebrow={new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}
        title={<>{greeting()}, <em>{user?.name?.split(' ')[0]}</em>.</>}
        description="Here’s how your studio’s cash-flow is moving this month."
        actions={
          <>
            <Button variant="secondary" iconLeft={<Download />} onClick={() => toast.success('Report exported', 'december-2026.csv is downloading.')}>Export</Button>
            <Button to="/dashboard/invoices?new=1" iconLeft={<Plus />}>New invoice</Button>
          </>
        }
      />

      {status === 'loading' && <OverviewSkeleton />}

      {status === 'error' && (
        <Card>
          <ErrorState title="We couldn’t load your overview" description={error?.message} onRetry={reload} />
        </Card>
      )}

      {status === 'success' && (
        <>
          <section aria-label="Key metrics" className={styles.kpis}>
            {data.kpis.map((k, i) => <KpiCard key={k.id} {...k} index={i} />)}
          </section>

          <div className={styles.charts}>
            <Card className={styles.chartCard} aria-labelledby="rev-title">
              <CardHeader titleId="rev-title" eyebrow="Revenue · 2026" title="Monthly revenue" description="Paid invoices, by month received" />
              <RevenueChart data={data.revenueSeries} />
            </Card>
            <Card className={styles.chartCard} aria-labelledby="inv-title">
              <CardHeader titleId="inv-title" eyebrow="Volume · last 10 weeks" title="Invoices sent" description="Highlighted bar marks the busiest week" />
              <InvoicesBarChart data={data.invoicesPerWeek} />
            </Card>
          </div>

          <Card className={styles.activityCard} aria-labelledby="act-title">
            <CardHeader titleId="act-title" eyebrow="Live" title="Recent activity" action={<Button to="/dashboard/invoices" variant="ghost" size="sm">View all invoices</Button>} />
            {data.activity.length ? (
              <ActivityList items={data.activity} />
            ) : (
              <EmptyState compact mark="—" title="Quiet so far" description="Activity appears here as soon as you send your first invoice." action={<Button to="/dashboard/invoices?new=1" iconLeft={<Plus />}>Create an invoice</Button>} />
            )}
          </Card>
        </>
      )}
    </>
  );
}
