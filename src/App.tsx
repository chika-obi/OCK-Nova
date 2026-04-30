/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, 
  Cpu, 
  Microscope, 
  Users, 
  Palette, 
  Globe,
  CheckCircle,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Zap,
  X,
  Home,
  Briefcase,
  MessageSquare,
  Sparkles
} from 'lucide-react';

const SERVICES = [
  {
    id: 'software',
    name: 'Software Development',
    icon: <Code className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    description: 'Custom full-stack applications, scalable platforms, and robust architecture built for the modern web.',
    scope: [
      "Enterprise Full-Stack Architecture",
      "Progressive Web Applications (PWA)",
      "API Orchestration & Security",
      "Cloud Infrastructure & DevOps",
      "Real-time Data Processing"
    ]
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    icon: <Cpu className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    description: 'Intelligent systems, data analysis, and predictive modeling powered by cutting-edge neural networks.',
    scope: [
      "Predictive Analytics & Forecasting",
      "Natural Language Processing (NLP)",
      "Computer Vision Systems",
      "Custom Neural Network Design",
      "Automated Recommendation Engines"
    ]
  },
  {
    id: 'research',
    name: 'Research & Strategy',
    icon: <Microscope className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800',
    description: 'Academic and market research to drive innovation and evidence-based decision making.',
    scope: [
      "Deep Market Analysis",
      "User Experience Research",
      "Technological Feasibility Studies",
      "Competitor Intelligence",
      "Strategic Roadmap Development"
    ]
  },
  {
    id: 'training',
    name: 'Training & Workshops',
    icon: <Users className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    description: 'Corporate training and technical workshops focused on emerging technologies and leadership.',
    scope: [
      "Full-Stack Immersion Programs",
      "AI & Automation for Business",
      "Agile Development Methodology",
      "Technical Leadership Training",
      "Custom Corporate Syllabi"
    ]
  },
  {
    id: 'branding',
    name: 'Brand Identity',
    icon: <Palette className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    description: 'Comprehensive identity suites: Logos, ID cards, complimentary cards, stamps, and corporate stationery.',
    scope: [
      "Premium Logo Architecture",
      "Corporate Stationery Suites",
      "Security-Focused ID Systems",
      "Custom Typography & Guides",
      "Brand Heritage Photography"
    ]
  },
  {
    id: 'visibility',
    name: 'Digital Visibility',
    icon: <Globe className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'High-end websites, SEO, and visual "lighting" for brands looking to dominate their market space.',
    scope: [
      "Bespoke High-End Websites",
      "Advanced SEO Optimization",
      "Strategic Market Lighting",
      "Social Media Presence Management",
      "Performance Marketing Integration"
    ]
  }
];

export default function App() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof SERVICES[0] | null>(null);
  const [selectedMember, setSelectedMember] = useState<{name: string, role: string, bio: string, image: string, details: string[]} | null>(null);
  const [view, setView] = useState<'home' | 'portfolio' | 'about'>('home');

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-gold selection:text-black">
      {/* Texture and Overlay Glow */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(197,160,89,0.1)_0%,transparent_60%)]" />

      {/* TOP COMPREHENSIVE NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-[180] px-6 md:px-12 py-8 pointer-events-none">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => { setView('home'); scrollToTop(); }}
            className="flex items-center gap-4 cursor-pointer pointer-events-auto"
          >
            <div className="w-10 h-10 border border-gold/30 bg-black/40 backdrop-blur-xl rounded-lg flex items-center justify-center shadow-lg group">
              <Zap className="w-5 h-5 text-gold group-hover:scale-125 transition-transform" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">OCK <span className="text-gold">NOVA</span></h1>
               <p className="text-[8px] text-zinc-500 font-bold tracking-[0.4em] uppercase">Tech & Design</p>
            </div>
          </motion.div>

          {/* Center Navigation Links */}
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex items-center gap-10 bg-black/40 backdrop-blur-2xl border border-white/5 px-10 py-4 rounded-2xl pointer-events-auto"
          >
            {[
              { label: 'Excellence', id: 'home' },
              { label: 'Legacy', id: 'about' },
              { label: 'Solutions', id: 'portfolio' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => { setView(item.id as any); scrollToTop(); }}
                className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-gold ${view === item.id ? 'text-gold' : 'text-zinc-500'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="w-[1px] h-3 bg-white/10" />
            <button 
              onClick={() => {
                const hub = document.getElementById('nexus-connect');
                if (hub) hub.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-gold"
            >
              Reach
            </button>
          </motion.nav>

          {/* End CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="pointer-events-auto"
          >
            <button 
              onClick={() => { 
                const hub = document.getElementById('nexus-connect');
                if (hub) hub.scrollIntoView({ behavior: 'smooth' });
              }}
              className="gold-gradient px-6 py-3 rounded-xl text-black font-black text-[10px] uppercase tracking-widest hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all"
            >
              Get Briefed
            </button>
          </motion.div>

        </div>
      </header>

      {/* FLOATING NAVIGATION DOCK */}
      <div className="fixed top-32 right-6 z-[150] flex flex-col gap-3 p-3 bg-black/40 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-2xl items-center">
        {[
          { id: 'home', icon: <Home className="w-5 h-5" />, label: 'Home' },
          { id: 'about', icon: <Users className="w-5 h-5" />, label: 'Legacy' },
          { id: 'portfolio', icon: <Briefcase className="w-5 h-5" />, label: 'Orbit' },
          { id: 'contact', icon: <MessageSquare className="w-5 h-5" />, label: 'Reach' }
        ].map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { 
                if (item.id === 'home') setView('home');
                else if (item.id === 'portfolio') setView('portfolio');
                else if (item.id === 'about') setView('about');
                scrollToTop();
            }}
            className={`relative group p-3 rounded-xl transition-all ${
              (view === 'home' && item.id === 'home') || 
              (view === 'portfolio' && item.id === 'portfolio') ||
              (view === 'about' && item.id === 'about')
                ? 'bg-gold text-black shadow-[0_0_20px_rgba(197,160,89,0.4)]'
                : 'text-zinc-500 hover:text-gold hover:bg-white/5'
            }`}
          >
            {item.icon}
            
            {/* Tooltip (Desktop Only) */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 hidden md:block opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gold/20 whitespace-nowrap">
                <p className="text-[10px] font-bold tracking-widest text-gold uppercase">{item.label}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* MODAL SYSTEM */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-3xl"
              onClick={() => setSelectedProject(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0f0a06] border border-gold/30 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(197,160,89,0.2)] max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Modal Image Section */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedProject.image} 
                  className="w-full h-full object-cover"
                  alt={selectedProject.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0f0a06] via-transparent to-transparent" />
                <div className="absolute top-8 left-8 p-4 bg-black/60 backdrop-blur-xl rounded-2xl border border-gold/20 text-gold">
                  {selectedProject.icon}
                </div>
              </div>

              {/* Modal Content Section */}
              <div className="w-full md:w-1/2 p-10 md:p-14 overflow-y-auto custom-scrollbar">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 right-8 p-3 text-zinc-500 hover:text-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <h4 className="text-gold font-black tracking-[0.4em] text-[10px] uppercase mb-4">Service Intelligence</h4>
                <h2 className="text-4xl font-bold tracking-tight text-white mb-6 leading-none">
                  {selectedProject.name}
                </h2>
                <p className="text-zinc-400 text-base font-light leading-relaxed mb-10">
                  {selectedProject.description}
                </p>

                <div className="space-y-6">
                  <h5 className="text-white font-bold tracking-wide flex items-center gap-3 italic">
                    <div className="w-6 h-[2px] bg-gold" /> PROJECT SCOPE:
                  </h5>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedProject.scope?.map((item, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (idx * 0.1) }}
                        key={idx} 
                        className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-gold/20 transition-all group"
                      >
                        <CheckCircle className="w-4 h-4 text-gold group-hover:scale-125 transition-transform" />
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 flex items-center justify-between pt-8 border-t border-white/5">
                  <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">OCK NOVA SYSTEMS</p>
                  <button className="gold-gradient px-8 py-3 text-black font-bold text-[10px] uppercase tracking-widest rounded-xl">
                    Initiate Brief
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>



      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header Logo Section */}
      <header className="relative pt-40 pb-8 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          {/* Bracketed Logo Icon */}
          <div className="relative mb-4">
            <div className="absolute -top-3 -left-3 border-t-2 border-l-2 border-white w-6 h-6 rounded-tl-lg" />
            <div className="absolute -top-3 -right-3 border-t-2 border-r-2 border-white w-6 h-6 rounded-tr-lg" />
            <div className="absolute -bottom-3 -left-3 border-b-2 border-l-2 border-white w-6 h-6 rounded-bl-lg" />
            <div className="absolute -bottom-3 -right-3 border-b-2 border-r-2 border-white w-6 h-6 rounded-br-lg" />
            
            <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center border-2 border-zinc-700 shadow-inner overflow-hidden">
              <div className="w-full h-full p-2 bg-gradient-to-tr from-zinc-900 to-zinc-700 flex items-center justify-center">
                <Zap className="w-10 h-10 text-gold fill-gold/20" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-black tracking-[0.2em] text-white">
            OCK NOVA
          </h1>
          <div className="text-gold tracking-[0.4em] font-bold text-xs mt-1 uppercase">
            TECHNOLOGY & BRANDING
          </div>
          <p className="text-zinc-400 text-[10px] tracking-[0.3em] font-light mt-1 uppercase">
            Innovating Beyond Boundaries
          </p>
        </motion.div>
      </header>

      {/* Main Wheel Section */}
      <main className="relative max-w-screen-xl mx-auto px-4 py-4 mb-20">
        <div className="relative aspect-square max-w-[550px] mx-auto">
          
          {/* The Gold Rings (Exact look of the image) */}
          <div className="absolute inset-0 rounded-full border-[6px] border-gold shadow-[0_0_30px_rgba(197,160,89,0.3)]" />
          <div className="absolute inset-[3px] rounded-full border-2 border-[#8b6d31]" />
          <div className="absolute inset-[10%] rounded-full border-[1px] border-gold/40" />
          
          {/* Glow Behind Lens */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.1)_0%,transparent_70%)]" />

          {/* Tri-Spaced Wheel Segments */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            {SERVICES.map((service, index) => {
              const rotation = index * 60;
              return (
                <div 
                  key={service.id}
                  className="absolute top-0 left-0 w-full h-full flex justify-center items-start origin-center"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  <div 
                    className="relative w-[50%] h-[50%] group cursor-pointer"
                    onMouseEnter={() => setActiveService(index)}
                    onMouseLeave={() => setActiveService(null)}
                    style={{ 
                      clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)',
                      marginTop: '2%'
                    }}
                  >
                    {/* The Background Image */}
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-125 group-hover:scale-100 brightness-[0.6] group-hover:brightness-100"
                      style={{ transform: `rotate(${-rotation}deg)` }} // Counter-rotate image to keep it level-ish
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Shadow Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Hover state border */}
                    <div className="absolute inset-0 border-r border-gold/30 group-hover:border-gold/60 transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Separator Lines (Gold spines) */}
          <div className="absolute inset-0 pointer-events-none">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div 
                key={deg}
                className="absolute top-1/2 left-1/2 w-1/2 h-[3px] bg-gradient-to-r from-gold to-transparent origin-left"
                style={{ transform: `translateY(-50%) rotate(${deg - 90}deg)` }}
              />
            ))}
          </div>

          {/* Central Camera Lens (The masterpiece) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-36 h-36 md:w-44 md:h-44 group">
            {/* Outer Gold Bezel */}
            <div className="absolute inset-0 rounded-full border-[10px] border-zinc-900 shadow-2xl" />
            <div className="absolute inset-0 rounded-full border-[1px] border-gold" />
            
            {/* Lens Body */}
            <div className="absolute inset-[10px] rounded-full bg-[#050505] p-1 shadow-inner overflow-hidden">
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-zinc-800 to-black overflow-hidden flex items-center justify-center">
                {/* Lens Glass Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(0,0,255,0.05)_0%,transparent_50%)]" />
                
                {/* Inner Elements */}
                <div className="w-1/2 h-1/2 rounded-full border-4 border-zinc-900 bg-zinc-950 flex items-center justify-center shadow-2xl">
                  <div className="w-4 h-4 rounded-full bg-blue-900/20 shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                </div>

                {/* Aperture Blades (CSS) */}
                <div className="absolute inset-2 border border-white/5 rounded-full pointer-events-none" />
                
                {/* OCK NOVA text on lens rim */}
                <div className="absolute inset-0 text-[6px] tracking-widest text-zinc-600 font-bold uppercase p-2 flex items-center justify-center">
                   <div className="animate-spin-slow whitespace-nowrap opacity-20">
                     OCK NOVA OPTICS • 50MM F1.4 • PRECISION • OCK NOVA OPTICS •
                   </div>
                </div>
              </div>
            </div>
            
            {/* Active Service Name Overlay (Central) */}
            <AnimatePresence>
              {activeService !== null && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-50 text-center px-4"
                >
                  <div className="bg-black/60 backdrop-blur-sm p-4 rounded-full border border-gold/30">
                    <p className="text-[10px] text-gold font-bold tracking-widest uppercase mb-1">Service</p>
                    <p className="text-white text-sm font-bold tracking-tight">{SERVICES[activeService].name.split(' ')[0]}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* EXPLORE NEXT PAGE BUTTON */}
      <div className="flex justify-center mb-32 relative group">
        <div className="absolute -inset-4 bg-gold/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <motion.button 
          onClick={() => { setView('portfolio'); scrollToTop(); }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-16 py-6 gold-gradient text-black font-black text-xs uppercase tracking-[0.4em] rounded-full shadow-[0_0_50px_rgba(197,160,89,0.3)] flex items-center gap-4 transition-all"
        >
          Explore Our Orbit <Zap className="w-4 h-4 animate-pulse" />
        </motion.button>
      </div>

      {/* REDESIGNED SERVICES & CONTACT SECTION */}
      <section className="relative px-6 pb-40">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Services Bento Grid (Left 8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 p-1 border-b border-gold/20 mb-4">
                <h4 className="text-gold font-black tracking-[0.5em] text-[10px] uppercase">Core Capabilities</h4>
              </div>
              
              {SERVICES.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative bg-zinc-900/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:border-gold/30 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-20 h-20" })}
                  </div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-500">
                      {React.cloneElement(service.icon as React.ReactElement, { className: "w-5 h-5 text-gold group-hover:text-black transition-colors" })}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-gold transition-colors">{service.name}</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed font-light">{service.description}</p>
                  </div>
                </motion.div>
              ))}

              {/* Specialization Highlight */}
              <div className="md:col-span-2 bg-gradient-to-r from-gold/10 to-transparent border border-gold/20 p-6 rounded-2xl flex items-center justify-between group">
                <div>
                  <h4 className="text-white font-bold mb-1">Brand Visibility Suite</h4>
                  <p className="text-zinc-400 text-xs font-light">Stamps, ID Cards, Stationary & Corporate Lighting</p>
                </div>
                <div className="hidden sm:flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-[#111] bg-zinc-800" />
                  <div className="w-8 h-8 rounded-full border-2 border-[#111] bg-zinc-700" />
                  <div className="w-8 h-8 rounded-full border-2 border-[#111] bg-gold" />
                </div>
              </div>
            </div>

            {/* Premium Contact Hub (Right 4 cols) */}
            <div id="nexus-connect" className="lg:col-span-4 h-full scroll-mt-32">
              <div className="sticky top-10 flex flex-col h-full gap-4">
                <div className="p-1 border-b border-gold/20 mb-4">
                  <h4 className="text-gold font-black tracking-[0.5em] text-[10px] uppercase">Nexus Connect</h4>
                </div>

                <div className="bg-[#111] border border-white/5 rounded-3xl p-8 flex-1 flex flex-col shadow-2xl relative overflow-hidden">
                  {/* Subtle Background Glow */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold opacity-10 rounded-full blur-[80px]" />
                  
                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="mb-10">
                      <p className="text-gold font-bold tracking-widest text-[10px] uppercase mb-1">Availability</p>
                      <p className="text-white text-sm font-medium">Mon — Sat • 08:00 - 18:00</p>
                    </div>

                    <div className="space-y-8 mb-12">
                      <div className="group cursor-pointer">
                        <p className="text-zinc-600 font-bold tracking-widest text-[9px] uppercase mb-1 group-hover:text-gold transition-colors">Direct Lines</p>
                        <p className="text-2xl font-bold text-white tracking-tighter hover:text-gold transition-colors">07032110022</p>
                        <p className="text-2xl font-bold text-white tracking-tighter hover:text-gold transition-colors opacity-60">08155157976</p>
                      </div>

                      <div>
                        <p className="text-zinc-600 font-bold tracking-widest text-[9px] uppercase mb-1">Global HQ</p>
                        <p className="text-sm font-light text-zinc-300 leading-relaxed">
                          No.2 Tombia Street <br />
                          GRA, Port Harcourt
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-8">
                       <div className="flex gap-4">
                          {[Instagram, Linkedin, Twitter, Mail].map((I, i) => (
                            <motion.a 
                              key={i} 
                              href="#" 
                              whileHover={{ scale: 1.2, color: '#c5a059' }}
                              className="text-zinc-500 transition-colors"
                            >
                              <I className="w-4 h-4" />
                            </motion.a>
                          ))}
                       </div>
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Quick CTA */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 border border-gold text-gold font-bold text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-gold hover:text-black transition-all"
                >
                  Send Brief
                </motion.button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </motion.div>
  ) : view === 'about' ? (
    <motion.div
      key="about"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-52 pb-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* About Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-end">
          <div>
            <h4 className="text-gold font-black tracking-[0.5em] text-xs uppercase mb-6 flex items-center gap-4">
              <div className="w-12 h-[2px] bg-gold" /> The OCK NOVA Legacy
            </h4>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.85] mb-8">
              Innovating <br /> At The <span className="text-gold italic">Speed of Light.</span>
            </h2>
          </div>
          <div className="pb-4">
            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-md">
              Founded on the principle of hyper-performance, OCK NOVA serves as a nexus where advanced computation meets high-end brand aesthetics.
            </p>
          </div>
        </div>

        {/* Vision & Mission Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-40">
          <div className="bg-[#111] p-12 rounded-[3rem] border border-gold/10 relative overflow-hidden group">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/5 rounded-full blur-[100px] group-hover:bg-gold/10 transition-all" />
            <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-zinc-400 font-light leading-relaxed">
              To empower industrial leaders by synthesizing artificial intelligence, bespoke software engineering, and premium brand identities into a single, cohesive visibility ecosystem. We don't just build products; we define market dominance.
            </p>
          </div>
          <div className="bg-[#111] p-12 rounded-[3rem] border border-white/5 relative overflow-hidden group">
            <h3 className="text-2xl font-bold text-white mb-6">The Vision</h3>
            <p className="text-zinc-500 font-light leading-relaxed">
              To become the global standard for multi-disciplinary excellence. Where a client can walk in with a raw concept and leave with a scalable tech platform, a verified global brand identity, and the digital visibility to sustain growth for decades.
            </p>
          </div>
        </div>

        {/* The Team Expertise */}
        <div className="mb-20">
          <h4 className="text-gold font-bold tracking-[0.4em] text-xs uppercase mb-12 text-center">Elite Architecture Team</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              name: "Chikaobi K. Panuku", 
              role: "Lead Architect & Visionary", 
              bio: "Expert in Software Systems and Machine Learning Research with over a decade of industry-defining solutions. Chikaobi specializes in architecting high-scale neural systems that solve complex industrial bottlenecks.",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
              details: ["Distributed Systems Design", "Deep Learning Research", "Tech Infrastructure Strategy"]
            },
            { 
              name: "Elena Vance", 
              role: "Director of Branding", 
              bio: "Specialist in corporate identity lighting and high-end visual strategies. Elena has transformed brand perceptions for tech giants and startups alike, focusing on emotional resonance through visual data.",
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
              details: ["Visual Psychology", "Brand Heritage Design", "Identity Architecture"]
            },
            { 
              name: "Marcus Thorne", 
              role: "Systems Researcher", 
              bio: "Bridging the gap between academic research and commercial deployment. Marcus ensures that OCK NOVA's technology remains at the absolute cutting edge of mathematical and computational possibility.",
              image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
              details: ["Computational Linguistics", "Market Game Theory", "Evidence-Based UX"]
            }
          ].map((member, i) => {
            const isSelected = selectedMember?.name === member.name;
            return (
              <motion.div 
                layout
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, layout: { duration: 0.4 } }}
                onClick={() => setSelectedMember(isSelected ? null : member)}
                className={`group cursor-pointer bg-zinc-900/20 border transition-all duration-500 rounded-[2.5rem] overflow-hidden ${isSelected ? 'border-gold shadow-[0_0_50px_rgba(197,160,89,0.2)]' : 'border-white/5 hover:border-gold/30'}`}
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img src={member.image} className={`w-full h-full object-cover transition-all duration-700 ${isSelected ? 'grayscale-0 scale-100' : 'grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 opacity-60 group-hover:opacity-100'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-gold/20 backdrop-blur-md border border-gold/40 flex items-center justify-center">
                      {isSelected ? <X className="w-6 h-6 text-gold" /> : <Zap className="w-6 h-6 text-gold animate-pulse" />}
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-gold font-black text-[10px] tracking-widest uppercase mb-1">{member.role}</p>
                    <p className="text-white text-xl font-bold tracking-tight">{member.name}</p>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white font-bold text-[10px] tracking-widest uppercase opacity-60 italic">Profile Insight</p>
                    <span className="text-[10px] font-bold text-gold tracking-widest uppercase">
                      {isSelected ? 'Close Legacy' : 'Expand Legacy'}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8 pt-4">
                          {member.bio}
                        </p>

                        <div className="space-y-4 mb-8">
                          <p className="text-gold font-bold text-[10px] tracking-widest uppercase flex items-center gap-2">
                            <div className="w-4 h-[1px] bg-gold" /> Critical Domain Expertise
                          </p>
                          <div className="grid grid-cols-1 gap-2">
                            {member.details.map((detail, idx) => (
                              <div key={idx} className="flex items-center gap-3 text-zinc-300 text-xs font-light py-2 border-b border-white/5">
                                <Zap className="w-3 h-3 text-gold/40" />
                                {detail}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button className="flex-1 py-3 bg-gold text-black font-black text-[10px] uppercase tracking-widest rounded-xl">
                            Full Portfolio
                          </button>
                          <button className="p-3 border border-white/10 rounded-xl text-white hover:text-gold hover:border-gold transition-colors">
                            <Linkedin className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {!isSelected && (
                    <p className="text-zinc-500 text-sm font-light leading-relaxed line-clamp-1 mt-2">
                      {member.bio}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

        {/* Global Stats/Trust */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-y border-white/5">
          {[
            { label: 'Platform Deployments', val: '250+' },
            { label: 'Custom ML Models', val: '45+' },
            { label: 'Branding Suites', val: '1.2k' },
            { label: 'Global Citations', val: '18' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl md:text-5xl font-black text-white mb-2">{stat.val}</p>
              <p className="text-[10px] text-gold font-bold tracking-widest uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <button 
             onClick={() => { setView('home'); scrollToTop(); }}
             className="px-12 py-5 bg-gold text-black font-black text-xs uppercase tracking-[0.3em] rounded-2xl hover:shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all"
          >
            Return to Nexus
          </button>
        </div>
      </div>
    </motion.div>
  ) : (
    <motion.div
      key="portfolio"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-52 pb-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-gold font-bold tracking-[0.5em] text-xs uppercase mb-4">CAPABILITIES ECOSYSTEM</h2>
          <h3 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none">
            Defining the <br /> <span className="text-gold">Future Frontier.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <motion.div 
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(s)}
              className="bg-[#141414] border border-white/5 rounded-3xl overflow-hidden group shadow-2xl cursor-pointer"
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={s.image} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt={s.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 right-4 p-3 bg-black/80 backdrop-blur-md rounded-xl text-gold border border-gold/20">
                  {s.icon}
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">{s.name}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6 font-light">{s.description}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedProject(s); }}
                  className="text-[10px] font-bold text-gold tracking-widest uppercase border-b border-gold/20 pb-1 group-hover:border-gold transition-all"
                >
                  View Project Scope
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 p-12 bg-zinc-900/30 rounded-3xl border border-gold/10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <h4 className="text-2xl font-bold text-white mb-2">Ready to initiate?</h4>
            <p className="text-zinc-500 max-w-md">Our specialized branding and technology teams are standing by to elevate your vision.</p>
          </div>
          <button 
            onClick={() => { setView('home'); scrollToTop(); }}
            className="px-10 py-4 border-2 border-gold text-gold font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gold hover:text-black transition-all shadow-[0_0_30px_rgba(197,160,89,0.1)]"
          >
            Return to Core System
          </button>
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>

<footer className="relative py-20 border-t border-white/5 px-6">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
    <div className="flex flex-col items-center md:items-start">
      <h2 className="text-2xl font-black tracking-tighter mb-2">OCK <span className="text-gold">NOVA</span></h2>
      <p className="text-[10px] text-zinc-600 font-medium tracking-[0.4em] uppercase">Defining the Future Ecosystem</p>
    </div>
    <div className="text-[10px] font-bold text-zinc-500 tracking-[0.5em] uppercase">
      © 2024 • Established for Performance
    </div>
  </div>
</footer>

<div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />
</div>
);
}

