import React from 'react';
import { Button } from './ui/Button';
import { ArrowLeft, UserCheck, Clock } from 'lucide-react';

const partners = [
  { name: 'بیمه ایران', color: '22c55e' }, // Green
  { name: 'بیمه آسیا', color: '3b82f6' },  // Blue
  { name: 'بیمه دانا', color: 'f97316' },  // Orange
  { name: 'بیمه البرز', color: 'eab308' }, // Yellow
  { name: 'بیمه پارسیان', color: 'ef4444' }, // Red
  { name: 'بیمه پاسارگاد', color: '6366f1' }, // Indigo
  { name: 'بیمه معلم', color: 'a855f7' },  // Purple
  { name: 'بیمه رازی', color: 'ec4899' },  // Pink
];

// Duplicate the array to create a seamless loop
const marqueePartners = [...partners, ...partners, ...partners];

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-8 max-w-2xl relative z-10">
            <div className="inline-block relative">
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark-brand leading-tight">
                    خرید آنلاین بیمه با <br/>
                    <span className="relative inline-block px-2 mt-4">
                        <span className="relative z-10 bg-dark-brand text-lime-brand px-4 py-2 rounded-2xl text-2xl md:text-4xl align-middle shadow-lg">پیشخوان ایرانیان</span>
                    </span>
                </h1>
            </div>
         
          <p className="text-gray-700 text-lg md:text-xl leading-8 md:leading-9 text-justify font-medium">
            کارگزاری رسمی بیمه مستقیم بر خط پیشخوان ایرانیان (سهامی عام)، مرجع تخصصی مقایسه و خرید آنلاین انواع بیمه‌نامه. با چند کلیک، قیمت تمام شرکت‌های بیمه را مقایسه کنید و با اطمینان بخرید.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <Button className="font-bold text-base px-8 py-4">
              استعلام قیمت و خرید
            </Button>
            <Button variant="ghost" className="group font-bold text-base text-gray-700">
              مشاوره رایگان <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-200 mt-8">
            <div className="flex items-center gap-3">
              <div className="bg-white border border-gray-200 p-2.5 rounded-full text-dark-brand shadow-sm">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-base font-bold text-dark-brand">صدور فوری</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">در هر ساعت از شبانه‌روز</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white border border-gray-200 p-2.5 rounded-full text-dark-brand shadow-sm">
                <UserCheck size={20} />
              </div>
              <div>
                <p className="text-base font-bold text-dark-brand">مجوز رسمی</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">از بیمه مرکزی ج.ا.ایران</p>
              </div>
            </div>
          </div>
        </div>

        {/* Illustration */}
        <div className="relative mt-8 lg:mt-0">
          {/* Using a placeholder SVG style image to mimic the line art style */}
          <div className="relative z-10 bg-white border-2 border-dark-brand rounded-[2.5rem] p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
             <img 
                src="https://img.freepik.com/free-vector/family-protection-concept-illustration_114360-5390.jpg?t=st=1730000000~exp=1730003600~hmac=abcdef" 
                alt="Family Insurance Illustration" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                style={{ minHeight: '400px' }}
             />
             {/* Decorative Badge overlay */}
             <div className="absolute top-6 left-6 bg-lime-brand text-dark-brand px-5 py-2.5 rounded-full font-bold text-sm border-2 border-dark-brand shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                محافظت کامل ❤️
             </div>
          </div>
          
          {/* Decorative elements behind */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-brand rounded-full blur-[60px] opacity-40"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-200 rounded-full blur-[60px] opacity-40"></div>
        </div>

      </div>
      
      {/* Logos Strip - Harmonious Light Glass Box */}
      <div className="container mx-auto px-4 md:px-8 mt-24 relative z-20">
        <div className="relative">
            
            {/* Soft Back Glow for Harmony */}
            <div className="absolute inset-0 bg-lime-brand/20 blur-[50px] rounded-[3rem] transform translate-y-4 opacity-50 pointer-events-none"></div>

            <div className="bg-white/60 backdrop-blur-xl border-2 border-white rounded-[3rem] p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.03)] relative overflow-hidden">
                
                {/* Section Title */}
                <div className="relative z-10 mb-8 flex flex-col items-center justify-center">
                    <p className="text-center text-gray-500 font-bold text-sm md:text-base tracking-wide">
                        افتخار همکاری با معتبرترین شرکت‌های بیمه کشور
                    </p>
                </div>
                
                {/* Marquee Container */}
                <div className="relative w-full overflow-hidden z-10">
                    {/* Gradient Masks (Light Fade to blend with glass) */}
                    <div className="absolute top-0 right-0 z-10 w-32 h-full bg-gradient-to-l from-white/80 via-white/40 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 left-0 z-10 w-32 h-full bg-gradient-to-r from-white/80 via-white/40 to-transparent pointer-events-none"></div>
                    
                    <div 
                        className="flex items-center gap-12 md:gap-20 animate-marquee w-max py-2"
                        style={{ animationDuration: '60s' }} // Slow smooth animation
                    >
                        {marqueePartners.map((partner, index) => (
                            <div key={`${partner.name}-${index}`} className="flex flex-col items-center gap-3 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500 group cursor-default">
                                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/50 border border-white shadow-sm flex items-center justify-center p-3 group-hover:scale-110 group-hover:shadow-lg group-hover:bg-white transition-all duration-300">
                                    <img 
                                        src={`https://ui-avatars.com/api/?name=${partner.name.replace('بیمه ', '')}&background=${partner.color}&color=fff&size=80&font-size=0.4&bold=true`} 
                                        alt={partner.name} 
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </div>
                                <span className="text-sm font-bold text-gray-400 group-hover:text-dark-brand transition-colors">
                                    {partner.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};