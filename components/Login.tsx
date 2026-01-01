
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Mail, User as UserIcon, ShieldCheck, ArrowRight, RefreshCcw, Camera, Upload, Phone } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'info' | 'verify'>('info');
  const [contact, setContact] = useState('');
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>(undefined);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (contact && name) {
      setLoading(true);
      // محاكاة إرسال الكود
      setTimeout(() => {
        setLoading(false);
        setStep('verify');
        setError('');
        alert(`نظام أركان: تم إرسال رمز التحقق (123456) إلى ${contact}`);
      }, 1500);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '123456') {
      setLoading(true);
      setTimeout(() => {
        onLogin({
          id: 'u' + Date.now(),
          name,
          email: method === 'email' ? contact : 'phone_user@arkan.com',
          avatar: avatar,
        });
      }, 1000);
    } else {
      setError('رمز التحقق غير صحيح. الرمز هو 123456');
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-black items-center justify-center p-6" dir="rtl">
      <div className="w-full bg-white rounded-[3rem] p-8 shadow-2xl border-t-8 border-arkanGold">
        
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 border-4 border-arkanGold rotate-45 flex items-center justify-center bg-black mb-4 shadow-xl">
            <span className="-rotate-45 text-arkanGold text-3xl font-black">A</span>
          </div>
          <h1 className="text-2xl font-black text-black mb-1">فريق أركان</h1>
          <p className="text-black/60 text-xs font-bold uppercase tracking-widest">
            {step === 'info' ? 'تأمين الوصول للنظام' : 'تأكيد الهوية الرقمية'}
          </p>
        </div>

        {step === 'info' ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div className="flex flex-col items-center mb-4">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative w-24 h-24 border-2 border-dashed border-black rounded-full flex items-center justify-center cursor-pointer overflow-hidden bg-slate-50"
              >
                {avatar ? (
                  <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-8 h-8 text-black/20" />
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <p className="text-[10px] font-black text-black mt-2">الصورة الشخصية</p>
            </div>

            <div className="relative">
              <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-black w-5 h-5 opacity-40" />
              <input
                required
                placeholder="اسمك الكامل"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-black/10 p-4 pr-12 rounded-2xl outline-none font-black text-black placeholder-black/30"
              />
            </div>

            <div className="flex gap-2 mb-2">
              <button 
                type="button" 
                onClick={() => setMethod('email')}
                className={`flex-1 py-2 rounded-xl text-[10px] font-black border transition-all ${method === 'email' ? 'bg-black text-white border-black' : 'bg-white text-black border-black/10'}`}
              >البريد الإلكتروني</button>
              <button 
                type="button" 
                onClick={() => setMethod('phone')}
                className={`flex-1 py-2 rounded-xl text-[10px] font-black border transition-all ${method === 'phone' ? 'bg-black text-white border-black' : 'bg-white text-black border-black/10'}`}
              >رقم الهاتف</button>
            </div>

            <div className="relative">
              {method === 'email' ? <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-black w-5 h-5 opacity-40" /> : <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-black w-5 h-5 opacity-40" />}
              <input
                required
                type={method === 'email' ? 'email' : 'tel'}
                placeholder={method === 'email' ? 'example@arkan.com' : '05XXXXXXXX'}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full bg-slate-50 border border-black/10 p-4 pr-12 rounded-2xl outline-none font-black text-black placeholder-black/30"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-black text-arkanGold p-4 rounded-2xl font-black text-lg shadow-xl border-b-4 border-arkanGold active:scale-95 transition-all mt-4 flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : 'إرسال كود التحقق'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="text-center">
              <p className="text-xs text-black font-bold mb-4">
                أدخل الرمز المرسل إلى <br/> <span className="font-black">{contact}</span>
              </p>
            </div>

            <div className="relative">
              <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-black w-5 h-5 opacity-40" />
              <input
                required
                autoFocus
                maxLength={6}
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full bg-slate-50 border border-black/10 p-4 pr-12 rounded-2xl outline-none font-black text-black text-center tracking-[0.5em] text-xl"
              />
            </div>

            {error && <p className="text-red-500 text-[10px] text-center font-black">{error}</p>}

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-black text-arkanGold p-4 rounded-2xl font-black text-lg border-b-4 border-arkanGold shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : 'دخول النظام'}
            </button>
            
            <button
              type="button"
              onClick={() => setStep('info')}
              className="w-full text-black/40 text-xs font-black hover:text-black transition flex items-center justify-center gap-1"
            >
              <ArrowRight className="w-4 h-4" /> تعديل البيانات
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
