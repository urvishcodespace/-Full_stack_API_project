import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Wind, Zap, Shield } from 'lucide-react';

const Innovation = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    const features = [
        {
            icon: Zap,
            title: "Energy Return",
            desc: "Our proprietary foam technology returns 85% of energy with every step you take.",
            color: "text-yellow-500"
        },
        {
            icon: Wind,
            title: "Aero-Breathe",
            desc: "360-degree ventilation system keeping your feet cool even during intense marathons.",
            color: "text-blue-500"
        },
        {
            icon: Shield,
            title: "Impact Guard",
            desc: "Multi-layered protection that absorbs shock and protects your joints from fatigue.",
            color: "text-red-500"
        },
        {
            icon: Cpu,
            title: "Smart Fit",
            desc: "Dynamic adaptive lacing system that adjusts to your foot shape in real-time.",
            color: "text-accent"
        }
    ];

    return (
        <section ref={sectionRef} className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">ENGINEERED <br />FOR <span className="text-accent italic">ULTIMATE</span> PERFORMANCE</h2>
                            <p className="text-secondary text-lg max-w-lg leading-relaxed">
                                We don't just make shoes. We engineer biological extensions of your body. 5 years of R&D packed into every single pair.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass p-8 rounded-3xl group hover:border-accent/30 transition-all cursor-default"
                                >
                                    <f.icon className={`${f.color} mb-6 transition-transform group-hover:scale-110`} size={32} />
                                    <h4 className="text-xl font-bold mb-3">{f.title}</h4>
                                    <p className="text-secondary text-sm leading-relaxed">{f.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <motion.div style={{ y }} className="relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000"
                                alt="Shoe Tech"
                                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(59,130,246,0.3)] animate-float"
                            />
                        </motion.div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[1px] border-white/5 rounded-full scale-125 pointer-events-none" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[1px] border-white/5 rounded-full scale-150 pointer-events-none opacity-50" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Innovation;
