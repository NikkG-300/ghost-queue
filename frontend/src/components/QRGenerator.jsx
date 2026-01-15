// frontend/src/components/QRGenerator.jsx - STUNNING VERSION
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Share2, Sparkles, Copy, Check } from 'lucide-react';
import { useState } from 'react';

function QRGenerator() {
  const { queueId } = useParams();
  const joinUrl = `${window.location.origin}/join/${queueId}`;
  const [copied, setCopied] = useState(false);

  const downloadQR = () => {
    const svg = document.getElementById('qr-code');
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      
      const downloadLink = document.createElement('a');
      downloadLink.download = `ghost-queue-${queueId}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(joinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0" />
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0" />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl shadow-purple-500/30">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg rounded-full px-4 py-2 mb-4">
              <Sparkles className="text-yellow-400" size={16} />
              <span className="text-white text-sm font-medium">Scan to Join Queue</span>
            </div>
            <h1 className="text-5xl font-black text-white mb-3 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
              Your QR Code
            </h1>
            <p className="text-purple-200">Display this at your location for easy access</p>
          </div>

          {/* QR Code Display with Glow Effect */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl p-8 mb-6 flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30 animate-pulse" />
            <div className="relative bg-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform">
              <QRCodeSVG
                id="qr-code"
                value={joinUrl}
                size={280}
                level="H"
                includeMargin={true}
                imageSettings={{
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236366f1'%3E%3Cpath d='M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z'/%3E%3C/svg%3E",
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            </div>
          </div>

          {/* URL Display */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-white/20">
            <p className="text-sm text-purple-200 mb-2 font-semibold">Direct Link:</p>
            <div className="flex items-center gap-2">
              <p className="font-mono text-sm text-white break-all flex-1">{joinUrl}</p>
              <button
                onClick={copyLink}
                className="flex-shrink-0 p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all"
              >
                {copied ? (
                  <Check className="text-green-400" size={20} />
                ) : (
                  <Copy className="text-white" size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={downloadQR}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all group"
            >
              <Download className="group-hover:animate-bounce" size={20} />
              Download QR
            </button>
            <button
              onClick={copyLink}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-blue-500/50 transform hover:-translate-y-1 transition-all group"
            >
              <Share2 className="group-hover:animate-pulse" size={20} />
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>

          {/* Instructions */}
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-3">
              <Sparkles className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="text-white font-semibold mb-2">💡 Pro Tips:</p>
                <ul className="text-purple-200 text-sm space-y-1">
                  <li>• Print this QR code in A4 size for best results</li>
                  <li>• Place it at entrance or reception desk</li>
                  <li>• Users can scan with any smartphone camera</li>
                  <li>• No app download required!</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
              <div className="text-purple-200 text-xs">📱 Mobile Ready</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
              <div className="text-purple-200 text-xs">⚡ Instant Access</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20">
              <div className="text-purple-200 text-xs">🔒 100% Secure</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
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

export default QRGenerator;