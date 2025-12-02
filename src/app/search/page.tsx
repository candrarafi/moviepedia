// src/app/search/page.tsx

import { searchMovies } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import { Movie } from '@/lib/types';

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageParam } = await searchParams;
  
  const query = q || '';
  const page = Number(pageParam) || 1;

  let movies: Movie[] = [];
  let totalPages = 0;
  let totalResults = 0;

  if (query) {
    const data = await searchMovies(query, page);
    movies = data.results;
    totalPages = data.total_pages;
    totalResults = data.total_results;
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Search Results
          </h1>
          {query && (
            <p className="text-gray-400">
              {totalResults > 0 
                ? `Found ${totalResults} results for "${query}"`
                : `No results found for "${query}"`
              }
            </p>
          )}
        </div>

        {/* Results */}
        {!query ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">Enter a search query to find movies</p>
          </div>
        ) : movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {page > 1 && (
                  <a
                    href={`/search?q=${query}&page=${page - 1}`}
                    className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition-colors"
                  >
                    Previous
                  </a>
                )}
                
                <span className="px-4 py-2 bg-blue-600 rounded">
                  Page {page} of {totalPages}
                </span>

                {page < totalPages && (
                  <a
                    href={`/search?q=${query}&page=${page + 1}`}
                    className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition-colors"
                  >
                    Next
                  </a>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No movies found. Try a different search term.</p>
          </div>
        )}
      </div>
    </main>
  );
}