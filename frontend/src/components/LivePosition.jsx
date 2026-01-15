import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Hash, TrendingUp, Sparkles, Zap } from 'lucide-react';
import useSocket from '../hooks/useSocket';
import axios from 'axios';

import { API_URL } from '../config';
function LivePosition() {
  const { queueId, deviceId } = useParams();

  const [position, setPosition] = useState(null);
  const [tokenNumber, setTokenNumber] = useState(null);
  const [estimatedWait, setEstimatedWait] = useState(0);
  const [currentNumber, setCurrentNumber] = useState(0);
  const [isYourTurn, setIsYourTurn] = useState(false);

  const socket = useSocket();

  useEffect(() => {
    fetchStatus();

    if (socket) {
      socket.emit('join-queue', { queueId, deviceId });

      socket.on('position-update', (data) => {
        setPosition(data.position);
        setTokenNumber(data.tokenNumber);
      });

      socket.on('queue-updated', (data) => {
        setCurrentNumber(data.currentNumber);
      });

      socket.on('your-turn', (data) => {
        if (data.deviceId === deviceId) {
          setIsYourTurn(true);
          notifyUser();
        }
      });
    }

    return () => {
      if (socket) {
        socket.off('position-update');
        socket.off('queue-updated');
        socket.off('your-turn');
      }
    };
  }, [socket, queueId, deviceId]);

  const fetchStatus = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/${queueId}/status/${deviceId}`
      );
      setPosition(res.data.position);
      setTokenNumber(res.data.token.tokenNumber);
      setEstimatedWait(res.data.estimatedWait);
      setCurrentNumber(res.data.currentNumber);
    } catch (error) {
      console.error('Error fetching status', error);
    }
  };

  const notifyUser = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🎉 Your Turn!', {
        body: 'Please proceed to the counter now.',
        icon: '/logo.png'
      });
    }
  };

  /* ===================== YOUR TURN SCREEN ===================== */
  if (isYourTurn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              🎉
            </div>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-12 text-center border-4 border-green-400 shadow-2xl shadow-green-500/50">
          <div className="text-8xl mb-6 animate-bounce">🎊</div>
          <h1 className="text-5xl font-black text-white mb-4">
            It's Your Turn!
          </h1>

          <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white text-7xl font-black py-6 px-12 rounded-3xl shadow-2xl mb-6">
            {tokenNumber}
          </div>

          <p className="text-xl text-white font-semibold">
            Please proceed to the counter now
          </p>
        </div>
      </div>
    );
  }

  /* ===================== WAITING SCREEN ===================== */
  return (
    <div className="min-h-screen p-4 flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-lg w-full bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-6 text-center">
          <h2 className="text-3xl font-black text-white mb-2">
            Your Queue Status
          </h2>
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1">
            <Sparkles size={14} className="text-yellow-300" />
            <span className="text-white text-sm font-mono">{queueId}</span>
          </div>
        </div>

        {/* Token */}
        <div className="p-8 text-center">
          <p className="text-purple-200 mb-3">Your Token Number</p>
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-6xl font-black text-white">
              {tokenNumber}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-4">
          <AnimatedStatCard
            icon={<TrendingUp className="text-blue-400" />}
            label="Your Position"
            value={position || 0}
            gradient="from-blue-500/20 to-cyan-500/20"
            pulse
          />

          <AnimatedStatCard
            icon={<Hash className="text-green-400" />}
            label="Now Serving"
            value={currentNumber}
            gradient="from-green-500/20 to-emerald-500/20"
          />

          <AnimatedStatCard
            icon={<Clock className="text-orange-400" />}
            label="Estimated Wait"
            value={`${estimatedWait} min`}
            gradient="from-orange-500/20 to-yellow-500/20"
          />
        </div>

        {/* Info */}
        <div className="p-6 pt-0">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-4 border border-white/20">
            <div className="flex items-start gap-3">
              <Zap className="text-yellow-400 mt-1" size={20} />
              <p className="text-white text-sm">
                You'll receive a notification when your turn is near. Feel free
                to relax!
              </p>
            </div>
          </div>
        </div>

        {/* Live Indicator */}
        <div className="px-6 pb-6 flex justify-center items-center gap-2 text-green-400">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
          <span className="text-sm font-medium">Live Updates Active</span>
        </div>
      </div>
    </div>
  );
}

/* ===================== STAT CARD ===================== */
function AnimatedStatCard({ icon, label, value, gradient, pulse }) {
  return (
    <div
      className={`bg-gradient-to-r ${gradient} backdrop-blur-lg rounded-2xl p-4 border border-white/20 hover:border-white/40 transition-all transform hover:scale-105 ${
        pulse ? 'animate-pulse' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon}
          <span className="text-white/80 text-sm font-medium">{label}</span>
        </div>
        <span className="text-4xl font-black text-white">{value}</span>
      </div>
    </div>
  );
}

export default LivePosition;
