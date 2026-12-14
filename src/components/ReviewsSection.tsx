import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquare, ThumbsUp } from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  productBought: string;
  comment: string;
  verified: boolean;
  likes: number;
}

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Dr. Vignesh Sundaram',
    city: 'Chennai (Anna Nagar)',
    rating: 5,
    date: '3 days ago',
    productBought: 'Original Ooty Crispy Varkey (400g)',
    comment: 'I grew up visiting Ooty bakeries every summer vacation. Ordered 3 boxes to Chennai — received within 48 hours. The crunch when dipped in morning tea took me right back to Commercial Road! Crush-proof tin packing was top-notch.',
    verified: true,
    likes: 24,
  },
  {
    id: 'rev-2',
    name: 'Priyanka Ranganathan',
    city: 'Bengaluru (Indiranagar)',
    rating: 5,
    date: '1 week ago',
    productBought: 'Heritage Spiced Nilgiri Plum Cake & Butter Cookies',
    comment: 'The Spiced Plum Cake is sheer poetry! So rich with macerated raisins and winter spices, not overly sweet. And the Coonoor butter biscuits literally melt away. Ordering the gift box for Diwali and Christmas gifting!',
    verified: true,
    likes: 19,
  },
  {
    id: 'rev-3',
    name: 'K. Balasubramanian',
    city: 'Coimbatore (RS Puram)',
    rating: 5,
    date: '2 weeks ago',
    productBought: 'Spiced Country Jaggery Varkey',
    comment: 'நாட்டு சர்க்கரை வர்க்கி மிக அருமை! No white sugar, perfect mild sweetness with authentic crushed cardamom flavor. My parents love this with their 5 PM green tea. Truly senior craftsmanship.',
    verified: true,
    likes: 31,
  },
  {
    id: 'rev-4',
    name: 'Ananya Jayadev',
    city: 'Hyderabad (Jubilee Hills)',
    rating: 5,
    date: '3 weeks ago',
    productBought: 'The Nilgiri Heritage Grand Gift Box',
    comment: 'I sent this to my sister in Hyderabad. The wooden presentation box and embossed seal made it feel like a luxury heirloom gift. Every single item inside tasted fresh as if just baked this morning.',
    verified: true,
    likes: 15,
  },
];

export const ReviewsSection: React.FC = () => {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const handleLike = (id: string) => {
    setReviews(prev =>
      prev.map(r => (r.id === id ? { ...r, likes: r.likes + 1 } : r))
    );
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newRev: Review = {
      id: 'rev-' + Date.now(),
      name: newName,
      city: newCity || 'Tamil Nadu',
      rating: newRating,
      date: 'Just now',
      productBought: 'Nilgiri Bakery Selection',
      comment: newComment,
      verified: true,
      likes: 1,
    };

    setReviews([newRev, ...reviews]);
    setNewName('');
    setNewCity('');
    setNewComment('');
    setShowReviewForm(false);

    showToast('Review submitted!', {
      description: 'Thank you for supporting Nilgiri artisan bakers!',
      type: 'success',
    });
  };

  return (
    <section id="reviews" className="py-20 bg-[#FFF9F0] border-b border-[#A87952]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#F7EBD7] border border-[#C69A55]/30 px-3 py-1 rounded-full text-xs font-bold text-[#70452F] uppercase tracking-wider mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-[#C69A55]" />
              <span>Voice of Our Chai Lovers</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B241C]">
              Cherished in Over 45,000 Homes
            </h2>
            <p className="text-sm text-[#70452F] mt-2 max-w-xl">
              Authentic reviews from Nilgiri visitors, local residents, and across Pan-India who love our wood-fired crunch.
            </p>
          </div>

          {/* Aggregate Rating Pill */}
          <div className="flex items-center gap-4 bg-[#F7EBD7] p-4 rounded-2xl border border-[#A87952]/30 shrink-0">
            <div className="text-center pr-4 border-r border-[#A87952]/30">
              <span className="font-serif text-3xl font-black text-[#3B241C]">4.9</span>
              <div className="flex text-amber-500 justify-center text-xs mt-0.5">
                {'★★★★★'}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-[#3B241C]">1,840+ Verified Reviews</p>
              <p className="text-[11px] text-[#70452F]">99.4% recommended crunch</p>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="mt-1 text-xs font-bold text-[#3B241C] underline hover:text-[#C69A55]"
              >
                {showReviewForm ? 'Cancel review' : '+ Write your review'}
              </button>
            </div>
          </div>
        </div>

        {/* Review Form Drawer/Modal inline */}
        {showReviewForm && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-10 p-6 rounded-2xl bg-[#F7EBD7] border border-[#C69A55]/40 shadow-warm animate-in slide-in-from-top-4 duration-200"
          >
            <h3 className="font-serif text-lg font-bold text-[#3B241C] mb-4">
              Share Your Nilgiri Bakery Experience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Meera Raman"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-[#FFF9F0] text-xs text-[#3B241C] p-2.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">Your City / Town</label>
                <input
                  type="text"
                  placeholder="e.g. Coimbatore"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="w-full bg-[#FFF9F0] text-xs text-[#3B241C] p-2.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">Rating</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="w-full bg-[#FFF9F0] text-xs text-[#3B241C] p-2.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                >
                  <option value={5}>★★★★★ (5/5 Outstanding Crisp)</option>
                  <option value={4}>★★★★☆ (4/5 Very Good)</option>
                  <option value={3}>★★★☆☆ (3/5 Average)</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-[#3B241C] mb-1">Your Review *</label>
              <textarea
                required
                rows={3}
                placeholder="How was the crunch, aroma, and tea-time experience?"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-[#FFF9F0] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55] resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] text-xs font-bold px-6 py-2.5 rounded-xl shadow-warm transition-all"
            >
              Post Review
            </button>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 hover:border-[#C69A55] transition-all hover:shadow-warm flex flex-col justify-between"
            >
              <div>
                {/* Header: Rating & Date */}
                <div className="flex items-center justify-between text-xs mb-3">
                  <div className="flex text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#A87952]">{rev.date}</span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#3B241C] leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Product Info */}
              <div className="mt-5 pt-4 border-t border-[#A87952]/20 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#3B241C]">{rev.name}</span>
                    {rev.verified && (
                      <span className="inline-flex items-center text-[10px] text-emerald-800 font-bold bg-emerald-100 px-1.5 py-0.2 rounded-full border border-emerald-300">
                        <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" /> Verified
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[#A87952]">{rev.city} • <span className="text-[#70452F] font-medium">{rev.productBought}</span></span>
                </div>

                <button
                  onClick={() => handleLike(rev.id)}
                  className="flex items-center gap-1 text-xs text-[#70452F] hover:text-[#3B241C] bg-[#FFF9F0] px-2.5 py-1 rounded-lg border border-[#A87952]/20 transition-colors"
                >
                  <ThumbsUp className="w-3 h-3 text-[#C69A55]" />
                  <span>{rev.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
