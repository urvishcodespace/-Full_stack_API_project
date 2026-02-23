import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Search, LogOut, Home as HomeIcon, Zap, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { setIsCartOpen, cartItems } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Philosophy', path: '/about' },
        { name: 'Support', path: '/contact' }
    ];

    return (
        <nav className={`fixed w-full z-[80] transition-all duration-700 ${isScrolled ? 'py-4' : 'py-8'}`}>
            {/* Search Overlay */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-background/90 backdrop-blur-xl z-[90] flex items-center justify-center px-6"
                    >
                        <button
                            onClick={() => setIsSearchOpen(false)}
                            className="absolute top-10 right-10 text-white hover:text-accent transition-colors"
                        >
                            <X size={40} strokeWidth={1} />
                        </button>
                        <div className="w-full max-w-4xl space-y-8">
                            <div className="flex items-center gap-6 border-b-2 border-white/10 pb-6 focus-within:border-accent transition-colors">
                                <Search size={40} className="text-secondary" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="SEARCH THE EVOLUTION..."
                                    className="w-full bg-transparent text-4xl md:text-6xl font-black uppercase tracking-tighter outline-none placeholder:text-white/5"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            navigate(`/shop?search=${e.target.value}`);
                                            setIsSearchOpen(false);
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex gap-4 items-center text-secondary font-black text-xs tracking-widest uppercase">
                                <Command size={14} /> Press Enter to Initiate Search
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6">
                <div className={`relative overflow-hidden group/nav rounded-[2.5rem] px-10 py-5 flex justify-between items-center transition-all duration-700 bg-background/20 backdrop-blur-2xl border border-white/5 shadow-2xl ${isScrolled ? 'mx-4' : 'mx-0'}`}>

                    {/* Glow Effect */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-accent/10 via-transparent to-accent/10 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-1000 pointer-events-none" />

                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center gap-4 group/logo relative z-10">
                        <motion.div
                            whileHover={{ rotate: -15, scale: 1.2 }}
                            className="bg-accent p-2.5 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                        >
                            <Zap size={22} className="text-white" fill="white" />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-black tracking-tighter leading-none group-hover/logo:text-accent transition-colors">STEPSTYLE</span>
                            <span className="text-[10px] font-black tracking-[0.4em] text-secondary opacity-50">ELITE UNIT</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative group/link py-2"
                            >
                                <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${location.pathname === link.path ? 'text-accent' : 'text-secondary/60 group-hover/link:text-white'}`}>
                                    {link.name}
                                </span>
                                <motion.div
                                    className="h-[2px] bg-accent absolute bottom-0 left-0"
                                    initial={{ width: 0 }}
                                    animate={{ width: location.pathname === link.path ? "100%" : 0 }}
                                    transition={{ duration: 0.4 }}
                                />
                                <div className="h-[2px] bg-white/20 absolute bottom-0 left-0 w-full translate-x-[-105%] group-hover/link:translate-x-0 transition-transform duration-500" />
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-8 relative z-10">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="text-secondary hover:text-white transition-all hover:scale-110 hidden sm:block"
                        >
                            <Search size={22} />
                        </button>

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative text-secondary hover:text-white transition-all hover:scale-110"
                        >
                            <ShoppingBag size={24} />
                            <AnimatePresence>
                                {cartCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        exit={{ scale: 0 }}
                                        className="absolute -top-3 -right-3 bg-accent text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-black shadow-lg shadow-accent/50 border-2 border-background"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>

                        <div className="hidden sm:block h-6 w-px bg-white/10" />

                        {user ? (
                            <div className="flex items-center gap-6">
                                <Link to={user.role === 'admin' ? '/admin' : '/profile'} className="flex items-center gap-4 group/user">
                                    <div className="w-10 h-10 rounded-2xl glass border-white/5 flex items-center justify-center group-hover/user:border-accent transition-all ring-accent/0 group-hover/user:ring-4">
                                        <User size={18} />
                                    </div>
                                    <div className="hidden xl:flex flex-col items-start leading-none gap-1">
                                        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Operator</span>
                                        <span className="text-xs font-black uppercase text-white">{user.name.split(' ')[0]}</span>
                                    </div>
                                </Link>
                                <button onClick={logout} className="text-secondary/40 hover:text-red-500 transition-all">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login">
                                <motion.button
                                    whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-3.5 rounded-2xl glass border-white/10 text-[10px] font-black uppercase tracking-[0.3em] transition-all"
                                >
                                    Login
                                </motion.button>
                            </Link>
                        )}

                        <button
                            className="lg:hidden text-secondary"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="lg:hidden absolute top-full left-6 right-6 mt-6 p-10 glass rounded-[3rem] border-white/10"
                    >
                        <div className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center justify-between group/mob"
                                >
                                    <span className="text-2xl font-black uppercase tracking-tighter group-hover/mob:text-accent transition-colors">
                                        {link.name}
                                    </span>
                                    <Zap size={20} className="text-accent opacity-0 group-hover/mob:opacity-100 transition-opacity" />
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
