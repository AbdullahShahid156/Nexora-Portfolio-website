import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "CEO at TechFlow",
        text: "Nexora transformed our outdated platform into a modern masterpiece. The attention to detail and performance optimization is simply world-class.",
        avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        name: "Michael Chen",
        role: "Product Manager at Zenith",
        text: "Working with Nexora was the best decision for our company. Their fusion of design aesthetics and high-end engineering is unmatched in the industry.",
        avatar: "https://i.pravatar.cc/150?u=michael"
    },
    {
        name: "Emma Williams",
        role: "Marketing Director at Aura",
        text: "The animations and smooth interactions on our new site have significantly increased our user engagement. Nexora truly understands the modern web.",
        avatar: "https://i.pravatar.cc/150?u=emma"
    }
];

export const Testimonials = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 bg-black/50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="flex justify-center mb-12"
                    >
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                            <Quote size={32} className="text-primary" />
                        </div>
                    </motion.div>

                    <div className="relative min-h-[400px] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                className="w-full px-4"
                            >
                                <p className="text-3xl md:text-5xl font-bold leading-[1.2] italic mb-14 text-white tracking-tight">
                                    "{testimonials[index].text}"
                                </p>
                                <div className="flex flex-col items-center">
                                    <img
                                        src={testimonials[index].avatar}
                                        className="w-24 h-24 rounded-full border-4 border-primary/30 p-1.5 mb-6 shadow-xl"
                                        alt={testimonials[index].name}
                                    />
                                    <h4 className="font-extrabold text-2xl mb-1">{testimonials[index].name}</h4>
                                    <span className="text-primary font-bold uppercase tracking-widest text-xs">{testimonials[index].role}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-center gap-2 mt-12">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-primary' : 'bg-white/20'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
