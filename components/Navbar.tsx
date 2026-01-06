import React, { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { Button } from './ui/Button';
import { Logo } from './ui/Logo';

interface NavbarProps {
  onOpenModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'خانه', href: '#' },
    { name: 'انواع بیمه', href: '#services' },
    { name: 'استعلام خسارت', href: '#claims' },
    { name: 'درباره ما', href: '#about' },
    { name: 'مجله بیمه', href: '#blog' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-cream-bg/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0">
            <Logo className="w-full h-full drop-shadow-sm" />
          </div>
          <div className="flex flex-col justify-center">
             <h1 className="text-sm md:text-base font-extrabold tracking-tight text-dark-brand leading-snug">
               پیشخوان ایرانیان
             </h1>
             <span className="text-[10px] md:text-[11px] text-gray-600 font-bold leading-tight">
               کارگزاری رسمی بیمه مستقیم بر خط (سهامی عام)
             </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-bold text-gray-600 hover:text-lime-600 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-lime-brand transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="hidden xl:flex items-center text-xs font-bold text-gray-500 ml-4 bg-gray-100 px-3 py-1.5 rounded-lg">
             محافظت کامل ❤️
          </div>
          
          <Button 
            onClick={onOpenModal}
            className="font-extrabold bg-lime-brand text-dark-brand hover:bg-lime-400 border border-dark-brand/5 shadow-sm hover:shadow-md transition-all flex items-center gap-2 px-6"
          >
            <User size={20} strokeWidth={2.5} className="mb-0.5" />
            بیمه نامه‌های من
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2 text-dark-brand"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t p-4 flex flex-col gap-4 shadow-xl absolute w-full left-0 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-bold text-gray-700 py-3 border-b border-gray-100 last:border-0 hover:text-lime-600"
            >
              {link.name}
            </a>
          ))}
          <Button 
            onClick={() => { setIsOpen(false); onOpenModal(); }} 
            className="w-full mt-4 font-extrabold bg-lime-brand text-dark-brand flex items-center justify-center gap-2"
          >
             <User size={20} strokeWidth={2.5} />
             بیمه نامه‌های من
          </Button>
        </div>
      )}
    </nav>
  );
};