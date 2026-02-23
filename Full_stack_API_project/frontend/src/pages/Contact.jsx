import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section className="min-h-screen pt-40 pb-20">
            <div className="container mx-auto px-6 text-center mb-20 space-y-6">
                <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-none uppercase">Get in <br /> <span className="gradient-text italic">Touch</span></h1>
                <p className="text-secondary text-xl font-medium max-w-2xl mx-auto">
                    Whether you have a query about a drop or want to join our elite partner network, our team is ready to assist.
                </p>
            </div>

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="glass p-10 rounded-[3rem] border-white/5 space-y-6">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                                    <Mail size={24} />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Connect via</p>
                                    <p className="font-bold">support@stepstyle.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                                    <Phone size={24} />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Direct Line</p>
                                    <p className="font-bold">+91 1800-STYLE-00</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                                    <MapPin size={24} />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest">Global HQ</p>
                                    <p className="font-bold">Sector 62, Noida, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <form className="glass p-12 rounded-[3rem] border-white/5 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-2">Name</label>
                                    <input type="text" className="w-full bg-background/50 border border-white/5 px-8 py-5 rounded-2xl outline-none focus:border-accent transition-all text-sm font-bold" placeholder="ELON MUSK" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-2">Email</label>
                                    <input type="email" className="w-full bg-background/50 border border-white/5 px-8 py-5 rounded-2xl outline-none focus:border-accent transition-all text-sm font-bold" placeholder="ELON@X.COM" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-2">Topic</label>
                                <select className="w-full bg-background/50 border border-white/5 px-8 py-5 rounded-2xl outline-none focus:border-accent transition-all text-sm font-bold appearance-none">
                                    <option>GENERAL INQUIRY</option>
                                    <option>ORDER STATUS</option>
                                    <option>BRAND PARTNERSHIP</option>
                                    <option>PRESS</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-2">Message</label>
                                <textarea rows="6" className="w-full bg-background/50 border border-white/5 px-8 py-5 rounded-2xl outline-none focus:border-accent transition-all text-sm font-bold resize-none" placeholder="HOW CAN WE ASSIST YOUR EVOLUTION?"></textarea>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-white text-black w-full py-6 rounded-2xl font-black text-lg flex items-center justify-center gap-3"
                            >
                                SEND TRANSMISSION <Send size={20} />
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
