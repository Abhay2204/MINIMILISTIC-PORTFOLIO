import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithSkeleton } from './ui/ImageWithSkeleton';

const Hero: React.FC = () => {
  return (
    <section className="relative px-4 pt-10 pb-20 md:px-8 max-w-7xl mx-auto overflow-hidden">
      
      {/* Main Title */}
      <div className="text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.9] text-gradient-silver"
        >
          Full Stack <br /> Developer
        </motion.h1>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-12 md:mt-0 relative">
        
        {/* Left Info */}
        <div className="md:col-span-3 flex flex-col justify-center items-start md:pt-20">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4">Maharashtra, India</span>
          <div className="w-16 h-16 rounded-full border border-gray-400 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer group">
            <ArrowDownRight className="group-hover:rotate-[-45deg] transition-transform duration-300" />
          </div>
        </div>

        {/* Center Image */}
        <div className="md:col-span-6 relative flex justify-center z-0 -mt-10 md:-mt-20 pointer-events-none">
          {/* Removed motion.div wrapper so skeleton is visible immediately */}
          <div className="relative w-full max-w-[400px] aspect-[4/5] grayscale contrast-125 rounded-2xl md:rounded-full overflow-hidden">
            {/* Using ImageWithSkeleton wrapper */}
            <ImageWithSkeleton 
              src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?q=80&w=1000&auto=format&fit=crop" 
              alt="Abhay Mallick" 
              className="w-full h-full object-cover mix-blend-multiply opacity-90"
              containerClassName="w-full h-full"
            />
            
            {/* Gradient overlay at bottom to blend with white */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#f8f8f8] to-transparent z-20"></div>
          </div>
        </div>

        {/* Right Info */}
        <div className="md:col-span-3 flex flex-col justify-between items-end text-right h-full py-10">
          <p className="max-w-[200px] text-xs font-semibold leading-relaxed tracking-wide uppercase mb-20 md:mb-0">
            Building robust web & mobile applications with modern technologies.
          </p>
          
          <div className="flex flex-col gap-4 text-xs font-bold tracking-widest uppercase mt-auto">
            <span>React & Node.js</span>
            <span>Spring Boot</span>
            <span>Android (Kotlin)</span>
            <span>AI Integration</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;