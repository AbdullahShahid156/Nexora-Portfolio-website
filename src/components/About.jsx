import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';

export const About = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section id="about" ref={sectionRef} className="py-24 md:py-40 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        style={{ opacity }}
                        className="order-2 md:order-1"
                    >
                        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                            Our Story
                        </div>
                        <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.1] tracking-tight">
                            We build for the <br />
                            <span className="text-gradient">future</span> of the web.
                        </h2>
                        <div className="space-y-8 text-white/80 text-xl leading-relaxed font-medium">
                            <p>
                                Founded in 2024, Nexora started with a single mission: to redefine digital experiences through
                                immersive design and high-performance engineering.
                            </p>
                            <p>
                                Our team of visionaries combined the art of storytelling with the precision of modern technology
                                to create products that don't just work—they inspire.
                            </p>
                        </div>

                        <div className="mt-16 flex gap-12">
                            <div>
                                <div className="text-4xl font-extrabold text-primary mb-1">150+</div>
                                <div className="text-white/50 text-sm font-bold uppercase tracking-wider">Projects Delivered</div>
                            </div>
                            <div>
                                <div className="text-4xl font-extrabold text-accent mb-1">99%</div>
                                <div className="text-white/50 text-sm font-bold uppercase tracking-wider">Satisfaction Rate</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y }}
                        className="order-1 md:order-2 relative"
                    >
                        <div className="relative z-10 aspect-square rounded-3xl overflow-hidden glass border-white/10 group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-1/2 h-1/2 bg-white/5 rounded-full blur-3xl animate-pulse" />
                            </div>
                            <div className="p-10 flex items-center justify-center">
                                {/* Simulated illustration/abstract geometry */}
                                <svg viewBox="0 0 200 200" className="w-full h-full text-primary animate-pulse-slow">
                                    <path
                                        fill="currentColor"
                                        fillOpacity="0.1"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                        d="M 100, 100 m -75, 0 a 75,75 0 1,0 150,0 a 75,75 0 1,0 -150,0"
                                    />
                                    {[...Array(6)].map((_, i) => (
                                        <motion.rect
                                            key={i}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 180] }}
                                            transition={{
                                                duration: 5,
                                                delay: i * 0.5,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            x={70 + i * 10}
                                            y={70 + i * 10}
                                            width="60"
                                            height="60"
                                            className="text-accent/20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="0.5"
                                        />
                                    ))}
                                </svg>
                            </div>
                        </div>

                        {/* Decors */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 glass rounded-full border-white/10 animate-float" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
