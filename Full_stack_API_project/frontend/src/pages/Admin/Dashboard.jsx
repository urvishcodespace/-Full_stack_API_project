import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, ShoppingBag, Users, Package } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const DashboardCard = ({ title, value, icon: Icon, color }) => (
    <div className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
        <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-20 ${color}`} />
        <div className="flex justify-between items-start mb-6">
            <div className={`p-4 rounded-2xl ${color.replace('bg-', 'bg-').replace('/20', '')} bg-opacity-20`}>
                <Icon className={color.replace('bg-', 'text-').replace('-500', '')} size={24} />
            </div>
            <TrendingUp size={16} className="text-green-500" />
        </div>
        <div>
            <p className="text-secondary text-sm font-bold uppercase tracking-widest mb-1">{title}</p>
            <h3 className="text-4xl font-black">{value}</h3>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalUsers: 0,
        totalProducts: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [ordersRes, productsRes] = await Promise.all([
                    api.get('/orders'),
                    api.get('/products')
                ]);

                const orders = ordersRes.data || [];
                const products = productsRes.data?.products || [];

                const totalSales = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

                setStats({
                    totalSales: totalSales.toLocaleString('en-IN'),
                    totalOrders: orders.length,
                    totalUsers: new Set(orders.map(o => o.user?._id)).size,
                    totalProducts: products.length
                });

                const sortedOrders = [...orders]
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .slice(0, 5);
                setRecentOrders(sortedOrders);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
                toast.error('Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);


    if (loading) {
        return (
            <div className="ml-64 p-12 min-h-screen bg-background">
                <div className="animate-pulse space-y-8 pt-20">
                    <div className="h-12 w-64 bg-white/5 rounded-2xl" />
                    <div className="grid grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-white/5 rounded-[2.5rem]" />)}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="ml-64 p-12 min-h-screen bg-background relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 blur-[120px] -z-10" />

            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16 pt-20"
            >
                <div className="flex justify-between items-end">
                    <div>
                        <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">Admin Panel</span>
                        <h1 className="text-6xl font-black tracking-tighter italic uppercase">Admin <span className="gradient-text">Dashboard</span></h1>
                        <p className="text-secondary font-medium mt-2">Manage your website and view sales data.</p>
                    </div>

                    <div className="flex gap-4">
                        <div className="glass px-6 py-3 rounded-2xl border-white/5 flex items-center gap-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                            <span className="text-xs font-black uppercase tracking-widest">System Active</span>
                        </div>
                    </div>
                </div>
            </motion.header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <DashboardCard title="Total Revenue" value={`₹${stats.totalSales}`} icon={DollarSign} color="bg-blue-500" />
                <DashboardCard title="Total Orders" value={stats.totalOrders} icon={ShoppingBag} color="bg-purple-500" />
                <DashboardCard title="Total Products" value={stats.totalProducts} icon={Package} color="bg-orange-500" />
                <DashboardCard title="Total Users" value={stats.totalUsers} icon={Users} color="bg-green-500" />
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 glass p-10 rounded-[3.5rem] border-white/5 relative overflow-hidden group"
                >
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-black italic uppercase italic">Recent Orders</h3>
                        <button className="text-[10px] font-black uppercase tracking-widest text-accent hover:text-white transition-colors">See All Orders</button>
                    </div>

                    <div className="space-y-4">
                        {recentOrders.length === 0 ? (
                            <div className="py-20 text-center opacity-30 italic">No activity detected.</div>
                        ) : (
                            recentOrders.map((order, idx) => (
                                <motion.div
                                    key={order._id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all cursor-pointer group"
                                >
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 bg-card rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                                            <ShoppingBag size={24} className="text-accent" />
                                        </div>
                                        <div>
                                            <p className="font-black text-lg tracking-tight uppercase">#{order._id.slice(-8)}</p>
                                            <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">
                                                By {order.user?.name || 'Unknown User'}
                                            </p>
                                        </div>

                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-xl">₹{order.totalPrice}</p>
                                        <div className={`text-[9px] font-black uppercase tracking-[0.2em] mt-1 ${order.isPaid ? 'text-green-500' : 'text-yellow-500'
                                            }`}>
                                            {order.isPaid ? 'Payment Confirmed' : 'Authorization Pending'}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass p-10 rounded-[3.5rem] border-white/5 flex flex-col"
                >
                    <h3 className="text-2xl font-black italic uppercase italic mb-10">Sales Analytics</h3>

                    <div className="flex-1 flex items-end justify-between gap-3 px-2 pb-6 min-h-[300px]">
                        {[50, 85, 60, 100, 75, 90, 70].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-4">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: i * 0.1 + 0.5, duration: 1.5, ease: "circOut" }}
                                    className="w-full bg-gradient-to-t from-accent/10 to-accent rounded-2xl relative group cursor-pointer"
                                >
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-xl text-[10px] font-black opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100 italic">
                                        ₹{h * 200}
                                    </div>
                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                                </motion.div>
                                <span className="text-[10px] font-black text-secondary tracking-tighter opacity-50 uppercase">
                                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="pt-8 border-t border-white/5">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Growth</p>
                                <p className="text-xl font-black text-green-500">+24.8%</p>
                            </div>
                            <div className="w-24 h-8 bg-green-500/10 rounded-full border border-green-500/20 flex items-center justify-center">
                                <TrendingUp size={16} className="text-green-500" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};


export default AdminDashboard;
