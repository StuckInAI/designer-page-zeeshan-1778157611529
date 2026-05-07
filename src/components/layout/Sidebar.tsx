import { NavLink } from 'react-router-dom';
import { CATEGORIES } from '@/lib/data';
import styles from '@/components/layout/Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Categories</div>
        <nav className={styles.nav}>
          {CATEGORIES.map(cat => (
            <NavLink
              key={cat.id}
              to={`/category/${cat.id}`}
              className={({ isActive }) =>
                isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
              }
            >
              <span className={styles.navIcon}>{cat.icon}</span>
              <span className={styles.navLabel}>{cat.label}</span>
              <span className={styles.navCount}>{cat.count}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
