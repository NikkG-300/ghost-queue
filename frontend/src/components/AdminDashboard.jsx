import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Bell, Users, CheckCircle, QrCode, SkipForward, Sparkles, TrendingUp, Zap } from 'lucide-react';
import useSocket from '../hooks/useSocket';
import axios from 'axios';

import { API_URL } from '../config';
function AdminDashboard() {
  const { queueId } = useParams();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ waiting: 0, served: 0, totalServed: 0 });
  const [currentNumber, setCurrentNumber] = useState(0);
  const [locationName, setLocationName] = useState('');
  const [calling, setCalling] = useState(false);
  
  const socket = useSocket();

  useEffect(() => {
    fetchAdminData();
    
    if (socket) {
      socket.emit('join-queue', { queueId, deviceId: 'admin' });
      
      socket.on('queue-updated', () => {
        fetchAdminData();
      });
    }

    return () => {
      if (socket) socket.off('queue-updated');
    };
  }, [socket, queueId]);

  const fetchAdminData = async () => {
    try {
      const res = await axios.get(`${API_URL}/${queueId}/admin`);
      setStats(res.data.stats);
      setCurrentNumber(res.data.queue.currentNumber);
      setLocationName(res.data.queue.locationName);
    } catch (error) {
      console.error('Error fetching admin data');
    }
  };

  const callNext = async () => {
    setCalling(true);
    try {
      await axios.post(`${API_URL}/${queueId}/call-next`);
      if (socket) {
        socket.emit('call-next', { queueId });
      }
      fetchAdminData();
    } catch (error) {
      alert('Error calling next person');
    } finally {
      setTimeout(() => setCalling(false), 1000);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0" />
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Card */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 mb-6 border border-white/20 shadow-2xl shadow-purple-500/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Sparkles className="text-white" size={24} />
                </div>
                <h1 className="text-4xl font-black text-white">{locationName}</h1>
              </div>
              <p className="text-purple-200">Admin Control Panel</p>
            </div>
            <button
              onClick={() => navigate(`/qr/${queueId}`)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/50 transform hover:-translate-y-1 transition-all"
            >
              <QrCode size={20} />
              Show QR Code
            </button>
          </div>
        </div>

        {/* Now Serving - Big Display */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl shadow-2xl shadow-purple-500/50 p-8 mb-6 text-white text-center relative overflow-hidden animate-gradient bg-300%">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
          
          <div className="relative z-10">
            <p className="text-2xl mb-3 opacity-90 flex items-center justify-center gap-2">
              <TrendingUp size={24} />
              Now Serving
            </p>
            
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-white rounded-3xl blur-2xl opacity-30 animate-pulse" />
              <div className="relative bg-white/20 backdrop-blur-lg rounded-3xl px-12 py-6 border-4 border-white/30">
                <span className="text-9xl font-black">{currentNumber || '-'}</span>
              </div>
            </div>

            <button
              onClick={callNext}
              disabled={stats.waiting === 0 || calling}
              className="bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-white/30 transform hover:-translate-y-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 mx-auto group"
            >
              <Bell className={calling ? 'animate-bounce' : 'group-hover:animate-ring'} size={28} />
              {calling ? 'Calling...' : 'Call Next Person'}
              <Zap className="group-hover:animate-pulse" size={24} />
            </button>

            {stats.waiting === 0 && (
              <p className="mt-4 text-white/80 text-sm">No one in queue</p>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <StatsCard
            icon={<Users className="text-yellow-400" size={40} />}
            label="People Waiting"
            value={stats.waiting}
            gradient="from-yellow-500/20 to-orange-500/20"
            borderColor="border-yellow-500/50"
            pulse={stats.waiting > 0}
          />
          <StatsCard
            icon={<CheckCircle className="text-green-400" size={40} />}
            label="Served Today"
            value={stats.totalServed}
            gradient="from-green-500/20 to-emerald-500/20"
            borderColor="border-green-500/50"
          />
          <StatsCard
            icon={<SkipForward className="text-blue-400" size={40} />}
            label="In Progress"
            value={currentNumber > 0 ? 1 : 0}
            gradient="from-blue-500/20 to-cyan-500/20"
            borderColor="border-blue-500/50"
          />
        </div>

        {/* Instructions Card */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Quick Instructions</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <InstructionStep
              number="1"
              text="Display QR code at your location"
              icon="📱"
            />
            <InstructionStep
              number="2"
              text="Users scan and join the queue"
              icon="👥"
            />
            <InstructionStep
              number="3"
              text="Click 'Call Next Person' when ready"
              icon="🔔"
            />
            <InstructionStep
              number="4"
              text="They get notified automatically"
              icon="✨"
            />
          </div>
        </div>

        {/* Live Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2 text-green-400">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-ping" />
          <div className="w-3 h-3 bg-green-400 rounded-full absolute animate-pulse" />
          <span className="text-white font-semibold ml-2">Live Updates Active</span>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .bg-300\\% {
          background-size: 300% 300%;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes ring {
          0%, 100% { transform: rotate(0deg); }
          10%, 30% { transform: rotate(-10deg); }
          20%, 40% { transform: rotate(10deg); }
        }
        .animate-ring {
          animation: ring 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}

function StatsCard({ icon, label, value, gradient, borderColor, pulse }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} backdrop-blur-xl rounded-2xl p-6 border-2 ${borderColor} hover:border-white/50 transition-all transform hover:scale-105 hover:-translate-y-2 ${pulse ? 'animate-pulse' : ''}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="transform hover:scale-110 transition-transform">{icon}</div>
        <span className="text-white/90 font-semibold">{label}</span>
      </div>
      <p className="text-5xl font-black text-white">{value}</p>
    </div>
  );
}

function InstructionStep({ number, text, icon }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 hover:border-white/30 transition-all hover:bg-white/10">
      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white">
        {number}
      </div>
      <span className="text-2xl">{icon}</span>
      <span className="text-white">{text}</span>
    </div>
  );
}

export default AdminDashboard;