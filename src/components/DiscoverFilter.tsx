// src/components/DiscoverFilter.tsx

'use client';

import { Genre } from '@/lib/types';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

interface DiscoverFilterProps {
  genres: Genre[];
  currentGenre?: number;
  currentYear?: number;
  currentSort?: string;
}

export default function DiscoverFilter({ 
  genres, 
  currentGenre, 
  currentYear, 
  currentSort 
}: DiscoverFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [selectedGenre, setSelectedGenre] = useState(currentGenre?.toString() || '');
  const [selectedYear, setSelectedYear] = useState(currentYear?.toString() || '');
  const [selectedSort, setSelectedSort] = useState(currentSort || 'popularity.desc');

  const currentYearValue = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYearValue - i);

  const sortOptions = [
    { value: 'popularity.desc', label: 'Most Popular' },
    { value: 'vote_average.desc', label: 'Highest Rated' },
    { value: 'release_date.desc', label: 'Latest Release' },
    { value: 'revenue.desc', label: 'Highest Revenue' },
  ];

  const handleApplyFilters = () => {
    const params = new URLSearchParams();
    
    if (selectedGenre) params.set('genre', selectedGenre);
    if (selectedYear) params.set('year', selectedYear);
    params.set('sort', selectedSort);
    params.set('page', '1');

    router.push(`/discover?${params.toString()}`);
  };

  const handleReset = () => {
    setSelectedGenre('');
    setSelectedYear('');
    setSelectedSort('popularity.desc');
    router.push('/discover');
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Genre Filter */}
        <div>
          <label className="block text-sm font-semibold mb-2">Genre</label>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full bg-gray-700 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div>
          <label className="block text-sm font-semibold mb-2">Release Year</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-gray-700 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div>
          <label className="block text-sm font-semibold mb-2">Sort By</label>
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="w-full bg-gray-700 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handleApplyFilters}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors"
        >
          Apply Filters
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}