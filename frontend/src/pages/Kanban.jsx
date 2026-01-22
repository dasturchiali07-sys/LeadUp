import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Trash2, ArrowRight, Plus, AlertCircle, Clock, CheckCircle } from 'lucide-react';

// Har bir vazifa kartochkasi
const TaskCard = ({ task, onDelete, onMove }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500 hover:shadow-md transition group relative mb-3">
      <p className="font-medium text-gray-800">{task.title}</p>
      
      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition">
          <Trash2 size={16}/>
        </button>

        {task.status !== 'done' && (
          <button onClick={() => onMove(task.id, task.status)} className="flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-800 bg-purple-50 px-2 py-1 rounded transition">
            Keyingisi <ArrowRight size={12}/>
          </button>
        )}
      </div>
    </div>
  );
};

const Kanban = () => {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Biznes reja tuzish", status: 'todo' },
        { id: 2, title: "Logo dizaynini chizish", status: 'inprogress' },
        { id: 3, title: "Domen sotib olish", status: 'done' },
    ]);
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (!newTask.trim()) return;
        const task = {
            id: Date.now(),
            title: newTask,
            status: 'todo',
        };
        setTasks([...tasks, task]);
        setNewTask('');
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    const moveTask = (id, currentStatus) => {
        let newStatus = 'todo';
        if (currentStatus === 'todo') newStatus = 'inprogress';
        if (currentStatus === 'inprogress') newStatus = 'done';
        setTasks(tasks.map((t) => t.id === id ? { ...t, status: newStatus } : t));
    };

    const renderColumn = (title, status, icon, color) => {
        const columnTasks = tasks.filter((t) => t.status === status);
        return (
            <div className="bg-gray-100 p-4 rounded-xl min-h-[500px] flex flex-col w-full md:w-1/3 shadow-inner">
                <div className={`flex items-center gap-2 mb-4 font-bold text-gray-700 uppercase text-sm ${color}`}>
                    {icon}
                    {title}
                    <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs ml-auto">
                        {columnTasks.length}
                    </span>
                </div>

                <div className="space-y-3 flex-1">
                    {columnTasks.map((task) => (
                        <TaskCard key={task.id} task={task} onDelete={deleteTask} onMove={moveTask}/>
                    ))}
                </div>

                {status === 'todo' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <input 
                            type="text" 
                            value={newTask} 
                            onChange={(e) => setNewTask(e.target.value)} 
                            onKeyPress={(e) => e.key === 'Enter' && addTask()} 
                            placeholder="+ Yangi vazifa..." 
                            className="w-full p-3 rounded-lg border-2 border-transparent focus:border-purple-500 outline-none shadow-sm bg-white" 
                        />
                        <button onClick={addTask} className="mt-2 w-full bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2">
                            <Plus size={18}/>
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