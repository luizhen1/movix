import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';
import styles from './Hero.module.css';

interface HeroProps {
  movie: Movie;
}

export default function Hero({ movie }: HeroProps) {
  if (!movie) return null;

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <header className={styles.hero}>
      <div className={styles.backdropWrapper}>
        <Image 
          src={backdropUrl}
          alt={movie.title}
          fill
          priority
          className={styles.backdropImage}
          sizes="100vw"
        />
      </div>
      <div className={styles.gradientBottom} />
      <div className={styles.content}>
        <h1 className={styles.title}>{movie.title}</h1>
        <p className={styles.description}>{movie.overview}</p>
        
        <div className={styles.buttons}>
          <Link href={`/movie/${movie.id}`}>
            <button className={styles.playButton}>▶ Assistir</button>
          </Link>
          <Link href={`/movie/${movie.id}`}>
            <button className={styles.infoButton}>ℹ Mais Informações</button>
          </Link>
        </div>
      </div>
    </header>
  );
}