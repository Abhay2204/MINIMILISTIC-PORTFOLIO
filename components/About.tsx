import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section className="px-4 py-20 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start mb-20">
        
        {/* Title */}
        <div className="flex items-start gap-4 mb-8 md:mb-0">
          <h2 className="text-6xl md:text-8xl font-medium tracking-tighter text-gray-800">
            ABOUT
          </h2>
          <div className="w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center mt-4">
             <ArrowUpRight size={20} />
          </div>
        </div>

        {/* Description */}
        <div className="md:max-w-md">
          <p className="text-sm font-medium leading-relaxed uppercase tracking-wide">
            "Abhay Mallick is a driven Computer Science graduate (B.Tech) and Freelance Developer. He specializes in full-stack web and mobile development, delivering high-performance CRM systems and AI-powered applications."
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-300">
        <StatItem number="10+" label="Projects Delivered" />
        <StatItem number="1+" label="Years Experience" />
        <StatItem number="2" label="Major Internships" />
      </div>
    </section>
  );
};

const StatItem = ({ number, label }: { number: string; label: string }) => (
  <motion.div 
    whileHover={{ backgroundColor: '#f0f0f0' }}
    className="border-b md:border-b-0 md:border-r last:border-r-0 border-gray-300 p-10 flex flex-col items-center justify-center text-center h-64 transition-colors"
  >
    <span className="text-5xl md:text-7xl font-light mb-4">{number}</span>
    <span className="text-xs font-bold tracking-widest uppercase text-gray-500">{label}</span>
  </motion.div>
);

export default About;