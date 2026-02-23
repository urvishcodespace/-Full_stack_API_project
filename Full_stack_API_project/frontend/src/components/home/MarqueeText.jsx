import { motion } from 'framer-motion';

const MarqueeText = () => {
    return (
        <div className="py-10 bg-accent overflow-hidden whitespace-nowrap">
            <div className="flex gap-10">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex shrink-0 items-center gap-10 min-w-full"
                >
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center gap-10">
                            <span className="text-2xl md:text-4xl font-black text-black uppercase tracking-tighter">Limited Edition Drops Available Now</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                            <span className="text-2xl md:text-4xl font-black text-black uppercase tracking-tighter italic">Free Shipping Pan India</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                            <span className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">Elite Performance Guaranteed</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                        </div>
                    ))}
                </motion.div>
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex shrink-0 items-center gap-10 min-w-full"
                >
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={`dup-${i}`} className="flex items-center gap-10">
                            <span className="text-2xl md:text-4xl font-black text-black uppercase tracking-tighter">Limited Edition Drops Available Now</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                            <span className="text-2xl md:text-4xl font-black text-black uppercase tracking-tighter italic">Free Shipping Pan India</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                            <span className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">Elite Performance Guaranteed</span>
                            <div className="w-2 h-2 bg-black rounded-full" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default MarqueeText;
