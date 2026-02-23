import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, CheckCircle, Clock, Search, Eye } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/orders');
            const sortedOrders = (data || []).sort((a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
            );
            setOrders(sortedOrders);
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, isDelivered) => {
        try {
            await api.put(`/orders/${orderId}/deliver`);
            toast.success('Order marked as delivered');
            fetchOrders();
            if (selectedOrder?._id === orderId) {
                setSelectedOrder({ ...selectedOrder, isDelivered: true });
            }
        } catch (error) {
            toast.error('Failed to update order status');
        }
    };

    const filteredOrders = orders.filter(order => {
        const searchLower = searchTerm.toLowerCase();
        return (
            order._id?.toLowerCase().includes(searchLower) ||
            order.user?.name?.toLowerCase().includes(searchLower) ||
            order.user?.email?.toLowerCase().includes(searchLower)
        );
    });

    if (loading) {
        return (
            <div className="ml-64 p-10 pt-32">
                <div className="space-y-4">
                    {[1, 2, 3].map(i => <div key={i} className="h-32 glass rounded-3xl animate-pulse" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="ml-64 p-12 min-h-screen bg-background relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] -z-10" />

            <header className="mb-16 pt-20">
                <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">Order Management</span>
                <h1 className="text-6xl font-black tracking-tighter italic uppercase">All <span className="gradient-text">Orders</span></h1>
                <p className="text-secondary font-medium mt-2">View and manage all customer orders.</p>
            </header>


            <div className="glass p-8 rounded-[2.5rem] mb-12 flex items-center gap-6 border-white/5 shadow-2xl">
                <Search className="text-secondary" size={24} />
                <input
                    type="text"
                    placeholder="SEARCH BY ID, CUSTOMER NAME OR EMAIL..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-transparent outline-none font-bold text-lg placeholder:opacity-30"
                />
            </div>


            <div className="space-y-6">
                {filteredOrders.length === 0 ? (
                    <div className="glass p-20 rounded-[3rem] text-center opacity-30 italic">
                        <Package size={64} className="mx-auto mb-6 opacity-20" />
                        <p className="text-2xl font-black tracking-widest uppercase">No Records Found</p>
                    </div>
                ) : (
                    filteredOrders.map((order, idx) => (
                        <motion.div
                            key={order._id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="glass p-10 rounded-[3.5rem] border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all group"
                        >
                            <div className="flex flex-col xl:flex-row justify-between gap-10">
                                <div className="space-y-8 flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">Order ID</p>
                                            <p className="font-black text-2xl font-mono text-accent tracking-tighter">#{order._id.toUpperCase()}</p>
                                        </div>

                                        <div className="xl:hidden text-right">
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">Total Price</p>
                                            <p className="font-black text-3xl italic">₹{order.totalPrice.toLocaleString()}</p>
                                        </div>

                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Customer</p>
                                            <p className="font-black uppercase tracking-tight text-lg">{order.user?.name || 'N/A'}</p>
                                            <p className="text-xs text-secondary font-medium">{order.user?.email || ''}</p>
                                        </div>

                                        <div>
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Order Date</p>
                                            <p className="font-black text-lg">{new Date(order.createdAt).toLocaleDateString()}</p>
                                            <p className="text-xs text-secondary font-medium">{new Date(order.createdAt).toLocaleTimeString()}</p>
                                        </div>

                                        <div>
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Payment Status</p>
                                            <div className={`flex items-center gap-2 font-black uppercase tracking-widest text-xs px-4 py-2 rounded-full w-max ${order.isPaid ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                                                }`}>
                                                {order.isPaid ? <CheckCircle size={14} /> : <Clock size={14} />}
                                                {order.isPaid ? 'PAID' : 'PENDING'}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Delivery Status</p>
                                            <div className={`flex items-center gap-2 font-black uppercase tracking-widest text-xs px-4 py-2 rounded-full w-max ${order.isDelivered ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
                                                }`}>
                                                {order.isDelivered ? <CheckCircle size={14} /> : <Clock size={14} />}
                                                {order.isDelivered ? 'DELIVERED' : 'PENDING'}
                                            </div>
                                        </div>

                                    </div>

                                    <div className="pt-8 border-t border-white/5">
                                        <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-4">Item Details</p>

                                        <div className="flex gap-4 overflow-x-auto no-scrollbar">
                                            {order.orderItems?.map((item, i) => (
                                                <div key={i} className="flex-shrink-0 flex items-center gap-4 glass bg-white/[0.03] p-4 rounded-3xl border border-white/5 min-w-[240px]">
                                                    <div className="w-16 h-16 rounded-2xl overflow-hidden glass border-white/10">
                                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-xs font-black uppercase tracking-tight truncate w-32">{item.name}</p>
                                                        <p className="text-[10px] text-secondary font-black uppercase tracking-widest mt-1">S-{item.size || 'STD'} × {item.qty}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="xl:w-64 flex flex-row xl:flex-col gap-4">
                                    <div className="hidden xl:block glass bg-white/[0.02] p-8 rounded-[2.5rem] mb-4 text-center">
                                        <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-2">Total Price</p>
                                        <p className="text-4xl font-black italic tracking-tighter">₹{order.totalPrice.toLocaleString()}</p>
                                    </div>

                                    <button
                                        onClick={() => setSelectedOrder(order)}
                                        className="flex-1 glass bg-white/10 hover:bg-white text-secondary hover:text-black p-5 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all"
                                    >
                                        <Eye size={18} /> VIEW DETAILS
                                    </button>

                                    {!order.isDelivered && (
                                        <button
                                            onClick={() => updateOrderStatus(order._id, true)}
                                            className="flex-1 bg-accent text-white p-5 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl shadow-accent/20"
                                        >
                                            MARK AS DELIVERED
                                        </button>

                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>


            {selectedOrder && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass p-8 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-3xl font-black">Order Details</h2>
                            <button
                                onClick={() => setSelectedOrder(null)}
                                className="text-secondary hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <p className="text-xs font-black uppercase text-secondary tracking-widest mb-2">Order Information</p>
                                <div className="glass p-4 rounded-2xl space-y-2">
                                    <p><span className="font-bold">Order ID:</span> #{selectedOrder._id.slice(-8).toUpperCase()}</p>
                                    <p><span className="font-bold">Date:</span> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                                    <p><span className="font-bold">Total:</span> ₹{selectedOrder.totalPrice}</p>
                                    <p><span className="font-bold">Payment Status:</span> {selectedOrder.isPaid ? 'Paid' : 'Pending'}</p>
                                    <p><span className="font-bold">Delivery Status:</span> {selectedOrder.isDelivered ? 'Delivered' : 'Pending'}</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-black uppercase text-secondary tracking-widest mb-2">Shipping Address</p>
                                <div className="glass p-4 rounded-2xl">
                                    <p>{selectedOrder.shippingAddress?.address}</p>
                                    <p>{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}</p>
                                    <p>{selectedOrder.shippingAddress?.country}</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-black uppercase text-secondary tracking-widest mb-2">Order Items</p>
                                <div className="space-y-2">
                                    {selectedOrder.orderItems?.map((item, i) => (
                                        <div key={i} className="glass p-4 rounded-2xl flex items-center gap-4">
                                            {item.image && (
                                                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                                            )}
                                            <div className="flex-1">
                                                <p className="font-bold">{item.name}</p>
                                                <p className="text-sm text-secondary">Quantity: {item.qty} × ₹{item.price}</p>
                                            </div>
                                            <p className="font-black">₹{item.price * item.qty}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;

