'use client'

import { Flame, Heart } from 'lucide-react'

interface RankedMovie {
  rank: number
  title: string
  interested: number
}

interface RankingPanelProps {
  title: string
  movies: RankedMovie[]
}

export default function RankingPanel({ title, movies }: RankingPanelProps) {
  return (
    <div className="sticky top-24 glass-card p-6 rounded-xl border border-cyan-400/20 shadow-xl">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="w-6 h-6 text-orange-500" />
        <h3 className="text-2xl font-bold text-text-primary">{title}</h3>
      </div>

      <div className="space-y-4">
        {movies.map((movie) => (
          <div
            key={movie.rank}
            className="flex items-center gap-4 p-4 rounded-lg bg-dark-accent/30 hover:bg-dark-accent/60 transition-all duration-300 cursor-pointer group"
          >
            {/* Rank Number */}
            <div className="min-w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/30 to-magenta-400/30 flex items-center justify-center">
              <span className="text-xl font-bold text-cyan-400">{movie.rank}</span>
            </div>

            {/* Movie Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-text-primary line-clamp-1 group-hover:text-cyan-400 transition-colors">
                {movie.title}
              </h4>
              <div className="flex items-center gap-1 text-sm text-orange-500 mt-1">
                <Heart className="w-3 h-3 fill-current" />
                <span className="font-semibold">{(movie.interested / 1000).toFixed(1)}K</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
