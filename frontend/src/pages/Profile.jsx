import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Camera, User, Mail, Save, Lock, Bell, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        name: "Ali Valiyev",
        email: "ali.dev@example.com",
        role: "Tadbirkor",
        bio: "Texnologiya va innovatsiyalarga qiziqaman. LeadUP loyihasi asoschisi."
    });
    const [notifications, setNotifications] = useState(true);

    const handleSave = () => {
        alert("Ma'lumotlar muvaffaqiyatli saqlandi!");
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Profil Sozlamalari</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* 1. Chap taraf - Shaxsiy ma'lumotlar */}
                    <div className="lg:col-span-2 space-y-6">
                        
                        {/* Profil kartasi */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative">
                                    <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-2xl font-bold text-purple-600 border-4 border-white shadow-md">
                                        {user.name[0]}
                                    </div>
                                    <button className="absolute bottom-0 right-0 bg-gray-900 text-white p-1.5 rounded-full hover:bg-gray-700 transition">
                                        <Camera size={14}/>
                                    </button>
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                                    <p className="text-gray-500">{user.role}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">To'liq ism</label>
                                    <div className="relative">
                                        <User size={18} className="absolute left-3 top-3 text-gray-400"/>
                                        <input 
                                            type="text" 
                                            value={user.name} 
                                            onChange={(e) => setUser({ ...user, name: e.target.value })} 
                                            className="w-full pl-10 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Email manzil</label>
                                    <div className="relative">
                                        <Mail size={18} className="absolute left-3 top-3 text-gray-400"/>
                                        <input 
                                            type="email" 
                                            value={user.email} 
                                            onChange={(e) => setUser({ ...user, email: e.target.value })} 
                                            className="w-full pl-10 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Men haqimda (Bio)</label>
                                    <textarea 
                                        rows={3} 
                                        value={user.bio} 
                                        onChange={(e) => setUser({ ...user, bio: e.target.value })} 
                                        className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button onClick={handleSave} className="flex items-center gap-2 bg-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition">
                                    <Save size={18}/>
                                    Saqlash
                                </button>
                            </div>
                        </div>

                        {/* Xavfsizlik */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Lock size={20} className="text-purple-600"/>
                                Xavfsizlik
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Eski parol</label>
                                    <input type="password" placeholder="********" className="w-full px-4 py-2.5 border rounded-xl outline-none focus:border-purple-500"/>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1">Yangi parol</label>
                                        <input type="password" placeholder="********" className="w-full px-4 py-2.5 border rounded-xl outline-none focus:border-purple-500"/>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1">Parolni tasdiqlang</label>
                                        <input type="password" placeholder="********" className="w-full px-4 py-2.5 border rounded-xl outline-none focus:border-purple-500"/>
                                    </div>
                                </div>
                                <button className="text-purple-600 font-medium text-sm hover:underline">Parolni yangilash</button>
                            </div>
                        </div>
                    </div>

                    {/* 2. O'ng taraf - Qo'shimcha sozlamalar */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Bell size={20} className="text-orange-500"/>
                                Bildirishnomalar
                            </h3>
                            <div className="flex items-center justify-between py-2">
                                <span className="text-gray-600">Email xabarnomalar</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        checked={notifications} 
                                        onChange={() => setNotifications(!notifications)} 
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Yangi grantlar va yangiliklar haqida xabar olish.</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg">
                            <Shield size={32} className="mb-4 opacity-80"/>
                            <h3 className="text-lg font-bold mb-2">Pro akkauntga o'ting</h3>
                            <p className="text-sm opacity-90 mb-4">Cheklovsiz imkoniyatlar va mentorlar bilan suhbat.</p>
                            <button onClick={() => navigate('/pricing')} className="w-full bg-white text-purple-700 py-2 rounded-lg font-bold hover:bg-gray-100 transition">
                                Tariflarni ko'rish
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;