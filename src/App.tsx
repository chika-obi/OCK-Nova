/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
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
  Sparkles,
  ChevronDown,
  ChevronUp,
  Github,
  Terminal,
  Calendar,
  Clock,
  Layers,
  Shield,
  Settings,
  Sliders,
  Gauge,
  Download,
  Image
} from 'lucide-react';

const TECH_STACK_DOMAINS = [
  {
    id: 'architecture',
    name: 'Systems Architecture',
    tagline: 'High-Scale, Distributed Web Platforms',
    items: [
      { name: 'TypeScript & Node.js', level: '98%', desc: 'Type-safe enterprise flow architectures and microservice frameworks.' },
      { name: 'React 18 & Vite', level: '97%', desc: 'Fluid component structures carrying motion-driven reactive states.' },
      { name: 'Docker & Kubernetes', level: '94%', desc: 'Container orchestration ensuring zero single point of failure (SPOF).' },
      { name: 'Cloud Native (GCP & AWS)', level: '92%', desc: 'Elastic compute nodes coupled with serverless pipeline layers.' },
      { name: 'PostgreSQL & Spanner', level: '91%', desc: 'No-loss ACID transactional storage indexes tailored to high throughput.' }
    ]
  },
  {
    id: 'intelligence',
    name: 'Artificial Intelligence',
    tagline: 'Neural Modeling & Automated Operations',
    items: [
      { name: 'Python & PyTorch', level: '95%', desc: 'Scientific model structures with deep gradient training loops.' },
      { name: 'Hugging Face & LLMs', level: '96%', desc: 'Integration of pre-trained structural intelligence transformers.' },
      { name: 'Pandas & D3 Integration', level: '90%', desc: 'Advanced analytics engines paired with fluid custom interactive charts.' },
      { name: 'Vector DBS (Pinecone)', level: '93%', desc: 'Semantic indices for hyper-dense query embeddings retrieval.' },
      { name: 'OpenCV & ResNet', level: '89%', desc: 'Real-time computer vision classifiers optimized for secure ingress feeds.' }
    ]
  },
  {
    id: 'branding',
    name: 'Precision Brand Identity',
    tagline: 'Brand Representation & Visual Synthesis',
    items: [
      { name: 'Figma Prototyping', level: '99%', desc: 'High-fidelity tactical UI matrices prior to compilation.' },
      { name: 'SVG Matrix Systems', level: '98%', desc: 'Lossless dynamic visual vector scaling across all resolutions.' },
      { name: 'Brand Stamp Metallurgy', level: '92%', desc: 'Computational engraving formulas for corporate physical matrix security.' },
      { name: 'Sartorial Typography Pairing', level: '95%', desc: 'Perfect display pairing establishing the absolute elite corporate tone.' },
      { name: 'RGB/CMYK Color Physics', level: '96%', desc: 'Mathematical color coherence across all digital screen and physical print media.' }
    ]
  }
];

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

const TESTIMONIALS = [
  {
    quote: "OCK GLOBAL LIMITED transformed our enterprise software infrastructure. The deep tech architectural integration was executed flawlessly, boosting our efficiency by over 40%.",
    author: "Chinyere Nduka",
    role: "VP of Engineering, Zenith Apex Technologies",
    logoAccent: "Z"
  },
  {
    quote: "Their team's extreme precision in custom brand identity and corporate illumination represents absolute world-class craftsmanship. Highly recommended.",
    author: "Tariq Al-Mansoor",
    role: "Director of Brand Heritage, El-Nile Group",
    logoAccent: "E"
  },
  {
    quote: "The computational models they deployed for our market predictions surpassed standard research models. An outstanding team of visionaries.",
    author: "Dr. Adebayo Kunle",
    role: "Principal Computational Researcher, Pan-African Analytics",
    logoAccent: "P"
  },
  {
    quote: "A rare combination of rigorous scientific research capability and high-end design aesthetics. They delivered ahead of schedule and with sublime detail.",
    author: "Elena Rostov",
    role: "Chief Product Officer, Aurora Syndicate",
    logoAccent: "A"
  },
  {
    quote: "From enterprise-grade software security to custom brand stamp matrices, their holistic solutions defined our technological presence in the region.",
    author: "Donald Duke Jr.",
    role: "Managing Director, South-South Power Corp",
    logoAccent: "S"
  }
];

const ABOUT_FAQ = [
  {
    q: "Who is OCK GLOBAL LIMITED and what is your core focus?",
    a: "OCK GLOBAL LIMITED is a premium, multi-disciplinary studio specializing in bespoke software system engineering, advanced machine learning research, tailored technology training programs, and elite corporate brand visibility strategy. We bridge high-end computational power with sophisticated visual design."
  },
  {
    q: "What industries and markets do you serve?",
    a: "We collaborate with global enterprise leaders, tech startups, energy networks, financial research institutions, and luxury consumer brands which require hyper-precise computational architectures and high-impact digital presence."
  },
  {
    q: "How do you integrate research into custom commercial systems?",
    a: "Our research pipeline translates rigorous mathematical, computational, and UX theories into performant software layers. This prevents technology degradation and ensures our client platforms operate at absolute maximum technical efficiency."
  },
  {
    q: "Where is OCK GLOBAL LIMITED headquartered, and can we work together remotely?",
    a: "Our Global HQ is based in Port Harcourt, Rivers State, Nigeria (NO 17 WONODI CLOSE, RUMU-OMOI, RUMUIGBO). However, our communication, systems design, and deployment pipelines are engineered from the ground up for high-trust, seamless global collaboration."
  },
  {
    q: "How do we initialize a partnership or strategic brief?",
    a: "You can reach out by selecting the 'Get Briefed' or 'Reach' controls on our homepage, or by directly messaging us at ockgloballimited@gmail.com. Our elite architecture team will schedule a session to outline your custom project scope."
  }
];

export default function App() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof SERVICES[0] | null>(null);
  const [selectedMember, setSelectedMember] = useState<{name: string, role: string, bio: string, image: string, details: string[]} | null>(null);
  const [view, setView] = useState<'home' | 'portfolio' | 'about' | 'contact'>('home');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [servicesFilter, setServicesFilter] = useState<'all' | 'tech' | 'branding'>('all');

  // Form states for the dedicated Reach portal
  const [briefForm, setBriefForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    domain: 'Software Development',
    budget: '$10k — $25k',
    notes: ''
  });
  const [submissionState, setSubmissionState] = useState<'idle' | 'success'>('idle');

  // Interactive Configurator state variables
  const [calcServices, setCalcServices] = useState<string[]>(['software', 'branding']);
  const [calcComplexity, setCalcComplexity] = useState<'mvp' | 'growth' | 'enterprise'>('growth');
  const [calcPriority, setCalcPriority] = useState<'standard' | 'expedited'>('standard');

  // Consultation booking states
  const [bookingDate, setBookingDate] = useState<string>('Tomorrow');
  const [bookingSlot, setBookingSlot] = useState<string>('10:00 - Dev Council Core Briefing');
  const [bookingExecutive, setBookingExecutive] = useState<string>('Lead Architect & Visionary');

  // Tech stack active category state
  const [activeTechDomain, setActiveTechDomain] = useState<string>('architecture');

  // Filtered services for Core Capabilities section & Portfolio view
  const filteredServices = SERVICES.filter(service => {
    if (servicesFilter === 'all') return true;
    if (servicesFilter === 'tech') return ['software', 'ml', 'research', 'training'].includes(service.id);
    if (servicesFilter === 'branding') return ['branding', 'visibility'].includes(service.id);
    return true;
  });

  // Computed parameters for Strategic Configurator
  const getConfigParams = () => {
    let baseSum = 0;
    calcServices.forEach(s => {
      if (s === 'software') baseSum += 25000;
      else if (s === 'ml') baseSum += 35000;
      else if (s === 'research') baseSum += 20000;
      else if (s === 'training') baseSum += 15000;
      else if (s === 'branding') baseSum += 10000;
      else if (s === 'visibility') baseSum += 12000;
    });
    if (baseSum === 0) baseSum = 15000;

    let complexityMultiplier = 1.0;
    let weeks = 10;
    if (calcComplexity === 'mvp') {
      complexityMultiplier = 0.6;
      weeks = 6;
    } else if (calcComplexity === 'growth') {
      complexityMultiplier = 1.0;
      weeks = 12;
    } else if (calcComplexity === 'enterprise') {
      complexityMultiplier = 2.4;
      weeks = 24;
    }

    let priorityMultiplier = 1.0;
    if (calcPriority === 'expedited') {
      priorityMultiplier = 1.4;
      weeks = Math.max(3, Math.ceil(weeks * 0.6));
    }

    const finalVal = baseSum * complexityMultiplier * priorityMultiplier;
    let budgetLabel = '$10k — $25k';
    if (finalVal >= 100000) {
      budgetLabel = '$100k+';
    } else if (finalVal >= 25000) {
      budgetLabel = '$25k — $100k';
    } else {
      budgetLabel = '$10k — $25k';
    }

    const maxThreads = calcComplexity === 'enterprise' ? 16 : calcComplexity === 'growth' ? 8 : 4;
    const computedReliability = calcComplexity === 'enterprise' ? '99.999% Redundant SLA' : calcComplexity === 'growth' ? '99.9% Uptime SLA' : '99.0% Support Guarantee';

    return {
      weeks,
      budgetLabel,
      threads: maxThreads,
      reliability: computedReliability,
      costEstimate: Math.round(finalVal)
    };
  };

  const configValues = getConfigParams();

  // Function to apply configuration parameters to the primary Brief Intake form
  const handleApplyConfig = () => {
    const formattedDomainMap: Record<string, string> = {
      software: 'Software Development',
      ml: 'Machine Learning',
      research: 'Research & Strategy',
      training: 'Training & Workshops',
      branding: 'Brand Identity',
      visibility: 'Digital Visibility'
    };

    const primaryDomainId = calcServices[0] || 'software';
    const primaryDomainLabel = formattedDomainMap[primaryDomainId] || 'Software Development';

    const formattedNotes = `AUTOMATED CONFIGURATION payload transmitted:
---------------------------------------------
Selected Core Services: ${calcServices.map(s => formattedDomainMap[s] || s).join(', ')}
Execution Standard: ${calcComplexity.toUpperCase()}
Priority Matrix: ${calcPriority.toUpperCase()}
Projected Core Duration: ~${configValues.weeks} Weeks SLA
Assigned Computing Threads: ${configValues.threads} Dedicated Core Threads`;

    setBriefForm(prev => ({
      ...prev,
      domain: primaryDomainLabel,
      budget: configValues.budgetLabel,
      notes: prev.notes ? prev.notes + "\n\n" + formattedNotes : formattedNotes
    }));

    setView('contact');
    scrollToTop();
  };

  const handleDownloadConfigPNG = () => {
    try {
      // Create high-resolution offscreen canvas (800 x 1000)
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 1000;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Dark futuristic corporate gradient background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1000);
      bgGrad.addColorStop(0, '#040404');
      bgGrad.addColorStop(0.5, '#0b0b0b');
      bgGrad.addColorStop(1, '#020202');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 800, 1000);

      // Fine golden coordinate grids for a technical premium aesthetic
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 50; i < 800; i += 75) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 1000);
        ctx.stroke();
      }
      for (let j = 50; j < 1000; j += 75) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(800, j);
        ctx.stroke();
      }

      // Elegant double border layout frame
      ctx.strokeStyle = '#c5a059'; // OCK gold
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, 760, 960);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(26, 26, 748, 948);

      // Corner technical nodes
      ctx.fillStyle = '#c5a059';
      [[20, 20], [780, 20], [20, 980], [780, 980]].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Header Brand Identification
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 30px "Space Grotesk", sans-serif';
      ctx.fillText('OCK GLOBAL LIMITED', 50, 85);

      ctx.fillStyle = '#777777';
      ctx.font = '900 10px "JetBrains Mono", monospace';
      ctx.fillText('DEFINING THE ECOSYSTEM FRONTIER // INTEGRATED DESIGN SPECIFICATIONS', 50, 110);

      ctx.strokeStyle = 'rgba(197, 160, 89, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(50, 126);
      ctx.lineTo(750, 126);
      ctx.stroke();

      // Top right meta telemetry fields
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('STATUS: SYN CHRONIZED INTEGRATED', 750, 75);
      ctx.fillStyle = '#666666';
      ctx.fillText('INDEX_ID: OCK-STRATEGIC-9B', 750, 95);
      ctx.fillText(`SYSTEM STAMP: ${new Date().toLocaleDateString()}`, 750, 115);
      ctx.textAlign = 'left';

      // Strategic Card Labeling
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.fillRect(50, 155, 700, 75);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(50, 155, 700, 75);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px "Space Grotesk", sans-serif';
      ctx.fillText('STRATEGIC CONFIGURATION SPEC CARD', 74, 198);

      // Secure badge marker
      ctx.fillStyle = '#c5a059';
      ctx.fillRect(660, 175, 70, 32);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('SECURED', 670, 195);

      // Section 1: Selections Indices Header
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText('01 // PRIMARY CONFIGURATION METRICS INPUT', 50, 275);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(50, 285);
      ctx.lineTo(750, 285);
      ctx.stroke();

      // Fetch dynamic service strings map
      const formattedDomainMap: Record<string, string> = {
        software: 'Software Development',
        ml: 'Machine Learning',
        research: 'Research & Strategy',
        training: 'Training & Workshops',
        branding: 'Brand Identity',
        visibility: 'Digital Visibility'
      };

      const selectedSpheresText = calcServices.length > 0
        ? calcServices.map(s => formattedDomainMap[s] || s).join(', ')
        : 'General Engineering Protocol Default';

      // Card Element 1: Service Spheres
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fillRect(50, 310, 700, 82);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.strokeRect(50, 310, 700, 82);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 10px "Space Grotesk", sans-serif';
      ctx.fillText('SELECTED TARGET SERVICES', 70, 336);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(selectedSpheresText, 70, 366);

      // Card Element 2: Architectural Rigor
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fillRect(50, 412, 340, 82);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.strokeRect(50, 412, 340, 82);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 10px "Space Grotesk", sans-serif';
      ctx.fillText('ARCHITECTURAL RIGOR LEVEL', 70, 438);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px sans-serif';
      const rigorLabel = calcComplexity === 'mvp' ? 'MVP INSTANT PROTOCOL' : calcComplexity === 'growth' ? 'SME INTEGRATION INITIATIVE' : 'LEGACY ENTERPRISE MULTI-NODE SLA';
      ctx.fillText(rigorLabel, 70, 468);

      // Card Element 3: Delivery Speed
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fillRect(410, 412, 340, 82);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.15)';
      ctx.strokeRect(410, 412, 340, 82);

      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 10px "Space Grotesk", sans-serif';
      ctx.fillText('DELIVERY SPEED PRIORITY', 430, 438);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText(calcPriority === 'standard' ? 'STANDARD VELOCITY SLA' : 'EXPEDITED CRITICAL PATH SLA', 430, 468);

      // Section 2: Computed Telemetry Results Header
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText('02 // COMPUTED STATE ALIGNMENT TELEMETRY', 50, 545);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(50, 555);
      ctx.lineTo(750, 555);
      ctx.stroke();

      // Output boxes
      // Weeks card
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(50, 580, 340, 92);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.18)';
      ctx.strokeRect(50, 580, 340, 92);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('CORE SLA WEEKS', 70, 606);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`${configValues.weeks} WEEKS ASSIGNED`, 70, 644);

      // Target SLA level card
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(410, 580, 340, 92);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.18)';
      ctx.strokeRect(410, 580, 340, 92);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('TARGET SLA RATING', 430, 606);
      ctx.fillStyle = '#2dd4bf'; // teal
      ctx.font = 'bold 18px "JetBrains Mono", monospace';
      ctx.fillText(configValues.reliability, 430, 644);

      // Sever threads card
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(50, 694, 340, 92);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.18)';
      ctx.strokeRect(50, 694, 340, 92);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('COMPUTE THREADS OVERVIEW', 70, 720);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`${configValues.threads} CORES MULTITHREADED`, 70, 758);

      // Capital investment band card
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(410, 694, 340, 92);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.18)';
      ctx.strokeRect(410, 694, 340, 92);

      ctx.fillStyle = '#888888';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('CAPITAL INDEX ALLOCATION', 430, 720);
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 19px "Space Grotesk", sans-serif';
      ctx.fillText(`${configValues.budgetLabel} Tier`, 430, 758);

      // Density Gauge
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fillRect(50, 814, 700, 64);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeRect(50, 814, 700, 64);

      ctx.fillStyle = '#666666';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('RESOURCE DENSITY STATE SPECTROMETER', 70, 836);

      const densityScore = Math.min(100, Math.round((configValues.costEstimate / 150000) * 100));
      ctx.fillText(`${densityScore}% COHERENCY LOAD`, 680, 836);

      ctx.fillStyle = '#111111';
      ctx.fillRect(70, 848, 660, 12);

      const barGrad = ctx.createLinearGradient(70, 0, 730, 0);
      barGrad.addColorStop(0, '#5f491c');
      barGrad.addColorStop(0.5, '#c5a059');
      barGrad.addColorStop(1, '#ffdf9e');
      ctx.fillStyle = barGrad;
      ctx.fillRect(70, 848, (660 * densityScore) / 100, 12);

      // Section double separation line
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(50, 905);
      ctx.lineTo(750, 905);
      ctx.stroke();

      // Certificate layout bottom footer description
      ctx.fillStyle = '#888888';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText('OCK COMPILATION PROTOCOLS CERTIFICATION © 2026', 50, 925);
      ctx.fillStyle = '#555555';
      ctx.fillText('ALL COMPUTED ALLOCATIONS REGISTER SECURELY TO THE PARALLEL BRIEF HOST', 50, 938);
      ctx.fillStyle = 'rgba(197, 160, 89, 0.55)';
      ctx.fillText('OCK GLOBAL COUNCIL VERIFIED SEAL INTAKE GUARANTEE', 50, 951);

      // Certified boundary stamp
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(710, 942, 22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 5.5px sans-serif';
      ctx.fillText('OCK GLOBAL', 690, 937);
      ctx.fillText('VERIFIED', 693, 945);
      ctx.fillText('COUNCIL', 694, 953);

      // Export as a high-quality downloadable PNG image
      const rawUrl = canvas.toDataURL('image/png');
      const downloadAnchor = document.createElement('a');
      downloadAnchor.download = `OCK_Config_Card_${calcComplexity}_${calcPriority}.png`;
      downloadAnchor.href = rawUrl;
      downloadAnchor.click();
    } catch (err) {
      console.error('Failed to generate PNG project configuration summary:', err);
    }
  };

  const handleDownloadPDF = (formToUse = briefForm) => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Page background setup (very subtle clean aesthetic)
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, 210, 297, 'F');

      // Thin elegant borders
      doc.setDrawColor(197, 160, 89); // Gold
      doc.setLineWidth(0.5);
      doc.rect(8, 8, 194, 281);

      // Header block with a rich dark aesthetic representing OCK Global Ltd
      doc.setFillColor(11, 11, 11);
      doc.rect(9, 9, 192, 42, 'F');

      // Gold line accent under the dark header
      doc.setDrawColor(197, 160, 89);
      doc.setLineWidth(0.8);
      doc.line(9, 51, 201, 51);

      // Company/Organization Logo mockup
      doc.setTextColor(197, 160, 89); // Gold
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(22);
      doc.text("OCK GLOBAL LIMITED", 16, 23);

      doc.setTextColor(150, 150, 150);
      doc.setFontSize(8);
      doc.setFont("Helvetica", "normal");
      doc.text("DEFINING THE FUTURE ECOSYSTEM", 16, 29);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(13);
      doc.setFont("Helvetica", "bold");
      doc.text("STRATEGIC PROJECT BRIEF", 16, 42);

      // Radar Coordinates and Data feeds on Header Right
      doc.setFontSize(8);
      doc.setFont("Courier", "bold");
      doc.setTextColor(197, 160, 89);
      doc.text("TARGET HQ: SECURE NODE", 145, 19);
      doc.setTextColor(180, 180, 180);
      doc.text("LATITUDE:  4.8482 N", 145, 25);
      doc.text("LONGITUDE: 6.9926 E", 145, 30);
      doc.text("COMPILED:  " + new Date().toLocaleDateString(), 145, 35);
      doc.text("STATUS:    CERTIFIED", 145, 40);

      // Sub-heading details
      doc.setTextColor(40, 40, 40);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.text("1. SECURE PARTNER CONFIGURATION MATRIX", 15, 62);

      // Draw horizontal line for section 1
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.3);
      doc.line(15, 64, 195, 64);

      // Meta grid rows helper
      const startXLeft = 15;
      const startXRight = 107;
      let currentY = 70;

      const renderField = (x: number, y: number, label: string, value: string, width = 88) => {
        // Draw elegant light gray card back
        doc.setFillColor(248, 249, 250);
        doc.setDrawColor(235, 237, 240);
        doc.setLineWidth(0.25);
        doc.rect(x, y, width, 18, 'FD');

        // Draw brief label
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(120, 120, 120);
        doc.text(label.toUpperCase(), x + 4, y + 5.5);

        // Draw brief value
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(15, 15, 15);
        doc.text(value || "NOT DISCLOSED", x + 4, y + 12.5);
      };

      // Row 1
      renderField(startXLeft, currentY, "Partner Identifier (Name)", formToUse.name);
      renderField(startXRight, currentY, "Corporate Entity Group", formToUse.company || "Independent Enterprise Entity");

      // Row 2
      currentY += 22;
      renderField(startXLeft, currentY, "Secure Communication Email", formToUse.email);
      renderField(startXRight, currentY, "Operational Contact Line/Phone", formToUse.phone || "No Telephone Provided");

      // Row 3
      currentY += 22;
      renderField(startXLeft, currentY, "Primary Project Domain Spheres", formToUse.domain);
      renderField(startXRight, currentY, "Capital Allocation Index", formToUse.budget);

      // Section 2: Technical Parameters and Scope
      currentY += 28;
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(40, 40, 40);
      doc.text("2. STRATEGIC VISION & SCOPE DIRECTORY", 15, currentY);

      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.3);
      doc.line(15, currentY + 2, 195, currentY + 2);

      // Scope paragraph
      currentY += 9;
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(60, 60, 60);

      const scopeText = formToUse.notes || "No extra technical specifications, scheduling frameworks, or multi-threading options defined in this intake iteration. Standard client roadmap default protocols will apply.";
      
      // Split text into lines that fit inside the 180mm width block
      const splitScope = doc.splitTextToSize(scopeText, 178);
      doc.text(splitScope, 15, currentY);

      // Section 3: Bottom certification block & stamp details
      const stampY = 246;

      doc.setDrawColor(197, 160, 89);
      doc.setLineWidth(0.2);
      doc.line(15, stampY, 195, stampY);

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text("OCK INTELLECTUAL MATRIX DEPLOYMENT CERTIFIED", 15, stampY + 5);

      doc.setFont("Courier", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(140, 140, 140);
      doc.text("SECURE PAYLOAD ID:  OCK-SRBC-" + Math.floor(Math.random() * 899999 + 100000) + "-INTEGRITY-COHERENT", 15, stampY + 11);
      doc.text("PORT AUTHORIZATION: PL-WONODI-17-PORT-HARCOURT-NIGERIA", 15, stampY + 16);
      doc.text("CLIENT INTEGRITY:   STANDARDS VERIFIED SECURE", 15, stampY + 21);

      // Draw dynamic visual seal on bottom right
      doc.setDrawColor(197, 160, 89);
      doc.setLineWidth(0.6);
      doc.circle(174, stampY + 13, 11);
      
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(6);
      doc.setTextColor(197, 160, 89);
      doc.text("OCK GLOBAL", 165, stampY + 11);
      doc.text("COUNCIL", 167, stampY + 14);
      doc.text("VERIFIED", 167, stampY + 17);

      // Trigger automatic save
      const safeName = (formToUse.company || formToUse.name || "Client").replace(/[^a-z0-9]/gi, '_').toLowerCase();
      doc.save(`OCK_Strategic_Brief_${safeName}.pdf`);
    } catch (err) {
      console.error("PDF download failure:", err);
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleReach = () => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        const hub = document.getElementById('nexus-connect');
        if (hub) {
          hub.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    } else {
      const hub = document.getElementById('nexus-connect');
      if (hub) {
        hub.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleInitiateBrief = (project: typeof SERVICES[number]) => {
    setSelectedProject(null);
    setBriefForm(prev => ({
      ...prev,
      domain: project.name,
      notes: `Interested in initiating a project brief for: ${project.name}.\n\nCore Selected Scope Includes:\n${project.scope.map(s => `• ${s}`).join('\n')}\n\nLet's align and coordinate on options.`
    }));
    setView('contact');
    scrollToTop();
  };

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
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">OCK <span className="text-gold">GLOBAL LIMITED</span></h1>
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
                className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-gold cursor-pointer ${view === item.id ? 'text-gold' : 'text-zinc-500'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="w-[1px] h-3 bg-white/10" />
            <button 
              onClick={() => { setView('contact'); scrollToTop(); }}
              className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-gold cursor-pointer ${view === 'contact' ? 'text-gold animate-none' : 'text-zinc-500 animate-pulse'}`}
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
              onClick={() => { setView('contact'); scrollToTop(); }}
              className="gold-gradient px-6 py-3 rounded-xl text-black font-black text-[10px] uppercase tracking-widest hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all cursor-pointer"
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
                setView(item.id as any);
                scrollToTop();
            }}
            className={`relative group p-3 rounded-xl transition-all cursor-pointer ${
              view === item.id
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
                  <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase font-mono">OCK GLOBAL LIMITED</p>
                  <button 
                    onClick={() => handleInitiateBrief(selectedProject)}
                    className="gold-gradient px-8 py-3 text-black font-extrabold text-[10px] uppercase tracking-widest rounded-xl hover:shadow-[0_0_25px_rgba(197,160,89,0.5)] active:scale-95 transition-all cursor-pointer font-sans duration-300"
                  >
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

          <h1 className="text-3xl md:text-5xl font-black tracking-[0.1em] text-white text-center leading-tight">
            OCK <span className="text-gold">GLOBAL LIMITED</span>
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
                
                {/* OCK GLOBAL LIMITED text on lens rim */}
                <div className="absolute inset-0 text-[6px] tracking-widest text-zinc-600 font-bold uppercase p-2 flex items-center justify-center">
                   <div className="animate-spin-slow whitespace-nowrap opacity-20">
                     OCK GLOBAL LIMITED • 50MM F1.4 • PRECISION • OCK GLOBAL LIMITED •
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
              <div className="md:col-span-2 border-b border-gold/20 mb-4 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h4 className="text-gold font-black tracking-[0.5em] text-[10px] uppercase">Core Capabilities</h4>
                <div className="flex bg-[#050505] p-1 border border-white/5 rounded-xl self-start sm:self-center">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'tech', label: 'Tech' },
                    { id: 'branding', label: 'Branding' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setServicesFilter(t.id as any)}
                      className={`px-4 py-1.5 rounded-lg text-[9px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                        servicesFilter === t.id
                          ? 'bg-gold text-black font-extrabold shadow-sm'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service, idx) => (
                  <motion.div 
                    key={service.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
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
              </AnimatePresence>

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

              {/* Dynamic Interactive Configurator Card */}
              <div className="md:col-span-2 bg-[#080808]/90 border border-gold/15 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden shadow-2xl mt-4">
                <div className="absolute top-0 right-0 w-72 h-72 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-6 mb-8 gap-4">
                    <div>
                      <span className="text-[9px] font-mono font-black text-gold tracking-[0.4em] uppercase block mb-1">Interactive Indexing</span>
                      <h3 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-gold shrink-0 animate-pulse" /> Alignment Configurator
                      </h3>
                    </div>
                    <div className="bg-zinc-950 px-4 py-2 rounded-xl border border-white/5 text-[9px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2 self-start">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" /> Synchronized State Core
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Controls (Left) */}
                    <div className="space-y-6">
                      {/* Step 1: Services */}
                      <div>
                        <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-3">1. Select Target Service Spheres</label>
                        <div className="grid grid-cols-2 gap-2">
                          {SERVICES.map(s => {
                            const isSelected = calcServices.includes(s.id);
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => {
                                  if (isSelected) {
                                    setCalcServices(calcServices.filter(id => id !== s.id));
                                  } else {
                                    setCalcServices([...calcServices, s.id]);
                                  }
                                }}
                                className={`p-3 text-left rounded-xl border transition-all text-xs font-medium flex items-center gap-2 ${
                                  isSelected 
                                    ? 'bg-gold/10 border-gold text-white shadow-[0_0_15px_rgba(197,160,89,0.1)]' 
                                    : 'bg-black border-white/5 text-zinc-400 hover:border-gold/30 hover:text-white'
                                }`}
                              >
                                <span className={`w-3.5 h-3.5 rounded-md flex items-center justify-center border text-[9px] shrink-0 ${
                                  isSelected ? 'border-gold bg-gold text-black font-extrabold' : 'border-white/20'
                                }`}>
                                  {isSelected && "✓"}
                                </span>
                                <span className="truncate">{s.name.split(' ')[0]}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Step 2: Complexity */}
                      <div>
                        <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-3">2. Choose Architectural Rigor</label>
                        <div className="grid grid-cols-3 gap-2 bg-black border border-white/5 p-1 rounded-xl">
                          {(['mvp', 'growth', 'enterprise'] as const).map(c => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setCalcComplexity(c)}
                              className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                                calcComplexity === c
                                  ? 'bg-gold text-black shadow-lg font-black'
                                  : 'text-zinc-500 hover:text-white'
                              }`}
                            >
                              {c === 'mvp' ? 'MVP' : c === 'growth' ? 'SME Scale' : 'Legacy Ent'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Step 3: Priority */}
                      <div>
                        <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-3">3. Delivery Velocity Priority</label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['standard', 'expedited'] as const).map(p => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setCalcPriority(p)}
                              className={`py-3 text-[10px] font-bold uppercase tracking-wider rounded-xl border transition-all text-center ${
                                calcPriority === p
                                  ? 'bg-zinc-900 border-gold/40 text-white'
                                  : 'bg-black border-white/5 text-zinc-500 hover:text-white hover:border-white/10'
                              }`}
                            >
                              {p === 'standard' ? 'Standard Priority' : 'Expedited Cycle'}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Simulation Metrics Display (Right) */}
                    <div className="bg-black/60 rounded-3xl border border-white/5 p-6 flex flex-col justify-between">
                      <div className="space-y-6">
                        <p className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">
                          Computed Structural Telemetry
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Core SLA Weeks</span>
                            <div className="text-xl font-extrabold text-white font-sans flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-gold" /> {configValues.weeks} Weeks
                            </div>
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Target SLA Level</span>
                            <div className="text-xs font-bold text-teal-400 font-mono mt-1 mt-0.5 whitespace-normal leading-normal">
                              {configValues.reliability}
                            </div>
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Server Threads</span>
                            <div className="text-xl font-extrabold text-white font-sans flex items-center gap-1.5">
                              <Terminal className="w-4 h-4 text-gold" /> {configValues.threads} Cores
                            </div>
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Capital Index Band</span>
                            <div className="mt-1">
                              <span className="text-xs font-bold text-gold bg-gold/10 border border-gold/30 px-2.5 py-1 rounded-md cursor-default whitespace-nowrap">
                                {configValues.budgetLabel} Tier
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive gauge progress indicator */}
                        <div className="pt-4 border-t border-white/5">
                          <div className="flex justify-between text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">
                            <span>Resource Density Matrix</span>
                            <span className="text-white">{Math.min(100, Math.round((configValues.costEstimate / 150000) * 100))}%</span>
                          </div>
                          <div className="w-full h-2.5 bg-zinc-950 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-[#8b6d31] to-gold rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, Math.round((configValues.costEstimate / 150000) * 100))}%` }}
                              transition={{ duration: 0.4 }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 space-y-3">
                        <button
                          type="button"
                          onClick={handleApplyConfig}
                          className="w-full py-4 bg-zinc-900 hover:bg-gold hover:text-black border border-gold/20 hover:border-transparent text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
                        >
                          Synchronize Parameters to Intake →
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadConfigPNG}
                          className="w-full py-3.5 bg-black hover:bg-zinc-900 border border-white/15 hover:border-gold/40 text-gold font-bold text-[10px] uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(197,160,89,0.15)]"
                        >
                          <Download className="w-3.5 h-3.5 text-gold shrink-0" /> Download Configuration PNG
                        </button>
                        <p className="text-[7.5px] font-mono text-zinc-600 text-center mt-2.5 uppercase tracking-widest">
                          Injects configuration data into the Reach briefing core & exports visual specs
                        </p>
                      </div>
                    </div>
                  </div>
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
                      <div>
                        <p className="text-zinc-600 font-bold tracking-widest text-[9px] uppercase mb-1">Direct Lines</p>
                        <a href="tel:+2347035260890" className="block text-xl font-bold text-white tracking-tighter hover:text-gold transition-colors">+234(0)7035260890</a>
                        <a href="tel:+2349049332849" className="block text-xl font-bold text-white tracking-tighter hover:text-gold transition-colors opacity-80 hover:opacity-100 mt-1">+234(0)9049332849</a>
                      </div>

                      <div>
                        <p className="text-zinc-600 font-bold tracking-widest text-[9px] uppercase mb-1">Official Email</p>
                        <a href="mailto:ockgloballimited@gmail.com" className="text-sm font-medium text-white hover:text-gold transition-colors break-all">ockgloballimited@gmail.com</a>
                      </div>

                      <div>
                        <p className="text-zinc-600 font-bold tracking-widest text-[9px] uppercase mb-1">Global HQ</p>
                        <p className="text-sm font-light text-zinc-300 leading-relaxed">
                          NO 17 WONODI CLOSE, <br />
                          RUMU-OMOI, RUMUIGBO, <br />
                          PORT HARCOURT RIVERS STATE, NIGERIA.
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-8">
                       <div className="flex gap-4">
                          {[
                            { icon: Github, href: "https://github.com/ockgloballimited" },
                            { icon: Instagram, href: "#" },
                            { icon: Linkedin, href: "#" },
                            { icon: Twitter, href: "#" },
                            { icon: Mail, href: "mailto:ockgloballimited@gmail.com" }
                          ].map((item, i) => (
                            <motion.a 
                              key={i} 
                              href={item.href} 
                              whileHover={{ scale: 1.2, color: '#c5a059' }}
                              className="text-zinc-500 transition-colors"
                            >
                              <item.icon className="w-4 h-4" />
                            </motion.a>
                          ))}
                       </div>
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Quick CTA */}
                <motion.a 
                  href="mailto:ockgloballimited@gmail.com?subject=Strategic%20Project%20Brief"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 border border-gold text-gold font-bold text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-gold hover:text-black transition-all text-center block"
                >
                  Send Brief
                </motion.a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CLIENT TRUST TESTIMONIAL MARQUEE SECTION */}
      <section className="relative pb-32 overflow-hidden bg-gradient-to-b from-transparent to-[#040404]">
        {/* Subtle decorative background blur glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/5 pt-20">
            <div>
              <h4 className="text-gold font-black tracking-[0.5em] text-[10px] uppercase mb-3 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-gold" /> Global Endorsement
              </h4>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                Client <span className="text-gold">Trust & Impact</span>
              </h2>
            </div>
            <p className="text-zinc-500 text-sm font-light max-w-sm leading-relaxed">
              Verifiable testimonies of technical supremacy, design aesthetics, and research integration delivered to industry leaders globally.
            </p>
          </div>
        </div>

        {/* Marquee Row 1 (Left Scrolling) */}
        <div className="relative flex overflow-x-hidden py-4 select-none group pointer-events-auto">
          <motion.div 
            className="flex gap-6 pr-6 whitespace-nowrap"
            animate={{ x: [0, "-50%"] }}
            transition={{ ease: "linear", duration: 32, repeat: Infinity }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
              <div 
                key={`row1-${idx}`} 
                className="w-[380px] sm:w-[450px] shrink-0 bg-[#0c0c0c]/80 backdrop-blur-md border border-white/5 hover:border-gold/30 p-8 rounded-[2.5rem] transition-all duration-500 flex flex-col justify-between whitespace-normal relative overflow-hidden group/card"
              >
                {/* Micro decorative glow on card hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-gold/5 rounded-full blur-xl group-hover/card:bg-gold/15 transition-all duration-500" />
                
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-light mb-8 italic relative z-10">
                  "{t.quote}"
                </p>
                
                <div className="flex items-center gap-4 border-t border-white/5 pt-5 relative z-10">
                  <div className="w-10 h-10 rounded-full border border-gold/20 bg-black/50 flex items-center justify-center text-gold font-bold text-sm tracking-widest shrink-0 shadow-lg">
                    {t.logoAccent}
                  </div>
                  <div>
                    <p className="text-white font-bold text-xs tracking-wide group-hover/card:text-gold transition-colors">{t.author}</p>
                    <p className="text-zinc-500 text-[10px] font-medium mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Fade gradients on side of marquee */}
          <div className="absolute top-0 left-0 w-16 sm:w-32 h-full bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-16 sm:w-32 h-full bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-20" />
        </div>

        {/* Marquee Row 2 (Right Scrolling) */}
        <div className="relative flex overflow-x-hidden py-4 select-none mt-6 pointer-events-auto">
          <motion.div 
            className="flex gap-6 pr-6 whitespace-nowrap"
            animate={{ x: ["-50%", 0] }}
            transition={{ ease: "linear", duration: 38, repeat: Infinity }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].reverse().map((t, idx) => (
              <div 
                key={`row2-${idx}`} 
                className="w-[380px] sm:w-[450px] shrink-0 bg-[#0c0c0c]/80 backdrop-blur-md border border-white/5 hover:border-gold/30 p-8 rounded-[2.5rem] transition-all duration-500 flex flex-col justify-between whitespace-normal relative overflow-hidden group/card"
              >
                {/* Micro decorative glow on card hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-gold/5 rounded-full blur-xl group-hover/card:bg-gold/15 transition-all duration-500" />
                
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-light mb-8 italic relative z-10">
                  "{t.quote}"
                </p>
                
                <div className="flex items-center gap-4 border-t border-white/5 pt-5 relative z-10">
                  <div className="w-10 h-10 rounded-full border border-gold/20 bg-black/50 flex items-center justify-center text-gold font-bold text-sm tracking-widest shrink-0 shadow-lg">
                    {t.logoAccent}
                  </div>
                  <div>
                    <p className="text-white font-bold text-xs tracking-wide group-hover/card:text-gold transition-colors">{t.author}</p>
                    <p className="text-zinc-500 text-[10px] font-medium mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Fade gradients on side of marquee */}
          <div className="absolute top-0 left-0 w-16 sm:w-32 h-full bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-16 sm:w-32 h-full bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-20" />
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
              <div className="w-12 h-[2px] bg-gold" /> The OCK GLOBAL LIMITED Legacy
            </h4>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.85] mb-8">
              Innovating <br /> At The <span className="text-gold italic">Speed of Light.</span>
            </h2>
          </div>
          <div className="pb-4">
            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-md">
              Founded on the principle of hyper-performance, OCK GLOBAL LIMITED serves as a nexus where advanced computation meets high-end brand aesthetics.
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
              bio: "Bridging the gap between academic research and commercial deployment. Marcus ensures that OCK GLOBAL LIMITED's technology remains at the absolute cutting edge of mathematical and computational possibility.",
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
                          <button 
                            onClick={() => { setView('portfolio'); setSelectedMember(null); scrollToTop(); }}
                            className="flex-1 py-3 bg-gold hover:bg-[#dfba7a] text-black font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(197,160,89,0.35)] active:scale-95"
                          >
                            Full Portfolio
                          </button>
                          <button className="p-3 border border-white/10 rounded-xl text-white hover:text-gold hover:border-gold transition-all cursor-pointer active:scale-95">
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

        {/* FAQ Section */}
        <div className="mt-32 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-gold font-black tracking-[0.4em] text-[10px] uppercase mb-3 flex items-center justify-center gap-3">
              <span className="w-6 h-[1px] bg-gold" /> Clarifying our architecture <span className="w-6 h-[1px] bg-gold" />
            </h4>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Common <span className="text-gold">Inquiries</span>
            </h2>
            <p className="text-zinc-500 text-sm font-light max-w-md mx-auto leading-relaxed">
              Transparent breakdowns of OCK GLOBAL LIMITED's custom software, branding, and scientific deployment capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {ABOUT_FAQ.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-[#0c0c0c]/60 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-gold/20"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left group"
                  >
                    <span className="text-white font-semibold text-sm md:text-base leading-snug group-hover:text-gold transition-colors pr-4">
                      {faq.q}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold/40 transition-colors">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-gold" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-gold" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-6 text-zinc-400 text-sm font-light leading-relaxed border-t border-white/5 pt-4 bg-zinc-950/20">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-32 text-center">
          <button 
             onClick={() => { setView('home'); scrollToTop(); }}
             className="px-12 py-5 bg-gold hover:bg-[#dfba7a] text-black font-black text-xs uppercase tracking-[0.3em] rounded-2xl hover:shadow-[0_0_35px_rgba(197,160,89,0.5)] active:scale-95 transition-all cursor-pointer"
          >
            Return to Nexus
          </button>
        </div>
      </div>
    </motion.div>
  ) : view === 'portfolio' ? (
    <motion.div
      key="portfolio"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-52 pb-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-gold font-bold tracking-[0.5em] text-xs uppercase mb-4">CAPABILITIES ECOSYSTEM</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none">
              Defining the <br /> <span className="text-gold">Future Frontier.</span>
            </h3>
          </div>
          <div className="flex bg-[#050505] p-1 border border-white/5 rounded-xl self-start md:self-auto">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'tech', label: 'Tech Systems' },
              { id: 'branding', label: 'Branding & Design' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setServicesFilter(t.id as any)}
                className={`px-4 py-2 rounded-lg text-[9px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  servicesFilter === t.id
                    ? 'bg-gold text-black font-extrabold shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((s) => (
              <motion.div 
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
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
          </AnimatePresence>
        </div>

        {/* Dynamic Visual Tech Stack Matrix */}
        <div id="tech-stack-matrix" className="mt-28 bg-[#0b0b0b] border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[110px] pointer-events-none" />
          
          <div className="relative z-10">
            <div className="text-center md:text-left border-b border-white/5 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-gold font-bold tracking-[0.4em] text-[9px] uppercase block mb-2">PRECISION TOOLING METALS</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight">OCK Tech Stack & Precision Engines</h3>
                <p className="text-zinc-500 text-xs font-light mt-1.5 max-w-sm">Explore the software modules, libraries, and design matrices deployed in our client builds.</p>
              </div>

              {/* Segmented controls for categories */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-end bg-black/50 p-1.5 border border-white/5 rounded-2xl">
                {TECH_STACK_DOMAINS.map(domain => (
                  <button
                    key={domain.id}
                    onClick={() => setActiveTechDomain(domain.id)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                      activeTechDomain === domain.id
                        ? 'bg-gold text-black shadow-md'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {domain.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Render items of active domain */}
            {TECH_STACK_DOMAINS.map(domain => {
              if (domain.id !== activeTechDomain) return null;
              return (
                <div key={domain.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch font-sans">
                  <div className="lg:col-span-4 flex flex-col justify-between p-8 bg-zinc-950 rounded-3xl border border-white/5">
                    <div>
                      <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center mb-6">
                        <Terminal className="text-gold w-5 h-5 animate-pulse" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-2">{domain.name}</h4>
                      <p className="text-gold text-[9px] font-bold uppercase tracking-widest leading-relaxed mb-4">{domain.tagline}</p>
                      <p className="text-zinc-500 text-xs font-light leading-relaxed">
                        Each module in this category is calibrated iteratively for absolute peak performance. Code is written in pure TypeScript or optimized native languages, utilizing parallel multi-threading and localized vector indices for secure state transitions.
                      </p>
                    </div>
                    
                    <div className="pt-8 border-t border-white/5 mt-8">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-zinc-600 uppercase">Active Test Baseline:</span>
                        <span className="text-green-500 font-bold flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> PASSED FULL METRIC
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    {domain.items.map((item, idx) => (
                      <div 
                        key={idx} 
                        className="p-6 bg-zinc-900/10 border border-white/5 hover:border-gold/20 rounded-2xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                      >
                        <div className="space-y-1 max-w-md">
                          <p className="text-white font-bold text-sm tracking-tight group-hover:text-gold transition-colors">{item.name}</p>
                          <p className="text-zinc-500 text-[11px] leading-relaxed font-light">{item.desc}</p>
                        </div>

                        <div className="sm:text-right shrink-0">
                          <label className="block text-[8px] font-mono text-zinc-600 uppercase tracking-widest mb-1">Empirical Index</label>
                          <span className="text-md font-mono font-black text-white group-hover:text-gold transition-colors">{item.level}</span>
                          
                          {/* Small visual bar */}
                          <div className="w-20 h-1 bg-zinc-950 rounded-full overflow-hidden mt-1 md:ml-auto">
                            <div className="h-full bg-gold rounded-full transition-all duration-500" style={{ width: item.level }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-32 p-12 bg-zinc-900/30 rounded-3xl border border-gold/10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <h4 className="text-2xl font-bold text-white mb-2">Ready to initiate?</h4>
            <p className="text-zinc-500 max-w-md">Our specialized branding and technology teams are standing by to elevate your vision.</p>
          </div>
          <button 
            onClick={() => { setView('home'); scrollToTop(); }}
            className="px-10 py-4 border-2 border-gold text-gold font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gold hover:text-black transition-all shadow-[0_0_30px_rgba(197,160,89,0.1)] cursor-pointer active:scale-95"
          >
            Return to Core System
          </button>
        </div>
      </div>
    </motion.div>
  ) : (
    <motion.div
      key="contact"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="pt-52 pb-32 px-6 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Page Title & Strategic Description */}
        <div className="mb-20">
          <h4 className="text-gold font-bold tracking-[0.5em] text-xs uppercase mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-gold" /> Communication Interface
          </h4>
          <h3 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none mb-4">
            Converse With <span className="text-gold italic font-serif">Our Core Council.</span>
          </h3>
          <p className="text-zinc-500 text-sm md:text-base font-light max-w-xl leading-relaxed">
            Initialize an official consultation. Specify your structural constraints, neural requirements, and strategic vision below to establish secure communications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Active Contact Form Section (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-[#0b0b0b] border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Soft decorative background radial glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" /> Secure Briefing Intake Portal
              </h3>

              {submissionState === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">Brief Compiled Successfully</h4>
                  <p className="text-zinc-400 text-sm font-light max-w-sm mx-auto leading-relaxed mb-8">
                    Your parameters have been logged. A custom design brief payload has been assembled. Click below to launch your local email client.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                      type="button"
                      onClick={() => handleDownloadPDF()}
                      className="w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-gold/30 text-gold hover:text-black hover:bg-gold hover:border-transparent font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 font-sans hover:shadow-[0_0_20px_rgba(197,160,89,0.2)]"
                    >
                      Refetch PDF Brief
                    </button>
                    <a 
                      href={`mailto:ockgloballimited@gmail.com?subject=Strategic Brief - ${encodeURIComponent(briefForm.company || briefForm.name)}&body=Intake Form Submission:%0D%0A--------------------------------%0D%0APartner Name: ${encodeURIComponent(briefForm.name)}%0D%0ACompany / Entity: ${encodeURIComponent(briefForm.company)}%0D%0AEmail Vector: ${encodeURIComponent(briefForm.email)}%0D%0ACommunications: ${encodeURIComponent(briefForm.phone)}%0D%0ADomain Space: ${encodeURIComponent(briefForm.domain)}%0D%0ATier Index: ${encodeURIComponent(briefForm.budget)}%0D%0A%0D%0AProject Scope Parameters:%0D%0A${encodeURIComponent(briefForm.notes)}`}
                      className="w-full sm:w-auto px-8 py-4 gold-gradient text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(197,160,89,0.3)] inline-block text-center hover:shadow-[0_0_30px_rgba(197,160,89,0.5)]"
                    >
                      Transmit via Local Client
                    </a>
                    <button 
                      onClick={() => {
                        setSubmissionState('idle');
                        setBriefForm({ name: '', company: '', email: '', phone: '', domain: 'Software Development', budget: '$10k — $25k', notes: '' });
                      }}
                      className="w-full sm:w-auto px-8 py-4 bg-zinc-950 border border-white/10 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:border-gold/30 transition-all font-sans"
                    >
                      Reset Intake
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!briefForm.name || !briefForm.email) {
                      return;
                    }
                    handleDownloadPDF();
                    setSubmissionState('success');
                  }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Partner Name *</label>
                      <input 
                        type="text" 
                        required
                        value={briefForm.name}
                        onChange={(e) => setBriefForm({ ...briefForm, name: e.target.value })}
                        placeholder="e.g. Dr. Arthur Pendelton"
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Corporate Entity</label>
                      <input 
                        type="text" 
                        value={briefForm.company}
                        onChange={(e) => setBriefForm({ ...briefForm, company: e.target.value })}
                        placeholder="e.g. Apex Neural Corp"
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Secure Email Vector *</label>
                      <input 
                        type="email" 
                        required
                        value={briefForm.email}
                        onChange={(e) => setBriefForm({ ...briefForm, email: e.target.value })}
                        placeholder="e.g. arthur@neuralcorp.com"
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Communication Line</label>
                      <input 
                        type="tel" 
                        value={briefForm.phone}
                        onChange={(e) => setBriefForm({ ...briefForm, phone: e.target.value })}
                        placeholder="e.g. +234 (0) 700 000 0000"
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Primary Project Domain</label>
                      <select 
                        value={briefForm.domain}
                        onChange={(e) => setBriefForm({ ...briefForm, domain: e.target.value })}
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="Software Development">Software Development Division</option>
                        <option value="Machine Learning">Machine Learning Division</option>
                        <option value="Research & Strategy">Quantum Research & Strategy</option>
                        <option value="Training & Workshops">High-End Corporate Training</option>
                        <option value="Brand Identity">Bespoke Corporate Branding</option>
                        <option value="Digital Visibility">Elite Visibility & SEO</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Capital Allocation Index</label>
                      <select 
                        value={briefForm.budget}
                        onChange={(e) => setBriefForm({ ...briefForm, budget: e.target.value })}
                        className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="$10k — $25k">$10k — $25k Mid Tier</option>
                        <option value="$25k — $100k">$25k — $100k Enterprise Tier</option>
                        <option value="$100k+">$100k+ Elite Scale</option>
                        <option value="To Be Determined">To Be Guided By Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-500 font-bold text-[9px] tracking-widest uppercase mb-2">Strategic Vision & Scope Parameters</label>
                    <textarea 
                      rows={4}
                      value={briefForm.notes}
                      onChange={(e) => setBriefForm({ ...briefForm, notes: e.target.value })}
                      placeholder="Outline any technical requirements, scaling thresholds, architectural constraints, and digital visibility targets..."
                      className="w-full bg-black border border-white/5 rounded-xl px-4 py-3.5 text-white text-sm focus:border-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Interactive Live Payload Visualizer */}
                  <div className="bg-zinc-950 rounded-2xl border border-white/5 p-5 mt-4">
                    <p className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest mb-3 flex items-center justify-between">
                      <span>Live Brief State Token</span>
                      <span className="text-gold font-bold">COHERENT DEPLOYMENT</span>
                    </p>
                    <pre className="font-mono text-[10px] text-zinc-400 overflow-x-auto whitespace-pre-wrap max-h-32 leading-relaxed">
{JSON.stringify({ 
  partner: briefForm.name || "Awaiting Profile Name", 
  entity: briefForm.company || "Independent Entity", 
  division: briefForm.domain, 
  capitalTier: briefForm.budget,
  scopeDeclared: briefForm.notes ? true : false 
}, null, 2)}
                    </pre>
                  </div>

                  <div className="pt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full py-5 gold-gradient text-black font-black text-xs uppercase tracking-[0.3em] rounded-2xl hover:shadow-[0_0_35px_rgba(197,160,89,0.35)] transition-all flex items-center justify-center gap-3"
                    >
                      Compile Strategic Brief
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Corporate Coordinates & Satellite Locator (Right 5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* HYPER-DETAILED BEACON SIGNAL AND SATELLITE LOCATOR */}
            <div className="bg-[#0b0b0b] border border-white/5 rounded-[3rem] p-8 overflow-hidden relative shadow-2xl">
              <div className="absolute top-4 right-4 text-[9px] font-bold font-mono text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> TARGET HQ FEED: SECURE
              </div>

              <h4 className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase mb-4">RADAR SECTOR TARGET</h4>
              
              {/* Radar Plot Graphic container with active rotating beam */}
              <div className="relative aspect-square max-w-[280px] mx-auto bg-black rounded-full border border-gold/15 flex items-center justify-center overflow-hidden mb-6 shadow-inner">
                
                {/* Background Grid Lines & Concentric Circles */}
                <div className="absolute w-[80%] h-[80%] rounded-full border border-zinc-900/60" />
                <div className="absolute w-[60%] h-[60%] rounded-full border border-zinc-900/40" />
                <div className="absolute w-[40%] h-[40%] rounded-full border border-zinc-900/20" />
                
                <div className="absolute w-full h-[1px] bg-zinc-900/60" />
                <div className="absolute h-full w-[1px] bg-zinc-900/60" />

                {/* Sweeping radar glow using motion.div */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-tr from-gold/10 via-transparent to-transparent origin-center rounded-full pointer-events-none"
                  style={{ transformOrigin: '50% 50%' }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, ease: 'linear', duration: 4 }}
                />

                {/* Satellite Nodes layout - high tech vector grid */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(197, 160, 89, 0.08)" strokeWidth="0.5" strokeDasharray="2 2" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(197, 160, 89, 0.05)" strokeWidth="0.5" strokeDasharray="1 1" />
                  
                  {/* Surrounding Active Signals */}
                  <circle cx="32" cy="38" r="1" fill="#777" />
                  <text x="35" y="39" fill="#555" fontSize="3" className="font-mono">PORT-SOUTH</text>
                  
                  <circle cx="72" cy="32" r="1" fill="#777" />
                  <text x="75" y="33" fill="#555" fontSize="3" className="font-mono">GRA-SECTOR</text>

                  <circle cx="74" cy="68" r="1" fill="#777" />
                  <text x="74" y="73" fill="#555" fontSize="3" className="font-mono">AIRPORT-VEC</text>

                  {/* CENTRAL POSITION (Rumuigbo Wonodi Close HQ BEACON) */}
                  <circle cx="50" cy="50" r="2.5" fill="#c5a059" />
                  <circle cx="50" cy="50" r="9" fill="none" stroke="rgba(197, 160, 89, 0.5)" strokeWidth="0.5" className="animate-ping" />
                  <line x1="50" y1="50" x2="68" y2="28" stroke="#c5a059" strokeWidth="0.5" strokeDasharray="1 1" className="opacity-40" />
                </svg>

                <div className="absolute bottom-4 text-center">
                  <p className="text-[9px] font-mono font-bold text-gold tracking-widest uppercase">HQ POSITION DEPLOYED</p>
                  <p className="text-[7.5px] font-mono text-zinc-500">4.8482° N, 6.9926° E • ONLINE</p>
                </div>
              </div>

              {/*HQ details coordinate grid */}
              <div className="bg-zinc-950 rounded-2xl p-5 border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-600 uppercase">Territory Scope:</span>
                  <span className="text-white font-bold">Port Harcourt, Nigeria</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-600 uppercase">HQ Coordinates:</span>
                  <span className="text-gold font-bold">4.8482° N, 6.9926° E</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-600 uppercase">Operational Status:</span>
                  <span className="text-green-500 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Primary Active Node
                  </span>
                </div>
              </div>

            </div>

            {/* INTERACTIVE COUNCIL BRIEFING SCHEDULER */}
            <div className="bg-[#0b0b0b] border border-white/5 rounded-[3rem] p-8 space-y-6 relative overflow-hidden shadow-2xl font-sans">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div>
                <span className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase block mb-1">Executive Alignment</span>
                <h4 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gold" /> Briefing Slot Planner
                </h4>
                <p className="text-zinc-500 text-xs font-light mt-1 text-zinc-400">Select an active session slot to reserve dev-council bandwidth.</p>
              </div>

              {/* Day selection row */}
              <div className="space-y-2">
                <label className="block text-zinc-500 font-bold text-[8px] tracking-widest uppercase">Select Date Window</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Tomorrow', 'Next Monday', 'Next Wed'].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        setBookingDate(day);
                      }}
                      className={`py-2 px-3 text-[10px] font-bold uppercase rounded-lg border transition-all text-center ${
                        bookingDate === day
                          ? 'bg-gold border-transparent text-black font-black'
                          : 'bg-black border-white/5 text-zinc-400 hover:border-gold/20 hover:text-white'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slot Row */}
              <div className="space-y-2">
                <label className="block text-zinc-500 font-bold text-[8px] tracking-widest uppercase">Select Available Hour</label>
                <div className="space-y-1.5">
                  {[
                    '09:00 - Dev Council Core Briefing',
                    '11:00 - Machine Learning Feasibility Study',
                    '14:00 - Identity Architecture Review'
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setBookingSlot(slot)}
                      className={`w-full text-left p-3 rounded-xl border transition-all text-xs font-medium flex items-center justify-between ${
                        bookingSlot === slot
                          ? 'bg-gold/10 border-gold/40 text-white'
                          : 'bg-black border-white/5 text-zinc-400 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 overflow-hidden">
                        <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span className="shrink-0">{slot.split(' - ')[0]}</span>
                        <span className="text-zinc-500 shrink-0">•</span>
                        <span className="truncate text-zinc-300">{slot.split(' - ')[1]}</span>
                      </span>
                      {bookingSlot === slot && <span className="text-[10px] text-gold font-bold uppercase tracking-widest font-mono shrink-0 ml-1">Selected</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Executive Partner */}
              <div className="space-y-2 pb-2">
                <label className="block text-zinc-500 font-bold text-[8px] tracking-widest uppercase">Assign Dev Council Leader</label>
                <select
                  value={bookingExecutive}
                  onChange={(e) => setBookingExecutive(e.target.value)}
                  className="w-full bg-black border border-white/5 rounded-xl px-3 py-2.5 text-white text-xs focus:border-gold focus:outline-none cursor-pointer"
                >
                  <option value="Lead Architect & Visionary">Chikaobi K. Panuku (Systems Architecture)</option>
                  <option value="Director of Branding">Elena Vance (Corporate Branding Suite)</option>
                  <option value="Systems Researcher">Marcus Thorne (AI & Translation Research)</option>
                </select>
              </div>

              <div className="pt-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    const bookingPayload = `CONSULT WINDOW TARGETED:
---------------------------------------------
Target Day: ${bookingDate}
Preferred Time Slot: ${bookingSlot}
Assigned Strategist: ${bookingExecutive}`;

                    setBriefForm(prev => {
                      const sanitizedNotes = prev.notes.split('CONSULT WINDOW TARGETED:')[0].trim();
                      return {
                        ...prev,
                        notes: sanitizedNotes ? sanitizedNotes + "\n\n" + bookingPayload : bookingPayload
                      };
                    });
                  }}
                  className="w-full py-3 bg-zinc-950 border border-white/10 text-xs font-bold uppercase tracking-widest text-white hover:text-gold hover:border-gold/30 rounded-xl transition-colors text-center inline-block"
                >
                  Bind Slot to Active Brief Token
                </button>
                <p className="text-[7.5px] font-mono text-zinc-600 text-center mt-2 uppercase tracking-wider">
                  Links this interview slot dynamically inside the intake payload below
                </p>
              </div>
            </div>

            {/* COMMUNICATIONS DIRECTORY */}
            <div className="bg-[#0b0b0b] border border-white/5 rounded-[3rem] p-8 md:p-10 space-y-6 relative overflow-hidden shadow-2xl">
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />

              <h4 className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase mb-4">COMMUNICATIONS REGISTRY</h4>

              <div className="space-y-6">
                <div className="p-4 bg-zinc-950 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
                  <p className="text-zinc-600 font-bold tracking-widest text-[8px] uppercase mb-1">Direct Lines</p>
                  <a href="tel:+2347035260890" className="block text-lg font-bold text-white hover:text-gold transition-colors tracking-tight">+234(0)7035260890</a>
                  <a href="tel:+2349049332849" className="block text-lg font-bold text-white hover:text-gold transition-colors tracking-tight opacity-80 mt-1 hover:opacity-100">+234(0)9049332849</a>
                </div>

                <div className="p-4 bg-zinc-950 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
                  <p className="text-zinc-600 font-bold tracking-widest text-[8px] uppercase mb-1">Official Email Address</p>
                  <a href="mailto:ockgloballimited@gmail.com" className="block text-sm font-bold text-white hover:text-gold transition-colors tracking-tight break-all">ockgloballimited@gmail.com</a>
                </div>

                <div className="p-4 bg-zinc-950 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
                  <p className="text-zinc-600 font-bold tracking-widest text-[8px] uppercase mb-1">GitHub Code Repositories</p>
                  <a href="https://github.com/ockgloballimited" target="_blank" rel="noopener noreferrer" className="block text-sm font-bold text-white hover:text-gold transition-colors tracking-tight break-all flex items-center gap-2">
                    <Github className="w-4 h-4 text-gold shrink-0" /> github.com/ockgloballimited
                  </a>
                </div>

                <div className="p-4 bg-zinc-950 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
                  <p className="text-zinc-600 font-bold tracking-widest text-[8px] uppercase mb-1">HQ Headquarters Address</p>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    NO 17 WONODI CLOSE,<br />
                    RUMU-OMOI, RUMUIGBO,<br />
                    PORT HARCOURT RIVERS STATE, NIGERIA.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        <div className="mt-32 text-center">
          <button 
             onClick={() => { setView('home'); scrollToTop(); }}
             className="px-12 py-5 bg-gold text-black font-black text-xs uppercase tracking-[0.3em] rounded-2xl hover:shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all font-sans"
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
      <h2 className="text-2xl font-black tracking-tighter mb-2">OCK <span className="text-gold">GLOBAL LIMITED</span></h2>
      <p className="text-[10px] text-zinc-600 font-medium tracking-[0.4em] uppercase">Defining the Future Ecosystem</p>
    </div>
    <div className="flex flex-col items-center md:items-end gap-3">
      <div className="flex gap-4 items-center">
        {[
          { icon: Github, href: "https://github.com/ockgloballimited" },
          { icon: Instagram, href: "#" },
          { icon: Linkedin, href: "#" },
          { icon: Twitter, href: "#" },
          { icon: Mail, href: "mailto:ockgloballimited@gmail.com" }
        ].map((item, i) => (
          <motion.a 
            key={i} 
            href={item.href} 
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#c5a059' }}
            className="text-zinc-500 hover:text-gold transition-colors"
          >
            <item.icon className="w-4 h-4" />
          </motion.a>
        ))}
      </div>
      <div className="text-[10px] font-bold text-zinc-500 tracking-[0.5em] uppercase mt-1">
        © 2024 • Established for Performance
      </div>
    </div>
  </div>
</footer>

<div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />

{/* WHATSAPP FLOATING ACTION CORRIDOR */}
<motion.div 
  className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8 flex items-center gap-3"
  initial={{ opacity: 0, scale: 0.8, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ delay: 1, duration: 0.5 }}
>
  <motion.a 
    href="https://wa.me/2347035260890?text=Hello%20OCK%20Global%2C%20I%20would%20like%20to%20initiate%20a%20strategic%20briefing/consultation%20with%20the%20Executive%20Council."
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-3 bg-black/95 hover:bg-black border border-gold/30 hover:border-gold px-4 py-3 rounded-full shadow-[0_0_25px_rgba(197,160,89,0.15)] hover:shadow-[0_0_35px_rgba(197,160,89,0.3)] transition-all cursor-pointer font-sans"
  >
    <div className="flex flex-col text-right pl-2 select-none">
      <span className="text-[8px] font-mono font-black text-gold tracking-widest uppercase">Direct Ingress</span>
      <span className="text-[10px] text-white/90 font-bold tracking-tight group-hover:text-gold transition-colors">WhatsApp Secure Briefing</span>
    </div>
    <div className="relative w-10 h-10 rounded-full bg-zinc-900 border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
      <span className="absolute inset-0 rounded-full border border-gold/40 animate-ping opacity-40 scale-105 pointer-events-none" />
      <MessageSquare className="w-5 h-5 shrink-0" />
    </div>
  </motion.a>
</motion.div>
</div>
);
}

