import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Sparkles, Zap } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
            {/* Background Animated Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[15%] left-[10%] w-64 h-64 bg-primary/30 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[20%] right-[15%] w-72 h-72 bg-accent/20 rounded-full blur-[100px] animate-pulse-slow" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8"
                >
                    <Sparkles size={16} className="text-secondary" />
                    <span className="text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">
                        Next Generation Creative Agency
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-9xl font-extrabold leading-[1.1] mb-10 tracking-tight"
                >
                    Elevate Your <br />
                    <span className="text-gradient">Digital Presence</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-14 leading-relaxed font-medium"
                >
                    Nexora crafts high-performance digital products that combine
                    cutting-edge technology with world-class design aesthetics.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <button className="group relative px-10 py-5 bg-primary rounded-2xl font-bold overflow-hidden transition-all shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 text-lg">
                        <span className="relative z-10 flex items-center gap-3">
                            Start a Project <Zap size={22} fill="white" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>

                    <button className="px-10 py-5 glass border-white/20 rounded-2xl font-bold hover:bg-white/10 transition-all text-lg tracking-wide">
                        View Case Studies
                    </button>
                </motion.div>

                {/* Floating Shapes */}
                <div className="mt-20 flex justify-center gap-12 text-white/20">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -20, 0],
                                opacity: [0.2, 0.4, 0.2]
                            }}
                            transition={{
                                duration: 4 + i,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="hidden md:block"
                        >
                            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border-white/5">
                                {i === 1 ? <MousePointer2 size={24} /> : i === 2 ? <Zap size={24} /> : <Sparkles size={24} />}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
