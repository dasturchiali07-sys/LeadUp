import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Search, Briefcase, MapPin, UserPlus, Check } from 'lucide-react';

const Networking = () => {
    // Soxta foydalanuvchilar bazasi
    const [users, setUsers] = useState([
        { id: 1, name: "Azizbek Rahimov", role: "Investor", company: "Angel Club", location: "Toshkent", tags: ["Fintech", "E-commerce"], connected: false },
        { id: 2, name: "Malika Karimova", role: "Startaper", company: "EduTech Loyiha", location: "Samarqand", tags: ["Ta'lim", "AI"], connected: false },
        { id: 3, name: "Jahongir Pulatov", role: "Dasturchi", company: "Freelance", location: "Farg'ona", tags: ["React", "Node.js"], connected: false },
        { id: 4, name: "Dilnoza Aliyeva", role: "Marketolog", company: "Digital Agency", location: "Toshkent", tags: ["SMM", "Target"], connected: false },
        { id: 5, name: "Otabek Nur", role: "Mentor", company: "Business School", location: "Buxoro", tags: ["Boshqaruv", "Moliya"], connected: false },
        { id: 6, name: "Sardor K.", role: "Startaper", company: "AgroTech", location: "Xorazm", tags: ["Qishloq xo'jaligi"], connected: false },
    ]);
    const [filter, setFilter] = useState("Barchasi");

    // "Ulanish" tugmasini bosganda
    const handleConnect = (id) => {
        setUsers(users.map((user) =>
            user.id === id ? { ...user, connected: !user.connected } : user
        ));
    };

    // Rol bo'yicha ranglar
    const getRoleColor = (role) => {
        switch (role) {
            case 'Investor': return 'bg-green-100 text-green-700 border-green-200';
            case 'Startaper': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'Dasturchi': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    // Filtrlash
    const filteredUsers = filter === "Barchasi"
        ? users
        : users.filter((user) => user.role === filter);

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                
                {/* Header va Qidiruv */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Hamkorlar</h1>
                        <p className="text-gray-500">Loyihangiz uchun eng kerakli insonlarni toping</p>
                    </div>
                    
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-3 text-gray-400" size={20}/>
                        <input 
                            type="text" 
                            placeholder="Ism yoki sohani qidiring..." 
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                    </div>
                </div>

                {/* Kategoriyalar (Filter) */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {["Barchasi", "Investor", "Startaper", "Dasturchi", "Marketolog", "Mentor"].map((cat) => (
                        <button 
                            key={cat} 
                            onClick={() => setFilter(cat)} 
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                                filter === cat
                                ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                                : 'bg-white text-gray-600 hover:bg-gray-100 border'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Foydalanuvchilar Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map((user) => (
                        <div key={user.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col">
                            
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-xl font-bold text-gray-600">
                                    {user.name[0]}
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRoleColor(user.role)}`}>
                                    {user.role}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-800 mb-1">{user.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <Briefcase size={14}/>
                                <span>{user.company}</span>
                                <span className="text-gray-300">|</span>
                                <MapPin size={14}/>
                                <span>{user.location}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {user.tags.map((tag, i) => (
                                    <span key={i} className="bg-gray-50 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <button 
                                onClick={() => handleConnect(user.id)} 
                                className={`mt-auto w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition ${
                                    user.connected
                                    ? 'bg-green-50 text-green-600 border border-green-200'
                                    : 'bg-gray-900 text-white hover:bg-gray-800'
                                }`}
                            >
                                {user.connected ? (
                                    <><Check size={18}/> So'rov yuborildi</>
                                ) : (
                                    <><UserPlus size={18}/> Ulanish</>
                                )}
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Networking;