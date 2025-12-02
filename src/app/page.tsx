// src/app/page.tsx

import { getTrendingMovies, getPopularMovies, getUpcomingMovies } from '@/lib/tmdb';
import { Movie } from '@/lib/types';
import MovieCard from '@/components/MovieCard';

export default async function Home() {
  // Fetch data secara parallel
  const [trendingData, popularData, upcomingData] = await Promise.all([
    getTrendingMovies('day'),
    getPopularMovies(),
    getUpcomingMovies()
  ]);

  const trendingMovies: Movie[] = trendingData.results.slice(0, 6);
  const popularMovies: Movie[] = popularData.results.slice(0, 12);
  const upcomingMovies: Movie[] = upcomingData.results.slice(0, 12);

  return (
    <main className="min-h-screen bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${trendingMovies[0]?.backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-end">
          <div className="max-w-2xl pb-24">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              {trendingMovies[0]?.title}
            </h1>
            <p className="text-gray-300 text-lg mb-6 line-clamp-3">
              {trendingMovies[0]?.overview}
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-white">
                <span className="text-yellow-400 text-xl">⭐</span>
                <span className="text-2xl font-bold">
                  {trendingMovies[0]?.vote_average.toFixed(1)}
                </span>
              </span>
              <a 
                href={`/movie/${trendingMovies[0]?.id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                View Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Today */}
      <section className="max-w-7xl mx-auto py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white">Trending Today</h2>
          </div>
          <a 
            href="/discover?sort=popularity.desc" 
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
          >
            <span className="text-sm font-medium">View More</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white">Popular Movies</h2>
          </div>
          <a 
            href="/discover?sort=vote_average.desc" 
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
          >
            <span className="text-sm font-medium">View More</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Upcoming Movies */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white">Coming Soon</h2>
          </div>
          <a 
            href="/discover?sort=release_date.desc" 
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
          >
            <span className="text-sm font-medium">View More</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {upcomingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
}