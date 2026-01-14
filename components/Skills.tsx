import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  "Java", "React.js", "Node.js", "Spring Boot", "Kotlin", 
  "Jetpack Compose", "MySQL", "MongoDB", "Firebase", 
  "Gemini API", "Supabase", "Angular", "Git", "REST API"
];

const Skills: React.FC = () => {
  return (
    <section className="px-4 py-10 md:px-8 max-w-7xl mx-auto">
       <div className="mb-10">
        <h3 className="text-2xl font-bold uppercase tracking-wider border-b border-gray-200 pb-4 mb-6">Technical Arsenal</h3>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="px-6 py-3 border border-gray-300 rounded-full text-sm font-medium uppercase tracking-wide hover:bg-black hover:text-white hover:border-black transition-colors cursor-default"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;