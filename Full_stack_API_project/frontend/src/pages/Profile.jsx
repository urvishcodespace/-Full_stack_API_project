import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Package, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import api from '../services/api';

const DollarSign = ({ size, className }) => (

    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

const Profile = () => {

    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);


    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Failed to fetch orders');
                setOrders([]);
            } finally {
                setLoading(false);
            }

        };
        fetchOrders();
    }, [user]);

    return (
        <section className="min-h-screen pt-40 pb-20 px-6 container mx-auto relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/5 blur-[120px] -z-10" />

            <div className="max-w-6xl mx-auto space-y-24">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative">
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/10 blur-[100px] -z-10" />
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block"
                        >
                            Account Info
                        </motion.span>
                        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">User <br /><span className="gradient-text italic">Profile</span></h1>

                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass p-10 rounded-[3.5rem] border-white/5 flex items-center gap-8 shadow-2xl relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent/50 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-accent/20 relative z-10">
                            <span className="text-5xl font-black italic">{user?.name?.charAt(0)}</span>
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black uppercase tracking-tighter">{user?.name}</h3>
                            <p className="text-secondary font-medium opacity-60 italic">{user?.email}</p>
                            <div className="flex gap-2 mt-4">
                                <span className="px-4 py-1.5 bg-accent/20 text-accent text-[9px] font-black uppercase tracking-[0.2em] rounded-full border border-accent/20">
                                    {user?.role || 'User'} Level Access
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Orders Section */}
                <div className="space-y-12">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Package className="text-accent" size={32} />
                            <h2 className="text-4xl font-black uppercase tracking-tighter">My Orders</h2>
                        </div>
                        <p className="text-secondary text-xs font-black uppercase tracking-widest opacity-40">{(orders || []).length} ORDERS FOUND</p>


                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 gap-8">
                            {[1, 2].map(i => <div key={i} className="h-48 glass rounded-[3.5rem] animate-pulse" />)}
                        </div>
                    ) : (orders || []).length === 0 ? (

                        <div className="glass p-32 rounded-[4rem] text-center space-y-8 border-white/5">
                            <ShoppingBag size={64} className="mx-auto text-white/5" />
                            <div>
                                <h3 className="text-2xl font-black uppercase italic mb-2">Archive Empty</h3>
                                <p className="text-secondary font-medium italic">No combat gears acquired yet.</p>
                            </div>
                            <button className="bg-white text-black px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:scale-105 transition-all">INTIATE RECRUITMENT</button>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            {orders.map((order) => (
                                <motion.div
                                    key={order._id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    className="glass p-10 md:p-14 rounded-[4rem] border-white/5 hover:border-white/10 transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] -z-10 group-hover:bg-accent/10 transition-all" />

                                    <div className="flex flex-col xl:flex-row justify-between gap-12 mb-16">
                                        <div className="space-y-4">
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-[0.3em]">Protocol Code</p>
                                            <p className="font-black text-3xl uppercase tracking-tighter font-mono text-accent">#{order._id.slice(-8)}</p>
                                        </div>

                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Initialization</p>
                                                <div className="flex items-center gap-3 font-black text-lg">
                                                    <Clock size={18} className="text-accent/50" />
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Financial Status</p>
                                                <div className={`flex items-center gap-2 font-black text-sm uppercase tracking-widest ${order.isPaid ? 'text-green-500' : 'text-yellow-500'}`}>
                                                    {order.isPaid ? <CheckCircle size={18} /> : <Clock size={18} />}
                                                    {order.isPaid ? 'CONFIRMED' : 'AUTHORIZING'}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Logistics</p>
                                                <div className={`flex items-center gap-2 font-black text-sm uppercase tracking-widest ${order.isDelivered ? 'text-blue-500' : 'text-purple-500'}`}>
                                                    {order.isDelivered ? <CheckCircle size={18} /> : <Clock size={18} />}
                                                    {order.isDelivered ? 'DEPLOYED' : 'IN STORAGE'}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Total Value</p>
                                                <p className="text-3xl font-black italic">₹{(order.totalPrice || 0).toLocaleString()}</p>

                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex overflow-x-auto gap-8 no-scrollbar pb-6">
                                        {order.orderItems.map((item, i) => (
                                            <div key={i} className="flex-shrink-0 flex items-center gap-6 glass bg-white/[0.02] p-5 rounded-[2.5rem] border-white/5 group/item">
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden glass border-white/10 relative">
                                                    <img src={item.image} alt="" className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-700" />
                                                    <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                                </div>
                                                <div className="pr-4">
                                                    <p className="text-sm font-black uppercase tracking-tight mb-1">{item.name}</p>
                                                    <div className="flex gap-4">
                                                        <p className="text-[10px] text-accent font-black uppercase tracking-widest">SIZE {item.size}</p>
                                                        <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">QTY {item.qty}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-12 pt-10 border-t border-white/5 flex justify-end">
                                        <button
                                            onClick={() => setSelectedOrder(order)}
                                            className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-secondary hover:text-accent transition-all group-hover:translate-x-3"
                                        >
                                            VIEW ORDER DETAILS <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Order Detail Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 sm:p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedOrder(null)}
                            className="absolute inset-0 bg-background/80 backdrop-blur-3xl"
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 50 }}
                            className="glass w-full max-w-4xl max-h-[90vh] rounded-[4rem] border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative z-10 overflow-hidden flex flex-col"
                        >
                            {/* Header */}
                            <div className="p-10 md:p-14 border-b border-white/5 flex justify-between items-center">
                                <div>
                                    <p className="text-secondary text-[10px] font-black uppercase tracking-[0.4em] mb-2">Order Information</p>
                                    <h2 className="text-4xl font-black uppercase tracking-tighter italic">ORDER <span className="gradient-text">#{selectedOrder._id.slice(-8)}</span></h2>
                                </div>

                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-2xl"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto no-scrollbar p-10 md:p-14 space-y-16">
                                {/* Status Timeline */}
                                <div className="space-y-12">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-accent">Order Status</h4>

                                    <div className="flex justify-between items-start relative px-4">
                                        <div className="absolute top-5 left-10 right-10 h-0.5 bg-white/5 -z-10" />
                                        <div className="absolute top-5 left-10 h-0.5 bg-accent/40 -z-10 transition-all" style={{ width: selectedOrder.isPaid ? (selectedOrder.isDelivered ? '100%' : '50%') : '10%' }} />

                                        <div className="flex flex-col items-center gap-4 text-center">
                                            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                                                <CheckCircle size={20} className="text-white" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase">Initiated</p>
                                                <p className="text-[8px] text-secondary font-bold uppercase mt-1">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        <div className={`flex flex-col items-center gap-4 text-center ${selectedOrder.isPaid ? 'opacity-100' : 'opacity-20'}`}>
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.isPaid ? 'bg-accent shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'bg-white/10'}`}>
                                                <DollarSign size={20} className="text-white" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase">Payment</p>
                                                {selectedOrder.isPaid && <p className="text-[8px] text-secondary font-bold uppercase mt-1">Confirmed</p>}
                                            </div>
                                        </div>

                                        <div className={`flex flex-col items-center gap-4 text-center ${selectedOrder.isDelivered ? 'opacity-100' : 'opacity-20'}`}>
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.isDelivered ? 'bg-accent shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'bg-white/10'}`}>
                                                <Package size={20} className="text-white" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase">Deployment</p>
                                                {selectedOrder.isDelivered && <p className="text-[8px] text-secondary font-bold uppercase mt-1">Successful</p>}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                    <div className="space-y-6">
                                        <h4 className="text-xs font-black uppercase tracking-widest text-accent">Shipping Address</h4>

                                        <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-2">
                                            <p className="font-bold text-lg">{user?.name}</p>
                                            <p className="text-secondary italic">{selectedOrder.shippingAddress.address}</p>
                                            <p className="text-secondary italic">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}</p>
                                            <p className="text-secondary font-black text-xs uppercase tracking-widest mt-4">Region: {selectedOrder.shippingAddress.country}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <h4 className="text-xs font-black uppercase tracking-widest text-accent">Gear Manifest</h4>
                                        <div className="space-y-4">
                                            {selectedOrder.orderItems.map((item, i) => (
                                                <div key={i} className="flex justify-between items-center glass bg-white/[0.02] p-6 rounded-[2rem] border-white/5">
                                                    <div className="flex items-center gap-6">
                                                        <img src={item.image} className="w-14 h-14 rounded-xl object-cover" />
                                                        <div>
                                                            <p className="font-black uppercase text-sm">{item.name}</p>
                                                            <p className="text-[10px] text-secondary font-bold uppercase">Size {item.size} × {item.qty}</p>
                                                        </div>
                                                    </div>
                                                    <p className="font-black italic">₹{(item.price || 0).toLocaleString()}</p>

                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Stats */}
                            <div className="p-10 md:p-14 bg-white/[0.02] border-t border-white/5 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Total Fiscal Allocation</p>
                                    <h3 className="text-5xl font-black italic tracking-tighter">₹{(selectedOrder.totalPrice || 0).toLocaleString()}</h3>

                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase text-green-500 tracking-widest mb-2">Transmission Secure</p>
                                    <div className="flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] bg-white/5 px-6 py-3 rounded-full border border-white/5">
                                        Protocol Verified <CheckCircle size={14} className="text-green-500" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};


export default Profile;


