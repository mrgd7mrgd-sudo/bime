import React from 'react';
import { Button } from './ui/Button';
import { Linkedin, Twitter, Mail, Phone } from 'lucide-react';

const members = [
    { 
      name: 'علی رضایی', 
      role: 'مدیر اجرایی', 
      img: 'https://api.dicebear.com/9.x/notionists/svg?seed=Leo&backgroundColor=cfef00&backgroundType=solid',
      socials: ['linkedin', 'twitter', 'mail']
    },
    { 
      name: 'مریم کمالی', 
      role: 'مدیر خسارت', 
      img: 'https://api.dicebear.com/9.x/notionists/svg?seed=Shouko&backgroundColor=e5e7eb&backgroundType=solid',
      socials: ['linkedin', 'mail']
    },
    { 
      name: 'رضا نوری', 
      role: 'متخصص بیمه', 
      img: 'https://api.dicebear.com/9.x/notionists/svg?seed=Mason&backgroundColor=cfef00&backgroundType=solid',
      socials: ['phone', 'mail']
    },
    { 
      name: 'زهرا محبی', 
      role: 'پشتیبانی فنی', 
      img: 'https://api.dicebear.com/9.x/notionists/svg?seed=Aneka&backgroundColor=e5e7eb&backgroundType=solid',
      socials: ['mail', 'twitter']
    },
];

export const Team: React.FC = () => {
  const getIcon = (type: string) => {
    switch(type) {
        case 'linkedin': return <Linkedin size={18} />;
        case 'twitter': return <Twitter size={18} />;
        case 'mail': return <Mail size={18} />;
        case 'phone': return <Phone size={18} />;
        default: return <Mail size={18} />;
    }
  };

  return (
    <section className="py-24 bg-cream-bg">
        <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-dark-brand mb-4">
                        تیم متخصص <span className="bg-dark-brand text-lime-brand px-2 rounded-lg">ما</span><br/>
                        کارشناسان و مشاوران
                    </h2>
                    <p className="text-gray-500 max-w-lg mt-2">
                        ما تیمی از بهترین متخصصان را گرد هم آورده‌ایم تا بهترین خدمات را به شما ارائه دهیم.
                    </p>
                </div>
                <Button className="hidden md:flex bg-lime-brand hover:bg-lime-400 text-dark-brand">مشاهده تمام اعضا</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {members.map((member, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-4 text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                        <div className="mb-4 overflow-hidden rounded-2xl aspect-square bg-gray-50 relative">
                            <img 
                                src={member.img} 
                                alt={member.name} 
                                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:blur-[2px]" 
                            />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-dark-brand/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 backdrop-blur-sm">
                                {member.socials.map((social, i) => (
                                    <a 
                                        key={i} 
                                        href="#" 
                                        className="p-2.5 bg-white rounded-full text-dark-brand hover:bg-lime-brand hover:text-dark-brand transition-colors transform hover:scale-110 shadow-lg"
                                        aria-label={social}
                                    >
                                        {getIcon(social)}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <h4 className="text-lg font-bold text-dark-brand">{member.name}</h4>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{member.role}</p>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 md:hidden flex justify-center">
                 <Button className="bg-lime-brand text-dark-brand w-full">مشاهده تمام اعضا</Button>
            </div>
        </div>
    </section>
  )
}