'use client'

import { useState } from 'react'

const VOTE_CATEGORIES = [
  { id: 'skip', label: 'Skip', color: 'from-gray-500 to-gray-600' },
  { id: 'timepass', label: 'Timepass', color: 'from-yellow-500 to-yellow-600' },
  { id: 'go', label: 'Go for it', color: 'from-green-500 to-green-600' },
  { id: 'perfection', label: 'Perfection', color: 'from-cyan-400 to-cyan-500' },
]

interface CinemeterProps {
  movieId: number
  initialVotes?: Record<string, number>
}

export default function Cinemeter({ movieId, initialVotes = {} }: CinemeterProps) {
  const [votes, setVotes] = useState({
    skip: initialVotes.skip || 0,
    timepass: initialVotes.timepass || 0,
    go: initialVotes.go || 0,
    perfection: initialVotes.perfection || 0,
  })
  const [selectedVote, setSelectedVote] = useState<string | null>(null)

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0)

  const handleVote = (category: string) => {
    setVotes((prev) => ({
      ...prev,
      [category]: prev[category as keyof typeof prev] + 1,
    }))
    setSelectedVote(category)
  }

  const getPercentage = (count: number) => {
    return totalVotes === 0 ? 0 : Math.round((count / totalVotes) * 100)
  }

  const overallScore = totalVotes === 0 ? 0 : Math.round((votes.go * 2 + votes.perfection * 3 + votes.timepass - votes.skip * 2) / (totalVotes * 3) * 100)

  return (
    <div className="glass-card p-8 rounded-2xl border border-cyan-400/20">
      <h3 className="text-2xl font-bold text-text-primary mb-8">Cinemeter</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left side - Gauge */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-48 h-48 rounded-full border-8 border-cyan-400/20 bg-gradient-to-br from-dark-card to-dark-accent flex items-center justify-center">
            {/* Gauge Arc Background */}
            <svg className="absolute w-full h-full" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(190, 100%, 50%)" />
                  <stop offset="100%" stopColor="hsl(300, 100%, 50%)" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="8"
                strokeDasharray={`${(565 * overallScore) / 100} 565`}
                transform="rotate(-90 100 100)"
                className="transition-all duration-500"
              />
            </svg>

            {/* Center Content */}
            <div className="text-center z-10">
              <div className="text-5xl font-bold glow-text">{overallScore}%</div>
              <div className="text-sm text-text-secondary mt-2">Overall Score</div>
              <div className="text-xs text-text-secondary mt-1">{totalVotes} votes</div>
            </div>
          </div>
        </div>

        {/* Right side - Vote Buttons and Breakdown */}
        <div className="flex flex-col justify-between">
          {/* Vote Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {VOTE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => handleVote(category.id)}
                className={`py-4 px-3 rounded-lg font-semibold transition-all duration-300 text-sm md:text-base border-2 ${
                  selectedVote === category.id
                    ? `bg-gradient-to-r ${category.color} border-white text-dark-bg shadow-lg`
                    : 'bg-dark-accent/30 border-white/10 text-text-primary hover:border-white/30'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Vote Breakdown */}
          <div className="space-y-3">
            {VOTE_CATEGORIES.map((category) => {
              const count = votes[category.id as keyof typeof votes]
              const percentage = getPercentage(count)
              return (
                <div key={category.id} className="flex items-center gap-3">
                  <div className="w-20 text-sm font-semibold text-text-secondary">{category.label}</div>
                  <div className="flex-1 bg-dark-accent rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${category.color} transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="w-12 text-right text-sm font-bold text-text-primary">{percentage}%</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
