// src/app/movie/[id]/page.tsx

import { getMovieDetails, getImageUrl } from '@/lib/tmdb';
import { MovieDetails } from '@/lib/types';
import MovieCard from '@/components/MovieCard';
import CastCard from '@/components/CastCard';
import Link from 'next/link';
import { Metadata } from 'next';

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  const movie: MovieDetails = await getMovieDetails(Number(id));
  
  return {
    title: `${movie.title} (${movie.release_date?.split('-')[0]}) - MoviePedia`,
    description: movie.overview,
    openGraph: {
      title: movie.title,
      description: movie.overview,
      images: [getImageUrl(movie.poster_path || '', 'w500')],
    },
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie: MovieDetails = await getMovieDetails(Number(id));
  
  // Get trailer
  const trailer = movie.videos?.results.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  // Get director
  const director = movie.credits?.crew.find((person) => person.job === 'Director');

  return (
    <main className="min-h-screen bg-gray-950">
      
      {/* Backdrop Hero */}
      <div className="relative h-screen">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${getImageUrl(movie.backdrop_path || '', 'original')})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative h-full flex items-end pb-12">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="flex flex-col md:flex-row gap-8 items-end pb-24">
              
              {/* Poster */}
              <div className="flex-shrink-0">
                <img 
                  src={getImageUrl(movie.poster_path || '', 'w500')}
                  alt={movie.title}
                  className="w-48 md:w-64 rounded-lg shadow-2xl"
                />
              </div>

              {/* Info */}
              <div className="flex-1 text-white pb-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-2">{movie.title}</h1>
                
                {movie.tagline && (
                  <p className="text-gray-300 text-lg italic mb-4">"{movie.tagline}"</p>
                )}

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-1 rounded-full">
                    <span className="text-yellow-400 text-xl">⭐</span>
                    <span className="font-bold text-xl">{movie.vote_average.toFixed(1)}</span>
                    <span className="text-gray-400 text-sm">({movie.vote_count} votes)</span>
                  </div>
                  
                  <span className="text-gray-300">{movie.release_date?.split('-')[0]}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">{movie.runtime} min</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">{movie.status}</span>
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genres.map((genre) => (
                    <Link 
                      key={genre.id}
                      href={`/genre/${genre.id}`}
                      className="bg-gray-800/80 hover:bg-gray-700 px-4 py-1 rounded-full text-sm transition-colors backdrop-blur-sm"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>

                {/* Trailer Button */}
                {trailer && (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    ▶️ Watch Trailer
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Sections */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Overview */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Overview</h2>
          <p className="text-gray-300 text-lg leading-relaxed">{movie.overview}</p>
          
          {/* Director */}
          {director && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-2">Director</h3>
              <p className="text-gray-300">{director.name}</p>
            </div>
          )}
        </section>

          {/* Cast */}
          {movie.credits && movie.credits.cast.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {movie.credits.cast.slice(0, 12).map((actor) => (
                  <CastCard key={actor.id} actor={actor} />
                ))}
              </div>
            </section>
          )}

          {/* Similar Movies */}
          {movie.similar && movie.similar.results.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">Similar Movies</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {movie.similar.results.slice(0, 6).map((similarMovie) => (
                  <MovieCard key={similarMovie.id} movie={similarMovie} />
                ))}
              </div>
            </section>
          )}
        </div>
    </main>
  );
}