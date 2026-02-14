import { Link, useNavigate } from 'react-router-dom';
import { HandHeart, LayoutDashboard, Wallet, Trophy, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to={token ? "/dashboard" : "/"} className="flex items-center gap-2 text-primary-600 font-bold text-xl">
                    <HandHeart size={28} />
                    <span>HelpHub</span>
                </Link>

                {token ? (
                    <div className="flex items-center gap-6">
                        <Link to="/post-help" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium transition-colors">
                            Post Help
                        </Link>
                        <Link to="/dashboard" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium transition-colors">
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Link>
                        <Link to="/rewards" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium transition-colors">
                            <Trophy size={18} />
                            <span>Rewards</span>
                        </Link>
                        <Link to="/wallet" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium transition-colors">
                            <Wallet size={18} />
                            <span>Wallet</span>
                        </Link>
                        <div className="h-6 w-[1px] bg-slate-200 ml-2" />
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-semibold text-slate-800">{user.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-slate-600 hover:text-primary-600 font-medium">Login</Link>
                        <Link
                            to="/register"
                            className="bg-primary-600 text-white px-5 py-2 rounded-full font-medium hover:bg-primary-700 transition-all shadow-sm shadow-primary-200"
                        >
                            Get Started
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
