import { motion } from 'framer-motion';

const PageHero = ({ title, subtitle }) => (
    <div className="pt-40 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full" />
        <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-[8rem] font-black tracking-tighter mb-6 relative z-10 uppercase"
        >
            {title}
        </motion.h1>
        <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-secondary text-xl font-medium max-w-2xl mx-auto relative z-10"
        >
            {subtitle}
        </motion.p>
    </div>
);

const About = () => {
    return (
        <section className="min-h-screen">
            <PageHero
                title="Philosophy"
                subtitle="Engineered for those who move boundaries. StepStyle is more than a brand; it's a statement of evolution."
            />
            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <span className="text-accent font-black tracking-widest uppercase text-sm">Our Genesis</span>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tight">CRAFTING THE <br /> FUTURE OF MOTION</h2>
                        </div>
                        <p className="text-secondary text-lg leading-relaxed">
                            Founded in 2026, StepStyle was born at the intersection of aerospace engineering and avant-garde street fashion. We realized that traditional footwear was failing to keep up with the dynamic needs of modern creators and athletes.
                            <br /><br />
                            Every pair of StepStyle sneakers is a product of 10,000 hours of R&D, utilizing materials that were previously reserved for high-performance racing and space exploration.
                        </p>
                    </div>
                    <div className="glass aspect-square rounded-[4rem] overflow-hidden border-white/5 relative">
                        <img
                            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800"
                            alt="Innovation"
                            className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
