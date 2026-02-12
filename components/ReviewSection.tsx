'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Share2 } from 'lucide-react'
import Image from 'next/image'

interface Review {
  id: string
  username: string
  avatar: string
  rating: 'skip' | 'timepass' | 'go' | 'perfection'
  text: string
  timestamp: string
  likes: number
  liked?: boolean
}

const VOTE_LABELS = {
  skip: { label: 'Skip', color: 'bg-gray-500' },
  timepass: { label: 'Timepass', color: 'bg-yellow-500' },
  go: { label: 'Go for it', color: 'bg-green-500' },
  perfection: { label: 'Perfection', color: 'bg-cyan-400' },
}

interface ReviewCardProps {
  review: Review
  onLike: (id: string) => void
}

function ReviewCard({ review, onLike }: ReviewCardProps) {
  return (
    <div className="glass-card p-6 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
      <div className="flex gap-4 mb-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex-shrink-0" />

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold text-text-primary">{review.username}</h4>
              <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold text-white mt-1 ${VOTE_LABELS[review.rating].color}`}>
                {VOTE_LABELS[review.rating].label}
              </span>
            </div>
            <div className="text-xs text-text-secondary">{review.timestamp}</div>
          </div>

          {/* Review Text */}
          <p className="text-sm text-text-primary/90 mb-4 leading-relaxed">{review.text}</p>

          {/* Actions */}
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <button
              onClick={() => onLike(review.id)}
              className="flex items-center gap-1 hover:text-red-500 transition-colors group"
            >
              <Heart className={`w-4 h-4 ${review.liked ? 'fill-current text-red-500' : ''}`} />
              <span className="group-hover:text-red-500">{review.likes}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>Reply</span>
            </button>
            <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ReviewSectionProps {
  movieId: number
}

export default function ReviewSection({ movieId }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      username: 'pratikk',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pratikk',
      rating: 'go',
      text: 'Amazing cinematography and compelling storytelling. One of the best films I have seen recently. The direction is flawless!',
      timestamp: '2 days ago',
      likes: 245,
      liked: false,
    },
    {
      id: '2',
      username: 'Ayush2106',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ayush',
      rating: 'perfection',
      text: 'Outstanding performance by the lead actor. Every scene is perfect. This movie deserves all the awards!',
      timestamp: '1 day ago',
      likes: 189,
      liked: false,
    },
  ])

  const [reviewText, setReviewText] = useState('')
  const [selectedRating, setSelectedRating] = useState<'skip' | 'timepass' | 'go' | 'perfection'>('go')

  const handleSubmitReview = () => {
    if (reviewText.trim()) {
      const newReview: Review = {
        id: Date.now().toString(),
        username: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you',
        rating: selectedRating,
        text: reviewText,
        timestamp: 'Just now',
        likes: 0,
        liked: false,
      }
      setReviews([newReview, ...reviews])
      setReviewText('')
      setSelectedRating('go')
    }
  }

  const handleLike = (id: string) => {
    setReviews(
      reviews.map((review) =>
        review.id === id
          ? {
              ...review,
              liked: !review.liked,
              likes: review.liked ? review.likes - 1 : review.likes + 1,
            }
          : review
      )
    )
  }

  return (
    <div className="space-y-8">
      {/* Review Input */}
      <div className="glass-card p-6 rounded-xl border border-cyan-400/20">
        <h3 className="text-2xl font-bold text-text-primary mb-6">Leave a Review</h3>

        <div className="flex gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex-shrink-0" />

          <div className="flex-1 space-y-4">
            {/* Textarea */}
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value.slice(0, 1000))}
              placeholder="Share your thoughts about this movie..."
              className="w-full bg-dark-accent/30 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-cyan-400/50 resize-none"
              rows={4}
            />

            {/* Character count */}
            <div className="text-xs text-text-secondary text-right">{reviewText.length}/1000</div>

            {/* Rating Selector and Submit */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-2 flex-wrap">
                {(['skip', 'timepass', 'go', 'perfection'] as const).map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setSelectedRating(rating)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-all duration-300 border ${
                      selectedRating === rating
                        ? `border-white bg-opacity-20 ${VOTE_LABELS[rating].color}`
                        : 'border-white/10 bg-dark-accent/30 text-text-secondary'
                    }`}
                  >
                    {VOTE_LABELS[rating].label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleSubmitReview}
                disabled={!reviewText.trim()}
                className="px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-cyan-400 to-magenta-500 text-dark-bg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List Header */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-text-primary">Reviews</h3>
          <select className="bg-dark-accent border border-white/10 rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-cyan-400/50">
            <option value="latest">Latest</option>
            <option value="popular">Most Liked</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} onLike={handleLike} />
          ))}
        </div>
      </div>
    </div>
  )
}
