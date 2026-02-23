import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, Shield, Trash2, Search, UserCheck } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // The base URL already handles /api, but we need the /auth prefix correctly
            const { data } = await api.get('/auth/users');
            setUsers(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error('Failed to fetch users:', error);
            toast.error('Could not load user list.');
        } finally {
            setLoading(false);
        }
    };


    const toggleAdmin = async (userId, currentRole) => {
        try {
            const newRole = currentRole === 'admin' ? 'user' : 'admin';
            await api.put(`/auth/users/${userId}/role`, { role: newRole });
            toast.success(`User role updated to ${newRole}`);
            fetchUsers();
        } catch (error) {
            toast.error('Failed to update user role');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="ml-64 p-12 min-h-screen bg-background">
                <div className="animate-pulse space-y-8 pt-20">
                    <div className="h-12 w-64 bg-white/5 rounded-2xl" />
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl" />)}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="ml-64 p-12 min-h-screen bg-background relative overflow-hidden">
            <header className="mb-16 pt-20">
                <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">Control Panel</span>
                <h1 className="text-6xl font-black tracking-tighter italic uppercase">User <span className="gradient-text">Management</span></h1>
                <p className="text-secondary font-medium mt-2">Manage user roles and permissions.</p>
            </header>

            <div className="glass p-6 rounded-3xl mb-12 flex items-center gap-4">
                <Search className="text-secondary" />
                <input
                    type="text"
                    placeholder="Search by name or email..."

                    className="bg-transparent outline-none font-bold flex-1"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="space-y-4">
                {filteredUsers.length === 0 ? (
                    <div className="glass p-20 rounded-[3rem] text-center opacity-30 italic text-xl">
                        No users found in database.
                    </div>

                ) : (
                    filteredUsers.map((user, idx) => (
                        <motion.div
                            key={user._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="glass p-6 rounded-[2.5rem] border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-2xl font-black text-accent border border-white/5 group-hover:scale-110 transition-transform">
                                    {user.name?.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-black uppercase tracking-tight">{user.name}</h3>
                                    <div className="flex items-center gap-4 mt-1">
                                        <div className="flex items-center gap-2 text-xs text-secondary font-bold">
                                            <Mail size={12} className="text-accent" />
                                            {user.email}
                                        </div>
                                        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${user.role === 'admin' ? 'bg-accent/20 text-accent' : 'bg-white/10 text-secondary'
                                            }`}>
                                            <Shield size={10} />
                                            {user.role === 'admin' ? 'Administrator' : 'General User'}
                                        </div>

                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => toggleAdmin(user._id, user.role)}
                                    className="p-4 rounded-2xl bg-white/5 hover:bg-accent hover:text-white transition-all text-secondary"
                                    title="Toggle Admin Role"
                                >
                                    <UserCheck size={20} />
                                </button>
                                <button
                                    className="p-4 rounded-2xl bg-white/5 hover:bg-red-500 hover:text-white transition-all text-secondary"
                                    title="Delete User"
                                >
                                    <Trash2 size={20} />
                                </button>

                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
