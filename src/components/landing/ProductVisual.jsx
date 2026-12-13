import { TrendingUp } from 'lucide-react';
import styles from './ProductVisual.module.css';

const bars = [38, 52, 44, 61, 58, 72, 66, 84, 79, 92];
const rows = [
  { c: 'Northfold Studio', a: '$4,820', s: 'Paid', t: 'ok' },
  { c: 'Okapi Coffee', a: '$1,260', s: 'Sent', t: 'wait' },
  { c: 'Halftone Press', a: '$3,400', s: 'Late', t: 'late' },
];

/** A static, illustrative product composition built in HTML — crisp at any DPI, no image weight. */
export function ProductVisual() {
  return (
    <figure className={styles.stage} role="img" aria-label="Preview of the Tabulo dashboard showing $84,230 revenue this month, up 12.4%, alongside a paid invoice receipt.">
      <div className={styles.window} aria-hidden="true">
        <div className={styles.chrome}>
          <span /><span /><span />
          <p className={styles.url}>app.tabulo.studio/overview</p>
        </div>
        <div className={styles.body}>
          <div className={styles.kpiRow}>
            <div className={styles.kpi}>
              <p className={styles.kLabel}>Revenue · Dec</p>
              <p className={styles.kValue}>$84,230</p>
              <p className={styles.kTrend}><TrendingUp /> 12.4%</p>
            </div>
            <div className={styles.kpi}>
              <p className={styles.kLabel}>Avg. days to pay</p>
              <p className={styles.kValue}>11.2</p>
              <p className={styles.kTrend}><TrendingUp /> 18% faster</p>
            </div>
          </div>
          <div className={styles.chart}>
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} className={i === bars.length - 1 ? styles.barHi : undefined} />
            ))}
          </div>
          <ul className={styles.rows}>
            {rows.map((r) => (
              <li key={r.c}>
                <span>{r.c}</span>
                <span className="mono">{r.a}</span>
                <span className={`${styles.pill} ${styles[r.t]}`}>{r.s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.receipt} aria-hidden="true">
        <p className={styles.rHead}>TABULO</p>
        <p className={styles.rSub}>INVOICE #1240</p>
        <div className={styles.rDash} />
        <p className={styles.rLine}><span>Brand identity</span><span>3,200</span></p>
        <p className={styles.rLine}><span>Web design</span><span>1,400</span></p>
        <p className={styles.rLine}><span>Revisions ×2</span><span>220</span></p>
        <div className={styles.rDash} />
        <p className={`${styles.rLine} ${styles.rTotal}`}><span>TOTAL</span><span>$4,820</span></p>
        <div className={styles.stamp}>PAID</div>
        <div className={styles.barcode} />
      </div>
    </figure>
  );
}
