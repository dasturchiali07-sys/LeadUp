import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Plus, Trash2, ArrowRight, CheckCircle, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { plansAPI } from '../services/api';

type Plan = {
  _id?: string;
  id?: number;
  name: string;
  description?: string;
  category?: string;
  priority?: string;
  status: 'Started' | 'In Progress' | 'Completed';
  progress?: number;
  tasks?: any[];
  dueDate?: string;
};

const TaskCard = ({ plan, onDelete, onUpdateStatus }: { plan: Plan; onDelete: (id: string) => void; onUpdateStatus: (id: string, status: string) => void }) => {
  const statusColor = {
    'Started': 'border-red-500',
    'In Progress': 'border-yellow-500',
    'Completed': 'border-green-500'
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border-l-4 ${statusColor[plan.status as keyof typeof statusColor]} hover:shadow-md transition group relative mb-3`}>
      <p className="font-medium text-gray-800">{plan.name}</p>
      {plan.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{plan.description}</p>
      )}
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className="bg-purple-600 h-2 rounded-full" 
            style={{ width: `${plan.progress || 0}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">{plan.progress || 0}%</span>
          <button 
            onClick={() => onDelete(plan._id || plan.id?.toString() || '')} 
            className="text-gray-400 hover:text-red-500 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Kanban = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await plansAPI.getAll();
      if (response.data.success) {
        setPlans(response.data.data);
      }
    } catch (err: any) {
      setError(err.message || "Rejalar yuklab olishda xatolik");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      const response = await plansAPI.create({
        name: newTask,
        status: 'Started',
        priority: 'Medium'
      });
      if (response.data.success) {
        setPlans([...plans, response.data.data]);
        setNewTask('');
      }
    } catch (err: any) {
      console.error("Reja qo'shishda xatolik:", err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await plansAPI.delete(id);
      setPlans(plans.filter(p => p._id !== id && p.id !== parseInt(id)));
    } catch (err: any) {
      console.error("Rejani o'chirishda xatolik:", err);
    }
  };

  const updateStatus = async (id: string, currentStatus: string) => {
    let newStatus = 'Started';
    if (currentStatus === 'Started') newStatus = 'In Progress';
    if (currentStatus === 'In Progress') newStatus = 'Completed';

    try {
      const response = await plansAPI.update(id, { status: newStatus });
      if (response.data.success) {
        setPlans(plans.map(p => 
          (p._id === id || p.id === parseInt(id)) ? { ...p, status: newStatus as any } : p
        ));
      }
    } catch (err: any) {
      console.error("Statusni o'zgartirishda xatolik:", err);
    }
  };

  const renderColumn = (title: string, status: string, icon: any, color: string) => {
    const columnPlans = plans.filter(p => p.status === status);

    return (
      <div className="bg-gray-100 p-4 rounded-xl min-h-[500px] flex flex-col w-full md:w-1/3 shadow-inner">
        {/* Sarlavha */}
        <div className={`flex items-center gap-2 mb-4 font-bold text-gray-700 uppercase text-sm ${color}`}>
          {icon}
          <span>{title}</span>
          <span className="ml-auto bg-white px-2 py-0.5 rounded-full text-xs text-gray-600">{columnPlans.length}</span>
        </div>

        {/* Vazifalar */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {columnPlans.map(plan => (
            <TaskCard 
              key={plan._id || plan.id} 
              plan={plan} 
              onDelete={deleteTask} 
              onUpdateStatus={updateStatus}
            />
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 size={40} className="animate-spin text-purple-600 mx-auto mb-3" />
            <p className="text-gray-600">Rejalar yuklanmoqda...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b p-6 px-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle className="text-purple-600" />
            Kanban Board
          </h1>
          
          {/* Yangi reja qo'shish */}
          <div className="flex gap-2 max-w-md">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Yangi reja qo'shish..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={addTask}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center gap-2"
            >
              <Plus size={18} />
              Qo'shish
            </button>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 p-6 overflow-x-auto">
          <div className="flex gap-6 h-full">
            {renderColumn('Started', 'Started', <AlertCircle className="text-red-500" size={20} />, 'text-red-600')}
            {renderColumn('In Progress', 'In Progress', <Clock className="text-yellow-500" size={20} />, 'text-yellow-600')}
            {renderColumn('Completed', 'Completed', <CheckCircle className="text-green-500" size={20} />, 'text-green-600')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kanban;
          {title}
          <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs ml-auto">
            {columnTasks.length}
          </span>
        </div>

        {/* Vazifalar ro'yxati */}
        <div className="space-y-3 flex-1">
          {columnTasks.map(task => (
            <TaskCard key={task.id} task={task} onDelete={deleteTask} onMove={moveTask} />
          ))}
        </div>

        {/* Faqat 'Bajarish kerak' ustunida input bor */}
        {status === 'todo' && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <input 
              type="text" 
              value={newTask} 
              // DIQQAT: Input endi asosiy komponent ichida, shuning uchun fokus yo'qolmaydi
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="+ Yangi vazifa..." 
              className="w-full p-3 rounded-lg border-2 border-transparent focus:border-purple-500 outline-none shadow-sm bg-white"
              autoFocus
            />
            <button onClick={addTask} className="mt-2 w-full bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2">
              <Plus size={18} />
              Qo'shish
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Vazifalar Doskasi (Kanban)</h1>
        
        <div className="flex flex-col md:flex-row gap-6">
          {renderColumn("Bajarish kerak", "todo", <AlertCircle size={18}/>, "text-red-500")}
          {renderColumn("Jarayonda", "inprogress", <Clock size={18}/>, "text-yellow-500")}
          {renderColumn("Bajarildi", "done", <CheckCircle size={18}/>, "text-green-500")}
        </div>
      </div>
    </div>
  );
};

export default Kanban;