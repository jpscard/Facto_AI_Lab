'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Settings, 
  BarChart3, 
  Cpu, 
  Network, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X,
  Factory,
  Truck,
  Database,
  Zap,
  Globe,
  Sun,
  Moon
} from 'lucide-react';
import Image from 'next/image';
import { Language, translations } from '@/lib/translations';

// --- Components ---

const Navbar = ({ lang, setLang, theme, toggleTheme }: { lang: Language, setLang: (l: Language) => void, theme: 'dark' | 'light', toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang].nav;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[var(--foreground)] flex items-center justify-center rounded-sm">
            <span className="text-[var(--background)] font-black text-xl">F</span>
          </div>
          <span className="font-mono font-bold tracking-tighter text-xl uppercase">Factor Lab AI</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-60">
          <a href="#solutions" className="hover:opacity-100 transition-opacity">{t.solutions}</a>
          <a href="#industries" className="hover:opacity-100 transition-opacity">{t.industries}</a>
          <a href="#process" className="hover:opacity-100 transition-opacity">{t.process}</a>
          <a href="#about" className="hover:opacity-100 transition-opacity">{t.about}</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--glass-border)] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2 bg-[var(--glass-bg)] rounded-full px-3 py-1.5 border border-[var(--glass-border)]">
            <Globe className="w-3.5 h-3.5 opacity-40" />
            <button 
              onClick={() => setLang('en')} 
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${lang === 'en' ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
            >
              EN
            </button>
            <span className="w-px h-2 bg-[var(--glass-border)]" />
            <button 
              onClick={() => setLang('pt')} 
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${lang === 'pt' ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
            >
              PT
            </button>
          </div>
          <button className="bg-[var(--foreground)] text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-bold hover:opacity-90 transition-all flex items-center gap-2">
            {t.cta} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-[var(--background)] border-b border-[var(--border)] p-6 flex flex-col gap-6"
          >
            <a href="#solutions" className="text-lg font-medium" onClick={() => setIsOpen(false)}>{t.solutions}</a>
            <a href="#industries" className="text-lg font-medium" onClick={() => setIsOpen(false)}>{t.industries}</a>
            <a href="#process" className="text-lg font-medium" onClick={() => setIsOpen(false)}>{t.process}</a>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => { setLang('en'); setIsOpen(false); }} className={`text-sm font-bold ${lang === 'en' ? 'opacity-100' : 'opacity-40'}`}>ENGLISH</button>
                <button onClick={() => { setLang('pt'); setIsOpen(false); }} className={`text-sm font-bold ${lang === 'pt' ? 'opacity-100' : 'opacity-40'}`}>PORTUGUÊS</button>
              </div>
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)]"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            <button className="bg-[var(--foreground)] text-[var(--background)] px-6 py-3 rounded-full font-bold w-full">
              {t.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  const t = translations[lang].hero;
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden grid-bg">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--accent)] rounded-full blur-[120px] opacity-[0.07]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--accent)] rounded-full blur-[120px] opacity-[0.07]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[10px] font-mono uppercase tracking-widest opacity-60 mb-6">
            {t.badge}
          </span>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9] text-gradient">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl opacity-60 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t.sub}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
              {t.primaryCta} <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] transition-all">
              {t.secondaryCta}
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-24"
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-30 mb-8">{t.trusted}</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale contrast-125">
             <div className="font-bold text-2xl tracking-tighter">SIEMENS</div>
             <div className="font-bold text-2xl tracking-tighter">MAERSK</div>
             <div className="font-bold text-2xl tracking-tighter">ABB</div>
             <div className="font-bold text-2xl tracking-tighter">HONEYWELL</div>
             <div className="font-bold text-2xl tracking-tighter">BASF</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSection = ({ lang }: { lang: Language }) => {
  const t = translations[lang].problem;
  return (
    <section className="py-24 px-6 border-y border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="opacity-40 font-mono text-xs uppercase tracking-widest mb-4 block">{t.badge}</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {t.title}
            </h2>
            <p className="opacity-60 text-lg mb-8">
              {t.desc}
            </p>
          </div>
          <div className="grid gap-4">
            {t.items.map((p, i) => (
              <div key={i} className="p-6 glass rounded-2xl border border-[var(--border)] hover:border-[var(--glass-border)] transition-all group">
                <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                  <span className="opacity-20 font-mono text-sm">0{i+1}</span>
                  {p.title}
                </h3>
                <p className="opacity-50 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SolutionSection = ({ lang }: { lang: Language }) => {
  const t = translations[lang].solution;
  const icons = [<Zap key="zap" className="w-8 h-8 mb-6" />, <Database key="db" className="w-8 h-8 mb-6" />, <Settings key="settings" className="w-8 h-8 mb-6" />];
  
  return (
    <section className="py-24 px-6 bg-[var(--foreground)] text-[var(--background)]">
      <div className="max-w-7xl mx-auto text-center">
        <span className="opacity-40 font-mono text-xs uppercase tracking-widest mb-4 block">{t.badge}</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
          {t.title}
        </h2>
        <p className="opacity-60 text-xl max-w-3xl mx-auto mb-12">
          {t.desc}
        </p>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {t.features.map((f, i) => (
            <div key={i} className="p-8 border-l border-[var(--background)]/10">
              {icons[i]}
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="opacity-60 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Capabilities = ({ lang }: { lang: Language }) => {
  const t = translations[lang].capabilities;
  const icons = [
    <Settings key="s" className="w-6 h-6" />,
    <Truck key="t" className="w-6 h-6" />,
    <Cpu key="c" className="w-6 h-6" />,
    <BarChart3 key="b" className="w-6 h-6" />
  ];

  return (
    <section id="solutions" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="opacity-40 font-mono text-xs uppercase tracking-widest mb-4 block">{t.badge}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t.title}</h2>
          </div>
          <button className="text-sm font-bold flex items-center gap-2 hover:gap-4 transition-all">
            {t.viewAll} <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((card, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 glass rounded-3xl border border-[var(--border)] flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-[var(--glass-bg)] flex items-center justify-center mb-6">
                {icons[i]}
              </div>
              <h3 className="text-xl font-bold mb-4">{card.title}</h3>
              <p className="opacity-50 text-sm leading-relaxed mb-8 flex-grow">{card.desc}</p>
              <button className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
                {t.learnMore} <ArrowRight className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = ({ lang }: { lang: Language }) => {
  const t = translations[lang].process;
  return (
    <section id="process" className="py-24 px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="opacity-40 font-mono text-xs uppercase tracking-widest mb-4 block">{t.badge}</span>
          <h2 className="text-4xl font-bold">{t.title}</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-[var(--border)] -translate-y-1/2 z-0" />
          
          {t.steps.map((step, i) => (
            <div key={i} className="relative z-10 text-center">
              <div className="w-12 h-12 rounded-full bg-[var(--background)] border border-[var(--glass-border)] flex items-center justify-center mx-auto mb-6 font-mono font-bold text-lg">
                {i + 1}
              </div>
              <h3 className="text-lg font-bold mb-3">{step.title}</h3>
              <p className="opacity-40 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Proof = ({ lang }: { lang: Language }) => {
  const t = translations[lang].proof;
  return (
    <section className="py-24 px-6 bg-[var(--foreground)] text-[var(--background)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">{t.title}</h2>
            <p className="opacity-60 text-lg mb-12">
              {t.desc}
            </p>
            <div className="grid grid-cols-2 gap-8">
              {t.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest opacity-40 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square glass bg-[var(--background)]/5 rounded-3xl overflow-hidden">
            <Image 
              src="https://picsum.photos/seed/industrial-ai/800/800" 
              alt="Industrial AI Visualization" 
              fill 
              className="object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = ({ lang }: { lang: Language }) => {
  const t = translations[lang].contact;
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="glass p-12 rounded-[2rem] border border-[var(--glass-border)]">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
            <p className="opacity-50">{t.sub}</p>
          </div>

          <form className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">{t.name}</label>
                <input type="text" className="w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--foreground)]/40 transition-colors" placeholder={t.placeholderName} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">{t.email}</label>
                <input type="email" className="w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--foreground)]/40 transition-colors" placeholder={t.placeholderEmail} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">{t.company}</label>
              <input type="text" className="w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--foreground)]/40 transition-colors" placeholder={t.placeholderCompany} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">{t.challenge}</label>
              <textarea className="w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--foreground)]/40 transition-colors h-32" placeholder={t.placeholderChallenge} />
            </div>
            <button className="w-full bg-[var(--foreground)] text-[var(--background)] py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2">
              {t.cta} <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          <div className="mt-8 flex items-center justify-center gap-6 opacity-30 text-xs font-mono">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3" /> {t.gdpr}</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3" /> {t.secure}</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3" /> {t.response}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: Language }) => {
  const t = translations[lang].footer;
  return (
    <footer className="py-12 px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-[var(--foreground)] flex items-center justify-center rounded-sm">
                <span className="text-[var(--background)] font-black text-sm">F</span>
              </div>
              <span className="font-mono font-bold tracking-tighter text-lg uppercase">Factor Lab AI</span>
            </div>
            <p className="opacity-40 text-sm max-w-sm leading-relaxed">
              {t.desc}
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">{t.links}</h4>
            <ul className="space-y-4 text-sm opacity-40">
              <li><a href="#solutions" className="hover:opacity-100 transition-opacity">{translations[lang].nav.solutions}</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">{translations[lang].nav.industries}</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">{translations[lang].nav.process}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{translations[lang].nav.about}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">{t.contact}</h4>
            <ul className="space-y-4 text-sm opacity-40">
              <li>hello@factorlab.ai</li>
              <li>San Francisco, CA</li>
              <li>+1 (555) 012-3456</li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono uppercase tracking-widest opacity-20">
          <div>{t.rights}</div>
          <div className="flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity">{t.privacy}</a>
            <a href="#" className="hover:opacity-100 transition-opacity">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function LandingPage() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Language;
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
    
    setTimeout(() => {
      if (savedLang) setLang(savedLang);
      
      if (savedTheme) {
        setTheme(savedTheme);
      } else {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        setTheme(prefersLight ? 'light' : 'dark');
      }
      
      setMounted(true);
    }, 0);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('lang', lang);
    }
  }, [lang, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('theme', theme);
      if (theme === 'light') {
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.remove('light');
      }
    }
  }, [theme, mounted]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  if (!mounted) return null;

  return (
    <main className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
      <Hero lang={lang} />
      <ProblemSection lang={lang} />
      <SolutionSection lang={lang} />
      <Capabilities lang={lang} />
      <Process lang={lang} />
      <Proof lang={lang} />
      <ContactForm lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
