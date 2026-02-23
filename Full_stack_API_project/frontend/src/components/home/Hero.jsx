import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Play, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 250]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const scale = useTransform(scrollY, [0, 400], [1, 0.9]);

    return (
        <section ref={containerRef} className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20">
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
                <div className="absolute inset-0 bg-background/20 z-10" />
                <motion.div style={{ y: y1, scale }} className="h-full w-full">
                    <img
                        src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=2071"
                        alt="Hero Shoe Cinematic"
                        className="h-full w-full object-cover"
                    />
                </motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-20 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{ opacity }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-10 border-accent/20">
                        <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Drop 001 - Live Now</span>
                    </div>

                    <h1 className="text-7xl md:text-[12rem] font-black mb-12 leading-[0.8] tracking-tighter">
                        ULTIMATE <br />
                        <span className="gradient-text italic opacity-80">STANCE</span>
                    </h1>

                    <div className="max-w-3xl mx-auto space-y-12">
                        <p className="text-secondary text-xl md:text-2xl leading-relaxed font-medium opacity-80">
                            Where engineering meets raw aesthetic. Experience the next generation of performance footwear designed for the bold.
                        </p>

                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                            <Link to="/shop">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-accent text-white px-16 py-7 rounded-3xl font-black text-xl flex items-center gap-3 shadow-[0_20px_50px_rgba(59,130,246,0.5)]"
                                >
                                    BEGIN EXPLORATION <ChevronRight size={24} />
                                </motion.button>
                            </Link>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="glass px-16 py-7 rounded-3xl font-black text-xl flex items-center gap-3 border-white/10 group overflow-hidden relative"
                            >
                                <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                <span className="relative z-10 flex items-center gap-3"><Play size={20} fill="white" /> WATCH FILM</span>
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 hover:opacity-100 transition-opacity"
                >
                    <span className="text-[10px] uppercase font-black tracking-[0.4em] rotate-90 mb-4 h-24 flex items-center">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
                </motion.div>
            </div>

            {/* Float Badge */}
            <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block vertical-text"
            >
                <div className="flex items-center gap-4">
                    <span className="text-secondary/50 font-black uppercase text-xl tracking-tighter">Est. 2026</span>
                    <div className="w-12 h-0.5 bg-accent/30" />
                    <span className="text-accent font-black uppercase text-xl leading-none">Global Standard</span>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
