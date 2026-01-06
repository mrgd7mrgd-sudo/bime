import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const questions = [
  {
    id: 1,
    q: 'آیا بیمه‌نامه فیزیکی برای خودرو الزامی است؟',
    a: 'خیر، طبق قوانین جدید بیمه مرکزی، نسخه الکترونیکی بیمه‌نامه (QR کد) معتبر است و نیازی به حمل نسخه کاغذی نیست. فایل بیمه‌نامه بلافاصله پس از صدور برای شما ارسال می‌شود.'
  },
  {
    id: 2,
    q: 'چگونه تخفیف عدم خسارت خودروی قبلی را انتقال دهم؟',
    a: 'شما می‌توانید تخفیفات بیمه شخص ثالث را به خودروی جدید خود یا بستگان درجه یک (پدر، مادر، همسر و فرزندان) انتقال دهید. در هنگام خرید، گزینه انتقال تخفیف را انتخاب کنید.'
  },
  {
    id: 3,
    q: 'بیمه بدنه چه خسارت‌هایی را پوشش می‌دهد؟',
    a: 'بیمه بدنه خسارات ناشی از تصادف، آتش‌سوزی، صاعقه، انفجار و سرقت کلی خودرو را پوشش می‌دهد. پوشش‌های اضافی مانند شکست شیشه، بلایای طبیعی و سرقت قطعات نیز قابل خریداری هستند.'
  },
  {
    id: 4,
    q: 'آیا امکان خرید اقساطی بیمه وجود دارد؟',
    a: 'بله، پیشخوان ایرانیان امکان خرید اقساطی برخی از بیمه‌نامه‌ها را بدون نیاز به ضامن و یا با چک صیادی فراهم کرده است. شرایط در صفحه پرداخت قابل مشاهده است.'
  }
];

export const Faq: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16 relative z-10">
           <h2 className="text-3xl md:text-5xl font-extrabold text-dark-brand flex items-center justify-center gap-3 tracking-tight">
             سوالات متداول
           </h2>
           <p className="text-gray-600 mt-4 text-lg font-medium">پاسخ به پرسش‌های شما درباره خدمات بیمه</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start max-w-6xl mx-auto">
            
            {/* Questions Column */}
            <div className="w-full lg:w-1/2 space-y-4">
                {questions.map((item) => (
                    <div 
                        key={item.id} 
                        className={`border-b border-gray-200 py-4 cursor-pointer group`}
                        onClick={() => setOpenId(openId === item.id ? null : item.id)}
                    >
                        <div className="flex justify-between items-center py-2">
                            <h4 className={`text-lg font-bold transition-colors ${openId === item.id ? 'text-lime-600' : 'text-dark-brand group-hover:text-lime-600'}`}>
                                {item.q}
                            </h4>
                            <span className="text-gray-400">
                                {openId === item.id ? <Minus size={22} /> : <Plus size={22} />}
                            </span>
                        </div>
                        <div 
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openId === item.id ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}
                        >
                            <p className="text-gray-700 text-base leading-8 pb-4 text-justify font-medium">
                                {item.a}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Illustration Column */}
            <div className="w-full lg:w-1/2 flex justify-center">
                 <div className="relative">
                    <img 
                        src="https://img.freepik.com/free-vector/faqs-concept-illustration_114360-5215.jpg?t=st=1730000000~exp=1730003600~hmac=abcdef" 
                        alt="FAQ Illustration" 
                        className="max-w-md w-full grayscale mix-blend-multiply opacity-90"
                    />
                    <HelpCircle className="absolute top-0 right-10 text-lime-brand w-16 h-16 animate-bounce" />
                 </div>
            </div>

        </div>

      </div>
    </section>
  );
};