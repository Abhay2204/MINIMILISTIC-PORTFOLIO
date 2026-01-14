import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[98%] mx-auto mb-4 rounded-[40px] bg-[#111] text-white overflow-hidden py-16 px-4 md:px-12 relative">
      
      {/* Top Links */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] md:text-xs font-bold tracking-widest text-gray-400 uppercase mb-20">
        <a href="https://github.com/Abhay2204" className="hover:text-white transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/abhaymallick2002/" className="hover:text-white transition-colors">LinkedIn</a>
        <a href="mailto:abhaymallick.dev@gmail.com" className="hover:text-white transition-colors">Email</a>
      </div>

      {/* Main CTA */}
      <div className="text-center mb-10">
        <h2 className="text-[12vw] leading-[0.8] font-bold tracking-tighter bg-gradient-to-b from-gray-400 to-gray-800 text-transparent bg-clip-text">
          LET'S TALK
        </h2>
      </div>

      <div className="text-center mb-16">
          <p className="text-xl font-light text-gray-400">abhaymallick.dev@gmail.com</p>
          <p className="text-sm font-bold tracking-widest mt-2 uppercase text-gray-500">+91 8421822204</p>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
        <a href="mailto:abhaymallick.dev@gmail.com" className="px-10 py-3 bg-white text-black rounded-full text-xs font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors">
          Start a Project
        </a>
      </div>

      {/* Copyright */}
      <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-500 border-t border-gray-800 pt-8">
        <p>© {new Date().getFullYear()} Abhay Mallick. All Rights Reserved</p>
        <p>Chandrapur, Maharashtra</p>
      </div>
    </footer>
  );
};

export default Footer;