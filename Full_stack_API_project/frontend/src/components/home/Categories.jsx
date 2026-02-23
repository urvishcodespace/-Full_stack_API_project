import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = [
    { title: "MEN", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800", span: "md:col-span-2", slug: "Men" },
    { title: "WOMEN", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800", span: "md:col-span-1", slug: "Women" },
    { title: "SPORTS", image: "https://images.unsplash.com/photo-1512318430589-44041767d7f2?w=800", span: "md:col-span-1", slug: "Sports" },
    { title: "LUXURY", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800", span: "md:col-span-2", slug: "Luxury" },
];

const Categories = () => {
    return (
        <section className="py-24">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                    <div className="space-y-4">
                        <span className="text-accent font-black tracking-[0.4em] uppercase text-xs">Division Archive</span>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">THE <br /><span className="gradient-text italic">DISTRICTS</span></h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative h-[500px] overflow-hidden rounded-[3rem] group cursor-pointer border border-white/5 ${cat.span}`}
                        >
                            <Link to={`/shop?category=${cat.slug}`}>
                                <motion.img
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.8 }}
                                    src={cat.image}
                                    alt={cat.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                                <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                                    <div>
                                        <h3 className="text-5xl font-black italic tracking-tighter leading-none">{cat.title}</h3>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "100%" }}
                                            className="h-1 bg-accent mt-4"
                                        />
                                    </div>
                                    <div className="w-16 h-16 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-white">
                                        <ChevronRight size={24} />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Import component for the arrow
import { ChevronRight } from 'lucide-react';

export default Categories;
