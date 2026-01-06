import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Claims } from './components/Claims';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { InsuranceModal } from './components/InsuranceModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const openModal = (serviceName?: string) => {
    setSelectedService(serviceName || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream-bg font-sans text-right relative" dir="rtl">
      
      {/* Decorative Background - Visible Flower Stem */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-full">
        <svg 
            className="w-full h-full" 
            viewBox="0 0 1440 3200" 
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Main Darker Stem */}
            <path 
                d="M-100,0 C 300,600 0,1200 400,1800 C 800,2400 300,2800 700,3200" 
                stroke="#65a30d" // lime-600
                strokeWidth="12" 
                fill="none" 
                strokeOpacity="0.15"
                strokeLinecap="round"
            />
            {/* Secondary Lighter Stem (Shadow effect) */}
            <path 
                d="M-80,0 C 320,600 20,1200 420,1800 C 820,2400 320,2800 720,3200" 
                stroke="#cfef00" // lime-brand
                strokeWidth="20" 
                fill="none" 
                strokeOpacity="0.2"
                strokeLinecap="round"
            />

            {/* Leaves */}
            <path 
                d="M260,550 Q 400,450 450,600" 
                stroke="#65a30d" 
                strokeWidth="8" 
                fill="none" 
                strokeOpacity="0.1" 
            />
            <path 
                d="M100,1100 Q -50,1200 50,1350" 
                stroke="#65a30d" 
                strokeWidth="8" 
                fill="none" 
                strokeOpacity="0.1" 
            />
            <path 
                d="M400,1800 Q 600,1700 650,1900" 
                stroke="#65a30d" 
                strokeWidth="8" 
                fill="none" 
                strokeOpacity="0.1" 
            />
            
            {/* Abstract Flower Buds */}
            <circle cx="450" cy="600" r="15" fill="#cfef00" fillOpacity="0.4" />
            <circle cx="50" cy="1350" r="20" fill="#65a30d" fillOpacity="0.1" />
            <circle cx="650" cy="1900" r="25" fill="#cfef00" fillOpacity="0.3" />
        </svg>
      </div>

      <div className="relative z-10">
        <Navbar onOpenModal={() => openModal()} />
        <InsuranceModal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          defaultService={selectedService} 
        />
        <main>
          <Hero />
          <About />
          <Services onOpenModal={openModal} />
          <Claims />
          <Testimonials />
          {/* Banner Section */}
          <section className="py-20 px-4">
              <div className="container mx-auto">
                  <div className="bg-white border border-gray-200 rounded-[3rem] p-12 flex flex-col md:flex-row items-center justify-between shadow-sm relative overflow-hidden">
                      {/* Decorative element inside banner */}
                      <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-lime-brand/10 rounded-full blur-2xl"></div>

                      <div className="max-w-xl relative z-10">
                          <h2 className="text-3xl font-extrabold text-dark-brand mb-6 tracking-tight">
                              چرا <span className="bg-dark-brand text-lime-brand px-3 py-1 rounded-xl text-white">پیشخوان ایرانیان</span> انتخاب اول مشتریان است؟
                          </h2>
                          <ul className="space-y-5 mt-8">
                              <li className="flex items-center gap-4 text-base text-gray-700 font-medium">
                                  <span className="w-2 h-2 bg-dark-brand rounded-full"></span>
                                  صدور آنی بیمه‌نامه در ۲۴ ساعت شبانه‌روز
                              </li>
                              <li className="flex items-center gap-4 text-base text-gray-700 font-medium">
                                  <span className="w-2 h-2 bg-dark-brand rounded-full"></span>
                                  تضمین بهترین قیمت و بیشترین تخفیف
                              </li>
                              <li className="flex items-center gap-4 text-base text-gray-700 font-medium">
                                  <span className="w-2 h-2 bg-dark-brand rounded-full"></span>
                                  پشتیبانی اختصاصی در مراحل دریافت خسارت
                              </li>
                          </ul>
                          
                          <div className="flex gap-6 mt-10">
                              <div className="border border-gray-200 p-5 rounded-2xl text-center min-w-[120px] bg-gray-50 hover:bg-white hover:shadow-md transition-all">
                                  <span className="block text-3xl font-black text-dark-brand">۱۰۰۰+</span>
                                  <span className="text-xs text-gray-500 font-bold mt-1 block">مشتری راضی</span>
                              </div>
                              <div className="border border-gray-200 p-5 rounded-2xl text-center min-w-[120px] bg-gray-50 hover:bg-white hover:shadow-md transition-all">
                                  <span className="block text-3xl font-black text-dark-brand">۱۰+</span>
                                  <span className="text-xs text-gray-500 font-bold mt-1 block">سال سابقه</span>
                              </div>
                          </div>
                      </div>
                      <div className="mt-12 md:mt-0 relative z-10">
                           <img 
                              src="https://img.freepik.com/free-vector/growth-analytics-concept-illustration_114360-2266.jpg?t=st=1730000000~exp=1730003600~hmac=abcdef" 
                              alt="Stats Illustration" 
                              className="w-full max-w-sm grayscale mix-blend-multiply opacity-90 hover:grayscale-0 transition-all duration-500"
                          />
                      </div>
                  </div>
              </div>
          </section>
          <Team />
          <Faq />
          {/* Blog Teaser */}
          <section className="py-20 px-4 bg-white relative">
              <div className="container mx-auto relative z-10">
                  <div className="flex justify-between items-center mb-12">
                       <h2 className="text-3xl font-extrabold text-dark-brand tracking-tight">
                          تازه های <span className="bg-dark-brand text-lime-brand px-3 py-1 rounded-xl text-white">وبلاگ</span>
                       </h2>
                       <button className="bg-lime-brand text-sm font-bold px-6 py-3 rounded-full text-dark-brand hover:bg-lime-400 transition-colors">مشاهده همه مقالات</button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                      <div className="group cursor-pointer">
                          <div className="rounded-[2rem] border border-gray-200 p-6 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-300 bg-cream-bg hover:-translate-y-1">
                              <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden bg-gray-100">
                                  <img src={`https://picsum.photos/seed/blog1/300/300`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Blog" />
                              </div>
                              <div className="flex-1 flex flex-col justify-center">
                                  <span className="text-xs font-bold text-lime-600 mb-2 uppercase tracking-wide">دانستنی‌های بیمه</span>
                                  <h3 className="text-xl font-bold text-dark-brand mb-3 group-hover:text-lime-600 transition-colors leading-tight">راهنمای کامل دریافت خسارت افت قیمت خودرو</h3>
                                  <p className="text-sm text-gray-600 line-clamp-2 leading-7 font-medium">در تصادفات رانندگی علاوه بر خسارت فیزیکی، ارزش خودرو نیز کاهش می‌یابد. نحوه دریافت این خسارت را بخوانید...</p>
                              </div>
                          </div>
                      </div>
                      <div className="group cursor-pointer">
                          <div className="rounded-[2rem] border border-gray-200 p-6 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-300 bg-cream-bg hover:-translate-y-1">
                              <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden bg-gray-100">
                                  <img src={`https://picsum.photos/seed/blog2/300/300`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Blog" />
                              </div>
                              <div className="flex-1 flex flex-col justify-center">
                                  <span className="text-xs font-bold text-lime-600 mb-2 uppercase tracking-wide">بیمه عمر</span>
                                  <h3 className="text-xl font-bold text-dark-brand mb-3 group-hover:text-lime-600 transition-colors leading-tight">چرا باید بیمه عمر و سرمایه‌گذاری بخریم؟</h3>
                                  <p className="text-sm text-gray-600 line-clamp-2 leading-7 font-medium">بیمه عمر تنها برای فوت نیست؛ بلکه یک سرمایه‌گذاری مطمئن با سود تضمینی برای آینده شما و فرزندانتان است...</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;