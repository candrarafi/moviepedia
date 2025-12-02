// src/app/discover/page.tsx

import { discoverMovies, getGenres } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import Pagination from '@/components/Pagination';
import { Movie, Genre } from '@/lib/types';
import DiscoverFilter from '@/components/DiscoverFilter';

interface DiscoverPageProps {
  searchParams: Promise<{
    genre?: string;
    year?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const params = await searchParams;
  
  const genre = params.genre ? Number(params.genre) : undefined;
  const year = params.year ? Number(params.year) : undefined;
  const sortBy = params.sort || 'popularity.desc';
  const page = Number(params.page) || 1;

  // Fetch genres and movies
  const [genresData, moviesData] = await Promise.all([
    getGenres(),
    discoverMovies({ genre, year, sortBy, page })
  ]);

  const genres: Genre[] = genresData.genres;
  const movies: Movie[] = moviesData.results;
  const totalPages = moviesData.total_pages;

  // Build base URL for pagination
  const buildBaseUrl = () => {
    const params = new URLSearchParams();
    if (genre) params.set('genre', genre.toString());
    if (year) params.set('year', year.toString());
    params.set('sort', sortBy);
    return `/discover?${params.toString()}`;
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Discover Movies</h1>

        {/* Filters */}
        <DiscoverFilter 
          genres={genres}
          currentGenre={genre}
          currentYear={year}
          currentSort={sortBy}
        />

        {/* Results */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            baseUrl={buildBaseUrl()}
          />
        )}
      </div>
    </main>
  );
}