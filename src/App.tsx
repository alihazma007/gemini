/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Code, 
  Layers, 
  Shield, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X,
  Github,
  Linkedin,
  Twitter,
  Facebook,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Award,
  Users,
  Briefcase,
  Clock,
  Layout,
  MousePointer2,
  Terminal,
  Database,
  Cpu,
  Globe,
  TrendingUp,
  AlertCircle,
  Activity,
  BarChart3,
  Search,
  MessageSquare,
  Send,
  Lock,
  Server
} from 'lucide-react';

// --- Types ---
type Variant = 'A' | 'B' | 'C';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-black border-2 border-[#00FF00] flex items-center justify-center rotate-45 group hover:rotate-0 transition-transform duration-500">
            <span className="text-[#00FF00] font-bold text-xl -rotate-45 group-hover:rotate-0 transition-transform duration-500">D</span>
          </div>
          <span className="text-white font-bold text-2xl tracking-tighter">DEVLOPERZ</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Process', 'Testimonials'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-[#00FF00] text-sm font-medium transition-colors uppercase tracking-widest">
              {item}
            </a>
          ))}
          <button className="bg-[#00FF00] text-black px-6 py-2.5 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
            Get Quote
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Services', 'Portfolio', 'Process', 'Testimonials'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-[#00FF00] text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <button className="bg-[#00FF00] text-black px-6 py-4 rounded-none font-bold text-sm uppercase tracking-widest">
                Get Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- SECTION 1: HERO ---

const HeroA = () => (
  <section className="relative min-h-screen flex items-center bg-[#050505] overflow-hidden pt-20">
    {/* Grid Background */}
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#00FF00 1px, transparent 1px), linear-gradient(90deg, #00FF00 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
    
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block text-[#00FF00] text-xs font-bold uppercase tracking-[0.3em] mb-6 border-l-2 border-[#00FF00] pl-4">
          Premium Software Engineering for Brands That Need More Than Templates
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tighter">
          We Engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">High-Performance</span> Digital Products
        </h1>
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
          Devloperz is a technical-first software development partner building production-ready web applications, e-commerce systems, and scalable digital platforms with clean architecture and premium UI/UX.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button className="bg-[#00FF00] text-black px-10 py-5 font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(0,255,0,0.2)] group flex items-center justify-center gap-2">
            Get Free Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="border border-[#00FF00]/30 text-white px-10 py-5 font-bold uppercase tracking-widest hover:bg-[#00FF00]/10 transition-all duration-300">
            Explore Portfolio
          </button>
        </div>

        <div className="flex items-center gap-8 text-xs font-bold text-gray-500 uppercase tracking-widest">
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00FF00]"></div> 100+ Projects</div>
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00FF00]"></div> 50+ Clients</div>
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00FF00]"></div> 10+ Years</div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative hidden lg:block"
      >
        <div className="absolute -inset-20 bg-[#00FF00]/5 blur-[120px] rounded-full"></div>
        <div className="relative bg-[#111] border border-white/10 p-8 rounded-2xl shadow-2xl overflow-hidden group">
          <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="text-[10px] text-gray-500 font-mono tracking-widest">SYSTEM_STATUS: OPTIMIZED</div>
          </div>
          
          <div className="space-y-6">
            {[
              { label: 'SCALABILITY', value: '99.9%', color: '#00FF00' },
              { label: 'PERFORMANCE', value: '100ms', color: '#00FF00' },
              { label: 'SECURITY', value: 'ENCRYPTED', color: '#00FF00' }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-gray-400 tracking-widest">
                  <span>{stat.label}</span>
                  <span className="text-[#00FF00]">{stat.value}</span>
                </div>
                <div className="h-1 bg-white/5 w-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, delay: 0.5 + i * 0.2 }}
                    className="h-full bg-[#00FF00]"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-lg border border-white/5">
              <TrendingUp className="text-[#00FF00] w-6 h-6 mb-2" />
              <div className="text-white font-bold text-xl tracking-tighter">+240%</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">Growth Rate</div>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/5">
              <Cpu className="text-[#00FF00] w-6 h-6 mb-2" />
              <div className="text-white font-bold text-xl tracking-tighter">0.02s</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">Latency</div>
            </div>
          </div>

          {/* Abstract Growth Arrow */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -right-10 -bottom-10 opacity-20"
          >
            <ArrowRight className="w-64 h-64 text-[#00FF00] -rotate-45" />
          </motion.div>
        </div>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
    >
      <div className="w-[1px] h-12 bg-gradient-to-b from-[#00FF00] to-transparent"></div>
      <span className="text-[8px] text-[#00FF00] uppercase tracking-[0.5em]">Scroll</span>
    </motion.div>
  </section>
);

const HeroB = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden text-center px-6">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00FF00]/10 via-transparent to-transparent opacity-50"></div>
    
    {/* Floating Nodes Background */}
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
            y: [Math.random() * 100 - 50, Math.random() * 100 - 50]
          }}
          transition={{ duration: 5 + Math.random() * 5, repeat: Infinity }}
          className="absolute w-1 h-1 bg-[#00FF00] rounded-full"
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%`,
            boxShadow: '0 0 10px #00FF00'
          }}
        />
      ))}
    </div>

    <div className="max-w-4xl relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-[0.9] mb-8">
          Custom-Coded <span className="text-[#00FF00]">Digital Ecosystems</span> Built for Scale
        </h1>
        <p className="text-gray-400 text-xl md:text-2xl font-light leading-relaxed mb-12 max-w-2xl mx-auto">
          From startup MVPs to enterprise-grade platforms, Devloperz builds secure, scalable, high-performance software with premium UX and clean architecture.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <button className="bg-white text-black px-12 py-5 font-bold uppercase tracking-widest hover:bg-[#00FF00] transition-all duration-500 w-full sm:w-auto">
            Get Free Quote
          </button>
          <button className="text-white px-12 py-5 font-bold uppercase tracking-widest border border-white/20 hover:border-[#00FF00] transition-all duration-500 w-full sm:w-auto">
            Explore Portfolio
          </button>
        </div>

        <div className="text-[10px] text-gray-600 uppercase tracking-[0.4em] font-bold">
          Architecting high-performance digital ecosystems for global industry leaders
        </div>
      </motion.div>
    </div>
  </section>
);

const HeroC = () => {
  const nodes = ['Next.js', 'MERN', 'MongoDB', 'Node.js', 'Clean Code', 'Scalable Systems', 'TypeScript', 'Docker', 'AWS', 'React'];
  
  return (
    <section className="relative min-h-screen flex items-center bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8"
          >
            Elite Full-Stack Engineering for <span className="text-[#00FF00]">SaaS & Startups</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-xl mb-12 max-w-lg"
          >
            We build production-ready software, scalable architecture, and premium dark-mode user experiences that perform under real-world pressure.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button className="bg-[#00FF00] text-black px-8 py-4 font-bold uppercase tracking-widest hover:scale-105 transition-transform">Get Free Quote</button>
            <button className="border border-white/10 text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">Explore Portfolio</button>
          </motion.div>
          <div className="flex gap-8 border-t border-white/5 pt-8">
            {[
              { label: 'Projects', val: '100+' },
              { label: 'Clients', val: '50+' },
              { label: 'Awards', val: '15+' }
            ].map((item, i) => (
              <div key={i}>
                <div className="text-white font-bold text-2xl">{item.val}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[600px] hidden lg:block">
          {nodes.map((node, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              className="absolute cursor-grab active:cursor-grabbing"
              style={{ 
                left: `${20 + (i % 3) * 30}%`, 
                top: `${10 + Math.floor(i / 3) * 25}%` 
              }}
            >
              <div className="bg-black border border-[#00FF00]/30 px-4 py-2 rounded-full text-[#00FF00] text-xs font-mono whitespace-nowrap shadow-[0_0_15px_rgba(0,255,0,0.1)] hover:border-[#00FF00] hover:shadow-[0_0_25px_rgba(0,255,0,0.2)] transition-all">
                {node}
              </div>
              {/* Connecting Lines (Simplified for React) */}
              {i > 0 && (
                <div className="absolute top-1/2 right-full w-12 h-[1px] bg-gradient-to-r from-transparent to-[#00FF00]/20 -z-10"></div>
              )}
            </motion.div>
          ))}
          
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-96 h-96 bg-[#00FF00]/5 rounded-full blur-[100px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- SECTION 2: TRUST ---

const TrustA = () => (
  <section className="bg-black py-12 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
      <div className="max-w-xs">
        <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-2">Trusted by Founders</h3>
        <p className="text-gray-500 text-xs">Architecting high-performance digital ecosystems for global industry leaders.</p>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
        {['GOOGLE', 'STRIPE', 'META', 'AMAZON', 'NETFLIX'].map(logo => (
          <span key={logo} className="text-white font-black text-xl tracking-tighter hover:text-[#00FF00] cursor-default transition-colors">{logo}</span>
        ))}
      </div>

      <div className="flex gap-8">
        {[
          { label: 'Projects', val: '100+' },
          { label: 'Clients', val: '50+' }
        ].map((item, i) => (
          <div key={i} className="text-center">
            <div className="text-[#00FF00] font-bold text-xl">{item.val}</div>
            <div className="text-[8px] text-gray-500 uppercase tracking-widest">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TrustB = () => (
  <section className="bg-[#080808] py-20 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
      <h3 className="text-white font-bold text-sm uppercase tracking-[0.3em] mb-4">Trusted by Founders, Growing Brands, and Global Clients</h3>
    </div>
    <div className="flex gap-12 animate-marquee whitespace-nowrap opacity-20 mb-16">
      {[...Array(2)].map((_, i) => (
        <div key={i} className="flex gap-24 items-center">
          {['MICROSOFT', 'APPLE', 'TESLA', 'ADOBE', 'SAMSUNG', 'INTEL'].map(logo => (
            <span key={logo} className="text-white font-black text-4xl tracking-tighter">{logo}</span>
          ))}
        </div>
      ))}
    </div>
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { label: 'Projects Completed', val: '100+' },
        { label: 'Happy Global Clients', val: '50+' },
        { label: 'Years of Expertise', val: '10+' },
        { label: 'Industry Awards', val: '15+' }
      ].map((item, i) => (
        <div key={i} className="bg-black/40 border border-white/5 p-6 text-center group hover:border-[#00FF00]/30 transition-all">
          <div className="text-[#00FF00] font-bold text-3xl mb-2">{item.val}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{item.label}</div>
        </div>
      ))}
    </div>
    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 30s linear infinite;
      }
    `}</style>
  </section>
);

const TrustC = () => (
  <section className="bg-black py-24 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 text-[#00FF00] text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
            <div className="w-2 h-2 bg-[#00FF00] animate-pulse"></div> VERIFIED_METRICS
          </div>
          <h3 className="text-white font-bold text-3xl tracking-tight mb-6">High-Tech Validation Dashboard</h3>
          <p className="text-gray-500 text-sm leading-relaxed">Our performance is measured by the success of our global partners and the stability of the ecosystems we architect.</p>
        </div>
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {[
            { label: 'PROJECTS_DEPLOYED', val: '100+', sub: 'Production Ready' },
            { label: 'GLOBAL_PARTNERS', val: '50+', sub: 'Active Contracts' },
            { label: 'ENGINEERING_EXP', val: '10+', sub: 'Years Collective' },
            { label: 'AWARDS_WON', val: '15+', sub: 'Industry Recognition' }
          ].map((item, i) => (
            <div key={i} className="bg-[#0a0a0a] border border-white/5 p-8 relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#00FF00] scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
              <div className="text-[10px] text-gray-600 font-mono mb-4">{item.label}</div>
              <div className="text-white font-bold text-4xl mb-2">{item.val}</div>
              <div className="text-[10px] text-[#00FF00] uppercase tracking-widest font-bold opacity-60">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// --- SECTION 3: PROBLEM ---

const ProblemA = () => (
  <section className="bg-[#050505] py-24 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="max-w-3xl mb-20">
        <span className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4 block">The Technical Reality Check</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8">
          If Your Product Looks Good But Breaks Under Pressure, <span className="text-red-500">You Don’t Have a Real Digital Asset</span>
        </h2>
        <p className="text-gray-400 text-lg">
          Most businesses don’t fail because of lack of ambition. They fail because their digital product cannot scale, convert, or deliver a premium user experience.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Technical Fragility', desc: 'Code that breaks with every update and systems that crash during traffic spikes.', icon: AlertCircle },
          { title: 'Technical Debt', desc: 'Cheap, rushed development that costs 10x more to fix later than to build right the first time.', icon: Activity },
          { title: 'Bad User Experience', desc: 'Clunky interfaces that frustrate users and kill conversion rates instantly.', icon: MousePointer2 }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-[#111] border border-white/5 p-8 rounded-xl group hover:border-red-500/30 transition-all"
          >
            <item.icon className="text-red-500 w-8 h-8 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold text-xl mb-4 uppercase tracking-tight">{item.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-16 bg-gradient-to-r from-[#00FF00]/20 to-transparent border-l-4 border-[#00FF00] p-8"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-white font-bold text-xl tracking-tight">
            We fix the architecture, performance, and user experience—so your product can scale with confidence.
          </p>
          <button className="bg-[#00FF00] text-black px-8 py-4 font-bold uppercase tracking-widest whitespace-nowrap">
            Fix My Product
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProblemB = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="bg-[#111] border border-red-500/20 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-red-500/20 font-black text-6xl">01</div>
            <h3 className="text-red-500 font-bold text-xl mb-4 uppercase tracking-widest">Fragmented Systems</h3>
            <div className="space-y-4">
              {['Slow Load Times', 'Security Vulnerabilities', 'Clunky Mobile Experience', 'High Maintenance Costs'].map(item => (
                <div key={item} className="flex items-center gap-3 text-gray-500 text-sm">
                  <X className="w-4 h-4 text-red-500" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[#00FF00]"
            >
              <ArrowRight className="w-12 h-12 rotate-90" />
            </motion.div>
          </div>
          <div className="bg-[#0a0a0a] border border-[#00FF00]/20 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-[#00FF00]/20 font-black text-6xl">02</div>
            <h3 className="text-[#00FF00] font-bold text-xl mb-4 uppercase tracking-widest">Optimized Assets</h3>
            <div className="space-y-4">
              {['Sub-second Performance', 'Enterprise Security', 'Premium Fluid UX', 'Scalable Architecture'].map(item => (
                <div key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#00FF00]" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:pl-12">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8">
            Stop Settling for <span className="text-red-500">Technical Debt</span>. Start Building for Scale.
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            We transform broken, clunky products into high-performance digital ecosystems. Our engineering first approach ensures your product doesn't just look good—it performs under real-world pressure.
          </p>
          <button className="bg-[#00FF00] text-black px-10 py-5 font-bold uppercase tracking-widest hover:scale-105 transition-transform">
            Start Transformation
          </button>
        </div>
      </div>
    </div>
  </section>
);

const ProblemC = () => (
  <section className="bg-[#050505] py-24 relative">
    <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00FF00 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
    <div className="max-w-7xl mx-auto px-6 text-center mb-20">
      <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">Diagnostic: <span className="text-red-500">System Failures</span></h2>
      <p className="text-gray-500 max-w-xl mx-auto">Detecting critical issues in your current digital infrastructure.</p>
    </div>
    <div className="max-w-4xl mx-auto space-y-4">
      {[
        { label: 'PERFORMANCE_SCAN', issue: 'Poor Performance', status: 'CRITICAL', color: 'text-red-500' },
        { label: 'SECURITY_AUDIT', issue: 'Technical Fragility', status: 'VULNERABLE', color: 'text-orange-500' },
        { label: 'UX_DIAGNOSTIC', issue: 'Bad User Experience', status: 'FAILING', color: 'text-red-600' },
        { label: 'CODE_REVIEW', issue: 'Technical Debt', status: 'HIGH_RISK', color: 'text-red-400' }
      ].map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-black border border-white/5 p-6 flex items-center justify-between group hover:border-red-500/30 transition-all"
        >
          <div className="flex items-center gap-6">
            <div className="text-[10px] text-gray-600 font-mono">{item.label}</div>
            <div className="text-white font-bold uppercase tracking-widest">{item.issue}</div>
          </div>
          <div className={`text-[10px] font-bold font-mono ${item.color} border border-current px-3 py-1`}>
            {item.status}
          </div>
        </motion.div>
      ))}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="bg-[#00FF00] p-8 text-center mt-12"
      >
        <h3 className="text-black font-black text-2xl uppercase tracking-tighter mb-4">Solution State: DEVLOPERZ_ENGINEERING</h3>
        <button className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
          Deploy Solution
        </button>
      </motion.div>
    </div>
  </section>
);

// --- SECTION 4: AUTHORITY ---

const AuthorityA = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">
          Built on Engineering Discipline. <span className="text-[#00FF00]">Proven by Results.</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { val: '100+', label: 'Projects Completed' },
          { val: '50+', label: 'Global Clients' },
          { val: '10+', label: 'Years Expertise' },
          { val: '15+', label: 'Industry Awards' }
        ].map((item, i) => (
          <div key={i} className="bg-[#080808] border border-white/5 p-10 rounded-2xl text-center group hover:border-[#00FF00]/30 transition-all">
            <div className="text-[#00FF00] text-5xl font-black mb-4 group-hover:scale-110 transition-transform">{item.val}</div>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">{item.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-40 grayscale">
        {['React', 'Node.js', 'MongoDB', 'Next.js', 'TypeScript', 'AWS'].map(tech => (
          <span key={tech} className="text-white font-bold text-sm uppercase tracking-[0.3em]">{tech}</span>
        ))}
      </div>
    </div>
  </section>
);

const AuthorityB = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-8">Performance Dashboard</h2>
          <p className="text-gray-500">Real-time metrics from our decade of engineering excellence.</p>
        </div>
        <div className="flex justify-end gap-4">
          <div className="bg-black border border-white/10 px-4 py-2 rounded text-[10px] text-[#00FF00] font-mono">STATUS: ACTIVE</div>
          <div className="bg-black border border-white/10 px-4 py-2 rounded text-[10px] text-gray-500 font-mono">REGION: GLOBAL</div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Client Satisfaction', val: '98%', icon: Users },
          { label: 'Code Efficiency', val: '94%', icon: Code },
          { label: 'Uptime Delivery', val: '99.9%', icon: Shield }
        ].map((item, i) => (
          <div key={i} className="bg-black border border-white/5 p-8 rounded-xl">
            <div className="flex justify-between items-start mb-8">
              <item.icon className="text-[#00FF00] w-6 h-6" />
              <div className="text-[10px] text-gray-600 font-mono">METRIC_ID: 00{i+1}</div>
            </div>
            <div className="text-white font-bold text-4xl mb-4">{item.val}</div>
            <div className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-6">{item.label}</div>
            <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: item.val }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-[#00FF00]"
              ></motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AuthorityC = () => (
  <section className="bg-black py-24 relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00FF00]/5 via-transparent to-transparent opacity-50"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
      <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-12">
        <Award className="text-[#00FF00] w-4 h-4" />
        <span className="text-white text-[10px] font-bold uppercase tracking-widest">Elite Recognition Protocol</span>
      </div>
      <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-20">Proven Authority</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          { val: '100+', label: 'Projects', sub: 'Completed' },
          { val: '50+', label: 'Clients', sub: 'Global' },
          { val: '10+', label: 'Years', sub: 'Expertise' },
          { val: '15+', label: 'Awards', sub: 'Won' }
        ].map((item, i) => (
          <div key={i} className="relative">
            <div className="text-white font-bold text-6xl mb-2 tracking-tighter">{item.val}</div>
            <div className="text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-1">{item.label}</div>
            <div className="text-gray-600 text-[10px] uppercase tracking-widest">{item.sub}</div>
            {i < 3 && <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-white/10"></div>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- SECTION 5: SERVICES ---

const ServicesA = () => (
  <section id="services" className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
        <div className="max-w-2xl">
          <span className="text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            Engineering Services for Businesses That Need <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF00] to-white">Performance</span>, Not Promises
          </h2>
        </div>
        <div className="text-gray-500 text-sm uppercase tracking-widest font-bold border-b border-[#00FF00] pb-2">
          View All Capabilities
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Web Application Development', desc: 'Custom full-stack products built with modern frameworks for speed, scalability, and clean deployment.', icon: Code },
          { title: 'UI/UX Design', desc: 'Premium, user-centric interfaces engineered to feel intuitive, modern, and conversion-focused.', icon: Layout },
          { title: 'E-commerce Engineering', desc: 'High-performance retail platforms with secure payments, dynamic inventory systems, and premium shopping experiences.', icon: Zap },
          { title: 'Software Architecture', desc: 'Strong backend and system planning that prepares your product for 10x scale without chaos.', icon: Shield }
        ].map((service, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-[#080808] border border-white/5 p-8 rounded-2xl group hover:border-[#00FF00]/50 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF00]/5 blur-3xl -mr-16 -mt-16 group-hover:bg-[#00FF00]/10 transition-all"></div>
            <service.icon className="text-[#00FF00] w-10 h-10 mb-8 group-hover:rotate-12 transition-transform" />
            <h3 className="text-white font-bold text-xl mb-4 leading-tight">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{service.desc}</p>
            <div className="flex items-center gap-2 text-[#00FF00] text-[10px] font-bold uppercase tracking-widest group-hover:gap-4 transition-all cursor-pointer">
              Learn More <ArrowRight className="w-3 h-3" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ServicesB = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">Innovation <span className="text-[#00FF00]">Bento</span></h2>
        <p className="text-gray-500 max-w-xl">Our technical capabilities organized for maximum impact and scalability.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="md:col-span-2 bg-[#0a0a0a] border border-white/5 p-12 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
            <Code className="w-64 h-64 text-[#00FF00]" />
          </div>
          <div className="relative z-10">
            <div className="bg-[#00FF00]/10 text-[#00FF00] w-12 h-12 flex items-center justify-center rounded-xl mb-8">
              <Code className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-3xl mb-6">Web Application Development</h3>
            <p className="text-gray-400 text-lg max-w-md mb-8">Custom full-stack products built with modern frameworks for speed, scalability, and clean deployment. We focus on performance-first architecture.</p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Next.js', 'Node.js', 'TypeScript'].map(t => (
                <span key={t} className="bg-white/5 text-gray-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">{t}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-[#00FF00] p-12 rounded-3xl flex flex-col justify-between group"
        >
          <div>
            <Zap className="text-black w-12 h-12 mb-8 group-hover:scale-110 transition-transform" />
            <h3 className="text-black font-black text-3xl tracking-tighter leading-none mb-4">E-commerce Engineering</h3>
          </div>
          <p className="text-black/70 font-bold text-sm">High-performance retail platforms with secure payments and dynamic inventory.</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-[#0a0a0a] border border-white/5 p-12 rounded-3xl group"
        >
          <Layout className="text-[#00FF00] w-12 h-12 mb-8" />
          <h3 className="text-white font-bold text-2xl mb-4">UI/UX Design</h3>
          <p className="text-gray-500 text-sm mb-8">Premium, user-centric interfaces engineered to feel intuitive and modern.</p>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-[#00FF00]"></div>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="md:col-span-2 bg-gradient-to-br from-[#111] to-black border border-white/5 p-12 rounded-3xl relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <Shield className="text-[#00FF00] w-12 h-12 mb-8" />
              <h3 className="text-white font-bold text-2xl mb-4">Software Architecture</h3>
              <p className="text-gray-500 text-sm">Strong backend and system planning that prepares your product for 10x scale without chaos.</p>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-20 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center">
                  <div className={`w-8 h-8 rounded-full border-2 border-[#00FF00]/30 flex items-center justify-center ${i === 0 ? 'bg-[#00FF00]/20 border-[#00FF00]' : ''}`}>
                    <div className="w-2 h-2 bg-[#00FF00] rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const ServicesC = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="sticky top-32 mb-20 z-10">
        <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase">Capabilities</h2>
        <div className="w-24 h-1 bg-[#00FF00] mt-4"></div>
      </div>
      
      <div className="space-y-48">
        {[
          { title: 'Web Application Development', desc: 'We engineer high-performance web applications using the latest technology stacks. Our focus is on speed, security, and scalability.', img: 'https://picsum.photos/seed/code1/1200/800', icon: Code },
          { title: 'Premium UI/UX Design', desc: 'Design is not just how it looks, but how it works. We create intuitive user journeys that convert visitors into loyal customers.', img: 'https://picsum.photos/seed/design1/1200/800', icon: Layout },
          { title: 'Scalable E-commerce', desc: 'From custom checkout flows to complex inventory management, we build retail systems that scale with your business.', img: 'https://picsum.photos/seed/shop1/1200/800', icon: Zap },
          { title: 'Enterprise Architecture', desc: 'We build the foundation for your future growth. Our architecture is designed to handle millions of requests with zero downtime.', img: 'https://picsum.photos/seed/server1/1200/800', icon: Shield }
        ].map((service, i) => (
          <div key={i} className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-100px" }}
              className={i % 2 === 1 ? 'lg:order-2' : ''}
            >
              <service.icon className="text-[#00FF00] w-16 h-16 mb-8" />
              <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8 leading-none">{service.title}</h3>
              <p className="text-gray-400 text-xl leading-relaxed mb-12">{service.desc}</p>
              <button className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest">
                <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00FF00] group-hover:border-[#00FF00] group-hover:text-black transition-all">
                  <ArrowRight className="w-5 h-5" />
                </span>
                Explore Service
              </button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ margin: "-100px" }}
              className={`relative aspect-square overflow-hidden rounded-3xl ${i % 2 === 1 ? 'lg:order-1' : ''}`}
            >
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- SECTION 6: CASE STUDIES ---

const CaseStudiesA = () => (
  <section id="portfolio" className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">
          Engineered for Performance. <span className="text-[#00FF00]">Designed for Impact.</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">Selected works showcasing our commitment to technical excellence and premium user experience.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { 
            title: 'Sara Jeweler', 
            category: 'Luxury E-commerce', 
            tags: ['MERN', 'Redux', 'Stripe'],
            desc: 'Built high-performance e-commerce with dark luxury UI and scalable retail infrastructure.',
            img: 'https://picsum.photos/seed/jewelry/800/600'
          },
          { 
            title: 'Grocery Web App', 
            category: 'Retail Platform', 
            tags: ['Next.js', 'Tailwind', 'Node'],
            desc: 'Streamlined platform with organized navigation and efficient inventory management.',
            img: 'https://picsum.photos/seed/grocery/800/600'
          },
          { 
            title: 'Enterprise Dashboards', 
            category: 'SaaS Systems', 
            tags: ['React', 'D3.js', 'Firebase'],
            desc: 'Flexible dashboard architecture built for international expansion and low technical friction.',
            img: 'https://picsum.photos/seed/dashboard/800/600'
          }
        ].map((project, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#111] mb-6 rounded-xl">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6">
                <span className="text-[#00FF00] text-[10px] font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                <h3 className="text-white font-bold text-2xl tracking-tight">{project.title}</h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] text-gray-500 border border-white/10 px-2 py-1 rounded uppercase tracking-widest">{tag}</span>
              ))}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.desc}</p>
            <button className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-[#00FF00] transition-colors">
              View Case Study <ExternalLink className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CaseStudiesB = () => (
  <section className="bg-black py-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 mb-20 flex justify-between items-end">
      <div>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">Portfolio <span className="text-[#00FF00]">Snap</span></h2>
        <p className="text-gray-500 mt-4">Swipe through our latest engineering achievements.</p>
      </div>
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#00FF00] transition-colors cursor-pointer">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </div>
        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#00FF00] transition-colors cursor-pointer">
          <ChevronRight className="w-6 h-6" />
        </div>
      </div>
    </div>
    
    <div className="flex gap-8 overflow-x-auto pb-12 px-6 no-scrollbar snap-x snap-mandatory">
      {[
        { title: 'Sara Jeweler', cat: 'Luxury E-commerce', img: 'https://picsum.photos/seed/j1/1200/800' },
        { title: 'Grocery Web App', cat: 'Retail Platform', img: 'https://picsum.photos/seed/g1/1200/800' },
        { title: 'Enterprise Dashboards', cat: 'SaaS Systems', img: 'https://picsum.photos/seed/d1/1200/800' },
        { title: 'Fintech Mobile', cat: 'Banking App', img: 'https://picsum.photos/seed/f1/1200/800' }
      ].map((project, i) => (
        <motion.div 
          key={i}
          className="min-w-[80vw] md:min-w-[600px] snap-center relative aspect-[16/10] rounded-3xl overflow-hidden group"
        >
          <img 
            src={project.img} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
            <div>
              <span className="text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-2 block">{project.cat}</span>
              <h3 className="text-white font-bold text-4xl tracking-tighter">{project.title}</h3>
            </div>
            <button className="bg-white text-black w-14 h-14 rounded-full flex items-center justify-center hover:bg-[#00FF00] transition-colors">
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const CaseStudiesC = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-24">
        <div className="space-y-48">
          {[
            { 
              title: 'Sara Jeweler', 
              desc: 'We transformed Sara Jeweler into a high-performance luxury e-commerce destination. The challenge was maintaining a premium feel while ensuring sub-second load times for high-resolution imagery.',
              metrics: ['+140% Conversion', '99.9% Uptime', '-60% Load Time'],
              img: 'https://picsum.photos/seed/case1/800/1000'
            },
            { 
              title: 'Grocery Web App', 
              desc: 'A complete overhaul of the digital grocery experience. We focused on intuitive navigation, real-time inventory synchronization, and a seamless mobile-first checkout process.',
              metrics: ['50k+ Active Users', 'Real-time Sync', 'Mobile Optimized'],
              img: 'https://picsum.photos/seed/case2/800/1000'
            },
            { 
              title: 'Enterprise Dashboards', 
              desc: 'Building a data-heavy dashboard that remains performant. We utilized advanced caching strategies and optimized D3.js visualizations for real-time data streaming.',
              metrics: ['Real-time Data', 'Custom D3.js', 'Scalable Arch'],
              img: 'https://picsum.photos/seed/case3/800/1000'
            }
          ].map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              className="space-y-8"
            >
              <h3 className="text-white font-bold text-5xl tracking-tighter">{project.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-4">
                {project.metrics.map(m => (
                  <div key={m} className="bg-[#00FF00]/10 border border-[#00FF00]/20 px-4 py-2 rounded text-[#00FF00] text-xs font-bold uppercase tracking-widest">{m}</div>
                ))}
              </div>
              <div className="lg:hidden rounded-2xl overflow-hidden aspect-video">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <button className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-[#00FF00] transition-colors">View Full Case Study</button>
            </motion.div>
          ))}
        </div>
        <div className="hidden lg:block sticky top-32 h-[700px]">
          <div className="w-full h-full bg-[#111] rounded-3xl overflow-hidden relative border border-white/5">
            <AnimatePresence mode="wait">
              <motion.img 
                key="active-case-img"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.4, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8 }}
                src="https://picsum.photos/seed/case-sticky/1200/1600"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full border border-[#00FF00] flex items-center justify-center mb-6 mx-auto animate-pulse">
                  <div className="w-4 h-4 bg-[#00FF00] rounded-full"></div>
                </div>
                <div className="text-[#00FF00] font-mono text-xs tracking-[0.5em] uppercase">Visualizing_Impact</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- SECTION 7: CONSULTATION ---

const ConsultationA = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-[#080808] border border-white/5 rounded-3xl overflow-hidden grid lg:grid-cols-2 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00FF00] to-transparent opacity-30"></div>
        
        <div className="p-12 lg:p-20">
          <span className="text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-6 block">Free Technical Consultation</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-8 leading-tight">
            Get a Free Technical Roadmap for Your Product or MVP
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            We review your current product—or your idea from scratch—and give you a clear technical roadmap, recommended stack direction, and a transparent quote.
          </p>
          
          <div className="space-y-4">
            {[
              'Technical roadmap & architecture direction',
              'Stack guidance & scalability planning',
              'Transparent estimate with zero hidden costs',
              'Response within 24 hours guaranteed'
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                <CheckCircle2 className="text-[#00FF00] w-5 h-5 flex-shrink-0" />
                {point}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111] p-12 lg:p-20 border-l border-white/5">
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Name</label>
                <input type="text" className="w-full bg-black border border-white/10 p-4 text-white focus:border-[#00FF00] outline-none transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Email</label>
                <input type="email" className="w-full bg-black border border-white/10 p-4 text-white focus:border-[#00FF00] outline-none transition-colors" placeholder="john@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Project Brief</label>
              <textarea className="w-full bg-black border border-white/10 p-4 text-white focus:border-[#00FF00] outline-none transition-colors h-32" placeholder="Tell us about your vision..."></textarea>
            </div>
            <button className="w-full bg-[#00FF00] text-black py-5 font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,0,0.2)]">
              Schedule Free Consultation
            </button>
            <div className="text-center text-[10px] text-gray-600 uppercase tracking-widest">
              Response within 24 hours • Secure communication
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const ConsultationB = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8">Strategy <span className="text-[#00FF00]">Intake</span></h2>
          <p className="text-gray-400 text-xl leading-relaxed mb-12">
            Ready to build something unforgettable? Our strategy intake process is designed to extract the core value of your product and map it to a high-performance technical solution.
          </p>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              { label: 'Step 01', title: 'Discovery Call', desc: '30-min deep dive into your goals.' },
              { label: 'Step 02', title: 'Technical Audit', desc: 'Reviewing existing code or ideas.' },
              { label: 'Step 03', title: 'Roadmap Delivery', desc: 'Clear execution plan & quote.' }
            ].map((step, i) => (
              <div key={i} className="space-y-2">
                <div className="text-[#00FF00] text-[10px] font-bold uppercase tracking-widest">{step.label}</div>
                <h4 className="text-white font-bold text-lg">{step.title}</h4>
                <p className="text-gray-500 text-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-black border border-white/10 p-12 rounded-3xl shadow-2xl">
          <form className="space-y-8">
            <div className="space-y-4">
              <label className="text-white font-bold uppercase tracking-widest text-xs">What are we building?</label>
              <div className="grid grid-cols-2 gap-4">
                {['SaaS Platform', 'E-commerce', 'Mobile App', 'Custom Web'].map(type => (
                  <label key={type} className="flex items-center gap-3 bg-white/5 border border-white/5 p-4 cursor-pointer hover:border-[#00FF00]/50 transition-all">
                    <input type="radio" name="project_type" className="accent-[#00FF00]" />
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-white font-bold uppercase tracking-widest text-xs">Your Details</label>
              <input type="text" className="w-full bg-white/5 border border-white/5 p-4 text-white focus:border-[#00FF00] outline-none" placeholder="Full Name" />
              <input type="email" className="w-full bg-white/5 border border-white/5 p-4 text-white focus:border-[#00FF00] outline-none" placeholder="Work Email" />
            </div>
            <button className="w-full bg-white text-black py-5 font-bold uppercase tracking-widest hover:bg-[#00FF00] transition-all">
              Request Strategy Session
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const ConsultationC = () => (
  <section className="bg-black py-32">
    <div className="max-w-3xl mx-auto px-6 text-center">
      <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase mb-12">Founder Ready</h2>
      <p className="text-gray-500 text-xl mb-16">Minimal intake for high-impact founders. Tell us what you need, and we'll handle the engineering.</p>
      <form className="space-y-4">
        <input 
          type="text" 
          className="w-full bg-transparent border-b-2 border-white/10 py-6 text-2xl md:text-4xl text-white focus:border-[#00FF00] outline-none transition-colors placeholder:text-gray-800" 
          placeholder="What's your vision?" 
        />
        <div className="flex flex-col md:flex-row gap-4 pt-8">
          <input 
            type="email" 
            className="flex-1 bg-transparent border-b-2 border-white/10 py-6 text-xl text-white focus:border-[#00FF00] outline-none transition-colors placeholder:text-gray-800" 
            placeholder="Your Email" 
          />
          <button className="bg-[#00FF00] text-black px-12 py-6 font-black uppercase tracking-widest hover:bg-white transition-all">
            Connect
          </button>
        </div>
      </form>
      <div className="mt-12 flex justify-center gap-8 text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">
        <span>No Templates</span>
        <span>No Outsourcing</span>
        <span>Pure Engineering</span>
      </div>
    </div>
  </section>
);

// --- SECTION 8: PROCESS ---

const ProcessA = () => (
  <section id="process" className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <span className="text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-4 block">The Workflow</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
          A Clear Engineering Workflow <span className="text-gray-600">From Concept to Launch</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 hidden lg:block -z-10"></div>
        
        {[
          { step: '01', title: 'Expert Consultation', desc: 'Deep understanding of business goals, product logic, and technical direction.' },
          { step: '02', title: 'Architecture Design', desc: 'Mapping database structure, stack logic, and scalable system planning.' },
          { step: '03', title: 'UI/UX Engineering', desc: 'Designing premium interfaces and intuitive user journeys.' },
          { step: '04', title: 'Agile Development', desc: 'Writing clean, modular, documented code using modern frameworks.' },
          { step: '05', title: 'Quality Assurance', desc: 'Stress-testing, optimization, and security validation.' },
          { step: '06', title: 'Deployment & Support', desc: 'Smooth launch, maintenance, and technical continuity.' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative group"
          >
            <div className="text-6xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-[#00FF00]/10 transition-colors">{item.step}</div>
            <div className="w-12 h-12 bg-black border border-[#00FF00]/30 flex items-center justify-center text-[#00FF00] font-bold mb-6 group-hover:bg-[#00FF00] group-hover:text-black transition-all duration-500">
              {item.step}
            </div>
            <h3 className="text-white font-bold text-xl mb-4 uppercase tracking-tight">{item.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ProcessB = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">System <span className="text-[#00FF00]">Flow</span></h2>
        <p className="text-gray-500">Our engineering lifecycle visualized as a high-performance system.</p>
      </div>
      <div className="space-y-6">
        {[
          { step: '01', title: 'Discovery & Logic', desc: 'We extract the core logic of your business and map it to technical requirements.' },
          { step: '02', title: 'Architectural Blueprint', desc: 'Designing the skeleton of your product for maximum scalability and security.' },
          { step: '03', title: 'Premium UI/UX Build', desc: 'Crafting the visual layer with a focus on conversion and user retention.' },
          { step: '04', title: 'Full-Stack Engineering', desc: 'Bringing the product to life with clean, performant, and documented code.' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 group hover:border-[#00FF00]/30 transition-all"
          >
            <div className="text-4xl font-black text-[#00FF00] opacity-20 group-hover:opacity-100 transition-opacity">{item.step}</div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-2xl mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
            <div className="hidden md:block">
              <ArrowRight className="text-[#00FF00] w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ProcessC = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-24">
        <div className="sticky top-32 h-fit">
          <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase mb-8">Workflow</h2>
          <p className="text-gray-500 text-xl max-w-sm">A sticky-scroll experience through our engineering phases.</p>
          <div className="mt-12 space-y-4">
            {['Discovery', 'Architecture', 'Design', 'Development', 'QA', 'Launch'].map((s, i) => (
              <div key={s} className="flex items-center gap-4 text-gray-700 font-bold uppercase tracking-widest text-xs">
                <span className="w-8 h-[1px] bg-current"></span> {s}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-64">
          {[
            { title: 'Expert Consultation', desc: 'We start by understanding your business goals and technical needs. This phase is about alignment and vision mapping.' },
            { title: 'Architecture Design', desc: 'Our engineers design a scalable architecture that can handle growth. We choose the right stack for your specific needs.' },
            { title: 'UI/UX Engineering', desc: 'We build premium interfaces that are not only beautiful but also highly functional and intuitive.' },
            { title: 'Agile Development', desc: 'Our development process is transparent and iterative. You see progress in real-time as we build your product.' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "-200px" }}
              className="space-y-8"
            >
              <div className="text-[#00FF00] font-mono text-xl">PHASE_0{i+1}</div>
              <h3 className="text-white font-bold text-5xl tracking-tighter">{item.title}</h3>
              <p className="text-gray-400 text-xl leading-relaxed">{item.desc}</p>
              <div className="w-full aspect-video bg-white/5 rounded-3xl border border-white/5 overflow-hidden">
                <img src={`https://picsum.photos/seed/process${i}/800/600`} className="w-full h-full object-cover opacity-30 grayscale" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// --- SECTION 9: TESTIMONIALS ---

const TestimonialsA = () => (
  <section id="testimonials" className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6">Elite Client <span className="text-[#00FF00]">Praise</span></h2>
        <p className="text-gray-500">What founders and tech leaders say about Devloperz.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: 'Alex Rivera', role: 'CEO, TechFlow', quote: 'Devloperz didn’t just build an app; they engineered a scalable business asset. Their technical depth is unmatched.' },
          { name: 'Sarah Chen', role: 'CTO, Nexus Retail', quote: 'The performance optimization they delivered for our e-commerce platform was a game-changer. Load times dropped by 60%.' },
          { name: 'Marcus Thorne', role: 'Founder, Pulse SaaS', quote: 'Clean code, premium UI, and a team that actually understands business logic. Highly recommended for any serious startup.' }
        ].map((t, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-[#080808] border border-white/5 p-10 rounded-3xl relative"
          >
            <MessageSquare className="text-[#00FF00] w-8 h-8 mb-8 opacity-20" />
            <p className="text-gray-300 text-lg italic mb-8">"{t.quote}"</p>
            <div>
              <div className="text-white font-bold">{t.name}</div>
              <div className="text-[#00FF00] text-[10px] font-bold uppercase tracking-widest">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsB = () => (
  <section className="bg-[#050505] py-24">
    <div className="max-w-5xl mx-auto px-6 text-center">
      <div className="mb-12 flex justify-center">
        <div className="w-20 h-20 rounded-full border-2 border-[#00FF00] p-1">
          <img src="https://picsum.photos/seed/ceo/200/200" className="w-full h-full rounded-full object-cover grayscale" referrerPolicy="no-referrer" />
        </div>
      </div>
      <h3 className="text-white font-bold text-3xl md:text-5xl tracking-tight mb-12 leading-tight">
        "Devloperz is the technical partner we were looking for. They don't just follow instructions; they provide strategic engineering value that scaled our platform to 1M+ users."
      </h3>
      <div className="space-y-2">
        <div className="text-white font-black text-xl uppercase tracking-tighter">David Hoffman</div>
        <div className="text-[#00FF00] text-xs font-bold uppercase tracking-[0.3em]">Founder & CTO, GlobalScale</div>
      </div>
      <div className="mt-16 flex justify-center gap-4">
        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#00FF00] transition-colors cursor-pointer">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </div>
        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#00FF00] transition-colors cursor-pointer">
          <ChevronRight className="w-6 h-6" />
        </div>
      </div>
    </div>
  </section>
);

const TestimonialsC = () => (
  <section className="bg-black py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-none">Client <span className="text-[#00FF00]">Diagnostic</span></h2>
          <p className="text-gray-500 text-xl mb-12">Real feedback from our engineering audits and deployments.</p>
          <div className="space-y-4">
            {[
              { label: 'RELIABILITY', val: '100%' },
              { label: 'PERFORMANCE', val: '98%' },
              { label: 'SCALABILITY', val: '99%' }
            ].map(m => (
              <div key={m.label} className="flex justify-between items-end border-b border-white/5 pb-4">
                <span className="text-gray-600 text-xs font-bold uppercase tracking-widest">{m.label}</span>
                <span className="text-[#00FF00] font-mono text-xl">{m.val}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          {[
            { name: 'James Wilson', quote: 'The best decision we made for our technical infrastructure.' },
            { name: 'Elena Rodriguez', quote: 'Finally, a team that understands both code and business.' },
            { name: 'Kevin Park', quote: 'Exceptional engineering standards and premium delivery.' }
          ].map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl group hover:border-[#00FF00]/30 transition-all"
            >
              <p className="text-white text-lg mb-4">"{t.quote}"</p>
              <div className="text-[#00FF00] text-[10px] font-bold uppercase tracking-widest">— {t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// --- SECTION 10: FINAL CTA ---

const FinalCTAA = () => (
  <section className="bg-[#00FF00] py-24">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-5xl md:text-8xl font-black text-black tracking-tighter uppercase mb-12 leading-none">
        Ready to Engineer <br /> Your Success?
      </h2>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <button className="bg-black text-white px-12 py-6 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all text-xl w-full sm:w-auto">
          Get Free Quote
        </button>
        <button className="border-2 border-black text-black px-12 py-6 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all text-xl w-full sm:w-auto">
          Explore Portfolio
        </button>
      </div>
    </div>
  </section>
);

const FinalCTAB = () => (
  <section className="bg-black py-24 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-[#080808] p-12 md:p-20 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00FF00]/5 blur-[100px] -mr-48 -mt-48"></div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6 leading-tight">
            Let’s Build Your Next <span className="text-[#00FF00]">Digital Asset</span>
          </h2>
          <p className="text-gray-400 text-lg">Stop settling for templates. Get a custom-engineered solution built for your specific business goals.</p>
        </div>
        <div className="relative z-10">
          <button className="bg-[#00FF00] text-black px-12 py-6 font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,255,0,0.3)]">
            Start Project
          </button>
        </div>
      </div>
    </div>
  </section>
);

const FinalCTAC = () => (
  <section className="bg-[#050505] py-32 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#00FF00 1px, transparent 1px), linear-gradient(90deg, #00FF00 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
    <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase mb-12 leading-[0.8]">
          The Future <br /> is <span className="text-[#00FF00]">Coded</span>
        </h2>
        <p className="text-gray-500 text-xl md:text-2xl mb-16 max-w-2xl mx-auto">Join the elite brands that trust Devloperz for their most critical digital infrastructure.</p>
        <button className="group relative px-16 py-8 overflow-hidden bg-white">
          <div className="absolute inset-0 bg-[#00FF00] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          <span className="relative z-10 text-black font-black text-2xl uppercase tracking-widest">Get Started Now</span>
        </button>
      </motion.div>
    </div>
  </section>
);

// --- SECTION 11: FOOTER ---

const FooterA = () => (
  <footer className="bg-black pt-24 pb-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black border-2 border-[#00FF00] flex items-center justify-center rotate-45">
              <span className="text-[#00FF00] font-bold text-lg -rotate-45">D</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tighter">DEVLOPERZ</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Architecting high-performance digital ecosystems for global industry leaders. Technical-first software development partner.
          </p>
          <div className="flex gap-4">
            {[Linkedin, Twitter, Facebook, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00FF00] hover:border-[#00FF00] transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Services</h4>
          <ul className="space-y-4">
            {['Web Development', 'UI/UX Design', 'E-commerce', 'Architecture', 'Consultation'].map(link => (
              <li key={link}><a href="#" className="text-gray-500 hover:text-[#00FF00] text-sm transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Company</h4>
          <ul className="space-y-4">
            {['Portfolio', 'Our Process', 'Testimonials', 'About Us', 'Contact'].map(link => (
              <li key={link}><a href="#" className="text-gray-500 hover:text-[#00FF00] text-sm transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Contact</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-3 text-gray-500 text-sm">
              <Mail className="w-5 h-5 text-[#00FF00] flex-shrink-0" />
              <span>contact@devloperz.com</span>
            </li>
            <li className="flex items-start gap-3 text-gray-500 text-sm">
              <Phone className="w-5 h-5 text-[#00FF00] flex-shrink-0" />
              <span>+92 334 6405947</span>
            </li>
            <li className="flex items-start gap-3 text-gray-500 text-sm">
              <MapPin className="w-5 h-5 text-[#00FF00] flex-shrink-0" />
              <span>Wazirabad, Punjab, Pakistan</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">
          © 2026 DEVLOPERZ (ARTIDEV). ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-8 text-gray-600 text-[10px] uppercase tracking-widest font-bold">
          <span>Verified Secure</span>
          <span>Encrypted Communications</span>
          <span>Dedicated Support</span>
        </div>
      </div>
    </div>
  </footer>
);

const FooterB = () => (
  <footer className="bg-black py-12 border-t border-[#00FF00]/10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-black border border-[#00FF00] flex items-center justify-center rotate-45">
          <span className="text-[#00FF00] font-bold text-xs -rotate-45">D</span>
        </div>
        <span className="text-white font-bold text-lg tracking-tighter">DEVLOPERZ</span>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {['Services', 'Portfolio', 'Process', 'Contact'].map(link => (
          <a key={link} href="#" className="text-gray-500 hover:text-[#00FF00] text-[10px] font-bold uppercase tracking-widest transition-colors">{link}</a>
        ))}
      </div>
      <div className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">
        © 2026 DEVLOPERZ
      </div>
    </div>
  </footer>
);

const FooterC = () => (
  <footer className="bg-[#050505] py-20 font-mono">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 mb-12 border-b border-white/5 pb-12">
        <div>
          <div className="text-[#00FF00] mb-4 tracking-widest uppercase text-xs">Terminal_Output: Footer_v3.0</div>
          <h4 className="text-white text-2xl font-bold mb-6 tracking-tighter">DEVLOPERZ_ENGINEERING</h4>
          <p className="text-gray-500 text-sm max-w-sm">Architecting high-performance digital ecosystems for global industry leaders. Technical-first software development partner.</p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="text-gray-600 text-[10px] mb-4 uppercase tracking-widest">Navigation</div>
            <ul className="space-y-2">
              {['Home', 'Services', 'Portfolio', 'Process'].map(l => (
                <li key={l}><a href="#" className="text-gray-400 hover:text-[#00FF00] text-xs uppercase tracking-widest transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-gray-600 text-[10px] mb-4 uppercase tracking-widest">Connect</div>
            <ul className="space-y-2">
              {['LinkedIn', 'Twitter', 'GitHub', 'Email'].map(l => (
                <li key={l}><a href="#" className="text-gray-400 hover:text-[#00FF00] text-xs uppercase tracking-widest transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-700 uppercase tracking-[0.3em]">
        <div>System_Status: Online</div>
        <div>© 2026 DEVLOPERZ_ENGINEERING</div>
        <div>Encrypted_Session: Active</div>
      </div>
    </div>
  </footer>
);

// --- MAIN APP ---

export default function App() {
  const [variant, setVariant] = useState<Variant>('A');

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-[#00FF00] selection:text-black">
      <Navbar />
      
      {/* Variant Switcher (For Demo Purposes) */}
      <div className="fixed bottom-6 right-6 z-[100] flex gap-2 bg-black/50 backdrop-blur-md p-2 border border-white/10 rounded-full">
        {(['A', 'B', 'C'] as Variant[]).map(v => (
          <button 
            key={v}
            onClick={() => setVariant(v)}
            className={`w-10 h-10 rounded-full font-bold text-xs transition-all ${variant === v ? 'bg-[#00FF00] text-black' : 'text-white hover:bg-white/10'}`}
          >
            {v}
          </button>
        ))}
        <div className="text-[8px] text-gray-500 uppercase tracking-widest flex items-center px-2">Global Variant</div>
      </div>

      <main>
        {variant === 'A' && (
          <>
            <HeroA />
            <TrustA />
            <ProblemA />
            <AuthorityA />
            <ServicesA />
            <CaseStudiesA />
            <ProcessA />
            <ConsultationA />
            <TestimonialsA />
            <FinalCTAA />
          </>
        )}
        {variant === 'B' && (
          <>
            <HeroB />
            <TrustB />
            <ProblemB />
            <AuthorityB />
            <ServicesB />
            <CaseStudiesB />
            <ProcessB />
            <ConsultationB />
            <TestimonialsB />
            <FinalCTAB />
          </>
        )}
        {variant === 'C' && (
          <>
            <HeroC />
            <TrustC />
            <ProblemC />
            <AuthorityC />
            <ServicesC />
            <CaseStudiesC />
            <ProcessC />
            <ConsultationC />
            <TestimonialsC />
            <FinalCTAC />
          </>
        )}
      </main>

      {variant === 'A' && <FooterA />}
      {variant === 'B' && <FooterB />}
      {variant === 'C' && <FooterC />}
    </div>
  );
}
