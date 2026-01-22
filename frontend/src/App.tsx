import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Videos from './pages/Videos';
import News from './pages/News';
import Chat from './pages/Chat';
import Kanban from './pages/Kanban';
import BusinessCanvas from './pages/BusinessCanvas';
import Calculators from './pages/Calculators';
import Networking from './pages/Networking';
import Profile from './pages/Profile';
import Pricing from './pages/Pricing';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Kirish va Ro'yxatdan o'tish sahifalari */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Asosiy ishchi sahifalar */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/news" element={<News />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/kanban" element={<Kanban />} />
        <Route path="/canvas" element={<BusinessCanvas />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/networking" element={<Networking />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/pricing" element={<Pricing />} />
        
        {/* Noto'g'ri yo'l bo'lsa Login sahifasiga qaytaradi */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;