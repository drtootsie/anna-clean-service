'use client';

import React, { useState } from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';
import { InstagramIcon } from './Icons';

const SHOWCASE_ITEMS = [
  {
    id: 1,
    image: '/gallery/nextdoor/post2.jpeg',
    title: 'Gleaming Kitchen Reset',
    category: 'Kitchen',
    detail: 'Sanitized granite, degreased stovetop, and polished fixtures.',
    badge: 'Nextdoor Featured',
  },
  {
    id: 2,
    image: '/gallery/curated/IMG_0313.jpg',
    title: 'Living & Dining Refresh',
    category: 'Living Area',
    detail: 'Detailed dusting, wiped baseboards, and spotless surfaces.',
  },
  {
    id: 3,
    image: '/gallery/curated/IMG_0316.jpg',
    title: 'Bathroom Tile & Vanity',
    category: 'Bathroom',
    detail: 'Streak-free mirrors, sanitized sinks, and polished chrome.',
  },
  {
    id: 4,
    image: '/gallery/curated/IMG_0595.jpg',
    title: 'Hardwood Floor Shine',
    category: 'Floors',
    detail: 'HEPA vacuumed and damp-mopped for a streak-free shine.',
  },
  {
    id: 5,
    image: '/gallery/nextdoor/post3.jpg',
    title: 'Family Room Detail',
    category: 'Living Area',
    detail: 'Under-cushion vacuuming, window sills, and dust-free shelves.',
    badge: 'Nextdoor Featured',
  },
  {
    id: 6,
    image: '/gallery/curated/IMG_0600.jpg',
    title: 'Sunlit Kitchen Island',
    category: 'Kitchen',
    detail: 'Wiped cabinet faces, polished stainless steel, and clean counters.',
  },
  {
    id: 7,
    image: '/gallery/curated/IMG_0317.jpg',
    title: 'Master Bedroom Reset',
    category: 'Bedrooms',
    detail: 'Crisp bed presentation, polished furniture, and vacuumed corners.',
  },
  {
    id: 8,
    image: '/gallery/curated/IMG_0598.jpg',
    title: 'Great Room Hardwood',
    category: 'Floors',
    detail: 'Precision vacuum edging, wiped baseboards, and zero residue.',
  },
];

const CATEGORIES = ['All', 'Kitchen', 'Bathroom', 'Living Area', 'Bedrooms', 'Floors'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? SHOWCASE_ITEMS
    : SHOWCASE_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-blue-600 font-semibold tracking-wider uppercase text-xs mb-2">
            Authentic Work in Kansas City Homes
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Work & Real Results
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Every home is personally cleaned and inspected by Ana to guarantee hospital-grade sanitization and gentle, pet-safe care.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/80 group flex flex-col"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 font-semibold text-xs px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-blue-600" />
                  <span>{item.category}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Follow Callout */}
        <div className="mt-12 p-6 bg-white border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
              <InstagramIcon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Follow Ana on Instagram</h4>
              <p className="text-slate-600 text-sm mt-0.5">
                Recent Kansas City transformations, reels, and weekly cleaning tips.
              </p>
            </div>
          </div>
          <a
            href="https://instagram.com/anna_cleanser"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors flex-shrink-0"
          >
            <InstagramIcon className="w-4 h-4 mr-2" />
            <span>@anna_cleanser</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-80" />
          </a>
        </div>

        <div className="mt-8 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base rounded-xl transition-colors shadow-sm"
          >
            Get Free Quote
          </a>
        </div>

      </div>
    </section>
  );
};

export default Gallery;
