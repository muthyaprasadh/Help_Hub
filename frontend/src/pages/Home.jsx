import { Link } from 'react-router-dom';
import { HandHelping, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="text-center space-y-8 py-12">
                <h1 className="text-6xl font-extrabold text-slate-900 tracking-tight">
                    Help is just a <span className="text-primary-600">click away.</span>
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                    Connect with verified volunteers in your neighborhood for anything from groceries to emergency medical help. Simple, fast, and community-driven.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <Link
                        to="/post-help"
                        className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-200"
                    >
                        Post Help Request
                    </Link>
                    <Link
                        to="/dashboard"
                        className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
                    >
                        Help Others
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Real-time Assistance</h3>
                    <p className="text-slate-500">Post a request and get matched with nearby volunteers in minutes through our real-time engine.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                        <ShieldCheck size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Verified Community</h3>
                    <p className="text-slate-500">Every member of HelpHub is verified, ensuring a safe and trust-based environment for everyone.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                        <HeartHandshake size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Earn HelpCoins</h3>
                    <p className="text-slate-500">Volunteers earn HelpCoins for every task completed, which can be converted to real rewards.</p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-slate-900 rounded-[3rem] p-12 text-center text-white space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold">Ready to make a difference?</h2>
                    <p className="text-slate-400 max-w-xl mx-auto">Join thousands of others making their local community stronger and more helpful.</p>
                    <div className="pt-6">
                        <Link to="/register" className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all">
                            Join Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
