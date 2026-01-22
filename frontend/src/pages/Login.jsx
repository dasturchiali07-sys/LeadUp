import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.email && formData.password) {
            localStorage.setItem('token', 'fake-jwt-token');
            // Agar ro'yxatdan o'tganda ism kiritilmagan bo'lsa, default ism
            if (!localStorage.getItem('userName')) {
                localStorage.setItem('userName', 'Foydalanuvchi');
            }
            navigate('/dashboard');
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
            
            {/* 1. FON RASMI */}
            <div 
                className="absolute top-0 left-0 w-full h-full z-0" 
                style={{
                    backgroundImage: "url('/company-bg.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>

            {/* 2. QORA PARDA */}
            <div className="absolute inset-0 bg-gray-900/60 z-10 backdrop-blur-[2px]"></div>

            {/* 3. LOGIN FORMASI */}
            <div className="relative z-20 w-full max-w-md p-6 animate-fade-in-up">
                
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl">
                    
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Xush kelibsiz</h1>
                        <p className="text-gray-200 text-sm">LeadUP platformasiga kiring</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Email manzil</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-300 group-focus-within:text-white transition"/>
                                </div>
                                <input 
                                    type="email" 
                                    required 
                                    className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 focus:bg-white/10" 
                                    placeholder="name@company.com" 
                                    value={formData.email} 
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Parol</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-300 group-focus-within:text-white transition"/>
                                </div>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    className="block w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 focus:bg-white/10" 
                                    placeholder="••••••••" 
                                    value={formData.password} 
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <button 
                                    type="button" 
                                    onClick={() => setShowPassword(!showPassword)} 
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5"/> : <Eye className="h-5 w-5"/>}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center text-gray-300 hover:text-white cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-500 text-purple-600 focus:ring-purple-500 bg-transparent"/>
                                <span className="ml-2">Eslab qolish</span>
                            </label>
                            <Link to="/forgot-password" university-tag="Link" className="text-purple-300 hover:text-purple-200 font-medium transition">
                                Parolni unutdingizmi?
                            </Link>
                        </div>

                        <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg transform transition hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                            Kirish
                            <ArrowRight className="h-5 w-5"/>
                        </button>
                    </form>

                    <p className="mt-8 text-center text-gray-400 text-sm">
                        Hisobingiz yo'qmi?{' '}
                        <Link to="/register" className="text-white font-bold hover:underline">
                            Ro'yxatdan o'tish
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;