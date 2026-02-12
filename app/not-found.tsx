'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-dark-bg to-background flex items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-2xl">
        {/* 404 Large Text */}
        <div className="text-8xl md:text-9xl font-bold glow-text drop-shadow-lg">404</div>

        {/* Error Message */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Page Not Found</h1>
          <p className="text-lg md:text-xl text-text-secondary mb-8">
            Sorry, we couldn't find the movie or page you're looking for. It seems to have disappeared into the cinema darkness.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <button className="gradient-btn text-dark-bg flex items-center justify-center gap-2 w-full sm:w-auto">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </Link>
          <button className="px-8 py-2 rounded-lg font-semibold border border-cyan-400/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 w-full sm:w-auto">
            Browse Movies
          </button>
        </div>

        {/* Decorative Quote */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-text-secondary italic">
            "Every great film begins with a frame, every great website begins with a home page. Let's get you back there."
          </p>
        </div>
      </div>
    </div>
  )
}
