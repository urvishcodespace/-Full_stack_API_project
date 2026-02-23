import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowRight, ShoppingBag, X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [brand, setBrand] = useState('');
    const [sort, setSort] = useState('latest');
    const [showFilters, setShowFilters] = useState(false);

    const brands = ['Nike', 'Adidas', 'Jordan', 'Yeezy', 'Gucci', 'Prada', 'Balenciaga', 'New Balance', 'Puma', 'Asics', 'Vans', 'Converse', 'Reebok'];

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // FIXED: Use backticks for proper template literal interpolation
                const { data } = await api.get(`/products?search=${search}&category=${category}&sort=${sort}&brand=${brand}&limit=200`);
                setProducts(data.products || []);
            } catch (error) {
                console.error('Fetch error:', error);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchProducts, 400);
        return () => clearTimeout(timer);
    }, [search, category, sort, brand]);

    const resetFilters = () => {
        setSearch('');
        setCategory('');
        setBrand('');
        setSort('latest');
    };

    return (
        <div className="pt-40 pb-20 px-6 container mx-auto min-h-screen">
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20">
                <div className="space-y-4">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-accent font-black tracking-[0.4em] uppercase text-sm"
                    >
                        StepStyle Elite Inventory
                    </motion.span>
                    <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none uppercase">The <br /><span className="gradient-text italic">Armory</span></h1>
                </div>

                <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-6 items-center">
                    <div className="relative w-full sm:w-96 group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent transition-colors" size={24} />
                        <input
                            type="text"
                            placeholder="SEARCH BY MODEL OR BRAND..."
                            className="w-full bg-card/40 backdrop-blur-3xl border border-white/5 pl-16 pr-8 py-6 rounded-3xl outline-none focus:border-accent transition-all font-bold text-lg"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`w-full sm:w-auto p-6 rounded-3xl border flex items-center justify-center gap-4 transition-all font-black uppercase text-sm tracking-widest ${showFilters ? 'bg-white text-black border-white shadow-[0_0_50px_rgba(255,255,255,0.3)]' : 'border-white/10 text-secondary hover:border-white/30 hover:text-white'}`}
                    >
                        <SlidersHorizontal size={24} /> {showFilters ? 'CONSOLIDATE' : 'PARAMETERS'}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, y: -20 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -20 }}
                        className="overflow-hidden mb-20"
                    >
                        <div className="glass p-12 rounded-[4rem] border-white/5 space-y-16">
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
                                <div className="space-y-8">
                                    <h4 className="font-black uppercase text-xs tracking-[0.4em] text-accent flex items-center gap-2">
                                        <div className="w-2 h-2 bg-accent rounded-full" /> Division
                                    </h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['', 'Men', 'Women', 'Sports', 'Casual', 'Luxury'].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setCategory(cat)}
                                                className={`px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all flex items-center justify-between ${category === cat ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' : 'border-white/5 text-secondary hover:border-white/20 hover:text-white'}`}
                                            >
                                                {cat || 'All Gears'}
                                                {category === cat && <Check size={14} />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="lg:col-span-2 space-y-8">
                                    <h4 className="font-black uppercase text-xs tracking-[0.4em] text-accent flex items-center gap-2">
                                        <div className="w-2 h-2 bg-accent rounded-full" /> Manufacturer
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        <button
                                            onClick={() => setBrand('')}
                                            className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${brand === '' ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' : 'border-white/5 text-secondary hover:border-white/20 hover:text-white'}`}
                                        >
                                            All Brands
                                        </button>
                                        {brands.map(b => (
                                            <button
                                                key={b}
                                                onClick={() => setBrand(b)}
                                                className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${brand === b ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' : 'border-white/5 text-secondary hover:border-white/20 hover:text-white'}`}
                                            >
                                                {b}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    <h4 className="font-black uppercase text-xs tracking-[0.4em] text-accent flex items-center gap-2">
                                        <div className="w-2 h-2 bg-accent rounded-full" /> Sort Order
                                    </h4>
                                    <div className="space-y-3">
                                        {[
                                            { id: 'latest', name: 'Newest Deployment' },
                                            { id: 'low', name: 'Price Efficiency' },
                                            { id: 'high', name: 'Elite Premium' }
                                        ].map(s => (
                                            <button
                                                key={s.id}
                                                onClick={() => setSort(s.id)}
                                                className={`w-full px-6 py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all text-left flex justify-between items-center ${sort === s.id ? 'bg-white text-black border-white shadow-xl' : 'border-white/5 text-secondary hover:border-white/20'}`}
                                            >
                                                {s.name}
                                                {sort === s.id && <div className="w-2 h-2 bg-black rounded-full" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="pt-10 border-t border-white/5 flex justify-between items-center">
                                <p className="text-secondary text-xs font-black uppercase tracking-widest">Showing {products.length} Active Prototypes</p>
                                <button
                                    onClick={resetFilters}
                                    className="text-accent text-xs font-black uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <X size={16} /> Clear All Parameters
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                        <div key={i} className="animate-pulse space-y-6">
                            <div className="bg-card aspect-[4/5] rounded-[3.5rem]" />
                            <div className="space-y-4 px-6">
                                <div className="h-3 bg-card w-1/4 rounded-full" />
                                <div className="h-10 bg-card w-3/4 rounded-2xl" />
                                <div className="h-6 bg-card w-1/4 rounded-xl" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-24">
                    {products.map((product) => (
                        <motion.div
                            key={product._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -20 }}
                            className="group"
                        >
                            <Link to={`/product/${product._id}`}>
                                <div className="relative aspect-[4/5] overflow-hidden rounded-[4rem] glass border-white/5 mb-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                                    <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-12 gap-6">
                                        <div className="space-y-2">
                                            <p className="text-accent font-black text-xs uppercase tracking-widest">{product.brand}</p>
                                            <p className="text-white font-black text-2xl tracking-tighter uppercase leading-none">{product.name}</p>
                                        </div>
                                        <motion.button
                                            whileHover={{ x: 10 }}
                                            className="text-white font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3 w-max"
                                        >
                                            INITIATE EXPLORATION <ArrowRight size={18} className="text-accent" />
                                        </motion.button>
                                    </div>
                                    <div className="absolute top-10 right-10 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                        <div className="w-16 h-16 glass rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl">
                                            <ShoppingBag size={24} />
                                        </div>
                                    </div>
                                    {(product.category === 'Luxury' || product.price > 20000) && (
                                        <div className="absolute top-10 left-10">
                                            <span className="bg-white text-black px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.3em] shadow-2xl">Elite Class</span>
                                        </div>
                                    )}
                                </div>
                                <div className="px-6 flex justify-between items-start">
                                    <div className="space-y-1">
                                        <p className="text-secondary text-[10px] font-black uppercase tracking-[0.4em] opacity-40">{product.brand}</p>
                                        <h3 className="text-2xl font-black tracking-tighter group-hover:text-accent transition-colors uppercase leading-none">{product.name}</h3>
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="w-1 h-1 bg-accent rounded-full" />
                                            <p className="text-secondary text-[10px] font-black uppercase tracking-widest">{product.category}</p>
                                        </div>
                                    </div>
                                    <p className="text-3xl font-black tracking-tighter gradient-text leading-none">₹{product.price?.toLocaleString()}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}

            {products.length === 0 && !loading && (
                <div className="py-60 text-center space-y-12">
                    <div className="text-9xl font-black opacity-10 tracking-[0.2em]">EMPTY</div>
                    <h2 className="text-3xl font-black uppercase tracking-widest relative z-10">Archive Inaccessible</h2>
                    <p className="text-secondary max-w-sm mx-auto">The requested gear configuration could not be located in our elite servers.</p>
                    <button onClick={resetFilters} className="bg-accent text-white px-20 py-6 rounded-full font-black text-sm tracking-[0.2em] shadow-2xl shadow-accent/20">RESET ALL SYSTEMS</button>
                </div>
            )}
        </div>
    );
};

export default Shop;
