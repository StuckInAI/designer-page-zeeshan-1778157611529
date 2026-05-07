import { useParams, Link } from 'react-router-dom';
import { getComponentById, getCategoryById } from '@/lib/data';
import ButtonDemo from '@/components/ui/ButtonDemo';
import CodeBlock from '@/components/ui/CodeBlock';
import CommentSection from '@/components/ui/CommentSection';
import styles from '@/pages/ComponentPage.module.css';

export default function ComponentPage() {
  const { componentId } = useParams<{ componentId: string }>();
  const component = getComponentById(componentId ?? '');
  const category = component ? getCategoryById(component.categoryId) : undefined;

  if (!component) {
    return (
      <div className={styles.notFound}>
        <h2>Component not found</h2>
        <Link to="/">Go home</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/" className={styles.breadLink}>Home</Link>
        <span className={styles.breadSep}>/</span>
        {category && (
          <>
            <Link to={`/category/${category.id}`} className={styles.breadLink}>{category.label}</Link>
            <span className={styles.breadSep}>/</span>
          </>
        )}
        <span className={styles.breadCurrent}>{component.name}</span>
      </div>

      <div className={styles.header}>
        <h1 className={styles.title}>{component.name}</h1>
        <p className={styles.description}>{component.description}</p>
        <div className={styles.tags}>
          {component.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Preview</h2>
        <ButtonDemo componentId={component.id} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Code</h2>
        <CodeBlock jsx={component.jsxCode} css={component.cssCode} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Discussion</h2>
        <CommentSection componentId={component.id} />
      </section>
    </div>
  );
}
