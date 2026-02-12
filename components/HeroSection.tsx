'use client'

export default function HeroSection() {
  return (
    <section className="relative min-h-[500px] md:h-[600px] overflow-hidden">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(25, 10, 40, 0.9), rgba(10, 20, 50, 0.9)), url("https://images.unsplash.com/photo-1489599849228-ed4ed1450911?w=1200&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[500px] md:min-h-[600px] flex flex-col items-start justify-center py-12 md:py-0">
        <div className="max-w-2xl w-full">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 text-balance">
            <span className="glow-text">Discover Stories</span>
            <br />
            <span className="text-text-primary">Beyond Screens</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-text-secondary mb-6 md:mb-8 max-w-xl">
            Explore cinema's finest creations. Rate, review, and connect with fellow movie enthusiasts in our premium community.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-3 md:gap-4 flex-wrap">
            <button className="gradient-btn text-dark-bg text-sm md:text-base">
              Explore Now
            </button>
            <button className="px-4 md:px-6 py-2 rounded-lg font-semibold border border-cyan-400/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 text-sm md:text-base">
              Trending
            </button>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-8 pt-6 md:pt-8 border-t border-white/5">
            <div>
              <div className="text-lg sm:text-2xl font-bold text-cyan-400">2,500+</div>
              <div className="text-xs sm:text-sm text-text-secondary">Movies & Shows</div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-cyan-400">50K+</div>
              <div className="text-xs sm:text-sm text-text-secondary">Community Members</div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-cyan-400">100K+</div>
              <div className="text-xs sm:text-sm text-text-secondary">Reviews Published</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated gradient accent */}
      <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-full blur-3xl" />
    </section>
  )
}
