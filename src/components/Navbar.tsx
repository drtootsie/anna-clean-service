'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Sparkles } from 'lucide-react';

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Checklist', href: '#checklist' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex-shrink-0 flex items-center space-x-3">
            <img 
              src="/gallery/nextdoor/logo.jpeg" 
              alt="Ana Clean Service" 
              className="h-10 w-10 rounded-full object-cover border-2 border-white/80 shadow-md bg-white"
            />
            <span className={`text-lg sm:text-2xl font-black tracking-tight ${scrolled ? 'text-blue-600' : 'text-white drop-shadow-md'}`}>
              Ana Clean Service
            </span>
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200 drop-shadow-sm'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="https://instagram.com/anna_cleanser"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ana Clean Service on Instagram"
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-xl transition-all ${
                scrolled 
                ? 'text-gray-700 hover:text-pink-600 bg-gray-100 hover:bg-pink-50' 
                : 'text-white bg-white/15 hover:bg-white/25 hover:text-pink-300 backdrop-blur-sm'
              }`}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="tel:9137317373"
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3.5 py-2.5 text-sm font-bold rounded-xl transition-all ${
                scrolled 
                ? 'text-gray-700 hover:text-blue-600 bg-gray-100 hover:bg-gray-200' 
                : 'text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm'
              }`}
            >
              <Phone className="w-4 h-4 mr-1.5 text-blue-400" />
              (913) 731-7373
            </a>
            
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 py-2.5 text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Get Free Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="tel:9137317373"
              aria-label="Call Ana at (913) 731-7373"
              className={`md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-lg ${
                scrolled ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Phone className="w-5 h-5" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-lg transition-colors ${
                scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'
              } focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[85vh] overflow-y-auto opacity-100 bg-white border-b shadow-xl' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-3 pb-6 space-y-1.5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center min-h-[44px] px-3 py-2.5 rounded-xl text-base font-semibold text-gray-800 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="pt-4 border-t border-gray-100 space-y-2.5">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm shadow"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Get Free Quote
            </a>
            
            <a
              href="tel:9137317373"
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-800 font-bold rounded-xl text-sm hover:bg-gray-200 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2 text-blue-600" />
              Call / Text: (913) 731-7373
            </a>
            
            <a
              href="https://instagram.com/anna_cleanser"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-3 bg-pink-50 text-pink-700 font-bold rounded-xl text-sm border border-pink-200 hover:bg-pink-100 transition-colors"
            >
              <InstagramIcon className="w-4 h-4 mr-2" />
              Follow on Instagram (@anna_cleanser)
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
