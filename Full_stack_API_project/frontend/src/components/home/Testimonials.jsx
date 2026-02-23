import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            name: "Rahul Sharma",
            role: "Professional Athlete",
            text: "StepStyle shoes changed my performance. The cushioning is unlike anything I've ever felt on the track.",
            image: "https://i.pravatar.cc/150?u=1"
        },
        {
            name: "Ananya Patel",
            role: "Fashion Blogger",
            text: "Finally, a brand that understands that style and comfort aren't mutually exclusive. These are my go-to sneakers.",
            image: "https://i.pravatar.cc/150?u=2"
        },
        {
            name: "Vikram Gupta",
            role: "Tech Entrepreneur",
            text: "The build quality is insane. I've been wearing my pair for 6 months and they still look and feel brand new.",
            image: "https://i.pravatar.cc/150?u=3"
        }
    ];

    return (
        <section className="py-32 bg-card/30">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-accent font-black tracking-[0.4em] uppercase text-sm"
                    >
                        Community Voice
                    </motion.span>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter">TRUSTED BY <span className="gradient-text italic">EXPERTS</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-10 rounded-[3rem] relative group"
                        >
                            <Quote size={40} className="text-accent/20 absolute top-8 right-8" />
                            <div className="flex items-center gap-4 mb-8">
                                <img src={rev.image} alt={rev.name} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                <div>
                                    <h4 className="font-bold text-lg">{rev.name}</h4>
                                    <p className="text-secondary text-xs uppercase tracking-widest font-bold">{rev.role}</p>
                                </div>
                            </div>
                            <p className="text-secondary italic leading-relaxed text-lg">"{rev.text}"</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
