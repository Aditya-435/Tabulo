import { useState } from 'react';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { formatCompactCurrency, formatCurrency } from '../../lib/format';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import styles from './Charts.module.css';

const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--chart-axis)', fontSize: 12, fontFamily: 'var(--font-mono)' },
};

function ChartTooltip({ active, payload, label, valueFormatter, unit }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tLabel}>{label}</p>
      <p className={styles.tValue}>{valueFormatter(payload[0].value)}{unit && <span> {unit}</span>}</p>
    </div>
  );
}

/** Toggle between the chart and an accessible data table. */
function ChartFrame({ label, children, table }) {
  const [view, setView] = useState('chart');
  return (
    <>
      <div className={styles.viewToggle} role="group" aria-label={`${label} view`}>
        {['chart', 'table'].map((v) => (
          <button key={v} type="button" aria-pressed={view === v} className={styles.viewBtn} onClick={() => setView(v)}>
            {v === 'chart' ? 'Chart' : 'Table'}
          </button>
        ))}
      </div>
      {view === 'chart' ? children : table}
    </>
  );
}

function DataTable({ caption, rows, cols }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.dataTable}>
        <caption className="sr-only">{caption}</caption>
        <thead><tr>{cols.map((c) => <th key={c.key} scope="col">{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{cols.map((c) => <td key={c.key}>{c.format ? c.format(r[c.key]) : r[c.key]}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RevenueChart({ data }) {
  const reduced = usePrefersReducedMotion();
  const last = data[data.length - 1];
  return (
    <ChartFrame
      label="Revenue"
      table={<DataTable caption="Monthly revenue, 2026" rows={data} cols={[{ key: 'month', label: 'Month' }, { key: 'revenue', label: 'Revenue', format: formatCurrency }]} />}
    >
      <div className={styles.chart} role="img" aria-label={`Area chart of monthly revenue in 2026, rising from ${formatCurrency(data[0].revenue)} in January to ${formatCurrency(last.revenue)} in December.`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 16, right: 8, bottom: 0, left: -8 }}>
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-line)" stopOpacity={0.22} />
                <stop offset="100%" stopColor="var(--chart-line)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="month" {...axisProps} dy={8} interval="preserveStartEnd" minTickGap={12} />
            <YAxis {...axisProps} tickFormatter={formatCompactCurrency} width={56} />
            <Tooltip
              cursor={{ stroke: 'var(--color-text)', strokeWidth: 1, strokeDasharray: '3 3' }}
              content={<ChartTooltip valueFormatter={formatCurrency} />}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="var(--chart-line)"
              strokeWidth={2}
              fill="url(#revFill)"
              isAnimationActive={!reduced}
              activeDot={{ r: 5, stroke: 'var(--color-surface)', strokeWidth: 2, fill: 'var(--chart-line)' }}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  );
}

export function InvoicesBarChart({ data }) {
  const reduced = usePrefersReducedMotion();
  const max = Math.max(...data.map((d) => d.count));
  return (
    <ChartFrame
      label="Invoices sent"
      table={<DataTable caption="Invoices sent per week" rows={data} cols={[{ key: 'week', label: 'Week' }, { key: 'count', label: 'Invoices' }]} />}
    >
      <div className={styles.chart} role="img" aria-label={`Bar chart of invoices sent per week over the last ${data.length} weeks; peak of ${max} in ${data.find((d) => d.count === max).week}.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 0, bottom: 0, left: -24 }} barCategoryGap="28%">
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="week" {...axisProps} dy={8} interval="preserveStartEnd" minTickGap={8} />
            <YAxis {...axisProps} allowDecimals={false} width={48} />
            <Tooltip cursor={{ fill: 'var(--color-surface-2)' }} content={<ChartTooltip valueFormatter={(v) => v} unit="invoices" />} />
            <Bar
              dataKey="count"
              name="Invoices"
              radius={[4, 4, 0, 0]}
              isAnimationActive={!reduced}
              fill="var(--chart-bar)"
              shape={(props) => {
                const { x, y, width, height, payload } = props;
                const isMax = payload.count === max;
                const r = Math.min(4, width / 2);
                return (
                  <path
                    d={`M${x},${y + height} V${y + r} Q${x},${y} ${x + r},${y} H${x + width - r} Q${x + width},${y} ${x + width},${y + r} V${y + height} Z`}
                    fill={isMax ? 'var(--chart-line)' : 'var(--chart-bar)'}
                    opacity={isMax ? 1 : 0.85}
                  />
                );
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  );
}
