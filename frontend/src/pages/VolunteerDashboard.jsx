import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Clock, MapPin, CheckCircle, MessageSquare, ChevronRight, HandHelping } from 'lucide-react';

const VolunteerDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [myAccepted, setMyAccepted] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const [allRes, acceptedRes, myReqsRes] = await Promise.all([
                axios.get('http://localhost:5000/api/requests'),
                axios.get('http://localhost:5000/api/requests/accepted', {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get('http://localhost:5000/api/requests/my-requests', {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);
            setRequests(allRes.data);
            setMyAccepted(acceptedRes.data);
            setMyRequests(myReqsRes.data);
        } catch (err) {
            toast.error('Failed to fetch requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAccept = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/requests/${id}/accept`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Request accepted!');
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to accept');
        }
    };

    const handleComplete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put(`http://localhost:5000/api/requests/${id}/complete`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const updatedRequest = res.data.request;
            toast.success(updatedRequest.status === 'completed' ? 'Reward granted and task completed!' : 'Completion request sent to seeker');
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update status');
        }
    };

    const getUrgencyColor = (u) => {
        switch (u) {
            case 'High': return 'bg-red-100 text-red-600';
            case 'Medium': return 'bg-orange-100 text-orange-600';
            default: return 'bg-green-100 text-green-600';
        }
    };

    return (
        <div className="space-y-12">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 capitalize">Welcome, {user.name}</h1>
                    <p className="text-slate-500 mt-2 text-lg">Here are help requests near you.</p>
                </div>
            </header>

            {/* My Requests (Seeker Side) */}
            {myRequests.some(req => req.status === 'pending_completion' || req.status === 'accepted') && (
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-900">
                        <HandHelping className="text-primary-600" />
                        My Help Requests
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {myRequests
                            .filter(req => req.status === 'pending_completion' || req.status === 'accepted')
                            .map(req => (
                                <div key={req._id} className={`p-6 rounded-3xl border-2 shadow-sm transition-all ${req.status === 'pending_completion' ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100'}`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getUrgencyColor(req.urgency)}`}>
                                            {req.urgency} Urgency
                                        </span>
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${req.status === 'pending_completion' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {req.status === 'pending_completion' ? 'Confirm completion' : 'In Progress'}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{req.title}</h3>
                                    <p className="text-slate-500 line-clamp-2 mb-4">{req.description}</p>

                                    {req.acceptedBy && (
                                        <div className="flex items-center gap-2 mb-6 bg-primary-50 p-3 rounded-2xl border border-primary-100">
                                            <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                                                {req.acceptedBy.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-primary-600 font-bold uppercase tracking-wider leading-none mb-1">Assisted by</p>
                                                <p className="text-sm font-bold text-slate-900 leading-none">{req.acceptedBy.name}</p>
                                            </div>
                                        </div>
                                    )}

                                    {req.status === 'pending_completion' ? (
                                        <div className="bg-white p-4 rounded-2xl border border-amber-100 mb-6 shadow-sm">
                                            <p className="text-sm text-slate-600 mb-4 font-medium italic">The volunteer has marked this as done. Did they help you?</p>
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleComplete(req._id)}
                                                    className="flex-1 bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-200"
                                                >
                                                    <CheckCircle size={18} />
                                                    Yes, confirm
                                                </button>
                                                <Link
                                                    to={`/chat/${req._id}`}
                                                    className="bg-slate-100 text-slate-700 px-4 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-slate-200 transition-all"
                                                >
                                                    <MessageSquare size={18} />
                                                </Link>
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            to={`/chat/${req._id}`}
                                            className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-600 transition-all shadow-lg shadow-slate-200"
                                        >
                                            <MessageSquare size={18} />
                                            Live Chat with Volunteer
                                        </Link>
                                    )}
                                </div>
                            ))}
                    </div>
                </section>
            )}

            {/* Accepted Requests (Volunteer Side) */}
            {myAccepted.some(req => req.status !== 'completed') && (
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-900">
                        <Clock className="text-primary-600" />
                        Tasks I'm Helping With
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {myAccepted
                            .filter(req => req.status !== 'completed')
                            .map(req => (
                                <div key={req._id} className={`p-6 rounded-3xl border-2 shadow-sm ${req.status === 'pending_completion' ? 'bg-slate-50 border-slate-200 opacity-80' : 'bg-white border-primary-100'}`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getUrgencyColor(req.urgency)}`}>
                                            {req.urgency} Urgency
                                        </span>
                                        <span className="text-slate-400 text-sm font-medium">{new Date(req.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{req.title}</h3>
                                    <p className="text-slate-500 line-clamp-2 mb-4">{req.description}</p>

                                    {req.seeker && (
                                        <div className="flex items-center gap-2 mb-6 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                            <div className="w-8 h-8 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center font-bold text-xs">
                                                {req.seeker.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mb-1">Helping</p>
                                                <p className="text-sm font-bold text-slate-900 leading-none">{req.seeker.name}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-4">
                                        <Link
                                            to={`/chat/${req._id}`}
                                            className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all"
                                        >
                                            <MessageSquare size={18} />
                                            Chat
                                        </Link>
                                        {req.status === 'pending_completion' ? (
                                            <div className="flex-1 bg-slate-200 text-slate-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2 cursor-not-allowed">
                                                <Clock size={18} />
                                                Pending...
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleComplete(req._id)}
                                                className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-100"
                                            >
                                                <CheckCircle size={18} />
                                                Complete
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                    </div>
                </section>
            )}

            {/* Open Requests */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <MapPin className="text-primary-600" />
                    Nearby Requests
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {requests
                        .filter(req => req.seeker?._id !== user.id)
                        .map(req => (
                            <div key={req._id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getUrgencyColor(req.urgency)}`}>
                                        {req.urgency}
                                    </span>
                                    <span className="text-slate-300 text-xs font-bold uppercase">{req.category}</span>
                                </div>
                                <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors">{req.title}</h3>
                                <p className="text-slate-500 text-sm line-clamp-3 mb-6 min-h-[4.5rem]">{req.description}</p>

                                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                                    <MapPin size={14} />
                                    <span className="truncate">{req.location.address}</span>
                                </div>

                                <button
                                    onClick={() => handleAccept(req._id)}
                                    className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-600 transition-all"
                                >
                                    Accept Task
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        ))}
                    {requests.filter(req => req.seeker?._id !== user.id).length === 0 && !loading && (
                        <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                            <p className="text-slate-400 font-medium">No help requests nearby at the moment.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default VolunteerDashboard;
