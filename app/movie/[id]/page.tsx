'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Heart, Plus, Clock, Globe, Volume2, Play } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Cinemeter from '@/components/Cinemeter'
import ReviewSection from '@/components/ReviewSection'

export default function MovieDetailPage() {
  const params = useParams()
  const movieId = parseInt(params.id as string)

  // Mock detailed movie data
  const movie = {
    id: movieId,
    title: 'Eddie the Eagle',
    year: 2016,
    duration: '106 min',
    genre: ['Drama', 'Sports', 'Biography'],
    director: 'Dexter Fletcher',
    country: 'UK / USA',
    language: 'English',
    ageRating: 'PG',
    poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&h=900&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&fit=crop',
    overview:
      'Eddie Edwards is an unlikely hero. With a price on his head and a need for speed, he makes an extraordinary and dangerous decision: to become a ski-jumper. Inspired by the true story, Eddie transforms himself into an athlete, risking his life and limb to achieve his Olympic dreams. With his underdog spirit, he learns to overcome his fears and proves that with determination, anyone can reach the top.',
    cast: [
      { name: 'Taron Egerton', role: 'Eddie Edwards', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=taron' },
      { name: 'Hugh Jackman', role: 'Bronson Peary', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hugh' },
      { name: 'Christopher Walken', role: 'Warren Sharp', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chris' },
    ],
    crew: [
      { name: 'Dexter Fletcher', role: 'Director' },
      { name: 'Simon Farnaby', role: 'Writer' },
      { name: 'Matthew Vaughn', role: 'Producer' },
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-dark-bg to-background">
      <Navbar />

      {/* Backdrop */}
      <div className="relative h-96 md:h-96 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(10, 10, 20, 0.3), rgba(10, 10, 20, 0.9)), url("${movie.backdrop}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Back Button */}
        <Link href="/" className="absolute top-6 left-4 md:left-8 z-10">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-bg/80 backdrop-blur hover:bg-dark-bg transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
        </Link>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-5">
          <button className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-magenta-500 flex items-center justify-center hover:scale-110 transition-transform group shadow-xl">
            <Play className="w-8 h-8 text-dark-bg fill-current ml-1" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative -mt-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Left - Poster & Actions */}
            <div className="md:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Poster */}
                <div className="relative rounded-xl overflow-hidden neon-border shadow-2xl">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    width={300}
                    height={450}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      img.src = 'https://images.unsplash.com/photo-1489599849228-ed4ed1450911?w=600&h=900&fit=crop'
                    }}
                  />
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button className="w-full gradient-btn text-dark-bg flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5" />
                    Mark as Watched
                  </button>
                  <button className="w-full px-6 py-2 rounded-lg font-semibold border border-cyan-400/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add to Collection
                  </button>
                </div>
              </div>
            </div>

            {/* Right - Details */}
            <div className="md:col-span-3 space-y-8">
              {/* Title & Meta */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">{movie.title}</h1>

                {/* Meta Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <div className="text-sm text-text-secondary mb-1">Year</div>
                    <div className="font-semibold text-text-primary">{movie.year}</div>
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary mb-1">Duration</div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold text-text-primary">{movie.duration}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary mb-1">Language</div>
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold text-text-primary">{movie.language}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary mb-1">Age Rating</div>
                    <div className="px-3 py-1 bg-dark-accent rounded font-semibold text-text-primary inline-block">{movie.ageRating}</div>
                  </div>
                </div>

                {/* Genres */}
                <div className="flex gap-2 flex-wrap mb-6">
                  {movie.genre.map((g) => (
                    <span key={g} className="px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-sm font-medium text-cyan-400">
                      {g}
                    </span>
                  ))}
                </div>

                {/* Crew */}
                <div className="grid grid-cols-3 gap-4">
                  {movie.crew.map((c) => (
                    <div key={c.name}>
                      <div className="text-xs text-text-secondary mb-1">{c.role}</div>
                      <div className="font-semibold text-text-primary text-sm">{c.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overview */}
              <div className="glass-card p-6 rounded-xl border border-white/10">
                <h3 className="text-xl font-bold text-text-primary mb-4">Overview</h3>
                <p className="text-text-secondary leading-relaxed">{movie.overview}</p>
              </div>

              {/* Cast */}
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-6">Cast</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {movie.cast.map((actor) => (
                    <div key={actor.name} className="text-center">
                      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-2 ring-cyan-400/30 hover:ring-cyan-400 transition-all">
                        <Image
                          src={actor.image}
                          alt={actor.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-semibold text-text-primary">{actor.name}</h4>
                      <p className="text-sm text-text-secondary">{actor.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cinemeter */}
              <Cinemeter movieId={movieId} />

              {/* Reviews */}
              <ReviewSection movieId={movieId} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
