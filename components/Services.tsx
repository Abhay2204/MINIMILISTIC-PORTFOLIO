import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { id: 1, title: 'FULL STACK DEV', isActive: true },
  { id: 2, title: 'MOBILE APPS (ANDROID)' },
  { id: 3, title: 'AI INTEGRATION' },
  { id: 4, title: 'CRM SYSTEMS' },
  { id: 5, title: 'API DEVELOPMENT' },
];

const Services: React.FC = () => {
  return (
    <section className="px-4 py-20 md:px-8 max-w-4xl mx-auto text-center">
      <div className="mb-16">
        <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-gray-800 uppercase mb-6">
          What I <br/> Offer
        </h2>
        <p className="text-sm font-medium uppercase tracking-wide max-w-xl mx-auto leading-relaxed text-gray-600">
          From concept to deployment, I build scalable software solutions. Specializing in Web Platforms, Android Applications, and Intelligent System Integration.
        </p>
      </div>

      <div className="space-y-4">
        {services.map((service) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`
              relative flex items-center justify-between px-6 py-5 md:px-10 md:py-8 rounded-full border transition-all duration-300 group cursor-pointer
              ${service.isActive 
                ? 'bg-black text-white border-black' 
                : 'bg-white text-black border-gray-300 hover:border-black'
              }
            `}
          >
            <span className="text-lg md:text-xl font-medium">0{service.id}</span>
            <span className="text-xl md:text-3xl font-light uppercase tracking-wide">{service.title}</span>
            <div className={`
              w-10 h-10 rounded-full border flex items-center justify-center transition-transform group-hover:rotate-45
              ${service.isActive ? 'border-gray-600' : 'border-gray-300'}
            `}>
              {service.isActive ? <ArrowRight size={18} /> : <ArrowDown size={18} />}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;