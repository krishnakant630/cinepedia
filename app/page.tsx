'use client'

import { Heart, Sparkles, TrendingUp, Calendar } from 'lucide-react'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import MovieSection from '@/components/MovieSection'
import RankingPanel from '@/components/RankingPanel'
import MovieCard from '@/components/MovieCard'
import moviesData from '@/data/movies.json'

export default function Home() {
  const talkOfTheTownRanked = moviesData.talkOfTheTownMovies
    .map((movie, index) => ({
      rank: index + 1,
      title: movie.title,
      interested: movie.interested || 0,
    }))
    .sort((a, b) => b.interested - a.interested)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-dark-bg to-background">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Editor's Picks */}
      <MovieSection title="Editor's Pick of the Week" icon={<Sparkles className="w-6 h-6 text-cyan-400" />} movies={moviesData.editorsPicksMovies} showViewAll={false} />

      {/* Talk of the Town with Ranking */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-8">
                <TrendingUp className="w-6 h-6 text-magenta-500" />
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Talk of the Town</h2>
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-magenta-500 rounded-full mb-8" />

              {/* Movies Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6">
                {moviesData.talkOfTheTownMovies.map((movie) => (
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
            </div>

            {/* Ranking Panel */}
            <div className="lg:col-span-1">
              <RankingPanel title="Most Interested" movies={talkOfTheTownRanked} />
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Releases */}
      <MovieSection title="Upcoming Releases" icon={<Calendar className="w-6 h-6 text-cyan-400" />} movies={moviesData.upcomingMovies} showViewAll={true} />

      {/* Footer */}
      <footer className="mt-20 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {/* Branding */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-red-500 fill-current" />
                <span className="text-lg font-bold glow-text">Cinepedia</span>
              </div>
              <p className="text-sm text-text-secondary">Discover stories beyond screens.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Browse</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Movies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Shows
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Top Rated
                  </a>
                </li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Clubs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Discussions
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-sm text-text-secondary">
            <p>© 2026 Cinepedia. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-text-primary transition-colors">
                Discord
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
