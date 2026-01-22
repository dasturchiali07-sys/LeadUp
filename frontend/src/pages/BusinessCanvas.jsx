import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import { Save, Download, Check, Image as ImageIcon } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const BusinessCanvas = () => {
  const [saved, setSaved] = useState(false);
  const canvasRef = useRef(null); 

  const [canvasData, setCanvasData] = useState({
    partners: "", activities: "", propositions: "",
    relationships: "", segments: "", resources: "",
    channels: "", costs: "", revenue: "",
  });

  // LocalStorage'dan ma'lumotni yuklash
  useEffect(() => {
    const savedData = localStorage.getItem("business_canvas_data");
    if (savedData) setCanvasData(JSON.parse(savedData));
  }, []);

  // Saqlash funksiyasi
  const handleSave = () => {
    localStorage.setItem("business_canvas_data", JSON.stringify(canvasData));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // Rasm (PNG) yuklash
  const downloadImage = async () => {
    const element = canvasRef.current;
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 3, useCORS: true });
    const link = document.createElement("a");
    link.download = "LeadUP-Biznes-Kanvas.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // PDF yuklash
  const downloadPDF = async () => {
    const element = canvasRef.current;
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("l", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("LeadUP-Biznes-Kanvas.pdf");
  };

  const handleInputChange = (field, value) => {
    setCanvasData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          
          {/* Header - Faqat boshqaruv tugmalari */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Biznes Kanvas</h1>
              <p className="text-gray-500 text-sm">Biznes modelingizni qo'lda kiriting va saqlang</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleSave} 
                className="flex items-center gap-2 px-6 py-2 bg-white border rounded-xl hover:shadow-md transition text-gray-700 font-medium"
              >
                {saved ? <Check className="text-green-500" size={18} /> : <Save size={18} />}
                {saved ? "Saqlandi" : "Saqlash"}
              </button>
              <button 
                onClick={downloadImage} 
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg transition font-medium"
              >
                <ImageIcon size={18} /> Rasm (PNG)
              </button>
              <button 
                onClick={downloadPDF} 
                className="flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 shadow-lg transition font-medium"
              >
                <Download size={18} /> PDF
              </button>
            </div>
          </div>

          {/* Canvas Table - Birinchi dizayn bo'yicha rangli bloklar */}
          <div ref={canvasRef} className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
             <div className="grid grid-cols-5 grid-rows-2 gap-3 h-[650px]">
                
                <CanvasBox title="Asosiy Hamkorlar" field="partners" value={canvasData.partners} onChange={handleInputChange} color="bg-blue-50" rowSpan={2} />
                
                <CanvasBox title="Asosiy Faoliyatlar" field="activities" value={canvasData.activities} onChange={handleInputChange} color="bg-purple-50" />
                
                <CanvasBox title="Qiymat Takliflari" field="propositions" value={canvasData.propositions} onChange={handleInputChange} color="bg-yellow-50" rowSpan={2} />
                
                <CanvasBox title="Mijozlar bilan aloqa" field="relationships" value={canvasData.relationships} onChange={handleInputChange} color="bg-green-50" />
                
                <CanvasBox title="Mijozlar segmenti" field="segments" value={canvasData.segments} onChange={handleInputChange} color="bg-orange-50" rowSpan={2} />
                
                <CanvasBox title="Asosiy Resurslar" field="resources" value={canvasData.resources} onChange={handleInputChange} color="bg-purple-50" />
                
                <CanvasBox title="Kanallar" field="channels" value={canvasData.channels} onChange={handleInputChange} color="bg-green-50" />
                
                {/* Pastki qator: Xarajatlar va Daromadlar */}
                <div className="col-span-5 grid grid-cols-2 gap-3 h-36 mt-2">
                   <CanvasBox title="Xarajatlar strukturasi" field="costs" value={canvasData.costs} onChange={handleInputChange} color="bg-red-50" />
                   <CanvasBox title="Daromad oqimlari" field="revenue" value={canvasData.revenue} onChange={handleInputChange} color="bg-emerald-50" />
                </div>

             </div>
          </div>
          <p className="text-center text-xs text-gray-400 mt-4 italic">LeadUP - Tadbirkorlik platformasi © 2026</p>
        </div>
      </div>
    </div>
  );
};

// Tahrirlanadigan Box Komponenti
const CanvasBox = ({ title, field, value, onChange, color, rowSpan = 1 }) => (
  <div className={`${color} p-4 rounded-xl border border-transparent hover:border-gray-200 flex flex-col transition-all`} style={{ gridRow: `span ${rowSpan}` }}>
    <h3 className="text-[11px] font-bold text-gray-500 uppercase mb-2 tracking-wider">{title}</h3>
    <textarea
      value={value}
      onChange={(e) => onChange(field, e.target.value)}
      className="bg-transparent text-sm w-full h-full resize-none outline-none text-gray-800 leading-relaxed font-medium"
      placeholder="Ma'lumotni kiriting..."
    />
  </div>
);

export default BusinessCanvas;