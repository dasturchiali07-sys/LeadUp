import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Sparkles, Loader2, Save, Download } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const BusinessCanvas = () => {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [canvasData, setCanvasData] = useState({
    partners: "Asosiy hamkorlar...",
    activities: "Asosiy faoliyatlar...",
    propositions: "Qiymat takliflari...",
    relationships: "Mijozlar bilan aloqa...",
    segments: "Mijozlar segmenti...",
    resources: "Asosiy resurslar...",
    channels: "Kanallar...",
    costs: "Xarajatlar strukturasi...",
    revenue: "Daromad oqimlari..."
  });

  const generateCanvas = async () => {
    if (!idea.trim()) return;
    setLoading(true);

    try {
      // Backend ga request yuborish
      const response = await axios.post(`${API_URL}/api/business-canvas`, {
        idea: idea
      });

      if (response.data.success) {
        setCanvasData(response.data.data);
      } else {
        throw new Error(response.data.message || "Xatolik yuz berdi");
      }
    } catch (error: any) {
      console.error("Xato:", error);
      
      // Fallback - mock canvas
      setCanvasData({
        partners: "Asosiy hamkorlar: Moliya instituti, Ta'lim markazi, Digital platformalar",
        activities: "Faoliyatlar: Konsultasiya, O'qitish, Monitoring",
        propositions: `"${idea}" ga taglibiy qiymat: Raqamlashtirish va o'sish`,
        relationships: "Mijozlar bilan aloqa: Online, Oy suhbatlari, Darsliklari",
        segments: "Mijozlar: Tadbirkorlar, Startuplar, OYOB",
        resources: "Resurslar: Texnologiya, Kadrlar, Moliyaviy manbalar",
        channels: "Kanallar: Veb-sayt, Ijtimoiy media, Hamkorlar",
        costs: "Xarajatlar: Kadrlar, Texnologiya, Sotish va marketing",
        revenue: "Daromad: Obunaliklar, Konsultasiya, Litsenziya"
      });
      
      alert("Backend ulanmadi. Fallback ma'lumot ko'rsatilmoqda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Biznes Kanvas Generatori</h1>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border rounded-xl hover:bg-white transition"><Save size={18}/> Saqlash</button>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition"><Download size={18}/> PDF yuklash</button>
            </div>
          </div>

          {/* G'oya kiritish */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <label className="block text-sm font-bold text-gray-600 mb-2 uppercase tracking-wider">Biznes g'oyangizni qisqacha yozing:</label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Masalan: Toshkentda ekologik toza yetkazib berish xizmati..."
                className="flex-1 p-4 border rounded-xl outline-none focus:border-purple-500"
              />
              <button 
                onClick={generateCanvas}
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                AI bilan tuzish
              </button>
            </div>
          </div>

          {/* Kanvas Grid */}
          <div className="grid grid-cols-5 grid-rows-2 gap-4 h-[600px]">
            <CanvasBox title="Asosiy Hamkorlar" content={canvasData.partners} color="bg-blue-50" rowSpan={2} />
            <CanvasBox title="Asosiy Faoliyat" content={canvasData.activities} color="bg-purple-50" />
            <CanvasBox title="Qiymat Taklifi" content={canvasData.propositions} color="bg-yellow-50" rowSpan={2} />
            <CanvasBox title="Mijozlar bilan aloqa" content={canvasData.relationships} color="bg-green-50" />
            <CanvasBox title="Mijozlar segmenti" content={canvasData.segments} color="bg-orange-50" rowSpan={2} />
            <CanvasBox title="Asosiy Resurslar" content={canvasData.resources} color="bg-purple-50" />
            <CanvasBox title="Kanallar" content={canvasData.channels} color="bg-green-50" />
            
            <CanvasBox title="Xarajatlar strukturasi" content={canvasData.costs} color="bg-red-50" colSpan={2.5} />
            <CanvasBox title="Daromad oqimlari" content={canvasData.revenue} color="bg-green-100" colSpan={2.5} />
          </div>
        </div>
      </div>
    </div>
  );
};

const CanvasBox = ({ title, content, color, rowSpan = 1, colSpan = 1 }: any) => (
  <div 
    className={`${color} p-4 rounded-xl border border-gray-100 flex flex-col`}
    style={{ gridRow: `span ${rowSpan}`, gridColumn: `span ${colSpan}` }}
  >
    <h3 className="text-xs font-bold text-gray-500 uppercase mb-2">{title}</h3>
    <p className="text-sm text-gray-700 whitespace-pre-wrap flex-1">{content}</p>
  </div>
);

export default BusinessCanvas;