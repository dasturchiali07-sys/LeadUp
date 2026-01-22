import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, CheckCircle, ArrowRight } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Parollar mos kelmadi!");
            return;
        }
        // Muvaffaqiyatli ro'yxatdan o'tish simulyatsiyasi
        localStorage.setItem('token', 'fake-jwt-token');
        localStorage.setItem('userName', formData.name); // Ismni Dashboard uchun saqlaymiz
        navigate('/dashboard');
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
            {/* Fon Rasmi */}
            <div 
                className="absolute top-0 left-0 w-full h-full z-0" 
                style={{ 
                    backgroundImage: "url('/company-bg.jpg')", 
                    backgroundSize: 'cover', 
                    backgroundPosition: 'center' 
                }}
            ></div>
            <div className="absolute inset-0 bg-gray-900/70 z-10 backdrop-blur-[3px]"></div>

            <div className="relative z-20 w-full max-w-md p-6 animate-fade-in-up">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Yangi hisob</h1>
                        <p className="text-gray-300 text-sm">LeadUP platformasiga qo'shiling</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Ism */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-300"/>
                            </div>
                            <input 
                                type="text" 
                                required 
                                placeholder="To'liq ismingiz" 
                                className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 transition focus:bg-white/10 outline-none" 
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        {/* Email */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-300"/>
                            </div>
                            <input 
                                type="email" 
                                required 
                                placeholder="Email manzil" 
                                className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 transition focus:bg-white/10 outline-none" 
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        {/* Parol */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-300"/>
                            </div>
                            <input 
                                type="password" 
                                required 
                                placeholder="Parol o'ylab toping" 
                                className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 transition focus:bg-white/10 outline-none" 
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        {/* Parolni tasdiqlash */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <CheckCircle className="h-5 w-5 text-gray-300"/>
                            </div>
                            <input 
                                type="password" 
                                required 
                                placeholder="Parolni takrorlang" 
                                className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 transition focus:bg-white/10 outline-none" 
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg mt-4 flex items-center justify-center gap-2 hover:scale-[1.02] transition"
                        >
                            Ro'yxatdan o'tish <ArrowRight size={20}/>
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-400 text-sm">
                        Hisobingiz bormi? <Link to="/" className="text-white font-bold hover:underline">Kirish</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;