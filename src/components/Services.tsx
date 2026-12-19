import React from 'react';
import { Home, Zap, ArrowLeftRight, Layout, Check } from 'lucide-react';

const services = [
  {
    title: 'Standard Residential Cleaning',
    description: 'Consistent dusting, vacuuming, mopping, and surface sanitization.',
    icon: Home,
    features: ['Dusting all surfaces', 'Floor vacuuming & mopping', 'Kitchen & Bathroom sanitizing', 'Trash removal'],
  },
  {
    title: 'Deep Cleaning',
    description: 'Top-to-bottom refresh tackling built-up grime in hard-to-reach spots.',
    icon: Zap,
    features: ['Baseboards & trim', 'Inside window sills', 'Deep appliance cleaning', 'Cabinet exteriors'],
  },
  {
    title: 'Move-In / Move-Out',
    description: 'Spotless vacancy cleaning to prepare homes for new residents.',
    icon: ArrowLeftRight,
    features: ['Full interior cleaning', 'Inside cabinets & drawers', 'Inside oven & fridge', 'Detailed floor care'],
  },
  {
    title: 'Space Organization',
    description: 'Hands-on decluttering and smart storage for calmer living spaces.',
    icon: Layout,
    features: ['Closet organization', 'Pantry sorting', 'Decluttering advice', 'Systematic storage solutions'],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-blue-600 font-semibold tracking-wider uppercase text-xs">What We Offer</p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
          Comprehensive Cleaning Services
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
          Tailored cleaning solutions to fit your lifestyle and needs in Kansas City.
        </p>
        
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all text-left"
            >
              <div className="flex items-center mb-5">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-50 text-blue-600">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="ml-4 text-xl font-bold text-slate-900">{service.title}</h3>
              </div>
              <p className="text-slate-600 mb-5 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm text-slate-700">
                    <Check className="h-4 w-4 text-emerald-600 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-10 p-6 bg-white rounded-2xl border border-slate-200/80">
          <div className="md:flex items-center justify-between text-left">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Not sure which clean your home needs?</h3>
              <p className="text-gray-600 text-sm">Compare exactly what is included room-by-room in our Standard Maintenance vs. Deep Clean.</p>
            </div>
            <a
              href="#checklist"
              className="mt-4 md:mt-0 inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-blue-50 text-blue-700 font-bold text-sm rounded-xl hover:bg-blue-100 transition-colors border border-blue-200 flex-shrink-0"
            >
              View Room Checklist ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
