import React from 'react';
import { motion } from 'framer-motion';
import {
    Figma,
    Github,
    Cpu,
    Database,
    Chrome,
    Cloud,
    Smartphone,
    Layers
} from 'lucide-react';

const icons = [
    { component: <Figma />, name: "Figma" },
    { component: <Github />, name: "GitHub" },
    { component: <Cpu />, name: "React" },
    { component: <Layers />, name: "Tailwind" },
    { component: <Database />, name: "PostgreSQL" },
    { component: <Chrome />, name: "Web" },
    { component: <Cloud />, name: "AWS" },
    { component: <Smartphone />, name: "Mobile" },
];

export const TechStack = () => {
    return (
        <section id="stack" className="py-24 overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-6 mb-24 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6"
                >
                    Our Arsenal
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight"
                >
                    Powered by <span className="text-gradient">Modern Tech</span>
                </motion.h2>
            </div>

            <div className="relative flex">
                <motion.div
                    className="flex gap-12 py-4 animate-scroll whitespace-nowrap"
                    animate={{ x: [0, -1035] }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {[...icons, ...icons, ...icons].map((icon, index) => (
                        <div
                            key={index}
                            className="group flex flex-col items-center gap-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
                        >
                            <div className="w-20 h-20 glass rounded-2xl flex items-center justify-center border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 shadow-none group-hover:shadow-[0_0_30px_rgba(112,0,255,0.2)]">
                                {React.cloneElement(icon.component, { size: 32 })}
                            </div>
                            <span className="text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                                {icon.name}
                            </span>
                        </div>
                    ))}
                </motion.div>

                {/* Gradients to mask edges */}
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10" />
            </div>
        </section>
    );
};
