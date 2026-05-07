import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ButtonDemo from '@/components/ui/ButtonDemo';
import type { ButtonComponent } from '@/types';
import styles from '@/components/ui/ComponentCard.module.css';

type ComponentCardProps = {
  component: ButtonComponent;
};

export default function ComponentCard({ component }: ComponentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.demoArea}>
        <ButtonDemo componentId={component.id} />
      </div>
      <div className={styles.info}>
        <div className={styles.topRow}>
          <h3 className={styles.name}>{component.name}</h3>
          <Link to={`/component/${component.id}`} className={styles.detailLink}>
            Details <ArrowRight size={14} />
          </Link>
        </div>
        <p className={styles.description}>{component.description}</p>
        <div className={styles.tags}>
          {component.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
