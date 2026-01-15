import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Users, Zap, Shield, ChevronRight, Sparkles, TrendingUp, Award } from 'lucide-react';
import axios from 'axios';

import { API_URL } from '../config';
function Home() {
  const [locationName, setLocationName] = useState('');
  const [loading, setLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const createQueue = async (e) => {
    e.preventDefault();
    if (!locationName.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/create`, { locationName });
      const { queueId } = res.data.queue;
      navigate(`/admin/${queueId}`);
    } catch (error) {
      alert('Error creating queue. Make sure backend is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
          style={{ 
            left: mousePosition.x - 200, 
            top: mousePosition.y - 200,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0" />
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0 left-0" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center mb-16">
          {/* Floating Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 mb-8 animate-bounce-slow">
            <Sparkles className="text-yellow-400" size={16} />
            <span className="text-white text-sm font-medium">No App Required • 100% Web-Based</span>
          </div>

          {/* Main Title with Gradient Animation */}
          <h1 className="text-7xl md:text-8xl font-black mb-6 leading-tight">
            <span className="text-white">Ghost</span>
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient bg-300%">
              Queue
            </span>
          </h1>

          <p className="text-2xl md:text-3xl text-purple-200 font-light mb-4 max-w-3xl mx-auto leading-relaxed">
            Invisible Waiting Lines for the Modern World
          </p>

          <p className="text-lg text-purple-300 max-w-2xl mx-auto mb-12">
            Transform your waiting experience. No downloads. No registration. 
            Just scan, join, and get notified when it's your turn.
          </p>

          {/* Stats Counter */}
          <div className="flex justify-center gap-8 mb-12 flex-wrap">
            <StatBadge icon={<Users />} value="0" label="Active Users" />
            <StatBadge icon={<TrendingUp />} value="100%" label="Digital" />
            <StatBadge icon={<Award />} value="Fast" label="Setup" />
          </div>

          {/* Create Queue Form - Glass Morphism */}
          <div className="max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl transform transition-all hover:scale-105 hover:shadow-purple-500/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center gap-2">
                <Zap className="text-yellow-400" />
                Create Your Queue
              </h3>
              
              <form onSubmit={createQueue} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="e.g., City Hospital - OPD"
                    className="w-full px-6 py-4 bg-white/20 backdrop-blur-lg border-2 border-white/30 rounded-xl text-white placeholder-purple-300 focus:border-purple-400 focus:outline-none transition-all text-lg"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group animate-gradient bg-300%"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      Create Queue
                      <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </>
                  )}
                </button>
              </form>

              <p className="text-purple-300 text-sm mt-4">
                ✨ Ready in seconds • No technical skills needed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Bento Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Zap className="text-yellow-400" size={40} />}
            title="Lightning Fast"
            description="Queue created in under 3 seconds"
            gradient="from-yellow-500/20 to-orange-500/20"
          />
          <FeatureCard
            icon={<Users className="text-blue-400" size={40} />}
            title="Zero Downloads"
            description="Works instantly in any browser"
            gradient="from-blue-500/20 to-cyan-500/20"
          />
          <FeatureCard
            icon={<Clock className="text-green-400" size={40} />}
            title="Live Updates"
            description="Real-time position tracking"
            gradient="from-green-500/20 to-emerald-500/20"
          />
          <FeatureCard
            icon={<Shield className="text-purple-400" size={40} />}
            title="100% Private"
            description="No personal data collected"
            gradient="from-purple-500/20 to-pink-500/20"
          />
        </div>

        {/* Use Cases */}
        <div className="mt-16 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Perfect For</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['🏥 Hospitals', '🏛️ Government Offices', '🏦 Banks', '🎓 Colleges', '📮 Post Offices', '🍽️ Restaurants'].map((item) => (
              <div key={item} className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 py-3 text-white font-medium hover:bg-white/20 transition-all transform hover:scale-110 cursor-pointer">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-white/10 py-8">
        <p className="text-center text-purple-300">
          Made with <span className="text-pink-500 animate-pulse">❤️</span> to eliminate waiting times everywhere
        </p>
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
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
      `}</style>
    </div>
  );
}

function StatBadge({ icon, value, label }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2">
      <div className="text-purple-400">{icon}</div>
      <div>
        <div className="text-white font-bold text-lg">{value}</div>
        <div className="text-purple-300 text-xs">{label}</div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all transform hover:scale-105 hover:-translate-y-2 cursor-pointer group`}>
      <div className="mb-4 transform group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-purple-200 text-sm">{description}</p>
    </div>
  );
}

export default Home;