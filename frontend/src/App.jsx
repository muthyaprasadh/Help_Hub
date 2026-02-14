import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PostRequest from './pages/PostRequest';
import VolunteerDashboard from './pages/VolunteerDashboard';
import Chat from './pages/Chat';
import Rewards from './pages/Rewards';
import Wallet from './pages/Wallet';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-50">
                <Navbar />
                <main className="container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Navigate to="/register" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/post-help" element={<ProtectedRoute><PostRequest /></ProtectedRoute>} />
                        <Route path="/dashboard" element={<ProtectedRoute><VolunteerDashboard /></ProtectedRoute>} />
                        <Route path="/chat/:requestId" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
                        <Route path="/rewards" element={<ProtectedRoute><Rewards /></ProtectedRoute>} />
                        <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
                    </Routes>
                </main>
                <Toaster position="top-right" />
            </div>
        </Router>
    );
}

export default App;
