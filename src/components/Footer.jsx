import React from 'react';
import { Github, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-primary/20">N</div>
                            <span className="text-3xl font-extrabold tracking-tighter">NEXORA</span>
                        </div>
                        <p className="text-white/60 text-xl max-w-md leading-relaxed font-medium">
                            We are a team of passionate designers and developers dedicated
                            to building the next generation of digital excellence.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Navigation</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Services', 'Work', 'Pricing'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-white/70 hover:text-primary transition-colors flex items-center gap-1 group">
                                        {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Connect</h4>
                        <div className="flex gap-4">
                            {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-12 h-12 glass rounded-xl flex items-center justify-center border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                                >
                                    <Icon size={20} className="text-white/50 group-hover:text-primary transition-all" />
                                </a>
                            ))}
                        </div>
                        <div className="mt-8">
                            <h4 className="font-bold mb-4 text-xs uppercase tracking-widest text-white/40">Office</h4>
                            <p className="text-white/50 text-sm">
                                123 Innovation Drive<br />
                                Silicon Valley, CA 94025
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
                    <p className="text-white/30 text-xs font-medium">
                        © 2024 NEXORA Digital Agency. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-white/30 text-xs font-medium">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
