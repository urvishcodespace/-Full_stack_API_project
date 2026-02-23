import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQty, cartTotal } = useCart();
    const navigate = useNavigate();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-background z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="p-8 border-b border-white/5 flex justify-between items-center">
                            <h2 className="text-2xl font-black italic">YOUR BAG</h2>
                            <button onClick={() => setIsCartOpen(false)} className="hover:text-accent">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <ShoppingBag size={64} className="text-white/10" />
                                    <p className="text-secondary">Your bag is empty.</p>
                                    <button
                                        onClick={() => { setIsCartOpen(false); navigate('/shop'); }}
                                        className="bg-white text-background px-8 py-3 rounded-xl font-bold"
                                    >
                                        SHOP NOW
                                    </button>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <div key={`${item.product}-${item.size}`} className="flex gap-6 group">
                                        <div className="w-24 h-24 bg-card rounded-2xl overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <div className="flex justify-between">
                                                <h4 className="font-bold">{item.name}</h4>
                                                <button onClick={() => removeFromCart(item.product, item.size)} className="text-secondary hover:text-red-500">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-xs text-secondary uppercase font-bold">Size: {item.size}</p>
                                            <div className="flex justify-between items-center pt-2">
                                                <div className="flex items-center gap-3 bg-card rounded-lg p-1">
                                                    <button
                                                        onClick={() => updateQty(item.product, item.size, Math.max(1, item.qty - 1))}
                                                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="font-bold w-4 text-center">{item.qty}</span>
                                                    <button
                                                        onClick={() => updateQty(item.product, item.size, item.qty + 1)}
                                                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <p className="font-black">₹{item.price * item.qty}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-8 border-t border-white/5 space-y-6">
                                <div className="flex justify-between items-end">
                                    <p className="text-secondary font-bold uppercase text-xs">Subtotal</p>
                                    <p className="text-3xl font-black">₹{cartTotal}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsCartOpen(false);
                                        navigate('/checkout');
                                    }}
                                    className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition-all shadow-xl shadow-accent/40"
                                >
                                    PROCEED TO CHECKOUT
                                </button>
                                <p className="text-center text-[10px] text-secondary uppercase tracking-[0.2em]">
                                    Shipping & taxes calculated at checkout
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
