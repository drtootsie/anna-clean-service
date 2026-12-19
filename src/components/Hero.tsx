import React from 'react';
import { ArrowRight, Phone, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden pt-24 pb-16">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1581578731548-c64695cc6954?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          
          {/* Trust Badge Top */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-xs sm:text-sm font-semibold mb-6">
            <Award className="w-4 h-4 text-emerald-300" />
            <span>2025 Nextdoor Neighborhood Favorite • 5.0 ★</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight mb-6 leading-[1.08]">
            Exceptional Detail. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-cyan-200">
              Authentic Clean.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-200 mb-8 max-w-prose leading-relaxed">
            Owner-cleaned and inspected homes across Greater Kansas City with gentle, pet-safe care.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 text-base font-bold rounded-xl text-slate-900 bg-white hover:bg-blue-50 shadow-lg transition-colors"
            >
              Get Free Estimate
              <ArrowRight className="ml-2 w-5 h-5 text-blue-600" />
            </a>
            
            <a
              href="tel:9137317373"
              className="inline-flex items-center justify-center min-h-[52px] px-7 py-3.5 border border-white/35 backdrop-blur-sm text-base font-bold rounded-xl text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="mr-2 w-5 h-5 text-sky-300" />
              (913) 731-7373
            </a>
          </div>
          
          {/* Three Key Trust Badges */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-8 border-t border-white/15 max-w-xl text-white">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-white">100%</span>
              <span className="text-xs sm:text-sm text-blue-100 font-medium">Satisfaction Guarantee</span>
            </div>
            <div className="flex flex-col border-l border-white/20 pl-3 sm:pl-4">
              <span className="text-2xl sm:text-3xl font-black text-white">Zero</span>
              <span className="text-xs sm:text-sm text-blue-100 font-medium">Contracts or Fees</span>
            </div>
            <div className="flex flex-col border-l border-white/20 pl-3 sm:pl-4">
              <span className="text-2xl sm:text-3xl font-black text-white">Owner</span>
              <span className="text-xs sm:text-sm text-blue-100 font-medium">Cleaned & Inspected</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
