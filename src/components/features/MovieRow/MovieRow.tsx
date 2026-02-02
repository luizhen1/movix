'use client';

import { useState, useRef } from 'react';
import { Movie } from '@/types/movie';
import MovieCard from '../MovieCard/MovieCard';
import styles from './MovieRow.module.css';

const IconLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
);
const IconRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
);

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const [scrollX, setScrollX] = useState(0);
  
  const handleLeftArrow = () => {
    let x = scrollX + Math.round(window.innerWidth / 2);
    if (x > 0) {
      x = 0;
    }
    setScrollX(x);
  };

  const handleRightArrow = () => {
    let x = scrollX - Math.round(window.innerWidth / 2);
    let listW = movies.length * 180;
    
    if ((window.innerWidth - listW) > x) {
      x = (window.innerWidth - listW) - 60;
    }
    setScrollX(x);
  };

  return (
    <div className={styles.row}>
      <h2 className={styles.title}>{title}</h2>

      {scrollX !== 0 && (
        <button className={styles.arrowLeft} onClick={handleLeftArrow}>
          <IconLeft />
        </button>
      )}
      
      <button className={styles.arrowRight} onClick={handleRightArrow}>
        <IconRight />
      </button>

      <div className={styles.listArea}>
        <div 
          className={styles.list}
          style={{
            marginLeft: scrollX,
            width: movies.length * 180
          }}
        >
          {movies.length > 0 && movies.map((movie) => (
            <div key={movie.id} className={styles.cardWrapper}>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}