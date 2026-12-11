import React, { useState } from 'react';
import { Language } from '../types';
import { REVIEWS_DATA, REVIEW_TAGS } from '../data/reviews';
import { TRANSLATIONS } from '../data/translations';
import { Star, ThumbsUp, MessageSquare, ExternalLink, ShieldCheck, Camera } from 'lucide-react';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(9);

  const filteredReviews = REVIEWS_DATA.filter(rev => {
    if (selectedTag === 'all') return true;
    return rev.foodType === selectedTag;
  });

  const handleSelectTag = (tagId: string) => {
    setSelectedTag(tagId);
    setVisibleCount(9);
  };

  return (
    <section id="reviews" className="py-6 sm:py-12 px-3 sm:px-6 md:px-8 max-w-7xl mx-auto">
      
      {/* Header & Rating Breakdown */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-9">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-amber-400 mb-1">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
            <span>{lang === 'en' ? 'Authentic Google Reviews' : 'Vlerësime të Verifikuara në Google'}</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            {t.reviews.title}
          </h2>
          <p className="text-neutral-400 mt-0.5 sm:mt-1.5 text-[11px] sm:text-sm max-w-xl">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Google Maps Score Badge & Write Review Action */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 bg-neutral-900 border border-neutral-800 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="text-xl sm:text-3xl font-black text-amber-400 font-mono">
              4.0
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {[1, 2, 3, 4].map(i => (
                  <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400" />
                ))}
                <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400/40" />
              </div>
              <div className="text-[10px] sm:text-xs text-neutral-400 mt-0.5">
                {t.reviews.reviewsCount}
              </div>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-px bg-neutral-800" />

          <a
            href="https://www.google.com/maps/place/Tedy's+Fast+Food+%26+Grill/@41.3293205,19.7827167,17z/data=!4m16!1m9!3m8!1s0x13503145802175d3:0x9e71c70bd932346a!2sTedy's+Fast+Food+%26+Grill!8m2!3d41.3293205!4d19.7827167!9m1!1b1!16s%2Fg%2F11g0l4nv70!3m5!1s0x13503145802175d3:0x9e71c70bd932346a!8m2!3d41.3293205!4d19.7827167!16s%2Fg%2F11g0l4nv70?entry=ttu"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-neutral-800 hover:bg-neutral-750 text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-400" />
            <span>{t.reviews.writeReview}</span>
          </a>
        </div>
      </div>

      {/* Review Filter Tags */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 mb-5 sm:mb-7 scrollbar-none">
        {REVIEW_TAGS.map(tag => (
          <button
            key={tag.id}
            type="button"
            onClick={() => handleSelectTag(tag.id)}
            className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-medium whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
              selectedTag === tag.id
                ? 'bg-neutral-100 text-neutral-900 font-semibold'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <span>{lang === 'en' ? tag.labelEn : tag.labelSq}</span>
            <span className="text-[9px] sm:text-[10px] text-neutral-500 font-mono">({tag.count})</span>
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {filteredReviews.slice(0, visibleCount).map(review => {
          const reviewText = (lang === 'en' ? review.textEn : review.textSq).trim();
          const hasText = reviewText.length > 0;

          return (
            <div
              key={review.id}
              className="p-4 sm:p-6 rounded-2xl bg-neutral-900/90 border border-neutral-800/80 flex flex-col justify-between shadow-md"
            >
              <div>
                {/* Reviewer Header */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="min-w-0">
                    <h4 className="font-bold text-white text-sm truncate">
                      {review.author}
                    </h4>
                    {review.role && (
                      <div className="text-[11px] text-neutral-400 truncate">
                        {review.role}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                    {[1, 2, 3, 4, 5].map(starIdx => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-amber-400/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Review Date */}
                <div className={`text-[11px] text-neutral-500 ${hasText ? 'mb-3' : 'mb-2'}`}>
                  {lang === 'en' ? review.dateEn : review.dateSq}
                </div>

                {/* Review Text OR Stars-Only Visual for Blank Reviews */}
                {hasText ? (
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                    "{reviewText}"
                  </p>
                ) : (
                  <div className="py-3 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map(starIdx => (
                      <Star
                        key={starIdx}
                        className={`w-5 h-5 ${
                          starIdx <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-amber-400/30'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Owner Response or Footer Likes */}
              <div className="mt-4 pt-3 border-t border-neutral-800/60">
                {review.ownerReply ? (
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80 text-xs mt-1">
                    <div className="font-semibold text-orange-400 text-[11px] flex items-center gap-1.5 mb-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>{t.reviews.ownerResponse}</span>
                      <span className="text-neutral-500 font-normal">· {lang === 'en' ? review.ownerReply.dateEn : review.ownerReply.dateSq}</span>
                    </div>
                    <p className="text-neutral-300 text-[11px] italic">
                      "{lang === 'en' ? review.ownerReply.textEn : review.ownerReply.textSq}"
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-[11px] text-neutral-500">
                    {review.likes ? (
                      <div className="flex items-center gap-1 text-neutral-400">
                        <ThumbsUp className="w-3 h-3 text-orange-500/70" />
                        <span>{review.likes} {lang === 'en' ? 'people found helpful' : 'e vlerësuan'}</span>
                      </div>
                    ) : (
                      <span className="text-neutral-400 font-mono">{review.rating}.0 ★ Google</span>
                    )}
                    <span className="text-emerald-400 font-medium">{lang === 'en' ? 'Verified Google Review' : 'Vlerësim në Google'}</span>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Load More / Show All Buttons */}
      {visibleCount < filteredReviews.length && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setVisibleCount(prev => prev + 9)}
            className="px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-200 text-xs font-semibold transition-all cursor-pointer hover:bg-neutral-850"
          >
            {lang === 'en' ? 'Load More Reviews' : 'Shfaq Më Shumë Vlerësime'}
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filteredReviews.length)}
            className="px-5 py-2.5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-orange-500/40 text-orange-400 text-xs font-semibold transition-all cursor-pointer hover:bg-neutral-850"
          >
            {lang === 'en' ? `Show All (${filteredReviews.length})` : `Shfaq Të Gjitha (${filteredReviews.length})`}
          </button>
        </div>
      )}

    </section>
  );
};
