import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export const CTA = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Waves - Simulation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="glass p-12 md:p-24 rounded-[3rem] border-white/10 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px]" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-extrabold mb-10 leading-[1.1] tracking-tight"
                    >
                        Ready to build <br />
                        <span className="text-gradient">something legendary?</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/70 text-xl md:text-2xl max-w-3xl mx-auto mb-14 font-medium leading-relaxed"
                    >
                        Let's collaborate to bring your vision to life with world-class design
                        and engineering that sets you apart from the competition.
                    </motion.p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 bg-white text-black rounded-2xl font-bold text-lg flex items-center gap-3 mx-auto shadow-[0_20px_40px_rgba(255,255,255,0.2)] transition-all hover:bg-white/90"
                    >
                        Start Your Journey <Send size={20} />
                    </motion.button>
                </div>
            </div>
        </section>
    );
};
