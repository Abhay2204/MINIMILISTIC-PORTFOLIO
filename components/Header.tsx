import React from 'react';
import { Github, Linkedin, Menu, Mail } from 'lucide-react';
import { PillButton } from './ui/PillButton';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full px-4 py-6 md:px-8 bg-off-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tight text-black uppercase">
          Abhay.
        </div>

        {/* Main Nav - Desktop */}
        <nav className="hidden md:flex items-center gap-2">
          <PillButton variant="outline">HOME</PillButton>
          <PillButton variant="outline">ABOUT</PillButton>
          <PillButton variant="outline">EXPERIENCE</PillButton>
          <PillButton variant="outline">WORK</PillButton>
        </nav>

        {/* Social / Actions */}
        <div className="flex items-center gap-1 border border-gray-300 rounded-full p-1 pl-4 bg-white/50">
          <div className="flex gap-4 pr-4 border-r border-gray-200">
            <a href="https://github.com/Abhay2204" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/abhaymallick2002/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform"><Linkedin size={18} /></a>
            <a href="mailto:abhaymallick.dev@gmail.com" className="hover:scale-110 transition-transform"><Mail size={18} /></a>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;