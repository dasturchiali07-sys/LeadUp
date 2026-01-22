import React from 'react';
import Sidebar from '../components/Sidebar';
import { 
  Calendar, 
  DollarSign, 
  Users, 
  PieChart, 
  Activity, 
  ArrowUpRight, 
  TrendingUp, 
  Briefcase, 
  ArrowRight 
} from 'lucide-react';

const Dashboard = () => {
    const userName = localStorage.getItem('userName') || "Tadbirkor";

    const stats = [
        { title: "Umumiy Tushum", val: "128.4 mln", icon: DollarSign, color: "text-purple-600 bg-purple-100", trend: "+12.5%", tColor: "text-green-500" },
        { title: "Faol Mijozlar", val: "1,245 ta", icon: Users, color: "text-blue-600 bg-blue-100", trend: "+4.2%", tColor: "text-green-500" },
        { title: "Oylik Xarajat", val: "45.2 mln", icon: PieChart, color: "text-orange-600 bg-orange-100", trend: "-2.1%", tColor: "text-green-500" },
        { title: "Sof Foyda", val: "83.2 mln", icon: Activity, color: "text-green-600 bg-green-100", trend: "+8.4%", tColor: "text-green-500" },
    ];

    const chartData = [35, 45, 30, 60, 55, 75, 50, 65, 80, 70, 85, 95];
    const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

    const tasks = [
        { title: "Soliq hisoboti", date: "Ertaga", tag: "Moliya", color: "text-red-600 bg-red-50" },
        { title: "Hamkorlar bilan uchrashuv", date: "25 Yan", tag: "Biznes", color: "text-blue-600 bg-blue-50" }
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Salom, {userName}! 👋</h1>
                        <p className="text-gray-500">Biznesingizning bugungi holati va rejalari.</p>
                    </div>
                    <button className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg hover:bg-purple-700 transition flex items-center gap-2">
                        <Calendar size={20}/>
                        Reja qo'shish
                    </button>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <stat.icon size={24}/>
                                </div>
                                <span className={`flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg text-xs font-bold ${stat.tColor}`}>
                                    {stat.trend} <ArrowUpRight size={14}/>
                                </span>
                            </div>
                            <p className="text-gray-500 text-sm">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.val}</h3>
                        </div>
                    ))}
                </div>

                {/* Charts and Plans */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                <TrendingUp className="text-purple-600"/>
                                Yillik O'sish Dinamikasi
                            </h3>
                        </div>
                        <div className="flex items-end justify-between h-64 gap-2 mt-8">
                            {chartData.map((h, i) => (
                                <div key={i} className="w-full flex flex-col items-center gap-2 group">
                                    <div className="w-full bg-purple-50 rounded-t-lg relative h-full flex items-end">
                                        <div 
                                            className="w-full bg-gradient-to-t from-purple-600 to-indigo-500 rounded-t-lg transition-all duration-500 group-hover:opacity-90" 
                                            style={{ height: `${h}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-[10px] text-gray-400 font-bold uppercase">
                                        {months[i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Briefcase className="text-orange-500"/>
                            Muhim Vazifalar
                        </h3>
                        <div className="space-y-4">
                            {tasks.map((task, i) => (
                                <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition cursor-pointer">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-bold text-[10px] ${task.color}`}>
                                        {task.date}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm">{task.title}</h4>
                                        <span className="text-[10px] text-gray-400">#{task.tag}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 border border-gray-100 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition text-sm flex items-center justify-center gap-2">
                            Barchasini ko'rish <ArrowRight size={16}/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;