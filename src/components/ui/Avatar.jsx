import { initials } from '../../lib/format';
import styles from './Avatar.module.css';

export function Avatar({ name, src, size = 36 }) {
  return (
    <span className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {src ? <img src={src} alt="" width={size} height={size} /> : <span aria-hidden="true">{initials(name)}</span>}
    </span>
  );
}
