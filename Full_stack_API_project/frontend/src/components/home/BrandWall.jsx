import { motion } from 'framer-motion';

const BrandWall = () => {
    const brands = [
        'NIKE', 'ADIDAS', 'JORDAN', 'YEEZY', 'PUMA', 'REEBOK', 'NEW BALANCE', 'VANS', 'CONVERSE', 'ASICS', 'BALENCIAGA', 'GUCCI', 'PRADA'
    ];

    return (
        <section className="py-20 border-y border-white/5 bg-[#020617] overflow-hidden whitespace-nowrap">
            <div className="flex gap-20">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="flex shrink-0 items-center justify-around gap-20 min-w-full"
                >
                    {brands.map((brand, i) => (
                        <span key={i} className="text-xl md:text-5xl font-black text-secondary/10 hover:text-accent transition-colors cursor-default select-none tracking-tighter">
                            {brand}
                        </span>
                    ))}
                </motion.div>
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="flex shrink-0 items-center justify-around gap-20 min-w-full"
                >
                    {brands.map((brand, i) => (
                        <span key={`dup-${i}`} className="text-xl md:text-5xl font-black text-secondary/10 hover:text-accent transition-colors cursor-default select-none tracking-tighter">
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default BrandWall;
