import React from 'react';
import { motion } from 'framer-motion';

interface TimelineData {
  period: string;
  title: string;
  institution: string;
  description: string;
}

const educationData: TimelineData[] = [
  {
    period: "2020 – 2024",
    title: "B.Tech in Computer Science Engineering",
    institution: "Ballarpur Institute of Technology",
    description: "CGPA: 7.59"
  },
  {
    period: "2018 – 2020",
    title: "Higher Secondary Certificate",
    institution: "Bhawanjibhai Chauhan High School",
    description: "Grade: 65%"
  },
  {
    period: "2018",
    title: "Secondary School Certificate (SSC)",
    institution: "Chandrapur Public High School",
    description: "Grade: 84%"
  }
];

const experienceData: TimelineData[] = [
  {
    period: "Jan 2025 – Present",
    title: "Freelance Developer",
    institution: "Remote",
    description: "Delivered 10+ web and mobile apps using React, Node.js, and Kotlin. Implemented AI analytics boosting client efficiency by 30%."
  },
  {
    period: "Jul 2024 – Dec 2024",
    title: "Software Development Intern",
    institution: "Inspire Engineering Service",
    description: "Developed internal CRM and company website using Spring Boot & MySQL. Enhanced API performance reducing reporting time by 60%."
  },
  {
    period: "Jan 2024 – Jun 2024",
    title: "Java Full Stack Trainee",
    institution: "The Kiran Academy",
    description: "Built CRUD applications with Spring Boot, Angular, and SQL. Deployed microservices with authentication."
  }
];

const ExperienceEducation: React.FC = () => {
  return (
    <section className="px-4 py-20 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Experience Column */}
        <div>
          <div className="flex items-center gap-4 mb-10">
             <h3 className="text-4xl md:text-5xl font-medium tracking-tight uppercase text-gray-400">Experience</h3>
          </div>
          <div className="space-y-12 border-l border-gray-300 pl-8 ml-4">
            {experienceData.map((item, index) => (
              <TimelineItem key={index} data={item} index={index} />
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="flex items-center gap-4 mb-10">
             <h3 className="text-4xl md:text-5xl font-medium tracking-tight uppercase text-gray-400">Education</h3>
          </div>
           <div className="space-y-12 border-l border-gray-300 pl-8 ml-4">
            {educationData.map((item, index) => (
              <TimelineItem key={index} data={item} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

interface TimelineItemProps {
  data: TimelineData;
  index: number;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ data, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="relative"
  >
    <div className="absolute -left-[39px] top-1 w-5 h-5 bg-white border-2 border-black rounded-full" />
    <span className="inline-block px-3 py-1 mb-2 text-xs font-bold border border-black rounded-full uppercase">
      {data.period}
    </span>
    <h4 className="text-xl font-bold uppercase leading-tight mt-2">{data.title}</h4>
    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mt-1 mb-2">{data.institution}</p>
    <p className="text-sm text-gray-600 leading-relaxed max-w-sm">{data.description}</p>
  </motion.div>
);

export default ExperienceEducation;