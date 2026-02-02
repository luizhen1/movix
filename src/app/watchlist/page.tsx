'use client';

import { useWatchlist } from '@/context/WatchlistContext';
import MovieCard from '@/components/features/MovieCard/MovieCard';
import styles from './page.module.css';
import Link from 'next/link';

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Minha Lista</h1>
      
      {watchlist.length > 0 ? (
        <div className={styles.grid}>
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Sua lista está vazia 😢</h2>
          <p>Que tal explorar alguns títulos?</p>
          <Link href="/" style={{ marginTop: '20px', textDecoration: 'underline' }}>
            Voltar para o Início
          </Link>
        </div>
      )}
    </div>
  );
}