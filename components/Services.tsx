import React from 'react';
import { Shield, Briefcase, Home, Car, Activity, Heart, ArrowLeft } from 'lucide-react';

interface ServicesProps {
  onOpenModal: (serviceName: string) => void;
}

const services = [
  {
    id: 1,
    title: 'بیمه شخص ثالث',
    desc: 'صدور آنی بیمه شخص ثالث خودرو و موتورسیکلت با امکان مقایسه قیمت.',
    icon: Car,
  },
  {
    id: 2,
    title: 'بیمه بدنه',
    desc: 'پوشش کامل خسارات خودروی شما با بازدید در محل و تخفیفات ویژه.',
    icon: Shield,
  },
  {
    id: 3,
    title: 'بیمه تکمیلی درمان',
    desc: 'جبران هزینه‌های درمان، بیمارستان و دارو با طرح‌های انفرادی و گروهی.',
    icon: Activity,
  },
  {
    id: 4,
    title: 'بیمه آتش‌سوزی',
    desc: 'حفاظت از خانه و محل کار در برابر آتش‌سوزی، زلزله و سرقت.',
    icon: Home,
  },
  {
    id: 5,
    title: 'بیمه مسئولیت',
    desc: 'پوشش خسارات ناشی از مسئولیت کارفرمایان، پزشکان و مهندسان.',
    icon: Briefcase,
  },
  {
    id: 6,
    title: 'بیمه عمر و سرمایه‌گذاری',
    desc: 'تامین آتیه فرزندان و دریافت مستمری با سود تضمینی و مشارکت.',
    icon: Heart,
  },
];

export const Services: React.FC<ServicesProps> = ({ onOpenModal }) => {
  return (
    <section id="services" className="py-24 bg-white rounded-[3.5rem] mx-2 md:mx-6 border border-gray-100 shadow-sm relative z-10">
      <div className="container mx-auto px-4 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-dark-brand mb-6 leading-tight tracking-tight">
               خدمات بیمه‌ای <span className="bg-dark-brand text-lime-brand px-3 py-1 rounded-xl inline-block transform -rotate-1 shadow-md">پیشخوان ایرانیان</span><br />
               پوشش کامل برای آرامش شما
             </h2>
             <p className="text-gray-600 text-lg leading-8 font-medium">
                ما به عنوان کارگزار رسمی، سبد کاملی از محصولات بیمه‌ای تمامی شرکت‌های مجاز کشور را به شما ارائه می‌دهیم.
             </p>
          </div>
          <button className="hidden md:flex bg-lime-brand px-8 py-4 rounded-full font-bold text-dark-brand hover:bg-lime-400 transition-colors shadow-md hover:shadow-lg items-center gap-2">
             مشاهده تمام بیمه‌ها <ArrowLeft size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group border border-gray-200 rounded-[2rem] p-8 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:border-lime-brand transition-all duration-300 bg-cream-bg hover:-translate-y-1">
              <div className="w-16 h-16 bg-white rounded-2xl border border-gray-200 flex items-center justify-center mb-6 text-dark-brand group-hover:bg-lime-brand group-hover:border-dark-brand group-hover:text-dark-brand transition-colors shadow-sm">
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-dark-brand mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-600 text-base leading-7 mb-8 font-medium">
                {service.desc}
              </p>
              <button 
                onClick={() => onOpenModal(service.title)}
                className="inline-flex items-center text-sm font-bold text-dark-brand group-hover:translate-x-2 transition-transform bg-white px-4 py-2 rounded-full border border-gray-200 group-hover:border-lime-brand"
              >
                 خرید آنلاین <ArrowLeft size={16} className="mr-2" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};