import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Star, Medal, Award, TrendingUp } from 'lucide-react';

const Rewards = () => {
    const [rewards, setRewards] = useState({ helpCoins: 0, badges: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRewards = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/rewards', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setRewards(res.data);
            } catch (err) {
                console.error('Failed to fetch rewards');
            } finally {
                setLoading(false);
            }
        };
        fetchRewards();
    }, []);

    const badgeIcons = {
        'Helper': <Medal className="text-blue-500" size={32} />,
        'Super Volunteer': <Award className="text-purple-500" size={32} />,
        'Community Hero': <Trophy className="text-yellow-500" size={32} />
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <h1 className="text-4xl font-extrabold text-slate-900">Your Achievements</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* HelpCoins Card */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/30 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-primary-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-200">
                            <Star size={32} fill="currentColor" />
                        </div>
                        <h3 className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-2">Total HelpCoins</h3>
                        <div className="flex items-baseline gap-2">
                            <span className="text-6xl font-black text-slate-900">{rewards.helpCoins}</span>
                            <span className="text-xl font-bold text-primary-600">HC</span>
                        </div>
                        <p className="mt-4 text-slate-400 font-medium flex items-center gap-2">
                            <TrendingUp size={16} />
                            Keep helping to earn more!
                        </p>
                    </div>
                </div>

                {/* Progress Card */}
                <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between">
                    <div>
                        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-4">Next Badge Progress</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between font-bold">
                                <span>Community Pillar</span>
                                <span>{rewards.helpCoins}/500 HC</span>
                            </div>
                            <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                                <div
                                    className="bg-primary-500 h-full rounded-full transition-all duration-1000"
                                    style={{ width: `${Math.min((rewards.helpCoins / 500) * 100, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-slate-400 mt-6 leading-relaxed">
                        Earn 500 HelpCoins to unlock the <span className="text-white font-bold">Community Pillar</span> badge and exclusive rewards.
                    </p>
                </div>
            </div>

            {/* Badges Section */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Award className="text-primary-600" />
                    Badges Unlocked
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {rewards.badges.map((badge, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 text-center space-y-4 hover:border-primary-200 transition-all group">
                            <div className="w-16 h-16 mx-auto bg-slate-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                {badgeIcons[badge] || <Medal size={32} className="text-slate-400" />}
                            </div>
                            <h4 className="font-bold text-slate-800">{badge}</h4>
                        </div>
                    ))}
                    {rewards.badges.length === 0 && (
                        <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                            <p className="text-slate-400 font-medium">Complete your first task to unlock badges!</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Rewards;
