import { useState, useMemo } from 'react';
import { CATEGORIES, COMPONENTS } from '@/lib/data';
import ComponentCard from '@/components/ui/ComponentCard';
import styles from '@/pages/HomePage.module.css';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return COMPONENTS;
    return COMPONENTS.filter(c => c.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Button Component Showcase</h1>
        <p className={styles.heroSub}>
          A curated collection of beautifully crafted button components — copy, customize, and ship.
        </p>
      </div>

      <div className={styles.filterRow}>
        <button
          className={activeCategory === 'all' ? `${styles.filterBtn} ${styles.filterBtnActive}` : styles.filterBtn}
          onClick={() => setActiveCategory('all')}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={activeCategory === cat.id ? `${styles.filterBtn} ${styles.filterBtnActive}` : styles.filterBtn}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map(component => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </div>
    </div>
  );
}
