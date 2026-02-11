import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Shield, Cpu, Code2, Globe, Rocket } from 'lucide-react';

const services = [
    {
        icon: <Layout className="text-blue-400" />,
        title: "UI/UX Design",
        description: "Crafting intuitive and visually stunning interfaces that engage users and drive conversion.",
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        icon: <Code2 className="text-purple-400" />,
        title: "Web Development",
        description: "Building high-performance, scalable web applications using the latest modern frameworks.",
        color: "from-purple-500/20 to-pink-500/20"
    },
    {
        icon: <Rocket className="text-orange-400" />,
        title: "Performance",
        description: "Optimizing your digital products for lightning-fast speeds and seamless user experiences.",
        color: "from-orange-500/20 to-red-500/20"
    },
    {
        icon: <Globe className="text-green-400" />,
        title: "Global Reach",
        description: "Expanding your brand presence globally with localized and accessible digital solutions.",
        color: "from-green-500/20 to-emerald-500/20"
    },
    {
        icon: <Cpu className="text-indigo-400" />,
        title: "AI Integration",
        description: "Leveraging cutting-edge AI technologies to build smarter and more efficient applications.",
        color: "from-indigo-500/20 to-blue-500/20"
    },
    {
        icon: <Shield className="text-accent" />,
        title: "Security",
        description: "Ensuring your digital assets are protected with enterprise-grade security standards.",
        color: "from-cyan-500/20 to-primary/20"
    }
];

export const Services = () => {
    return (
        <section id="services" className="py-24 bg-black/30">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Services
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold mb-8 tracking-tight"
                    >
                        Solutions for the <span className="text-gradient">Modern Era</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/70 text-xl font-medium"
                    >
                        We provide a comprehensive suite of digital services designed to
                        help your business thrive in an ever-evolving technological landscape.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glow-card group p-10 rounded-[2.5rem] glass border-white/10 hover:border-primary/40 transition-all duration-500"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                {React.cloneElement(service.icon, { size: 32 })}
                            </div>
                            <h3 className="text-2xl font-bold mb-5 group-hover:text-primary transition-colors tracking-tight">
                                {service.title}
                            </h3>
                            <p className="text-white/60 leading-relaxed mb-8 font-medium">
                                {service.description}
                            </p>
                            <div className="flex items-center text-[13px] font-extrabold uppercase tracking-widest text-primary group-hover:gap-3 transition-all cursor-pointer">
                                Learn More <Rocket size={18} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
