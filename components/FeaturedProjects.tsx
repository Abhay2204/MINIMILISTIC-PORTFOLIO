import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PillButton } from './ui/PillButton';
import { motion } from 'framer-motion';
import { ImageWithSkeleton } from './ui/ImageWithSkeleton';

const projects = [
  {
    id: 1,
    category: "SaaS Platform",
    title: "NE CRM",
    sub: "Inventory & Workforce Management",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    description: "React.js, Node.js, Supabase, Django"
  },
  {
    id: 2,
    category: "Mobile App",
    title: "Bit Campus",
    sub: "Indoor Navigation System",
    image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1000&auto=format&fit=crop",
    description: "Kotlin, Jetpack Compose, Google Maps API"
  },
  {
    id: 3,
    category: "AI Solution",
    title: "InsightFlow",
    sub: "E-Commerce Analytics Assistant",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    description: "React, Gemini API, Recharts"
  },
  {
    id: 4,
    category: "Web App",
    title: "Health Tracker",
    sub: "Lifestyle & Fitness Monitor",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
    description: "MERN Stack (MongoDB, Express, React, Node)"
  }
];

const FeaturedProjects: React.FC = () => {
  return (
    <section className="px-4 py-10 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-gray-400 uppercase">
          Selected <span className="text-black">Works</span>
        </h2>
        
        <div className="flex items-center gap-4 mt-8 md:mt-0">
          <PillButton variant="black">ALL WORK</PillButton>
          <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">
             <ArrowUpRight size={20} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video bg-gray-200 rounded-3xl overflow-hidden mb-6 border border-gray-200">
               <ImageWithSkeleton
                 src={project.image} 
                 alt={project.title}
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                 containerClassName="w-full h-full"
               />
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-20" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                 <h3 className="text-3xl font-bold uppercase">{project.title}</h3>
                 <span className="text-xs font-bold px-3 py-1 border border-gray-300 rounded-full uppercase">{project.category}</span>
              </div>
              <p className="text-sm text-gray-500 uppercase tracking-wider">{project.sub}</p>
              <p className="text-xs font-mono text-gray-400 mt-2">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;