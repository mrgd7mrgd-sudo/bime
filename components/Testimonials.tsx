import React from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const reviews = [
  {
    name: 'محمدی',
    role: 'بیمه بدنه خودرو',
    quote: 'من برای تمدید بیمه بدنه از سایت پیشخوان ایرانیان استفاده کردم. مقایسه قیمت‌ها خیلی راحت بود و بیمه‌نامه همون روز برام صادر شد.',
    image: 'https://picsum.photos/seed/sara/100/100'
  },
  {
    name: 'حسینی',
    role: 'بیمه مسئولیت پزشکان',
    quote: 'مشاوره دقیقی که کارشناسان شما دادند باعث شد بهترین بیمه مسئولیت رو با پوشش کامل انتخاب کنم. از پیگیری شما ممنونم.',
    image: 'https://picsum.photos/seed/ali/100/100'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-dark-brand tracking-tight">
                 نظر <span className="bg-dark-brand text-lime-brand px-3 py-1 rounded-xl inline-block transform rotate-1 text-white">مشتریان</span> ما
            </h2>
            <p className="text-gray-600 mt-6 text-lg font-medium">رضایت شما بزرگترین سرمایه پیشخوان ایرانیان است.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((review, idx) => (
                <div key={idx} className="border border-gray-200 p-10 rounded-[2rem] bg-cream-bg hover:border-lime-brand transition-colors relative group">
                    <Quote className="text-lime-brand fill-lime-brand opacity-40 mb-6 w-12 h-12" />
                    <p className="text-gray-800 text-xl font-medium leading-9 mb-8 min-h-[100px] text-justify">
                        "{review.quote}"
                    </p>
                    <div className="flex items-center gap-5 border-t border-gray-200 pt-6">
                        <div className="w-14 h-14 rounded-full bg-gray-200 border-2 border-white shadow-md overflow-hidden">
                             <img src={review.image} alt={review.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                        </div>
                        <div>
                            <h4 className="font-bold text-dark-brand text-lg">{review.name}</h4>
                            <span className="text-sm text-gray-500 font-medium">{review.role}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12">
            <button className="p-4 rounded-full border border-gray-300 hover:bg-dark-brand hover:text-white hover:border-dark-brand transition-all">
                <ArrowRight size={22} />
            </button>
            <button className="p-4 rounded-full border border-gray-300 hover:bg-dark-brand hover:text-white hover:border-dark-brand transition-all">
                <ArrowLeft size={22} />
            </button>
        </div>

      </div>
    </section>
  );
};