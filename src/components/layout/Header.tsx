import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Layers, X } from 'lucide-react';
import { searchComponents } from '@/lib/data';
import type { ButtonComponent } from '@/types';
import styles from '@/components/layout/Header.module.css';

export default function Header() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ButtonComponent[]>([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 1) {
      setResults(searchComponents(val));
      setOpen(true);
    } else {
      setResults([]);
      setOpen(false);
    }
  }

  function handleSelect(id: string) {
    setQuery('');
    setResults([]);
    setOpen(false);
    navigate(`/component/${id}`);
  }

  function clearSearch() {
    setQuery('');
    setResults([]);
    setOpen(false);
  }

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        <span className={styles.brandIcon}><Layers size={22} /></span>
        <span className={styles.brandName}>ButtonCraft</span>
        <span className={styles.brandSub}>Design Portfolio</span>
      </Link>

      <div className={styles.searchWrap}>
        <div className={styles.searchBox}>
          <Search size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search buttons..."
            value={query}
            onChange={handleSearch}
            aria-label="Search components"
          />
          {query && (
            <button className={styles.clearBtn} onClick={clearSearch} aria-label="Clear search">
              <X size={14} />
            </button>
          )}
        </div>
        {open && results.length > 0 && (
          <div className={styles.dropdown}>
            {results.map(r => (
              <button
                key={r.id}
                className={styles.dropdownItem}
                onClick={() => handleSelect(r.id)}
              >
                <span className={styles.dropdownName}>{r.name}</span>
                <span className={styles.dropdownTags}>{r.tags.slice(0, 2).join(', ')}</span>
              </button>
            ))}
          </div>
        )}
        {open && results.length === 0 && query.trim().length > 1 && (
          <div className={styles.dropdown}>
            <div className={styles.noResults}>No results for "{query}"</div>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubLink}
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
