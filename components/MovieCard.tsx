'use client'

import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { PlayCircle } from 'lucide-react'

interface MovieCardProps {
  id: number
  title: string
  poster: string
  status: string
  year?: number
  interested?: number
}

export default function MovieCard({ id, title, poster, status, year, interested }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/movie/${id}`}>
      <div
        className="group cursor-pointer transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Card Container */}
        <div className={`relative overflow-hidden rounded-xl neon-border transition-all duration-300 ${isHovered ? 'scale-110 z-10' : 'scale-100'}`}>
          {/* Image */}
          <div className="relative w-full aspect-[2/3] overflow-hidden bg-dark-accent">
            <Image
              src={poster}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-125"
              onError={(e) => {
                const img = e.target as HTMLImageElement
                img.src = 'https://images.unsplash.com/photo-1489599849228-ed4ed1450911?w=400&h=600&fit=crop'
              }}
            />

            {/* Overlay on hover */}
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent flex items-center justify-center">
                <PlayCircle className="w-16 h-16 text-cyan-400 drop-shadow-lg" />
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-3 right-3 px-2 py-1 bg-dark-bg/80 backdrop-blur-sm rounded text-xs font-semibold text-cyan-400 border border-cyan-400/30">
              {status}
            </div>

            {/* Interested Count Badge */}
            {interested && (
              <div className="absolute bottom-3 left-3 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-xs font-bold text-white shadow-lg">
                ❤️ {(interested / 1000).toFixed(1)}K
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="p-2 sm:p-4 bg-gradient-to-b from-dark-card to-dark-bg/50 backdrop-blur-sm">
            <h3 className="font-semibold text-xs sm:text-sm text-text-primary line-clamp-2 mb-1 sm:mb-2">{title}</h3>
            <div className="flex items-center justify-between text-xs text-text-secondary gap-2">
              {year && <span>{year}</span>}
              {interested && <span className="truncate">💬 {(interested / 1000).toFixed(1)}K</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
