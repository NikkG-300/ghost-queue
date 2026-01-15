import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import QueueJoin from './components/QueueJoin';
import LivePosition from './components/LivePosition';
import AdminDashboard from './components/AdminDashboard';
import QRGenerator from './components/QRGenerator';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/join/:queueId" element={<QueueJoin />} />
          <Route path="/position/:queueId/:deviceId" element={<LivePosition />} />
          <Route path="/admin/:queueId" element={<AdminDashboard />} />
          <Route path="/qr/:queueId" element={<QRGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;