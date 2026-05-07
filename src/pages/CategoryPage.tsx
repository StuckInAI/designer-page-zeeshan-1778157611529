import { useParams, Link } from 'react-router-dom';
import { getCategoryById, getComponentsByCategory } from '@/lib/data';
import ComponentCard from '@/components/ui/ComponentCard';
import styles from '@/pages/CategoryPage.module.css';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getCategoryById(categoryId ?? '');
  const components = getComponentsByCategory(categoryId ?? '');

  if (!category) {
    return (
      <div className={styles.notFound}>
        <h2>Category not found</h2>
        <Link to="/">Go home</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <span className={styles.pageIcon}>{category.icon}</span>
        <div>
          <h1 className={styles.pageTitle}>{category.label} Buttons</h1>
          <p className={styles.pageDesc}>{category.description}</p>
        </div>
      </div>
      <div className={styles.grid}>
        {components.map(component => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </div>
    </div>
  );
}
