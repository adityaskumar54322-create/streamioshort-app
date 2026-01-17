import React, { useState } from 'react';
import { X, ArrowRight, ShieldCheck, Mail, Smartphone } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (method: 'phone' | 'google') => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Input, 2: OTP
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) {
        alert("Please enter a valid mobile number");
        return;
    }
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        setStep(2);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4 && otp.length !== 6) {
        alert("Invalid Code");
        return;
    }
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        onLoginSuccess('phone');
        onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#0f0f0f] flex flex-col animate-in fade-in duration-300">
      
      {/* Top Navigation */}
      <div className="flex justify-end p-6">
        <button 
          onClick={onClose} 
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
         
         <div className="w-full max-w-md">
            
            <div className="text-center mb-8">
               <h1 className="text-3xl font-bold text-white mb-2">StreamioShort</h1>
               <p className="text-gray-400">Login to your account to continue</p>
            </div>

            <div className="bg-[#181818] border border-[#272727] rounded-3xl p-8 shadow-2xl">
               
               {/* Method 1: Mobile OTP */}
               {step === 1 ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                     <div className="flex items-center gap-2 text-white mb-2">
                        <Smartphone size={20} className="text-[#06b6d4]" />
                        <span className="font-semibold">Mobile Number</span>
                     </div>
                     <div className="flex items-center bg-[#0f0f0f] border border-[#333] rounded-xl px-4 py-1 focus-within:border-[#06b6d4] transition-colors">
                           <span className="text-white font-medium pr-3 border-r border-[#333]">+91</span>
                           <input 
                              type="tel" 
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                              className="w-full bg-transparent py-3 pl-3 text-white text-lg outline-none placeholder-gray-600 font-medium"
                              placeholder="00000 00000"
                              autoFocus
                           />
                     </div>
                     <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-white text-black font-bold text-lg py-3 rounded-xl hover:bg-gray-200 transition-colors"
                     >
                        {loading ? 'Sending OTP...' : 'Get OTP'}
                     </button>
                  </form>
               ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-6">
                     <div className="text-center">
                        <p className="text-gray-400 text-sm mb-4">
                           Enter code sent to <span className="text-white font-bold">+91 {phoneNumber}</span>
                        </p>
                     </div>
                     <input 
                        type="text" 
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full bg-[#0f0f0f] border border-[#333] rounded-xl py-4 text-center text-white text-3xl tracking-[0.5em] outline-none focus:border-[#06b6d4]"
                        maxLength={6}
                        autoFocus
                        placeholder="000000"
                     />
                     <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-[#06b6d4] text-white font-bold text-lg py-3 rounded-xl hover:opacity-90"
                     >
                        {loading ? 'Verifying...' : 'Verify Login'}
                     </button>
                     <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:text-white">Change Number</button>
                  </form>
               )}

               {/* Divider */}
               <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#333]"></div></div>
                  <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#181818] px-2 text-gray-500">Or</span></div>
               </div>

               {/* Method 2: Google */}
               <button 
                  onClick={() => onLoginSuccess('google')}
                  className="w-full bg-[#272727] text-white font-medium py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-[#333] border border-[#333] transition-colors"
               >
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                  Continue with Google
               </button>

            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-sm">
               <ShieldCheck size={16} />
               <span>100% Secure Login</span>
            </div>

         </div>
      </div>
    </div>
  );
};

export default AuthModal;