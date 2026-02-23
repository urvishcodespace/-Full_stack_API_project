import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, ChevronRight, Package } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [shippingAddress, setShippingAddress] = useState({
        address: '',
        city: '',
        postalCode: '',
        country: 'India'
    });

    const handlePayment = async () => {
        // SAFETY GUARD: Check if user or cart is valid
        if (!user || !user.email) {
            toast.error('Authentication Error: Please re-login.');
            return;
        }

        if (cartItems.length === 0) {
            toast.error('Your manifest is empty.');
            return;
        }

        // Validate shipping address
        if (!shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode) {
            toast.error('Please fill in all shipping address fields.');
            return;
        }

        try {
            // Validate user exists and has required fields
            if (!user || !user._id || !user.email) {
                toast.error('User session expired. Please login again.');
                navigate('/login');
                return;
            }

            const orderData = {
                orderItems: cartItems.map(x => ({
                    name: x.name,
                    qty: x.qty,
                    image: x.image,
                    price: x.price,
                    product: x.product
                })),
                shippingAddress,
                paymentMethod: 'Razorpay',
                itemsPrice: cartTotal,
                taxPrice: 0,
                shippingPrice: 0,
                totalPrice: cartTotal
            };

            // Stage 1: Create local order
            const orderResponse = await api.post('/orders', orderData);
            const dbOrder = orderResponse?.data;

            if (!dbOrder || !dbOrder._id) {
                console.error('Order creation failed:', orderResponse);
                throw new Error('Failed to create order. Please try again.');
            }

            // Store order ID and user email for use in callback
            const orderId = dbOrder._id;
            const userEmail = user.email;
            const userName = user.name || '';

            // Stage 2: Initialize Razorpay Tunnel
            const rzpResponse = await api.post('/orders/razorpay', { amount: cartTotal });
            const rzpOrder = rzpResponse?.data;

            if (!rzpOrder || !rzpOrder.id) {
                console.error('Razorpay order creation failed:', rzpResponse);
                throw new Error('Failed to initialize payment. Please try again.');
            }

            const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
            if (!razorpayKey) {
                throw new Error('Razorpay key not configured. Please set VITE_RAZORPAY_KEY_ID in .env file');
            }

            const options = {
                key: razorpayKey,
                amount: rzpOrder.amount,
                currency: "INR",
                name: "STEPSTYLE ELITE",
                description: "Gear Acquisition Protocol",
                order_id: rzpOrder.id,
                handler: async function (response) {
                    try {
                        if (!response || !response.razorpay_payment_id) {
                            throw new Error('Invalid payment response');
                        }

                        // Stage 3: Validate Payment
                        await api.put(`/orders/${orderId}/pay`, {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });


                        clearCart();
                        toast.success('Payment Successful! Order placed.');
                        navigate('/profile');
                    } catch (err) {
                        console.error('Payment verification error:', err);
                        toast.error('Payment verification failed. Please contact support with order ID: ' + orderId);
                    }
                },
                prefill: {
                    name: userName,
                    email: userEmail
                },
                theme: {
                    color: "#3b82f6"
                },
                modal: {
                    ondismiss: function () {
                        toast.error('Payment cancelled');
                    }
                }
            };

            if (!window.Razorpay) {
                throw new Error('Razorpay SDK not loaded. Please check your internet connection.');
            }

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response) {
                toast.error('Payment failed: ' + (response.error?.description || 'Unknown error'));
            });
            rzp.open();

        } catch (error) {
            console.error('Checkout error:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Transaction failed. Please try again.';
            toast.error(errorMessage);
        }
    };

    return (
        <div className="pt-40 pb-20 px-6 container mx-auto relative">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">DEPLOYMENT <br /><span className="gradient-text italic">PROTOCOL</span></h1>
                        <p className="text-secondary text-lg font-bold italic opacity-60">Enter secure shipping coordinates to proceed.</p>
                    </div>

                    <div className="glass p-10 rounded-[3rem] border-white/5 space-y-8">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-accent ml-2">Shipment Address</label>
                                <input
                                    type="text"
                                    placeholder="Enter Protocol Street / Unit"
                                    className="w-full bg-background/50 border border-white/5 p-6 rounded-2xl outline-none focus:border-accent font-bold"
                                    value={shippingAddress.address}
                                    onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-accent ml-2">City</label>
                                    <input
                                        type="text"
                                        placeholder="Operational City"
                                        className="w-full bg-background/50 border border-white/5 p-6 rounded-2xl outline-none focus:border-accent font-bold"
                                        value={shippingAddress.city}
                                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-accent ml-2">Postal Code</label>
                                    <input
                                        type="text"
                                        placeholder="Sector Code"
                                        className="w-full bg-background/50 border border-white/5 p-6 rounded-2xl outline-none focus:border-accent font-bold"
                                        value={shippingAddress.postalCode}
                                        onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handlePayment}
                            className="w-full bg-white text-black py-7 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4 shadow-2xl"
                        >
                            SECURE PAYMENT <CreditCard size={24} />
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <div className="glass p-12 rounded-[4rem] border-white/5 sticky top-40 space-y-12 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
                        <h2 className="text-3xl font-black uppercase tracking-tighter">MANIFEST SUMMARY</h2>

                        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 no-scrollbar">
                            {cartItems.map(item => (
                                <div key={`${item.product}-${item.size}`} className="flex gap-6 items-center">
                                    <div className="w-24 h-24 rounded-3xl overflow-hidden glass border-white/5 shrink-0">
                                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-black uppercase tracking-tight text-lg">{item.name}</h4>
                                        <p className="text-secondary text-[10px] font-bold uppercase tracking-widest mt-1">SIZE {item.size} × {item.qty}</p>
                                    </div>
                                    <p className="text-xl font-black tracking-tighter">₹{item.price}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-10 border-t border-white/5 space-y-4">
                            <div className="flex justify-between items-center text-sm font-bold opacity-60 uppercase">
                                <span>Base Allocation</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm font-bold uppercase">
                                <span className="opacity-60">Transit Protocol</span>
                                <span className="text-green-500">FREE</span>
                            </div>
                            <div className="flex justify-between items-end pt-6">
                                <h3 className="text-4xl font-black tracking-tighter uppercase">TOTAL CREDITS</h3>
                                <p className="text-5xl font-black tracking-tighter gradient-text">₹{cartTotal}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-40">
                            <ShieldCheck size={18} className="text-accent" /> End-to-end Encrypted Tunnel
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Checkout;
