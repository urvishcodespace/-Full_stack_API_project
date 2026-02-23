import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

const Footer = () => {
    const footerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, 0]);

    const links = {
        Shop: [
            { name: 'All Collections', path: '/shop' },
            { name: 'New Arrivals', path: '/shop?f=new' },
            { name: 'Men\'s Elite', path: '/shop?cat=Men' },
            { name: 'Performance', path: '/shop?cat=Sports' },
        ],
        Experience: [
            { name: 'Philosophy', path: '/about' },
            { name: 'Materials', path: '/about' },
            { name: 'Studio', path: '/about' },
            { name: 'Journal', path: '/about' },
        ],
        Assistance: [
            { name: 'Live Support', path: '/contact' },
            { name: 'Order Status', path: '/profile' },
            { name: 'Shipping Policy', path: '/shipping' },
            { name: 'Returns & Exchanges', path: '/returns' },
        ]
    };

    return (
        <footer ref={footerRef} className="pt-40 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
                    {/* Brand Section */}
                    <div className="space-y-12">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="bg-accent p-2 rounded-xl">
                                <ShoppingBag size={20} className="text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter gradient-text uppercase">StepStyle</span>
                        </Link>
                        <p className="text-secondary text-lg leading-relaxed max-w-xs">
                            Step into the future of footwear. Engineered for raw performance and uncompromised aesthetic.
                        </p>
                        <div className="flex gap-6">
                            {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ y: -5, color: '#3b82f6' }}
                                    className="text-secondary transition-colors"
                                >
                                    <Icon size={24} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Nav Links */}
                    {Object.entries(links).map(([title, items]) => (
                        <div key={title} className="space-y-10">
                            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-accent">{title}</h4>
                            <ul className="space-y-6">
                                {items.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className="text-secondary hover:text-white transition-colors flex items-center gap-2 group text-lg font-medium"
                                        >
                                            {link.name}
                                            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Big Footer Logo */}
                <div className="relative h-[20rem] md:h-[40rem] flex flex-col items-center justify-center overflow-hidden border-t border-white/5">
                    <motion.h2
                        style={{ y }}
                        className="text-[12rem] md:text-[30rem] font-black tracking-tighter text-white/[0.02] absolute bottom-[-10%] select-none pointer-events-none"
                    >
                        STEPSTYLE
                    </motion.h2>
                    <div className="relative z-10 text-center space-y-8">
                        <p className="text-secondary font-black uppercase tracking-[0.5em] text-sm">© 2026 StepStyle Global Inc.</p>
                        <div className="flex gap-12 justify-center text-[10px] font-black uppercase tracking-widest text-secondary/40">
                            <Link to="#" className="hover:text-white transition-colors">Privacy Architecture</Link>
                            <Link to="#" className="hover:text-white transition-colors">Terms of Evolution</Link>
                            <Link to="#" className="hover:text-white transition-colors">Accessibility Protocol</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
