import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true); // Xabar yuborilganini ko'rsatish
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
            {/* Fon rasmi qatlami */}
            <div 
                className="absolute top-0 left-0 w-full h-full z-0" 
                style={{ 
                    backgroundImage: "url('/company-bg.jpg')", 
                    backgroundSize: 'cover', 
                    backgroundPosition: 'center' 
                }}
            ></div>
            
            {/* Shaffof qora qatlam */}
            <div className="absolute inset-0 bg-gray-900/70 z-10 backdrop-blur-[3px]"></div>

            <div className="relative z-20 w-full max-w-md p-6 animate-fade-in-up">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl text-center">
                    
                    {!sent ? (
                        <>
                            <h1 className="text-2xl font-bold text-white mb-2">Parolni unutdingizmi?</h1>
                            <p className="text-gray-300 text-sm mb-6">Email manzilingizni kiriting va biz sizga tiklash havolasini yuboramiz.</p>
                            
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-300" />
                                    </div>
                                    <input 
                                        type="email" 
                                        required 
                                        placeholder="name@company.com" 
                                        className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 transition focus:bg-white/10 outline-none"
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                                >
                                    Yuborish <Send size={18} />
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                                <Send size={32} />
                            </div>
                            <h2 className="text-xl font-bold text-white mb-2">Havola yuborildi!</h2>
                            <p className="text-gray-300 text-sm mb-6">Emailingizni tekshiring. Parolni tiklash bo'yicha ko'rsatma yubordik.</p>
                        </div>
                    )}

                    <div className="mt-6 border-t border-white/10 pt-4">
                        <Link to="/" className="flex items-center justify-center gap-2 text-gray-300 hover:text-white transition text-sm">
                            <ArrowLeft size={16} /> Ortga qaytish
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;