import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import styles from './Table.module.css';

/**
 * Data table. `columns`: [{ key, header, render?, sortable?, align?, className? }]
 * Below 720px each row reflows into a labelled card so nothing scrolls sideways.
 */
export function Table({ columns, rows, rowKey = 'id', sort, onSort, caption, footer }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => {
              const active = sort?.key === col.key;
              const ariaSort = active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : col.sortable ? 'none' : undefined;
              return (
                <th key={col.key} scope="col" aria-sort={ariaSort} className={[styles[col.align], col.className].filter(Boolean).join(' ')}>
                  {col.sortable ? (
                    <button type="button" className={[styles.sortBtn, active && styles.sortActive].filter(Boolean).join(' ')} onClick={() => onSort(col.key)}>
                      {col.header}
                      {active ? (sort.dir === 'asc' ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />) : <ArrowUpDown aria-hidden="true" />}
                    </button>
                  ) : col.header ? col.header : <span className="sr-only">{col.srHeader}</span>}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((col) => (
                <td key={col.key} data-label={col.header || undefined} className={[styles[col.align], col.className].filter(Boolean).join(' ')}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {footer}
    </div>
  );
}
