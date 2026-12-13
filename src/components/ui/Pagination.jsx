import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import styles from './Pagination.module.css';

function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [...new Set([1, total, page - 1, page, page + 1])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  pages.forEach((p, i) => {
    if (i && p - pages[i - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
}

export function Pagination({ page, pageCount, total, pageSize, onPage }) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <nav className={styles.bar} aria-label="Pagination">
      <p className={styles.summary}>
        Showing <strong className="tabular">{from}–{to}</strong> of <strong className="tabular">{total}</strong>
      </p>
      <div className={styles.pages}>
        <Button variant="ghost" size="sm" iconOnly iconLeft={<ChevronLeft />} disabled={page <= 1} onClick={() => onPage(page - 1)}>
          Previous page
        </Button>
        {pageList(page, pageCount).map((p) =>
          typeof p === 'string' ? (
            <span key={p} className={styles.gap} aria-hidden="true">…</span>
          ) : (
            <button
              key={p}
              type="button"
              className={[styles.page, p === page && styles.current].filter(Boolean).join(' ')}
              aria-current={p === page ? 'page' : undefined}
              aria-label={`Page ${p}`}
              onClick={() => onPage(p)}
            >
              {p}
            </button>
          ),
        )}
        <Button variant="ghost" size="sm" iconOnly iconLeft={<ChevronRight />} disabled={page >= pageCount} onClick={() => onPage(page + 1)}>
          Next page
        </Button>
      </div>
    </nav>
  );
}
