// src/app/genres/page.tsx

import { getGenres } from '@/lib/tmdb';
import { Genre } from '@/lib/types';
import Link from 'next/link';

export default async function GenresPage() {
  const data = await getGenres();
  const genres: Genre[] = data.genres;

  const genreColors = [
    'from-red-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-teal-500',
    'from-yellow-500 to-orange-500',
    'from-purple-500 to-indigo-500',
    'from-pink-500 to-rose-500',
  ];

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse by Genre</h1>
          <p className="text-gray-400">Explore movies across different genres</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {genres.map((genre, index) => (
            <Link
              key={genre.id}
              href={`/genre/${genre.id}`}
              className="group relative overflow-hidden rounded-lg aspect-video"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${genreColors[index % genreColors.length]} opacity-80 group-hover:opacity-100 transition-opacity`} />
              
              <div className="relative h-full flex items-center justify-center p-6">
                <h2 className="text-xl md:text-2xl font-bold text-white text-center group-hover:scale-110 transition-transform">
                  {genre.name}
                </h2>
              </div>
              
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}