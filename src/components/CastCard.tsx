// src/components/CastCard.tsx

'use client';

import { Cast } from '@/lib/types';
import { getImageUrl } from '@/lib/tmdb';
import { useState } from 'react';

interface CastCardProps {
  actor: Cast;
}

export default function CastCard({ actor }: CastCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden">
      <img 
        src={imageError ? 'https://via.placeholder.com/185x278?text=No+Image' : getImageUrl(actor.profile_path || '', 'w185')}
        alt={actor.name}
        className="w-full aspect-[2/3] object-cover"
        onError={() => setImageError(true)}
      />
      <div className="p-3">
        <p className="text-white font-semibold text-sm line-clamp-1">{actor.name}</p>
        <p className="text-gray-400 text-xs line-clamp-1">{actor.character}</p>
      </div>
    </div>
  );
}