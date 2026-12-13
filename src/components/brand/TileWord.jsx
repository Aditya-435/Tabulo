import styles from './TileWord.module.css';

/**
 * Renders text as a row of letter tiles — Tabulo's signature motif, borrowed
 * from grid posters and word-game boards. Decorative tiles are hidden from
 * assistive tech; the full text is exposed once via aria-label / sr-only.
 *
 * `tones` maps each character index to: accent | ink | paper | lime | ghost
 */
export function TileWord({ text, tones = [], size = 'md', animate = false, delay = 0, as: Tag = 'span', className = '' }) {
  const chars = [...text];
  return (
    <Tag className={[styles.row, styles[size], animate && styles.animate, className].filter(Boolean).join(' ')}>
      <span className="sr-only">{text}</span>
      {chars.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={[styles.tile, styles[tones[i] || 'paper'], c === ' ' && styles.space].filter(Boolean).join(' ')}
          style={animate ? { animationDelay: `${delay + i * 70}ms` } : undefined}
        >
          {c === ' ' ? '' : c}
        </span>
      ))}
    </Tag>
  );
}
