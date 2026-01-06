import React, { useState, useEffect } from 'react';
import { X, User, FileText, Loader2, ChevronRight, Star, Check, ArrowLeft, ShieldCheck, Calendar } from 'lucide-react';
import { Button } from './ui/Button';

// Mock Data
const mockPolicies = [
  { id: 101, type: 'بیمه شخص ثالث', title: 'پراید ۱۳۱ - ۱۴۰۲', insurer: 'بیمه ایران', status: 'active', expiry: '۱۴۰۳/۱۲/۲۰' },
  { id: 102, type: 'بیمه بدنه', title: 'پراید ۱۳۱ - ۱۴۰۲', insurer: 'بیمه آسیا', status: 'expired', expiry: '۱۴۰۲/۱۰/۰۵' },
  { id: 103, type: 'بیمه عمر و سرمایه', title: 'طرح مان', insurer: 'بیمه ایران', status: 'active', expiry: '۱۴۱۵/۰۵/۰۱' },
];

const mockProviders = [
  { id: 1, name: 'بیمه ایران', price: '۳,۵۰۰,۰۰۰', oldPrice: '۳,۸۰۰,۰۰۰', rating: 4.8, count: 1240, color: '22c55e', badge: 'پرفروش‌ترین' },
  { id: 2, name: 'بیمه دانا', price: '۳,۴۰۰,۰۰۰', oldPrice: '۳,۶۵۰,۰۰۰', rating: 4.5, count: 850, color: 'f97316', badge: 'ارزان‌ترین' },
  { id: 3, name: 'بیمه آسیا', price: '۳,۴۵۰,۰۰۰', oldPrice: null, rating: 4.6, count: 920, color: '3b82f6', badge: null },
  { id: 4, name: 'بیمه پارسیان', price: '۳,۵۵۰,۰۰۰', oldPrice: null, rating: 4.7, count: 600, color: 'ef4444', badge: null },
];

interface InsuranceModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string | null;
}

export const InsuranceModal: React.FC<InsuranceModalProps> = ({ isOpen, onClose, defaultService }) => {
  const [step, setStep] = useState<'input' | 'list' | 'providers' | 'success'>('input');
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
  const [processingProviderId, setProcessingProviderId] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (defaultService) {
        // If coming from "Buy Online", show providers immediately
        setSelectedPolicy({
             type: defaultService,
             title: 'بیمه جدید',
             insurer: 'انتخاب نشده',
             status: 'new',
             expiry: '-'
        });
        setStep('providers');
      } else {
        // If coming from "My Policies", show input
        setStep('input');
        setInputValue('');
        setSelectedPolicy(null);
      }
      setProcessingProviderId(null);
    }
  }, [isOpen, defaultService]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('list');
    }, 1500);
  };

  const handlePolicyClick = (policy: any) => {
    setSelectedPolicy(policy);
    setStep('providers');
  };

  const handleBack = () => {
    if (step === 'providers') {
       if (defaultService) {
           onClose();
       } else {
           setStep('list'); 
           setSelectedPolicy(null);
       }
    } else if (step === 'list') {
        setStep('input');
    }
  };

  const handleSelectProvider = (providerId: number) => {
    setProcessingProviderId(providerId);
    setTimeout(() => {
        setProcessingProviderId(null);
        setStep('success');
    }, 2000);
  };

  if (!isOpen) return null;

  // Show back button logic
  const showBackButton = (step === 'list') || (step === 'providers' && !defaultService);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
       <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
          {/* Header */}
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                {showBackButton && (
                  <button onClick={handleBack} className="ml-2 p-1.5 hover:bg-white bg-gray-100 text-gray-600 rounded-full transition-colors">
                    <ArrowLeft size={18} />
                  </button>
                )}
                <h3 className="text-lg font-bold text-dark-brand">
                  {step === 'input' ? 'پیگیری بیمه‌نامه' : 
                   step === 'providers' ? 'انتخاب شرکت بیمه‌گر' : 
                   step === 'success' ? 'ثبت سفارش' :
                   'لیست بیمه‌نامه‌های شما'}
                </h3>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors bg-white p-1 rounded-full border border-gray-200">
                <X size={20} />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
                {step === 'input' && (
                    <form onSubmit={handleSearch} className="space-y-6">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-lime-brand/20 text-lime-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText size={32} />
                            </div>
                            <p className="text-gray-600 text-sm font-medium">
                            برای مشاهده وضعیت بیمه‌نامه‌های خود، شماره موبایل یا کد ملی ثبت شده را وارد کنید.
                            </p>
                        </div>
                        <div className="relative">
                            <input 
                            type="text" 
                            placeholder="شماره موبایل یا کد ملی"
                            className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-dark-brand focus:outline-none focus:border-lime-brand focus:ring-2 focus:ring-lime-brand/20 transition-all font-bold text-center dir-ltr placeholder:text-right"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            autoFocus
                            />
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        </div>
                        <Button 
                            type="submit" 
                            className="w-full py-3.5 text-lg shadow-lg shadow-lime-brand/20 text-dark-brand font-extrabold"
                            disabled={!inputValue || isLoading}
                        >
                            {isLoading ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="animate-spin" /> در حال جستجو...
                            </span>
                            ) : (
                            'استعلام بیمه‌نامه‌ها'
                            )}
                        </Button>
                    </form>
                )}

                {step === 'list' && (
                    <div className="space-y-4">
                        <div className="bg-blue-50 text-blue-800 p-3 rounded-xl text-xs font-bold flex justify-between items-center mb-4 border border-blue-100">
                             <span className="flex items-center gap-2"><User size={14} /> کاربر: {inputValue}</span>
                        </div>
                        {mockPolicies.map((policy) => (
                             <div key={policy.id} onClick={() => handlePolicyClick(policy)} className="border border-gray-100 rounded-2xl p-4 hover:border-lime-brand hover:bg-lime-50/20 cursor-pointer transition-all group bg-white relative overflow-hidden shadow-sm">
                                <div className="flex justify-between items-start mb-3 pl-6">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 rounded-xl ${policy.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}><ShieldCheck size={22} /></div>
                                        <div>
                                            <h4 className="font-bold text-dark-brand text-sm group-hover:text-lime-700 transition-colors">{policy.type}</h4>
                                            <p className="text-xs text-gray-500 font-medium mt-1">{policy.insurer} - {policy.title}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${policy.status === 'active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>{policy.status === 'active' ? 'فعال' : 'منقضی'}</span>
                                </div>
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-lime-600 transition-all"><ChevronRight size={18} /></div>
                             </div>
                        ))}
                    </div>
                )}

                {step === 'providers' && selectedPolicy && (
                    <div className="space-y-4 animate-in slide-in-from-right-8 duration-300">
                        <div className="bg-gray-900 text-white p-5 rounded-2xl shadow-lg mb-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-lime-brand opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="relative z-10">
                                <h4 className="font-bold text-lg mb-1 flex items-center gap-2">{defaultService ? 'خرید' : 'تمدید'} {selectedPolicy.type}</h4>
                                <p className="text-xs text-gray-400">مورد بیمه: <span className="text-gray-200 font-bold">{selectedPolicy.title}</span></p>
                            </div>
                        </div>
                        <div className="space-y-3 pb-2">
                            {mockProviders.map((provider) => (
                                <div key={provider.id} className={`bg-white border rounded-2xl p-4 transition-all relative overflow-hidden group ${provider.badge === 'ارزان‌ترین' ? 'border-lime-brand shadow-md' : 'border-gray-200 hover:border-gray-300'}`}>
                                    {provider.badge && <div className={`absolute top-0 left-0 text-[9px] font-bold px-2 py-1 rounded-br-xl ${provider.badge === 'ارزان‌ترین' ? 'bg-lime-brand text-dark-brand' : 'bg-dark-brand text-white'}`}>{provider.badge}</div>}
                                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                                        <div className="flex items-center gap-3 w-full sm:w-auto">
                                            <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center p-1 border border-gray-100 shrink-0">
                                                <img src={`https://ui-avatars.com/api/?name=${provider.name.replace('بیمه ', '')}&background=${provider.color}&color=fff&size=128&bold=true`} alt={provider.name} className="w-full h-full rounded-lg object-cover" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-extrabold text-dark-brand text-sm">{provider.name}</span>
                                                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium mt-1">
                                                    <div className="flex items-center gap-0.5"><Star size={10} className="fill-amber-400 text-amber-400" /><span className="text-dark-brand font-bold">{provider.rating}</span></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between w-full sm:w-auto gap-3 border-t sm:border-t-0 border-gray-50 pt-3 sm:pt-0 mt-2 sm:mt-0">
                                            <div className="flex flex-col items-end">
                                                {provider.oldPrice && <span className="text-[10px] text-gray-400 line-through decoration-red-400">{provider.oldPrice}</span>}
                                                <span className="text-sm font-black text-dark-brand">{provider.price} <span className="text-[10px] font-bold text-gray-500">ت</span></span>
                                            </div>
                                            <Button onClick={() => handleSelectProvider(provider.id)} disabled={!!processingProviderId} className={`h-10 px-5 text-xs font-bold rounded-xl min-w-[90px] ${processingProviderId === provider.id ? 'bg-gray-100 text-gray-400' : provider.badge === 'ارزان‌ترین' ? 'bg-lime-brand hover:bg-lime-400' : 'bg-dark-brand text-white hover:bg-gray-800'}`}>{processingProviderId === provider.id ? <Loader2 className="animate-spin mx-auto" size={16} /> : 'انتخاب'}</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 'success' && (
                    <div className="flex flex-col items-center justify-center text-center py-8 animate-in zoom-in-95">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-100"><Check size={40} strokeWidth={3} /></div>
                        <h4 className="text-xl font-extrabold text-dark-brand mb-2">سفارش با موفقیت ثبت شد</h4>
                        <p className="text-gray-500 text-sm mb-8 px-4 leading-6">کد رهگیری: INV-2024-88<br/>کارشناسان ما به زودی با شما تماس می‌گیرند.</p>
                        <Button onClick={onClose} className="w-full bg-gray-100 text-dark-brand hover:bg-gray-200 font-bold">بازگشت</Button>
                    </div>
                )}
            </div>
       </div>
    </div>
  );
};