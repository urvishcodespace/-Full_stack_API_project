import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowRight, Github, Chrome } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            toast.success('Welcome back, trendsetter!');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full animate-double-pulse" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-double-pulse" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-10 md:p-12 rounded-[3rem] w-full max-w-lg relative z-10 border border-white/10"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="inline-block p-4 rounded-3xl bg-accent mb-6 shadow-xl shadow-accent/20 text-white"
                    >
                        <LogIn size={32} />
                    </motion.div>
                    <h2 className="text-4xl font-black mb-2 tracking-tighter uppercase">Member Access</h2>
                    <p className="text-secondary">Enter your secure credentials to proceed.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent ml-2">Secure Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={20} />
                            <input
                                type="email"
                                required
                                className="w-full bg-background/50 border border-white/5 pl-14 pr-6 py-5 rounded-2xl focus:border-accent outline-none transition-all"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between px-2 mb-2">
                            <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Passcode</label>
                            <Link to="#" className="text-xs text-secondary hover:text-white transition-colors">Recovery Assistance?</Link>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={20} />
                            <input
                                type="password"
                                required
                                className="w-full bg-background/50 border border-white/5 pl-14 pr-6 py-5 rounded-2xl focus:border-accent outline-none transition-all"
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
                        {loading ? 'AUTHENTICATING...' : (
                            <>
                                ACCESS ACCOUNT <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-px bg-white/5 flex-1" />
                        <span className="text-secondary text-xs uppercase font-bold">Secure login with</span>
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
                    Don't have access yet? <Link to="/register" className="text-white font-bold hover:text-accent transition-colors">Initialize account</Link>
                </div>
            </motion.div>
        </section>
    );
};

export default Login;
