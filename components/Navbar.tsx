'use client'

import { Heart, Search, Bell, Grid3x3, Users, Bookmark, HelpCircle, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Heart className="w-6 sm:w-8 h-6 sm:h-8 text-red-500 fill-current" />
            <span className="text-lg sm:text-2xl font-bold glow-text">Cinepedia</span>
            <span className="text-xs text-text-secondary ml-2 opacity-60">β</span>
          </div>

          {/* Center Nav Links - Hidden on Mobile */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Home
            </a>
            <a href="#explore" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Explore
            </a>
            <a href="#schedule" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Schedule
            </a>
            <a href="#clubs" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Clubs
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
            {/* Search - Hidden on Mobile */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card">
              <Search className="w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search movies..."
                className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-secondary w-40"
              />
            </div>

            {/* Icons - Responsive */}
            <button className="p-2 hover:bg-dark-accent rounded-lg transition-colors">
              <HelpCircle className="w-4 sm:w-5 h-4 sm:h-5 text-text-secondary hover:text-text-primary" />
            </button>
            <button className="p-2 hover:bg-dark-accent rounded-lg transition-colors">
              <Bell className="w-4 sm:w-5 h-4 sm:h-5 text-text-secondary hover:text-text-primary" />
            </button>
            <button className="hidden sm:block p-2 hover:bg-dark-accent rounded-lg transition-colors">
              <Grid3x3 className="w-5 h-5 text-text-secondary hover:text-text-primary" />
            </button>
            <button className="hidden sm:block p-2 hover:bg-dark-accent rounded-lg transition-colors">
              <Users className="w-5 h-5 text-text-secondary hover:text-text-primary" />
            </button>
            <button className="hidden sm:block p-2 hover:bg-dark-accent rounded-lg transition-colors">
              <Bookmark className="w-5 h-5 text-text-secondary hover:text-text-primary" />
            </button>

            {/* Profile Avatar */}
            <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 cursor-pointer hover:ring-2 ring-cyan-400 transition-all" />

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 hover:bg-dark-accent rounded-lg transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-white/5 pt-4">
            <a href="/" className="block px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              Home
            </a>
            <a href="#explore" className="block px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              Explore
            </a>
            <a href="#schedule" className="block px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              Schedule
            </a>
            <a href="#clubs" className="block px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              Clubs
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
