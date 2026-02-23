import Hero from '../components/home/Hero';
import Featured from '../components/home/Featured';
import Categories from '../components/home/Categories';
import Innovation from '../components/home/Innovation';
import Testimonials from '../components/home/Testimonials';
import BrandWall from '../components/home/BrandWall';
import MarqueeText from '../components/home/MarqueeText';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MousePointer2, ArrowRight, ShieldCheck, Zap, Globe, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const { scrollYProgress } = useScroll();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-[#020617]"
        >
            {/* Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
                style={{ scaleX: scrollYProgress }}
            />

            <Hero />
            <MarqueeText />

            {/* Stats / Trust Section */}
            <section className="py-24 relative overflow-hidden bg-[#020617]">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center items-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="space-y-2">
                            <h3 className="text-6xl font-black gradient-text tracking-tighter">15K+</h3>
                            <p className="text-secondary uppercase text-[10px] tracking-[0.4em] font-black">Elite Shipments</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-2">
                            <h3 className="text-6xl font-black gradient-text tracking-tighter">24H</h3>
                            <p className="text-secondary uppercase text-[10px] tracking-[0.4em] font-black">Fast Dispatch</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-2">
                            <h3 className="text-6xl font-black gradient-text tracking-tighter">100%</h3>
                            <p className="text-secondary uppercase text-[10px] tracking-[0.4em] font-black">Auth. Guaranteed</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="space-y-2">
                            <h3 className="text-6xl font-black gradient-text tracking-tighter">Elite</h3>
                            <p className="text-secondary uppercase text-[10px] tracking-[0.4em] font-black">Support Unit</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <BrandWall />
            <Featured />

            {/* Exclusive Drop Banner */}
            <section className="py-20 px-6">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative h-[600px] rounded-[5rem] overflow-hidden group border border-white/5 shadow-2xl"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=1600"
                            alt="Luxury Drop"
                            className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent flex flex-col justify-center p-12 md:p-24 space-y-8">
                            <div className="space-y-4">
                                <span className="text-accent font-black tracking-[0.4em] text-sm uppercase">Limited Tactical Drop</span>
                                <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">AIR JORDAN <br /><span className="gradient-text italic">RETRO SERIES</span></h2>
                                <p className="text-secondary max-w-md text-lg font-medium">The most anticipated collaboration of the season is finally accessible. Secure your prototype before the archive closes.</p>
                            </div>
                            <Link to="/shop?category=Sports">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white text-black px-12 py-6 rounded-full font-black text-xl flex items-center gap-4 w-max shadow-2xl"
                                >
                                    DECODE THE DROP <ArrowRight size={24} />
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Trust Points */}
            <section className="py-32 bg-[#050a1a]">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                <ShieldCheck size={32} />
                            </div>
                            <h4 className="text-2xl font-black uppercase tracking-tighter">Secure Logistics</h4>
                            <p className="text-secondary leading-relaxed font-medium">Every shipment is end-to-end encrypted and handled by our elite transit partners to ensure your gear arrives in mint condition.</p>
                        </div>
                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                <Zap size={32} />
                            </div>
                            <h4 className="text-2xl font-black uppercase tracking-tighter">Ultra Performance</h4>
                            <p className="text-secondary leading-relaxed font-medium">Our inventory consists only of high-specification footwear, tested for maximum kinetic response and durability under pressure.</p>
                        </div>
                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                <Globe size={32} />
                            </div>
                            <h4 className="text-2xl font-black uppercase tracking-tighter">Global Procurement</h4>
                            <p className="text-secondary leading-relaxed font-medium">Direct access to warehouses in London, Tokyo, and New York. If it exists in the footwear archive, we procure it.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Categories />

            {/* Philosophy Section */}
            <section className="py-40 relative">
                <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1">
                        <div className="relative aspect-square max-w-md mx-auto">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="absolute inset-x-0 inset-y-0 bg-accent/20 blur-[100px] rounded-full"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800"
                                alt="Philosophy"
                                className="relative z-10 w-full h-full object-cover rounded-[5rem] shadow-2xl border border-white/5"
                            />
                        </div>
                    </div>
                    <div className="flex-1 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="text-accent font-black tracking-[0.4em] uppercase text-sm">Design Philosophy</span>
                            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">CRAFTED <br /> BEYOND <br /> <span className="italic gradient-text">LIMITS</span></h2>
                            <p className="text-secondary text-lg leading-relaxed max-w-lg font-medium italic">
                                "Footwear isn't just about utility. It's about moving toward your goals with precision, power, and an undeniable presence. We provide the tools for that movement."
                            </p>
                            <Link to="/about">
                                <motion.button
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-4 text-white font-black group mt-8 text-sm tracking-widest"
                                >
                                    EXPLORE OUR CORE STORY <div className="w-14 h-14 glass rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-background transition-all"><ArrowRight size={24} /></div>
                                </motion.button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Innovation />
            <Testimonials />

            {/* Premium CTA Section */}
            <section className="py-40 bg-[#020617]">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="glass relative p-16 md:p-32 rounded-[6rem] overflow-hidden text-center border-white/5 shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
                    >
                        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
                        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

                        <div className="relative z-10 max-w-3xl mx-auto space-y-12">
                            <h2 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-none">JOIN THE <br /><span className="text-accent italic">UNITS.</span></h2>
                            <p className="text-secondary text-lg font-medium leading-relaxed max-w-xl mx-auto opacity-70">
                                Be the first to receive infiltration protocols for exclusive drops and elite footwear engineering news.
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                                <div className="flex-1 w-full relative">
                                    <input
                                        type="email"
                                        placeholder="Enter Secure Email ID"
                                        className="w-full bg-background/50 border border-white/10 px-10 py-7 rounded-3xl outline-none focus:border-accent transition-all text-lg font-bold"
                                    />
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59,130,246,0.3)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full md:w-auto bg-white text-black px-20 py-7 rounded-3xl font-black text-xl shadow-2xl"
                                >
                                    ENLIST
                                </motion.button>
                            </div>
                            <div className="flex items-center justify-center gap-3 text-secondary text-[10px] uppercase tracking-[0.4em] font-black opacity-40">
                                <Package size={14} /> Global Priority Shipping Active
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
