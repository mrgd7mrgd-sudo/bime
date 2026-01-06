import React from 'react';
import { Instagram, Twitter, Linkedin, Phone } from 'lucide-react';
import { Button } from './ui/Button';
import { Logo } from './ui/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-cream-bg pt-20 pb-10 border-t border-gray-200">
        {/* CTA Banner inside Footer */}
        <div className="container mx-auto px-4 md:px-8 mb-20">
            <div className="bg-dark-brand rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
                <div className="relative z-10 text-center md:text-right">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
                        آرامش شما، <span className="text-lime-brand">تعهد ماست</span>
                    </h2>
                    <p className="text-gray-300 max-w-md font-medium text-lg leading-8">
                        برای دریافت مشاوره رایگان و خرید بهترین بیمه‌نامه با کارشناسان ما در تماس باشید.
                    </p>
                </div>
                <div className="relative z-10 flex flex-col sm:flex-row gap-4">
                     <Button className="bg-lime-brand text-dark-brand hover:bg-lime-400 font-bold text-lg px-8">۰۲۱-۱۲۳۴۵۶۷۸</Button>
                     <Button variant="outline" className="text-white border-gray-600 hover:border-white hover:text-white font-medium">ارسال تیکت</Button>
                </div>
                
                {/* Decorative Circles */}
                <div className="absolute -left-20 -bottom-40 w-96 h-96 bg-gray-800 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>
                <div className="absolute -right-20 -top-40 w-96 h-96 bg-gray-800 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>
            </div>
        </div>

      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-200 pb-12">
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 flex-shrink-0">
                    <Logo className="w-full h-full" />
                </div>
                <div>
                     <span className="block text-base font-black text-dark-brand tracking-tight">پیشخوان ایرانیان</span>
                     <span className="text-[10px] text-gray-500 block font-bold mt-1">
                        کارگزاری رسمی بیمه مستقیم بر خط <br/> (سهامی عام)
                     </span>
                </div>
            </div>
            <p className="text-gray-600 text-sm leading-7 text-justify font-medium">
                کارگزاری رسمی بیمه مستقیم بر خط پیشخوان ایرانیان، با هدف تسهیل خرید بیمه و ارائه خدمات متمایز به هموطنان عزیز تاسیس شده است. ما تمامی خدمات بیمه‌ای را به صورت آنلاین و با پشتیبانی ۲۴ ساعته ارائه می‌دهیم.
            </p>
        </div>

        <div>
            <h4 className="font-extrabold text-dark-brand mb-6 text-lg">دسترسی سریع</h4>
            <ul className="space-y-4 text-sm text-gray-600 font-medium">
                <li><a href="#" className="hover:text-lime-600 transition-colors">بیمه شخص ثالث</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">بیمه بدنه</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">بیمه عمر</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">استعلام خسارت</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-extrabold text-dark-brand mb-6 text-lg">شرکت</h4>
            <ul className="space-y-4 text-sm text-gray-600 font-medium">
                <li><a href="#" className="hover:text-lime-600 transition-colors">درباره ما</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">تماس با ما</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">قوانین و مقررات</a></li>
                <li><a href="#" className="hover:text-lime-600 transition-colors">مجوزها</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-extrabold text-dark-brand mb-6 text-lg">ارتباط با ما</h4>
            <ul className="space-y-4 text-sm text-gray-600 font-medium">
                <li className="flex items-center gap-2"><Phone size={18} className="text-lime-600"/> ۰۲۱-۱۲۳۴۵۶۷۸</li>
                <li className="leading-7">تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۱۱۰</li>
                <li>info@pishkhan-ins.ir</li>
            </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-gray-400 gap-4">
          <p>تمامی حقوق برای کارگزاری رسمی بیمه مستقیم بر خط پیشخوان ایرانیان محفوظ است. ۱۴۰۳ ©</p>
          <div className="flex gap-6">
             <Instagram size={20} className="cursor-pointer hover:text-dark-brand transition-colors" />
             <Twitter size={20} className="cursor-pointer hover:text-dark-brand transition-colors" />
             <Linkedin size={20} className="cursor-pointer hover:text-dark-brand transition-colors" />
          </div>
      </div>
    </footer>
  );
};