import React from 'react';
import Sidebar from '../components/Sidebar';
import { Star, Zap, Shield, Check, X } from 'lucide-react';

const Pricing = () => {
    const plans = [
        {
            name: "Boshlang'ich",
            price: "Bepul",
            desc: "Yangi boshlovchilar uchun",
            icon: <Star size={24} className="text-gray-500"/>,
            features: [
                "Boshqaruv Paneli",
                "Video Darslar",
                "Yangiliklar",
                "Cheklangan AI suhbat",
            ],
            notIncluded: ["Biznes Kanvas", "Moliya Kalkulyatorlari", "Hamkorlar bazasi"],
            button: "Hozirgi reja",
            active: false,
            color: "border-gray-200"
        },
        {
            name: "Tadbirkor (Pro)",
            price: "99,000 so'm",
            period: "/oyiga",
            desc: "Jiddiy biznes egalari uchun",
            icon: <Zap size={24} className="text-yellow-500"/>,
            features: [
                "Barcha Boshlang'ich funksiyalar",
                "Cheksiz AI Yordamchi",
                "Biznes Kanvas (To'liq)",
                "Moliya Kalkulyatorlari",
                "Vazifalar (Kanban)",
            ],
            notIncluded: ["Mentor bilan suhbat", "Investitsiya jalb qilish"],
            button: "Pro ga o'tish",
            active: true, // Bu eng ommabop reja
            color: "border-purple-500 ring-4 ring-purple-100"
        },
        {
            name: "Biznes (VIP)",
            price: "499,000 so'm",
            period: "/oyiga",
            desc: "Katta maqsadlar uchun",
            icon: <Shield size={24} className="text-blue-500"/>,
            features: [
                "Barcha Pro imkoniyatlar",
                "Hamkorlar bazasi (Networking)",
                "Shaxsiy Mentor",
                "Yuridik maslahat",
                "Investitsiya tahlili"
            ],
            notIncluded: [],
            button: "Bog'lanish",
            active: false,
            color: "border-blue-200"
        }
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Rejangizni tanlang</h1>
                    <p className="text-gray-500 text-lg">
                        Biznesingizni keyingi bosqichga olib chiqish uchun mos tarifni tanlang. 
                        Istalgan vaqtda bekor qilishingiz mumkin.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto pb-8">
                    {plans.map((plan, idx) => (
                        <div key={idx} className={`bg-white rounded-2xl p-8 shadow-lg flex flex-col border ${plan.color} relative transition transform hover:-translate-y-1 hover:shadow-xl`}>
                            {plan.active && (
                                <span className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-wider">
                                    Eng mashhur
                                </span>
                            )}

                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-xl bg-gray-50">
                                    {plan.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">{plan.name}</h3>
                                    <p className="text-xs text-gray-500">{plan.desc}</p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <span className="text-3xl font-bold text-gray-800">{plan.price}</span>
                                {plan.period && <span className="text-gray-500 text-sm">{plan.period}</span>}
                            </div>

                            <div className="flex-1 space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                        <Check size={18} className="text-green-500 shrink-0"/>
                                        <span>{feature}</span>
                                    </div>
                                ))}
                                {plan.notIncluded.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm text-gray-400">
                                        <X size={18} className="shrink-0"/>
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-3 rounded-xl font-bold transition ${
                                plan.active
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-purple-200'
                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                            }`}>
                                {plan.button}
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Pricing;