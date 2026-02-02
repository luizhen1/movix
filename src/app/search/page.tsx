import { tmdbService } from '@/services/api';
import MovieCard from '@/components/features/MovieCard/MovieCard';
import { Movie } from '@/types/movie';
import styles from './page.module.css';

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage(props: SearchPageProps) {
  const searchParams = await props.searchParams;
  const query = searchParams.q || '';
  
  if (!query) {
    return <div className={styles.container}>Digite algo para buscar...</div>;
  }

  const data = await tmdbService.searchMovies(query);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>
          Resultados para: <span className={styles.queryHighlight}>"{query}"</span>
        </h1>
      </div>

      {data && data.results && data.results.length > 0 ? (
        <div className={styles.grid}>
          {data.results.map((movie: Movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className={styles.noResults}>
          <p>Nenhum filme encontrado para "{query}".</p>
        </div>
      )}
    </div>
  );
}