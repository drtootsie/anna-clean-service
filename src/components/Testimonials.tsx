import React from 'react';
import { Star, Award, ExternalLink } from 'lucide-react';
import { NextdoorIcon } from './Icons';

const NEXTDOOR_URL = "https://nextdoor.com/page/house-cleaning-kansas-city-ks-2?init_source=search&query=anna+clean+service&referrer=nextdoor";

const testimonials = [
  {
    name: 'Jai M.',
    location: 'Olathe, KS',
    quote: 'Ana and her team did a fabulous deep clean! Their thoroughness and attention to detail amazed me—highly recommend.',
    rating: 5,
    tag: 'Verified Neighbor',
  },
  {
    name: 'K. K.',
    location: 'Olathe, KS',
    quote: 'Her deep clean was extremely thorough—the house smelled amazing and looked better than ever at a reasonable price.',
    rating: 5,
    tag: 'Verified Neighbor',
  },
  {
    name: 'Shannon H.',
    location: 'Long-Time Client',
    quote: 'Ana has cleaned my home for years. She is reliable, trustworthy, quick to communicate, and always does great work.',
    rating: 5,
    tag: 'Long-Time Client',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Nextdoor Award Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold mb-4">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Nextdoor Neighborhood Favorite Award Winner (2025)</span>
          </div>

          <p className="text-blue-600 font-semibold tracking-wider uppercase text-xs">Real Client Reviews</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            What Our Neighbors Say
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Real feedback from verified homeowners across Johnson County and Greater Kansas City.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-50 p-7 sm:p-8 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} size={17} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                    {t.tag}
                  </span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed text-sm sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/80">
                <p className="font-bold text-slate-900">{t.name}</p>
                <p className="text-sm text-slate-600">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Nextdoor Social Proof Link */}
        <div className="mt-12 text-center">
          <a
            href={NEXTDOOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] space-x-2.5 px-6 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-sm transition-colors group"
          >
            <NextdoorIcon className="w-4 h-4 text-emerald-600" />
            <span>Read Nextdoor Reviews</span>
            <ExternalLink className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
