import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Featured = () => {
    const scrollRef = useRef(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const { data } = await api.get('/products?limit=12'); // Fetch more for variety
                setProducts(data.products);
            } catch (error) {
                console.error('Failed to fetch featured products');
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (loading) return (
        <div className="py-32 container mx-auto px-6 h-[600px] flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <section className="py-40 relative overflow-hidden bg-[#020617]">
            <div className="container mx-auto px-6 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <div className="space-y-4">
                    <motion.span
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-accent font-black tracking-[0.5em] uppercase text-xs"
                    >
                        Priority Selection
                    </motion.span>
                    <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-none uppercase">ELITE <br /><span className="gradient-text italic">FAVORITES</span></h2>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => scroll('left')}
                        className="w-20 h-20 rounded-[2rem] glass border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-2xl"
                    >
                        <ArrowLeft size={28} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-20 h-20 rounded-[2rem] glass border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-2xl"
                    >
                        <ArrowRight size={28} />
                    </button>
                </div>
            </div>

            <div
                className="flex overflow-x-auto gap-12 px-6 lg:px-20 no-scrollbar pb-24 snap-x snap-mandatory scroll-smooth"
                ref={scrollRef}
            >
                {products.map((product) => (
                    <motion.div
                        key={product._id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -20 }}
                        className="min-w-[320px] md:min-w-[480px] group snap-center"
                    >
                        <Link to={`/product/${product._id}`}>
                            <div className="relative aspect-[3/4] overflow-hidden rounded-[5rem] glass border-white/5 mb-10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                                <motion.img
                                    whileHover={{ scale: 1.15 }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />

                                <div className="absolute top-10 left-10">
                                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-3xl px-6 py-3 rounded-full border border-white/10 shadow-xl">
                                        <Star size={14} className="text-accent" fill="currentColor" />
                                        <span className="text-[10px] font-black tracking-widest text-white uppercase">{product.rating || '4.9'} TOP RATED</span>
                                    </div>
                                </div>

                                <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-10 group-hover:translate-x-0">
                                    <div className="w-16 h-16 bg-white text-black rounded-[1.5rem] flex items-center justify-center shadow-2xl">
                                        <ShoppingBag size={24} />
                                    </div>
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-12 space-y-4">
                                    <p className="text-accent font-black text-xs uppercase tracking-[0.4em]">{product.brand}</p>
                                    <p className="text-white font-black text-3xl tracking-tighter uppercase leading-none">{product.name}</p>
                                    <div className="flex items-center gap-4 text-white font-black text-sm pt-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                        VIEW EVALUATION <ArrowRight size={20} className="text-accent" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-start px-10">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                                        <p className="text-secondary text-[11px] font-black uppercase tracking-[0.3em] opacity-50">{product.brand}</p>
                                    </div>
                                    <h3 className="text-3xl font-black tracking-tighter uppercase leading-none group-hover:text-accent transition-colors">{product.name}</h3>
                                    <p className="text-secondary font-bold uppercase text-[10px] tracking-[0.4em] pt-1">{product.category}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-4xl font-black tracking-tighter gradient-text leading-none">₹{product.price.toLocaleString()}</p>
                                    <p className="text-[9px] text-secondary font-bold uppercase tracking-widest mt-2">Plus Taxes</p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Background Decorative Text */}
            <div className="absolute -bottom-20 -left-20 text-[20rem] font-black opacity-[0.02] pointer-events-none select-none tracking-tighter uppercase italic">
                Trending
            </div>
        </section>
    );
};

export default Featured;
