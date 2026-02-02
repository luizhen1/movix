import Image from 'next/image';
import { tmdbService } from '@/services/api';
import styles from './page.module.css';
import WatchlistButton from '@/components/features/WatchlistButton/WatchlistButton';
import PlayButton from '@/components/features/PlayButton/PlayButton';

interface MovieDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function MovieDetails(props: MovieDetailsProps) {
  const params = await props.params;
  const id = params.id;

  let movie;
  try {
    movie = await tmdbService.getMovieDetails(id);
  } catch (error) {
    return <div className={styles.container}>Filme não encontrado.</div>;
  }

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className={styles.container}>
      {movie.backdrop_path && (
        <div className={styles.backdrop}>
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            className={styles.backdropImage}
            priority
          />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.posterWrapper}>
          <Image
            src={movie.poster_path ? posterUrl : '/placeholder.jpg'}
            alt={movie.title}
            width={300}
            height={450}
            className={styles.poster}
          />
        </div>

        <div className={styles.data}>
          <div>
            <h1 className={styles.title}>{movie.title}</h1>
            {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '15px', 
            marginTop: '1.5rem', 
            marginBottom: '1.5rem', 
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <PlayButton movieId={movie.id} />
            <WatchlistButton movie={movie} />
          </div>

          <div className={styles.genres}>
            {movie.genres?.map((genre: any) => (
              <span key={genre.id} className={styles.genreTag}>
                {genre.name}
              </span>
            ))}
          </div>

          <div className={styles.overview}>
            <h3>Sinopse</h3>
            <p>{movie.overview || "Sinopse não disponível."}</p>
          </div>

          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <h4>Avaliação</h4>
              <p>★ {movie.vote_average?.toFixed(1)}</p>
            </div>
            <div className={styles.infoItem}>
              <h4>Lançamento</h4>
              <p>{movie.release_date ? new Date(movie.release_date).toLocaleDateString('pt-BR') : 'N/A'}</p>
            </div>
            <div className={styles.infoItem}>
              <h4>Duração</h4>
              <p>{movie.runtime} min</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}