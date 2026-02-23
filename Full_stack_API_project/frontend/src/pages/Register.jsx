import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            toast.success('Account created successfully!');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-10 md:p-12 rounded-[3rem] w-full max-w-lg relative z-10 border border-white/10"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        className="inline-block p-4 rounded-3xl bg-accent mb-6 shadow-xl shadow-accent/20"
                    >
                        <User size={32} className="text-white" />
                    </motion.div>
                    <h2 className="text-4xl font-black mb-2 tracking-tighter">JOIN THE ELITE</h2>
                    <p className="text-secondary">Experience the next level of footwear luxury.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent ml-2">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={20} />
                            <input
                                type="text"
                                required
                                className="w-full bg-background/50 border border-white/5 pl-14 pr-6 py-5 rounded-2xl focus:border-accent outline-none transition-all group-hover:border-white/20"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent ml-2">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={20} />
                            <input
                                type="email"
                                required
                                className="w-full bg-background/50 border border-white/5 pl-14 pr-6 py-5 rounded-2xl focus:border-accent outline-none transition-all group-hover:border-white/20"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent ml-2">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={20} />
                            <input
                                type="password"
                                required
                                className="w-full bg-background/50 border border-white/5 pl-14 pr-6 py-5 rounded-2xl focus:border-accent outline-none transition-all group-hover:border-white/20"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-background py-5 rounded-2xl font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl"
                    >
                        {loading ? 'INITIALIZING...' : (
                            <>
                                START THE JOURNEY <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-px bg-white/5 flex-1" />
                        <span className="text-secondary text-xs uppercase font-bold">Or connect with</span>
                        <div className="h-px bg-white/5 flex-1" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-3 py-4 rounded-2xl glass hover:bg-white/5 transition-all text-sm font-bold">
                            <Chrome size={18} /> Google
                        </button>
                        <button className="flex items-center justify-center gap-3 py-4 rounded-2xl glass hover:bg-white/5 transition-all text-sm font-bold">
                            <Github size={18} /> Github
                        </button>
                    </div>
                </div>

                <div className="mt-10 text-center text-secondary text-sm">
                    Already a member? <Link to="/login" className="text-white font-bold hover:text-accent transition-colors">Sign in here</Link>
                </div>
            </motion.div>
        </section>
    );
};

export default Register;
