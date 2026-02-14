import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, RefreshCcw, Landmark, History } from 'lucide-react';

const Wallet = () => {
    const [wallet, setWallet] = useState({ coins: 0, balance: 0, transactions: [] });
    const [history, setHistory] = useState([]);
    const [withdrawData, setWithdrawData] = useState({ upiId: '', amount: '' });
    const [convertAmount, setConvertAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const [walletRes, historyRes] = await Promise.all([
                axios.get('http://localhost:5000/api/wallet', { headers: { Authorization: `Bearer ${token}` } }),
                axios.get('http://localhost:5000/api/wallet/history', { headers: { Authorization: `Bearer ${token}` } })
            ]);
            setWallet(walletRes.data);
            setHistory(historyRes.data);
        } catch (err) {
            console.error('Failed to fetch wallet data');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleConvert = async (e) => {
        e.preventDefault();
        if (!convertAmount) return;
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/wallet/convert', { amount: parseInt(convertAmount) }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Converted HelpCoins to Balance!');
            setConvertAmount('');
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Conversion failed');
        } finally {
            setLoading(false);
        }
    };

    const handleWithdraw = async (e) => {
        e.preventDefault();
        if (!withdrawData.upiId || !withdrawData.amount) return;
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/wallet/withdraw', withdrawData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Withdrawal request submitted!');
            setWithdrawData({ upiId: '', amount: '' });
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Withdrawal failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            <header>
                <h1 className="text-4xl font-extrabold text-slate-900">Wallet & Withdraw</h1>
            </header>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Balance Cards */}
                <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
                    <div className="bg-primary-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-primary-200 flex flex-col justify-between aspect-video relative overflow-hidden">
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="flex justify-between items-start">
                            <span className="font-bold text-primary-100 uppercase tracking-widest text-xs">Total Balance</span>
                            <WalletIcon size={24} />
                        </div>
                        <div>
                            <span className="text-sm font-medium opacity-80">Available (INR)</span>
                            <div className="text-5xl font-black mt-1">₹{wallet.balance.toLocaleString()}</div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between aspect-video">
                        <div className="flex justify-between items-start">
                            <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Unconverted Coins</span>
                            <div className="text-primary-600 bg-primary-50 p-2 rounded-xl"><RefreshCcw size={20} /></div>
                        </div>
                        <div>
                            <span className="text-sm font-medium text-slate-500">HelpCoins</span>
                            <div className="text-5xl font-black mt-1 text-slate-900">{wallet.coins}</div>
                        </div>
                    </div>
                </div>

                {/* Convert Form */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <RefreshCcw className="text-primary-600" size={20} />
                        Quick Convert
                    </h3>
                    <form onSubmit={handleConvert} className="space-y-4">
                        <input
                            type="number"
                            placeholder="Amount of Coins"
                            className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 font-bold"
                            value={convertAmount}
                            onChange={(e) => setConvertAmount(e.target.value)}
                        />
                        <button
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-primary-600 transition-all shadow-lg shadow-slate-200 disabled:opacity-50"
                            disabled={loading}
                        >
                            Convert to Cash
                        </button>
                        <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-wider">Rate: 1 Coin = 2 INR</p>
                    </form>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                {/* Withdraw Section */}
                <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                        <Landmark className="text-primary-600" />
                        Withdraw to UPI
                    </h2>
                    <form onSubmit={handleWithdraw} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 ml-1">UPI ID</label>
                            <input
                                type="text"
                                placeholder="username@upi"
                                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                                value={withdrawData.upiId}
                                onChange={(e) => setWithdrawData({ ...withdrawData, upiId: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 ml-1">Amount (INR)</label>
                            <input
                                type="number"
                                placeholder="500"
                                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                                value={withdrawData.amount}
                                onChange={(e) => setWithdrawData({ ...withdrawData, amount: e.target.value })}
                            />
                        </div>
                        <button
                            className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 disabled:opacity-50"
                            disabled={loading}
                        >
                            Withdraw Cash
                        </button>
                        <p className="text-sm text-center text-slate-400 font-medium">Funds will be credited within 2-4 hours (Mock)</p>
                    </form>
                </section>

                {/* Recent History */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2 px-2">
                        <History className="text-primary-600" />
                        Recent Activity
                    </h2>
                    <div className="space-y-4">
                        {history.map((tx) => (
                            <div key={tx._id} className="bg-white px-6 py-5 rounded-3xl border border-slate-100 flex justify-between items-center group hover:bg-slate-50 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${tx.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                        {tx.status === 'success' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">INR {tx.amount}</p>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-tight">{tx.upiId}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${tx.status === 'success' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                                        {tx.status}
                                    </span>
                                    <p className="text-[10px] text-slate-300 font-bold mt-1 uppercase">
                                        {new Date(tx.timestamp).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {history.length === 0 && (
                            <div className="py-20 text-center bg-white rounded-[3rem] border border-dashed border-slate-200">
                                <p className="text-slate-400 font-medium tracking-tight">No withdrawals found.</p>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Wallet;
