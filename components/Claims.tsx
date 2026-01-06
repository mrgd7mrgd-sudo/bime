import React from 'react';

export const Claims: React.FC = () => {
  return (
    <section id="claims" className="py-24 bg-cream-bg">
      <div className="container mx-auto px-4 md:px-8 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold text-dark-brand mb-6 tracking-tight">
          پرداخت <span className="bg-dark-brand text-lime-brand px-3 py-1 rounded-xl">خسارت</span> <br />
          همراه شما هستیم
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4 leading-8 font-medium">
            در صورت بروز حادثه، کارشناسان پیشخوان ایرانیان از لحظه اعلام خسارت تا دریافت مبلغ نهایی در کنار شما هستند.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 bg-white rounded-[3.5rem] p-8 md:p-16 border border-gray-100 shadow-sm relative overflow-hidden">
            
            {/* Left Steps */}
            <div className="w-full lg:w-1/2 space-y-10 z-10">
                <h3 className="text-2xl font-black text-dark-brand mb-8 border-r-4 border-lime-brand pr-4">
                    مراحل دریافت خسارت
                </h3>

                <div className="space-y-0 relative pr-2">
                    {/* Vertical Line */}
                    <div className="absolute right-[11px] top-2 h-full w-[2px] bg-gray-100"></div>

                    {[
                        { title: 'اعلام خسارت آنلاین یا تلفنی', active: true },
                        { title: 'ارزیابی و کارشناسی خسارت', active: false },
                        { title: 'دریافت حواله پرداخت', active: false }
                    ].map((step, idx) => (
                        <div key={idx} className="relative flex items-center gap-6 pb-12 last:pb-0">
                            <div className={`w-6 h-6 rounded-full z-10 border-4 ${step.active ? 'bg-white border-lime-brand shadow-[0_0_0_4px_rgba(207,239,0,0.3)]' : 'bg-white border-gray-200'}`}></div>
                            <span className={`text-xl font-bold ${step.active ? 'text-dark-brand' : 'text-gray-400'}`}>
                                {step.title}
                            </span>
                        </div>
                    ))}
                </div>
                
                <button className="bg-lime-brand px-8 py-3 rounded-full text-base font-bold mt-8 hover:bg-lime-400 transition-colors shadow-md text-dark-brand">
                    ثبت اعلام خسارت
                </button>
            </div>

            {/* Right Illustration */}
            <div className="w-full lg:w-1/2 relative flex justify-center z-10">
                 <div className="relative">
                     {/* Using a placeholder visual */}
                     <img 
                        src="https://img.freepik.com/free-vector/checklist-concept-illustration_114360-479.jpg?t=st=1730000000~exp=1730003600~hmac=abcdef"
                        alt="Process Illustration" 
                        className="w-full max-w-md mix-blend-multiply opacity-90"
                     />
                     {/* Floating Step 1 indicator from design */}
                     <div className="absolute -bottom-6 -right-6 md:right-0 bg-dark-brand text-white w-36 p-5 rounded-2xl shadow-2xl text-right border-4 border-white">
                        <div className="text-4xl font-black text-lime-brand mb-1">24/7</div>
                        <div className="text-base font-bold text-white mb-2">پاسخگویی</div>
                        <div className="text-[11px] text-gray-400 leading-5 font-medium">
                            تیم خسارت ما همواره آماده راهنمایی شماست.
                        </div>
                     </div>
                 </div>
            </div>

            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lime-brand/10 rounded-full blur-[100px] z-0"></div>
        </div>
      </div>
    </section>
  );
};