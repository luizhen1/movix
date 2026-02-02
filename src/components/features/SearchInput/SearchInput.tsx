'use client';

import { useState, FormEvent, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './SearchInput.module.css';

export default function SearchInput() {
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setMobileOpen(false);
    }
  };

  const toggleMobileSearch = () => {
    setMobileOpen(!mobileOpen);
    if (!mobileOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSearch} className={`${styles.form} ${mobileOpen ? styles.open : ''}`}>

        <div className={styles.icon} onClick={toggleMobileSearch}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Títulos, gente e gêneros"
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => !query && setMobileOpen(false)} 
        />
      </form>
    </div>
  );
}