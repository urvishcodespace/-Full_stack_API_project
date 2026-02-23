import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronRight, Star, Truck, RefreshCw, ShieldCheck, Heart, Share2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [mainImage, setMainImage] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
                setMainImage(data.images[0]);
            } catch (error) {
                // Fallback
                const fallback = {
                    _id: id,
                    name: 'Premium Speed Runner',
                    brand: 'STEPSTYLE',
                    price: 15999,
                    description: 'The StepStyle Premium Speed Runner is engineered for ultimate performance and style. Featuring a breathable mesh upper and our proprietary responsive cushioning technology, it provides all-day comfort whether you are on the track or the street.',
                    category: 'Sports',
                    images: [
                        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
                        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
                        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'
                    ],
                    sizes: ['7', '8', '9', '10', '11'],
                    rating: 4.8,
                    numReviews: 124,
                    stock: 10
                };
                setProduct(fallback);
                setMainImage(fallback.images[0]);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error('Please select a size');
            return;
        }
        addToCart(product, 1, selectedSize);
        toast.success('Added to your collection!');
    };

    if (loading) return (
        <div className="pt-40 flex items-center justify-center">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full"
            />
        </div>
    );

    return (
        <section className="pt-32 pb-20 px-6 container mx-auto">
            <nav className="flex items-center gap-2 text-sm text-secondary mb-12">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight size={14} />
                <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
                <ChevronRight size={14} />
                <span className="text-white font-bold">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                {/* Image Gallery */}
                <div className="space-y-8">
                    <motion.div
                        layoutId={`img-${product._id}`}
                        className="aspect-[4/5] glass rounded-[3rem] overflow-hidden border border-white/10 group relative"
                    >
                        <motion.img
                            key={mainImage}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            src={mainImage}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-8 right-8 flex flex-col gap-4">
                            <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-background transition-all">
                                <Heart size={20} />
                            </button>
                            <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-background transition-all">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </motion.div>
                    <div className="grid grid-cols-3 gap-6">
                        {product.images.map((img, i) => (
                            <motion.button
                                key={i}
                                whileHover={{ y: -5 }}
                                onClick={() => setMainImage(img)}
                                className={`aspect-square rounded-[2rem] overflow-hidden border-2 transition-all ${mainImage === img ? 'border-accent p-1' : 'border-transparent opacity-40 hover:opacity-100'}`}
                            >
                                <img src={img} alt="" className="w-full h-full object-cover rounded-[1.7rem]" />
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="space-y-10">
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-accent font-black tracking-[0.4em] uppercase text-sm"
                        >
                            {product.brand}
                        </motion.span>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">{product.name}</h1>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 px-4 py-2 glass rounded-full">
                                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                                <span className="font-bold">{product.rating}</span>
                            </div>
                            <span className="text-secondary font-medium tracking-wide italic">{product.numReviews} Verified Reviews</span>
                        </div>
                    </div>

                    <div className="flex items-baseline gap-4">
                        <p className="text-6xl font-black tracking-tighter">₹{product.price}</p>
                        <span className="text-secondary line-through text-2xl font-bold opacity-50">₹{Math.round(product.price * 1.2)}</span>
                        <span className="text-green-500 font-black uppercase tracking-widest text-sm">20% OFF</span>
                    </div>

                    <p className="text-secondary text-lg leading-relaxed max-w-xl">
                        {product.description}
                    </p>

                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h4 className="font-black uppercase text-xs tracking-[0.3em] text-accent">Select Dimension</h4>
                            <Link to="#" className="text-xs text-secondary underline hover:text-white">Size Guide</Link>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {product.sizes.map(size => (
                                <motion.button
                                    key={size}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-16 h-16 rounded-2xl font-black text-lg transition-all border-2 ${selectedSize === size ? 'bg-white text-background border-white shadow-xl shadow-white/20' : 'border-white/5 glass text-secondary hover:border-white/20 hover:text-white'}`}
                                >
                                    {size}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 pt-6">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-accent text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-2xl shadow-accent/40"
                        >
                            <ShoppingBag size={24} /> ADD TO CART
                        </button>
                        <button className="w-full sm:w-20 h-20 glass rounded-3xl flex items-center justify-center hover:bg-white hover:text-background transition-all">
                            <Heart size={28} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-accent">
                                <Truck size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Delivery</p>
                                <p className="text-sm font-bold">Free Shipping</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-accent">
                                <RefreshCw size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Return</p>
                                <p className="text-sm font-bold">30 Days Guarantee</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-accent">
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Security</p>
                                <p className="text-sm font-bold">Encrypted Pay</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetails;
