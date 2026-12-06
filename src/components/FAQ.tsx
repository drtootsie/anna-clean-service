import React from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';

const FAQS = [
  {
    q: 'Do you bring your own cleaning supplies and equipment?',
    a: 'Yes—we bring professional equipment, fresh microfiber cloths, HEPA vacuums, and non-toxic supplies. We are also happy to use your preferred products for specialty surfaces.'
  },
  {
    q: 'Do I need to be home while you clean?',
    a: 'Not at all. Provide a lockbox, garage code, or key instructions—we are fully insured, bonded, and treat your home with complete care.'
  },
  {
    q: 'Are your cleaning products pet and kid-safe?',
    a: 'Yes, 100%. Our gentle, non-toxic formulas sanitize thoroughly without leaving harsh chemical fumes or residues.'
  },
  {
    q: 'What is your 100% Satisfaction Guarantee?',
    a: 'If anything is missed, notify us within 24 hours and we will return to re-clean it free of charge.'
  },
  {
    q: 'How do you determine the price for a clean?',
    a: 'Pricing depends on bedrooms, bathrooms, condition, and frequency. Use our estimate builder above for an upfront quote with no contracts.'
  },
  {
    q: 'What areas in Kansas City do you serve?',
    a: 'We serve Greater Kansas City, including Overland Park, Leawood, Prairie Village, Mission Hills, Olathe, Lenexa, Shawnee, and KC.'
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-wider uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            Everything you need to know about our home cleaning services, scheduling, and guarantee.
          </p>
        </div>

        <div className="bg-gray-50/70 rounded-3xl divide-y divide-gray-200/80 overflow-hidden shadow-sm">
          {FAQS.map((faq, index) => (
            <details
              key={index}
              open={index === 0}
              className="group transition-colors open:bg-blue-50/30"
            >
              <summary className="w-full min-h-[52px] py-5 px-6 text-left flex justify-between items-center hover:bg-gray-100/60 cursor-pointer list-none select-none transition-colors">
                <span className="font-bold text-gray-900 text-base sm:text-lg pr-4">
                  {faq.q}
                </span>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white shadow-sm text-blue-600 transition-transform duration-200 flex-shrink-0 group-open:rotate-180 group-open:bg-blue-50">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </summary>
              <div className="px-6 pb-6 pt-1 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p className="max-w-prose">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>

        {/* Quick Help Box */}
        <div className="mt-12 p-6 rounded-2xl bg-blue-50 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
          <div>
            <h4 className="font-bold text-blue-900 text-base">Have a specific question not listed here?</h4>
            <p className="text-sm text-blue-800 mt-0.5">Call or text Ana directly—we respond quickly to all questions.</p>
          </div>
          <a
            href="tel:9137317373"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-sm flex-shrink-0"
          >
            <PhoneCall className="w-4 h-4 mr-2" />
            (913) 731-7373
          </a>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
