import React from 'react';
import { Badge } from './ui/Badge';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
             <div className="relative border-2 border-dark-brand rounded-[2.5rem] bg-white p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                <img 
                    src="https://img.freepik.com/free-vector/business-team-discussing-ideas-startup_74855-4380.jpg?t=st=1730000000~exp=1730003600~hmac=abcdef" 
                    alt="About Us Illustration" 
                    className="w-full rounded-2xl grayscale"
                />
                 {/* Floating boxes */}
                <div className="absolute -right-8 top-12 bg-white p-5 rounded-2xl border border-gray-200 shadow-xl animate-bounce">
                    <span className="text-3xl">🤝</span>
                </div>
                <div className="absolute -left-6 bottom-20 bg-white p-5 rounded-2xl border border-gray-200 shadow-xl animate-pulse">
                     <span className="text-3xl">🇮🇷</span>
                </div>
             </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <Badge text="درباره پیشخوان ایرانیان" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-dark-brand mb-8 leading-tight tracking-tight">
              کارگزاری رسمی بیمه <br/>
              <span className="text-gray-500">مستقیم بر خط (سهامی عام)</span>
            </h2>
            <p className="text-gray-700 text-lg leading-9 mb-10 text-justify font-medium">
              شرکت کارگزاری رسمی بیمه مستقیم بر خط پیشخوان ایرانیان با مجوز رسمی از بیمه مرکزی جمهوری اسلامی ایران، بستری امن و سریع برای خرید آنلاین انواع خدمات بیمه‌ای فراهم کرده است. هدف ما ارائه مشاوره‌های تخصصی بی‌طرفانه و تسهیل فرآیند صدور بیمه‌نامه برای تمامی هموطنان عزیز است.
            </p>

            <ul className="space-y-5 mb-10">
              {[
                'دارای مجوز رسمی از بیمه مرکزی ج.ا.ایران',
                'امکان مقایسه قیمت تمام شرکت‌های بیمه',
                'پشتیبانی تخصصی در تمامی مراحل خرید و خسارت',
                'صدور و تمدید آنلاین بدون نیاز به مراجعه حضوری'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="min-w-[20px]">
                      <CheckCircle2 size={24} className="text-lime-brand fill-dark-brand" />
                  </div>
                  <span className="text-base font-bold text-gray-800">{item}</span>
                </li>
              ))}
            </ul>

            <button className="flex items-center text-dark-brand font-black hover:text-lime-600 transition-colors text-lg">
              مشاهده مجوزها <ArrowLeft className="mr-2 h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};