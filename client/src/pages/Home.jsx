import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Map, HelpCircle, BookOpen, ChevronRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const ctaCards = [
  { to: '/timeline', icon: Clock, title: 'Election Timeline', desc: 'Follow every phase from announcement to swearing-in', color: 'from-amber-500/20 to-amber-600/5' },
  { to: '/journey', icon: Map, title: 'Voter Journey', desc: 'Step-by-step guide to casting your vote in India', color: 'from-emerald-400/20 to-emerald-500/5' },
  { to: '/quiz', icon: HelpCircle, title: 'Test Your Knowledge', desc: 'Take the 10-question Indian election quiz', color: 'from-sky-400/20 to-sky-500/5' },
  { to: '/glossary', icon: BookOpen, title: 'Election Glossary', desc: 'A–Z guide to Indian election terminology', color: 'from-purple-400/20 to-purple-500/5' },
];

const marqueeItems = [
  "🗳️ Over 640 million Indians voted in the 2024 Lok Sabha election",
  "📋 Register to vote at nvsp.in",
  "🏛️ The Lok Sabha has 543 elected seats",
  "📊 A party needs 272 seats to form the government",
  "🕐 Polling hours are typically 7 AM to 6 PM",
  "🖋️ India uses EVMs with VVPAT for transparent voting",
  "✅ You can use any of 12 approved photo IDs to vote",
  "🇮🇳 India is the world's largest democracy with 96+ crore registered voters",
];

function FloatingParticle({ index }) {
  const style = useMemo(() => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    width: `${4 + Math.random() * 8}px`,
    height: `${4 + Math.random() * 8}px`,
  }), []);

  return (
    <motion.div
      className="absolute rounded-full bg-amber-500/10"
      style={style}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.6, 0.2],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        repeat: Infinity,
        delay: index * 0.3,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <FloatingParticle key={i} index={i} />
          ))}
          {/* Large ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6"
          >
            <span className="text-lg">🇮🇳</span>
            <span className="text-amber-500 font-sora font-semibold text-sm">ElectIQ India</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="font-sora font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary mb-4 leading-tight"
          >
            Democracy,{' '}
            <span className="gradient-amber-text">Decoded.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Your interactive guide to the Indian election process. Explore timelines, 
            test your knowledge, and chat with our AI assistant Vox — all in one place.
          </motion.p>

          {/* CTA Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {ctaCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={card.to}
                    className="group block p-6 rounded-card bg-navy-800/60 border border-navy-700/50 hover:border-amber-500/30 transition-all duration-300 no-underline text-left"
                  >
                    <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300 }}>
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${card.color} mb-3`}>
                        <Icon size={24} className="text-amber-500" />
                      </div>
                      <h3 className="font-sora font-semibold text-text-primary text-lg mb-1 flex items-center gap-2">
                        {card.title}
                        <ChevronRight size={16} className="text-text-muted group-hover:text-amber-500 transition-colors group-hover:translate-x-1 transition-transform" />
                      </h3>
                      <p className="text-text-muted text-sm m-0">{card.desc}</p>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="border-t border-b border-navy-700/30 py-3 overflow-hidden bg-navy-800/30">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-text-muted text-sm whitespace-nowrap mx-8 font-dm">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Know Your Democracy Section */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4">
              <span className="text-amber-500 text-xs font-bold">🇮🇳 NEW MODULE</span>
            </div>
            <h2 className="font-sora font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              Know Your <span className="gradient-amber-text">Democracy</span>
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Everything you were never taught in school — India's political history, parties, leaders, and your rights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { to: '/know/roles', emoji: '👑', title: "Who's Who", desc: 'Every political role explained simply' },
              { to: '/know/history', emoji: '📜', title: '75+ Years', desc: '18 elections from 1951 to 2024' },
              { to: '/know/parties', emoji: '🏛️', title: 'Parties', desc: 'Achievements & controversies' },
              { to: '/know/leaders', emoji: '🎯', title: 'Leaders', desc: 'Who shaped India' },
            ].map((card, i) => (
              <motion.div key={card.to}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={card.to} className="block p-5 rounded-xl bg-navy-800/60 border border-navy-700/50 hover:border-amber-500/30 transition-all no-underline group">
                  <span className="text-2xl mb-2 block">{card.emoji}</span>
                  <h3 className="font-sora font-semibold text-text-primary text-base mb-1 group-hover:text-amber-500 transition-colors">{card.title}</h3>
                  <p className="text-text-muted text-xs m-0">{card.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/know" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-medium text-sm no-underline hover:bg-amber-500/20 transition-colors">
              Explore All <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brief Info Section */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-sora font-bold text-3xl sm:text-4xl text-text-primary mb-4">
              Understand <span className="gradient-amber-text">Every Step</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              From voter registration to results declaration, ElectIQ breaks down the 
              entire Indian election process into clear, digestible steps. No jargon. No confusion. 
              Just democracy, explained.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { emoji: '📚', title: 'Learn', desc: 'Explore our interactive timeline and detailed glossary of Indian elections' },
              { emoji: '🧪', title: 'Test', desc: 'Challenge yourself with our Indian election knowledge quiz' },
              { emoji: '💬', title: 'Ask', desc: 'Chat with Vox, your AI election guide, anytime' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-center p-8 rounded-card bg-navy-800/40 border border-navy-700/30"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-sora font-semibold text-text-primary text-lg mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm m-0">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
