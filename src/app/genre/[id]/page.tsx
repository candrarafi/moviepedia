// src/app/genre/[id]/page.tsx

import { discoverMoviesByGenre, getGenres } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import Pagination from '@/components/Pagination';
import { Movie, Genre } from '@/lib/types';

interface GenrePageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function GenrePage({ params, searchParams }: GenrePageProps) {
  const { id } = await params;
  const { page: pageParam } = await searchParams;
  
  const genreId = Number(id);
  const page = Number(pageParam) || 1;

  // Fetch genre list and movies
  const [genresData, moviesData] = await Promise.all([
    getGenres(),
    discoverMoviesByGenre(genreId, page)
  ]);

  const genres: Genre[] = genresData.genres;
  const currentGenre = genres.find((g) => g.id === genreId);
  const movies: Movie[] = moviesData.results;
  const totalPages = moviesData.total_pages;

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {currentGenre?.name || 'Genre'} Movies
          </h1>
          
          {/* Genre Chips */}
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <a
                key={genre.id}
                href={`/genre/${genre.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  genre.id === genreId
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {genre.name}
              </a>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            baseUrl={`/genre/${genreId}`}
          />
        )}
      </div>
    </main>
  );
}