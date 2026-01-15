import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, Clock, CheckCircle, Sparkles, Zap } from 'lucide-react';
import axios from 'axios';
import { getDeviceId } from '../utils/storage';

import { API_URL } from '../config';
function QueueJoin() {
  const { queueId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const joinQueue = async () => {
    setLoading(true);
    const deviceId = getDeviceId();

    try {
      const res = await axios.post(`${API_URL}/${queueId}/join`, { deviceId });
      navigate(`/position/${queueId}/${deviceId}`);
    } catch (error) {
      alert('Error joining queue. Make sure backend is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob top-0 left-0" />
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 top-0 right-0" />
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 bottom-0 left-1/2" />
      </div>

      <div className="max-w-lg w-full relative z-10">
        {/* Glowing Card */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl shadow-purple-500/50 transform transition-all hover:scale-105">
          
          {/* Header with Icon */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-75 animate-pulse" />
              <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                <Users size={50} className="text-white" />
              </div>
            </div>

            <h1 className="text-4xl font-black text-white mb-3 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
              Join Virtual Queue
            </h1>
            
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-4 py-2 border border-white/30">
              <Sparkles className="text-yellow-400" size={16} />
              <span className="font-mono text-purple-200 font-semibold">{queueId}</span>
            </div>
          </div>

          {/* Benefits Cards */}
          <div className="space-y-3 mb-8">
            <BenefitCard
              icon={<CheckCircle className="text-green-400" size={24} />}
              text="Get your virtual token instantly"
              gradient="from-green-500/20 to-emerald-500/20"
            />
            <BenefitCard
              icon={<Clock className="text-blue-400" size={24} />}
              text="Live position tracking in real-time"
              gradient="from-blue-500/20 to-cyan-500/20"
            />
            <BenefitCard
              icon={<Zap className="text-yellow-400" size={24} />}
              text="No physical waiting required"
              gradient="from-yellow-500/20 to-orange-500/20"
            />
          </div>

          {/* Join Button */}
          <button
            onClick={joinQueue}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group animate-gradient bg-300%"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
                  Joining...
                </>
              ) : (
                <>
                  <Sparkles size={24} />
                  Join Queue Now
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Footer Text */}
          <div className="mt-6 text-center">
            <p className="text-purple-200 text-sm flex items-center justify-center gap-2">
              <Shield className="text-green-400" size={16} />
              No registration • Completely free • 100% private
            </p>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-6 flex justify-center gap-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
            <div className="text-purple-200 text-xs">⚡ Instant</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
            <div className="text-purple-200 text-xs">🔒 Secure</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
            <div className="text-purple-200 text-xs">📱 No App</div>
          </div>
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
      `}</style>
    </div>
  );
}

function BenefitCard({ icon, text, gradient }) {
  return (
    <div className={`flex items-center gap-4 p-4 bg-gradient-to-r ${gradient} backdrop-blur-lg rounded-xl border border-white/20 hover:border-white/40 transition-all transform hover:scale-105`}>
      <div className="flex-shrink-0">{icon}</div>
      <span className="text-white font-medium">{text}</span>
    </div>
  );
}

function Shield({ className, size }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export default QueueJoin;