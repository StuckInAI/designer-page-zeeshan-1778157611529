import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useClipboard } from '@/hooks/useClipboard';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import styles from '@/components/ui/CodeBlock.module.css';

type CodeBlockProps = {
  jsx: string;
  css: string;
};

export default function CodeBlock({ jsx, css }: CodeBlockProps) {
  const [tab, setTab] = useState<'jsx' | 'css'>('jsx');
  const { copied, copy } = useClipboard();

  const code = tab === 'jsx' ? jsx : css;

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        <button
          className={tab === 'jsx' ? `${styles.tab} ${styles.active}` : styles.tab}
          onClick={() => setTab('jsx')}
        >
          JSX
        </button>
        <button
          className={tab === 'css' ? `${styles.tab} ${styles.active}` : styles.tab}
          onClick={() => setTab('css')}
        >
          CSS
        </button>
        <div className={styles.tabSpacer} />
        <button
          className={styles.copyBtn}
          onClick={() => copy(code)}
          aria-label="Copy code"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className={styles.code}>
        <SyntaxHighlighter
          language={tab === 'jsx' ? 'jsx' : 'css'}
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: '1.25rem',
            background: 'transparent',
            fontSize: '0.8125rem',
            lineHeight: '1.7',
            fontFamily: 'var(--font-mono)',
          }}
          showLineNumbers
          lineNumberStyle={{ color: '#4a4a60', userSelect: 'none', minWidth: '2.5em' }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
