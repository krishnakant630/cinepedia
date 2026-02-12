'use client'

import { Heart, Sparkles, TrendingUp } from 'lucide-react'
import MovieCard from './MovieCard'

interface Movie {
  id: number
  title: string
  poster: string
  status: string
  year?: number
  interested?: number
}

interface MovieSectionProps {
  title: string
  icon?: React.ReactNode
  movies: Movie[]
  showViewAll?: boolean
}

export default function MovieSection({ title, icon, movies, showViewAll = true }: MovieSectionProps) {
  return (
    <section className="py-8 md:py-12 relative">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 md:mb-8">
        <div className="flex items-center gap-2 md:gap-3 mb-2">
          <div className="w-6 h-6 md:w-8 md:h-8">{icon}</div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary">{title}</h2>
        </div>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-magenta-500 rounded-full" />
      </div>

      {/* Movies Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 lg:gap-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              poster={movie.poster}
              status={movie.status}
              year={movie.year}
              interested={movie.interested}
            />
          ))}
        </div>

        {showViewAll && (
          <div className="mt-6 md:mt-8 text-center">
            <button className="px-6 md:px-8 py-2 md:py-3 rounded-lg border border-cyan-400/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 text-sm md:text-base">
              View All
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
