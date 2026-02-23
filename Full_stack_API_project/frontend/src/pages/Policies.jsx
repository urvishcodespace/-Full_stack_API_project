import { motion } from 'framer-motion';

const PolicyPage = ({ title, content }) => {
    return (
        <section className="min-h-screen pt-40 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-4">
                        <span className="text-accent font-black tracking-widest uppercase text-sm">Protocol</span>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">{title}</h1>
                    </div>

                    <div className="glass p-12 rounded-[3.5rem] border-white/5 space-y-10 text-secondary text-lg leading-relaxed">
                        {content.map((section, i) => (
                            <div key={i} className="space-y-4">
                                <h3 className="text-white font-black uppercase tracking-widest text-sm">{section.header}</h3>
                                <p>{section.body}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export const Shipping = () => {
    const sections = [
        { header: "Global Fulfillment", body: "We ship to over 50 countries worldwide using carbon-neutral logistics. Every order is packed in recycled high-strength architectural polymers." },
        { header: "Priority Transit", body: "Orders are processed within 24 hours. Domestic express shipping takes 1-3 business days. International transit varies between 5-9 days." },
        { header: "Tracking Protocol", body: "Once your shipment is initiated, you will receive a secure tracking link via email and encrypted SMS." }
    ];
    return <PolicyPage title="Shipping Policy" content={sections} />;
};

export const Returns = () => {
    const sections = [
        { header: "30-Day Evaluation", body: "If your footwear does not meet your evolution standards, you have 30 days from the delivery date to initiate a return." },
        { header: "Condition Requirements", body: "Returned items must be in 'Like-New' condition, unworn on streets, with all original security tags and premium packaging intact." },
        { header: "Instant Exchange", body: "We offer immediate store credit or exchanges for any size discrepancies, handled via our priority courier network." }
    ];
    return <PolicyPage title="Returns Protocol" content={sections} />;
};
