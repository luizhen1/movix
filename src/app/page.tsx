import { tmdbService } from '@/services/api';
import Hero from '@/components/features/Hero/Hero';
import MovieRow from '@/components/features/MovieRow/MovieRow';
import styles from './page.module.css';

export default async function Home() {
  const [
    trending,
    topRated,
    action,
    comedy,
    horror,
    romance,
    documentaries
  ] = await Promise.all([
    tmdbService.getTrendingMovies(),
    tmdbService.getTopRatedMovies(),
    tmdbService.getActionMovies(),
    tmdbService.getComedyMovies(),
    tmdbService.getHorrorMovies(),
    tmdbService.getRomanceMovies(),
    tmdbService.getDocumentaries(),
  ]);

  const randomHeroIndex = Math.floor(Math.random() * trending.results.length);
  const heroMovie = trending.results[randomHeroIndex];

  return (
    <div className={styles.main}>
      <Hero movie={heroMovie} />
      <div className={styles.listsContainer}>
        <MovieRow title="Em Alta 🔥" movies={trending.results} />
        <MovieRow title="Aclamados pela Crítica ⭐" movies={topRated.results} />
        <MovieRow title="Ação e Aventura 💥" movies={action.results} />
        <MovieRow title="Comédias 😂" movies={comedy.results} />
        <MovieRow title="Terror 👻" movies={horror.results} />
        <MovieRow title="Romance ❤️" movies={romance.results} />
        <MovieRow title="Documentários 🎥" movies={documentaries.results} />
      </div>
    </div>
  );
}