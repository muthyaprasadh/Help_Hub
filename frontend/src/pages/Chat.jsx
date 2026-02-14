import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import { Send, User, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const socket = io('http://localhost:5000');

const Chat = () => {
    const { requestId } = useParams();
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const scrollRef = useRef();

    useEffect(() => {
        socket.emit('join_request_room', requestId);

        socket.on('receive_message', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off('receive_message');
        };
    }, [requestId]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        const messageData = {
            requestId,
            senderId: user.id,
            senderName: user.name,
            message,
            timestamp: new Date().toISOString()
        };

        socket.emit('send_message', messageData);
        setMessage('');
    };

    return (
        <div className="max-w-3xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
            <div className="bg-white rounded-t-[2.5rem] p-6 border-b border-slate-100 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                        <User size={24} />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-900">Request Chat</h2>
                        <p className="text-xs text-green-500 flex items-center gap-1 font-bold">
                            <ShieldCheck size={12} />
                            End-to-end encrypted
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-white overflow-y-auto p-6 space-y-4">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-[70%] p-4 rounded-2xl ${msg.senderId === user.id
                                ? 'bg-primary-600 text-white rounded-br-none'
                                : 'bg-slate-100 text-slate-800 rounded-bl-none'
                            }`}>
                            <p className="text-xs font-bold mb-1 opacity-70">{msg.senderName}</p>
                            <p className="font-medium">{msg.message}</p>
                        </div>
                    </div>
                ))}
                <div ref={scrollRef} />
            </div>

            <div className="bg-white p-6 rounded-b-[2.5rem] border-t border-slate-100">
                <form onSubmit={handleSend} className="flex gap-4">
                    <input
                        type="text"
                        className="flex-1 px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium transition-all"
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-primary-600 text-white p-4 rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
                    >
                        <Send size={24} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;
