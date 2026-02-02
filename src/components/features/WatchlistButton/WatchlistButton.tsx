'use client';

import { useWatchlist } from '@/context/WatchlistContext';
import { Movie } from '@/types/movie';
import styles from './WatchlistButton.module.css';

interface WatchlistButtonProps {
  movie: Movie;
}

export default function WatchlistButton({ movie }: WatchlistButtonProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const isSaved = isInWatchlist(movie.id);

  const handleClick = () => {
    if (isSaved) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <button 
      onClick={handleClick}
      className={`${styles.button} ${isSaved ? styles.active : ''}`}
    >
      {isSaved ? '✓ Salvo' : '+ Minha Lista'}
    </button>
  );
}