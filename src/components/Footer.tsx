// src/components/Footer.tsx

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center space-x-2 mb-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600 rounded-lg blur"></div>
                <div className="relative bg-gradient-to-br from-blue-500 to-blue-700 p-2 rounded-lg">
                  <svg 
                    className="w-5 h-5 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" 
                    />
                  </svg>
                </div>
              </div>
              <span className="text-lg font-bold text-white">
                Movie<span className="text-blue-500">Pedia</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md">
              Discover and explore movies from around the world
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">
              Home
            </Link>
            <Link href="/discover" className="text-gray-400 hover:text-white text-sm transition-colors">
              Discover
            </Link>
            <Link href="/genres" className="text-gray-400 hover:text-white text-sm transition-colors">
              Genres
            </Link>
          </div>

          {/* TMDB Attribution */}
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-xs mb-1">Data provided by</p>
            <a 
              href="https://www.themoviedb.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors inline-flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              TMDB
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-gray-500 text-xs">
            © {currentYear} MoviePedia. All rights reserved. This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}