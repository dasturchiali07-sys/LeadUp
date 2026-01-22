import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Calculator, DollarSign, Percent, RefreshCw } from 'lucide-react';

const Calculators = () => {
    // --- 1. KREDIT KALKULYATORI UCHUN STATE ---
    const [loan, setLoan] = useState({ amount: '', rate: '', months: '' });
    const [loanResult, setLoanResult] = useState(null);

    const calculateLoan = () => {
        const p = parseFloat(loan.amount);
        const r = parseFloat(loan.rate) / 100 / 12; // Oylik foiz
        const n = parseFloat(loan.months);
        if (p && r && n) {
            // Annuitet formulasi
            const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            setLoanResult(monthly);
        }
    };

    // --- 2. FOYDA (MARJA) KALKULYATORI UCHUN STATE ---
    const [margin, setMargin] = useState({ cost: '', price: '' });

    // Natijalarni hisoblash
    const cost = parseFloat(margin.cost) || 0;
    const price = parseFloat(margin.price) || 0;
    const profit = price - cost;
    const marginPercent = price > 0 ? (profit / price) * 100 : 0;

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                    <Calculator className="text-purple-600" />
                    Moliyaviy Hisob-kitob
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* 1. KREDIT KALKULYATORI */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                                <DollarSign size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-700">Kredit Hisoblagich</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Kredit summasi (so'm)</label>
                                <input 
                                    type="number" 
                                    value={loan.amount} 
                                    onChange={(e) => setLoan({ ...loan, amount: e.target.value })} 
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                                    placeholder="Masalan: 100000000" 
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Yillik foiz (%)</label>
                                    <input 
                                        type="number" 
                                        value={loan.rate} 
                                        onChange={(e) => setLoan({ ...loan, rate: e.target.value })} 
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                                        placeholder="24" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Muddat (oy)</label>
                                    <input 
                                        type="number" 
                                        value={loan.months} 
                                        onChange={(e) => setLoan({ ...loan, months: e.target.value })} 
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                                        placeholder="12" 
                                    />
                                </div>
                            </div>

                            <button onClick={calculateLoan} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                                Hisoblash
                            </button>

                            {loanResult !== null && (
                                <div className="mt-4 p-4 bg-blue-50 rounded-xl text-center animate-pulse">
                                    <p className="text-sm text-gray-500">Oylik to'lov:</p>
                                    <p className="text-2xl font-bold text-blue-700">
                                        {loanResult.toLocaleString('uz-UZ', { maximumFractionDigits: 0 })} so'm
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* 2. MARJA (FOYDA) KALKULYATORI */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-green-100 p-3 rounded-lg text-green-600">
                                <Percent size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-700">Sof Foyda (Marja)</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Tannarx (Xarajat)</label>
                                <input 
                                    type="number" 
                                    value={margin.cost} 
                                    onChange={(e) => setMargin({ ...margin, cost: e.target.value })} 
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                                    placeholder="Mahsulot tannarxi..." 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Sotuv narxi</label>
                                <input 
                                    type="number" 
                                    value={margin.price} 
                                    onChange={(e) => setMargin({ ...margin, price: e.target.value })} 
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                                    placeholder="Qanchaga sotmoqchisiz?" 
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="p-4 bg-green-50 rounded-xl text-center">
                                    <p className="text-xs text-gray-500 uppercase">Sof Foyda</p>
                                    <p className={`text-xl font-bold ${profit >= 0 ? 'text-green-700' : 'text-red-600'}`}>
                                        {profit.toLocaleString()} so'm
                                    </p>
                                </div>
                                <div className="p-4 bg-purple-50 rounded-xl text-center">
                                    <p className="text-xs text-gray-500 uppercase">Marja (%)</p>
                                    <p className="text-xl font-bold text-purple-700">
                                        {marginPercent.toFixed(1)}%
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 p-3 rounded-lg">
                                <RefreshCw size={16} />
                                <span>Natijalar avtomatik hisoblanadi</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Calculators;