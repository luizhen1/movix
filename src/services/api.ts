const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;

async function fetchTMDB(endpoint: string, params: Record<string, string> = {}) {
  const queryParams = new URLSearchParams({
    api_key: API_KEY || '',
    language: 'pt-BR',
    ...params,
  });

  const url = `${BASE_URL}${endpoint}?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

export const tmdbService = {
  getTrendingMovies: async () => {
    return fetchTMDB('/trending/movie/week');
  },
  getPopularMovies: async () => {
    return fetchTMDB('/movie/popular');
  },
  getTopRatedMovies: async () => {
    return fetchTMDB('/movie/top_rated');
  },
  
  getActionMovies: async () => fetchTMDB('/discover/movie', { with_genres: '28' }),
  getComedyMovies: async () => fetchTMDB('/discover/movie', { with_genres: '35' }),
  getHorrorMovies: async () => fetchTMDB('/discover/movie', { with_genres: '27' }),
  getRomanceMovies: async () => fetchTMDB('/discover/movie', { with_genres: '10749' }),
  getDocumentaries: async () => fetchTMDB('/discover/movie', { with_genres: '99' }),
  
  getMovieDetails: async (id: string) => {
    return fetchTMDB(`/movie/${id}`);
  },

  searchMovies: async (query: string) => {
    return fetchTMDB('/search/movie', { query });
  },

  getMovieVideos: async (id: string | number) => {
    return fetchTMDB(`/movie/${id}/videos`);
  }
};