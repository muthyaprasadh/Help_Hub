import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Send, MapPin, AlertCircle } from 'lucide-react';

const PostRequest = () => {
    const [formData, setFormData] = useState({
        title: '',
        category: 'Medical',
        urgency: 'Medium',
        description: '',
        location: { address: '', lat: 0, lng: 0 }
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const categories = ['Medical', 'Grocery', 'Study', 'Emergency', 'Tech Help'];
    const urgencies = ['Low', 'Medium', 'High'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/requests', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Help request posted successfully!');
            navigate('/dashboard');
        } catch (err) {
            toast.error('Failed to post request');
        } finally {
            setLoading(false);
        }
    };

    const detectLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData({
                    ...formData,
                    location: {
                        ...formData.location,
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        address: 'Detected Location'
                    }
                });
                toast.success('Location detected!');
            });
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                    <AlertCircle className="text-primary-600" size={32} />
                    What do you need help with?
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 ml-1">Title</label>
                        <input
                            type="text"
                            required
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                            placeholder="e.g., Need help carrying heavy groceries"
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 ml-1">Category</label>
                            <select
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 ml-1">Urgency</label>
                            <select
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                value={formData.urgency}
                                onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                            >
                                {urgencies.map(u => <option key={u} value={u}>{u}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 ml-1">Description</label>
                        <textarea
                            required
                            rows="4"
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                            placeholder="Provide more details about your request..."
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 ml-1">Location Address</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                required
                                value={formData.location.address}
                                className="flex-1 px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                placeholder="Where do you need help?"
                                onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
                            />
                            <button
                                type="button"
                                onClick={detectLocation}
                                className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all"
                                title="Detect my location"
                            >
                                <MapPin size={24} />
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 flex items-center justify-center gap-3 mt-4"
                    >
                        {loading ? 'Posting...' : (
                            <>
                                <Send size={24} />
                                <span>Submit Help Request</span>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostRequest;
