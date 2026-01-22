import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import { Bot, User, Send, Loader2, Trash2 } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Chat = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Assalomu alaykum! Men LeadUP loyihasining AI maslahatchisiman. O'zbekistonda tadbirkorlik va grantlar bo'yicha savollaringizni kutaman.",
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        const userMessage = input; // O'zgaruvchiga saqlash

        const userMsg = {
            id: Date.now(),
            text: userMessage,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            // Backend ga request yuborish
            const response = await axios.post(`${API_URL}/api/chat/send`, {
                message: userMessage,
                topic: "Tadbirkorlik"
            });

            if (response.data.success) {
                const aiText = response.data.data.aiResponse;
                
                setMessages((prev) => [...prev, {
                    id: Date.now() + 1,
                    text: aiText,
                    sender: 'ai',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
            } else {
                // Xatosi bo'lsa ham fallback javob bering
                setMessages((prev) => [...prev, {
                    id: Date.now() + 1,
                    text: "Kechirasiz, avtomatik javob berish biroz sekin. Iltimos, qayta urinib ko'ring.",
                    sender: 'ai',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
            }
        } catch (error) {
            console.error("Chat xatosi:", error);
            // Network error bo'lsa ham fallback javob bering, xatoni ko'rsatmang
            setMessages((prev) => [...prev, {
                id: Date.now() + 1,
                text: "Kechirasiz, avtomatik javob berish biroz sekin. Iltimos, qayta urinib ko'ring.",
                sender: 'ai',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                
                {/* Header */}
                <div className="bg-white border-b p-4 px-8 flex justify-between items-center shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-600 p-2 rounded-xl text-white">
                            <Bot size={24}/>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">LeadUP Expert AI</h1>
                            <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Tizim Faol</p>
                        </div>
                    </div>
                    <button onClick={() => setMessages([messages[0]])} className="p-2 text-gray-400 hover:text-red-500 transition">
                        <Trash2 size={20}/>
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                            <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-purple-700 text-white' : 'bg-white border text-purple-600 shadow-sm'}`}>
                                    {msg.sender === 'user' ? <User size={18}/> : <Bot size={18}/>}
                                </div>
                                <div>
                                    <div className={`p-4 rounded-2xl shadow-sm ${msg.sender === 'user' ? 'bg-purple-700 text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}`}>
                                        <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                    </div>
                                    <p className="text-[10px] mt-1 text-gray-400">{msg.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start items-center gap-3">
                            <Loader2 size={18} className="animate-spin text-purple-600"/>
                            <span className="text-xs text-gray-400 italic">AI javob tayyorlamoqda...</span>
                        </div>
                    )}
                    
                    <div ref={messagesEndRef}/>
                </div>

                {/* Input */}
                <div className="p-4 md:p-6 bg-white border-t">
                    <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-2">
                        <input 
                            type="text" 
                            value={input} 
                            onChange={(e) => setInput(e.target.value)} 
                            placeholder="Biznes haqida so'rang..." 
                            className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition"
                        />
                        <button 
                            type="submit" 
                            disabled={!input.trim() || isTyping} 
                            className="bg-purple-600 text-white px-6 rounded-xl hover:bg-purple-700 transition disabled:opacity-50"
                        >
                            <Send size={20}/>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Chat;