// src/components/MovieCard.tsx

import Link from 'next/link';
import { Movie } from '@/lib/types';
import { getImageUrl } from '@/lib/tmdb';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer group h-full flex flex-col">
        <div className="relative aspect-[2/3] overflow-hidden flex-shrink-0">
          <img 
            src={getImageUrl(movie.poster_path || '', 'w500')}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
            <span className="text-yellow-400 text-sm">⭐</span>
            <span className="text-white text-sm font-semibold">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="text-white">
              <p className="text-xs opacity-80 mb-1">
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </p>
              <p className="text-sm line-clamp-3 opacity-90">
                {movie.overview}
              </p>
            </div>
          </div>
        </div>
        
        <div className="p-3 flex-1 flex flex-col">
          <h3 className="font-semibold text-sm line-clamp-2 text-white group-hover:text-blue-400 transition-colors flex-1">
            {movie.title}
          </h3>
          <p className="text-xs text-gray-400 mt-2">
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </p>
        </div>
      </div>
    </Link>
  );
}