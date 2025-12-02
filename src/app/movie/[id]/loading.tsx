// src/app/movie/[id]/loading.tsx

export default function MovieLoading() {
  return (
    <main className="min-h-screen bg-gray-950">
      {/* Hero Skeleton */}
      <div className="relative h-[60vh] md:h-[70vh] bg-gray-800 animate-pulse" />
      
      <div className="relative -mt-32 md:-mt-48 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* Poster Skeleton */}
            <div className="flex-shrink-0">
              <div className="w-64 md:w-80 h-96 md:h-[480px] bg-gray-800 rounded-lg animate-pulse" />
            </div>

            {/* Info Skeleton */}
            <div className="flex-1 space-y-4">
              <div className="h-12 bg-gray-800 rounded animate-pulse w-3/4" />
              <div className="h-6 bg-gray-800 rounded animate-pulse w-1/2" />
              <div className="h-4 bg-gray-800 rounded animate-pulse w-full" />
              <div className="h-4 bg-gray-800 rounded animate-pulse w-full" />
              <div className="h-4 bg-gray-800 rounded animate-pulse w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}