import React from 'react';
import { ShieldCheck, Clock, HeartHandshake } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg ring-1 ring-slate-200/80">
              <img 
                src="/gallery/nextdoor/post1.jpeg" 
                alt="Ana Clean Service real home cleaning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="mt-10 lg:mt-0">
            <p className="text-blue-600 font-semibold tracking-wider uppercase text-xs mb-2">
              Experience the Difference
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              A Trusted Partner for a Fresh, Pristine Home
            </h2>
            <p className="mt-6 max-w-prose text-base sm:text-lg text-gray-600 leading-relaxed">
              Ana personally cleans and oversees every residence across Greater Kansas City—bringing consistent dependability, meticulous detail, and pet-safe sanitization so your family enjoys a healthier home.
            </p>
            
            <div className="mt-10 space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-50 text-blue-600">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-bold text-gray-900">Trustworthy & Reliable Every Visit</h3>
                  <p className="mt-1 text-sm text-gray-600">We treat your home and belongings with integrity and care.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-50 text-blue-600">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-bold text-gray-900">Always Punctual & Consistent</h3>
                  <p className="mt-1 text-sm text-gray-600">On-time arrivals, clear communication, and thorough work with zero shortcuts.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-50 text-blue-600">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-bold text-gray-900">100% Satisfaction Guarantee</h3>
                  <p className="mt-1 text-sm text-gray-600">Spot something missed? Tell us within 24 hours for a free re-clean.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
