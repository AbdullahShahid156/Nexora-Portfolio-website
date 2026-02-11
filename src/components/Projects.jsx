import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "Nova Dashboard",
        category: "Web Application",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        description: "A comprehensive analytics dashboard for modern SaaS companies, featuring real-time data visualization and intuitive user management.",
        tags: ["React", "Tailwind", "D3.js"],
        link: "#"
    },
    {
        id: 2,
        title: "Quantum E-Commerce",
        category: "E-Commerce",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800",
        description: "An ultra-fast e-commerce platform built with a focus on conversion optimization and seamless mobile experiences.",
        tags: ["Next.js", "Shopify", "Framer Motion"],
        link: "#"
    },
    {
        id: 3,
        title: "EcoSphere App",
        category: "Mobile Design",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
        description: "A lifestyle app dedicated to sustainable living, providing users with tools to track and reduce their carbon footprint.",
        tags: ["React Native", "Firebase", "Lottie"],
        link: "#"
    },
    {
        id: 4,
        title: "Aura Social Media",
        category: "Social Platform",
        image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800",
        description: "A next-gen social platform focused on creator privacy and decentralized content ownership.",
        tags: ["TypeScript", "Node.js", "Web3"],
        link: "#"
    }
];

export const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4"
                        >
                            Case Studies
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-bold"
                        >
                            Featured <span className="text-gradient">Creations</span>
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex gap-4"
                    >
                        <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">All</button>
                        <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white/50">Development</button>
                        <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white/50">Design</button>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedProject(project)}
                            className="group relative cursor-pointer overflow-hidden rounded-[2rem] aspect-[4/3] glass border-white/10 shadow-2xl"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
                                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4 block">{project.category}</span>
                                    <h3 className="text-3xl font-bold mb-6 tracking-tight">{project.title}</h3>
                                    <div className="flex gap-3">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-4 py-2 rounded-xl bg-white/10 text-[10px] font-bold uppercase tracking-widest">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal Popup */}
            <AnimatePresence>
                {selectedProject && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100]"
                        />
                        <motion.div
                            layoutId={selectedProject.id}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed inset-4 md:inset-x-[15%] md:inset-y-[10%] glass border-white/20 rounded-[3rem] z-[101] overflow-hidden flex flex-col md:flex-row shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-8 right-8 z-10 w-12 h-12 rounded-full glass border-white/30 flex items-center justify-center hover:bg-white/20 transition-all"
                            >
                                <X size={24} />
                            </button>

                            <div className="h-1/2 md:h-auto md:w-1/2 overflow-hidden">
                                <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
                            </div>

                            <div className="p-10 md:p-16 md:w-1/2 overflow-y-auto">
                                <span className="text-primary text-sm font-extrabold uppercase tracking-[0.3em] mb-6 block">
                                    {selectedProject.category}
                                </span>
                                <h3 className="text-5xl font-bold mb-8 tracking-tight">{selectedProject.title}</h3>
                                <p className="text-white/70 text-xl leading-relaxed mb-10 font-medium">
                                    {selectedProject.description}
                                </p>

                                <div className="flex flex-wrap gap-3 mb-12">
                                    {selectedProject.tags.map(tag => (
                                        <span key={tag} className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-6">
                                    <button className="flex-1 px-8 py-4 bg-primary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary/90 transition-all text-lg shadow-xl shadow-primary/30">
                                        Live Demo <ExternalLink size={20} />
                                    </button>
                                    <button className="px-8 py-4 glass border-white/20 rounded-2xl hover:bg-white/10 transition-all">
                                        <Github size={24} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
};
