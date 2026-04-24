import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import mythsData from '../data/myths';

function MythCard({ myth, fact, source, index }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`MYTH: ${myth}\n\nFACT: ${fact}\n\nSource: ${source}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="flip-card h-[320px] sm:h-[300px]">
        <div className="flip-card-inner">
          {/* Front — Myth */}
          <div className="flip-card-front p-6 bg-navy-800/80 border border-danger/20 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-danger/20 text-danger text-xs font-bold">🚫 MYTH</span>
            </div>
            <p className="text-text-primary text-sm leading-relaxed flex-1 font-medium">{myth}</p>
            <p className="text-text-muted text-xs mt-4 m-0 italic">Hover to reveal the truth →</p>
          </div>

          {/* Back — Fact */}
          <div className="flip-card-back p-6 bg-navy-800/80 border border-emerald-400/20 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-400 text-xs font-bold">✅ FACT</span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg bg-navy-700/50 text-text-muted hover:text-text-primary transition-colors border-none cursor-pointer"
                aria-label="Copy fact"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>
            <p className="text-text-primary text-sm leading-relaxed flex-1">{fact}</p>
            <p className="text-text-muted text-xs mt-4 m-0">
              📖 Source: <span className="text-amber-500">{source}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MythsVsFacts() {
  return (
    <PageWrapper>
      <section className="py-12 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl md:text-5xl text-text-primary mb-4">
              Myth vs. <span className="gradient-amber-text">Fact</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              Hover over each card to debunk common election myths with verified facts.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {mythsData.map((item, i) => (
              <MythCard key={i} {...item} index={i} />
            ))}
          </div>

          {/* Bottom note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12 p-6 rounded-2xl bg-navy-800/30 border border-navy-700/20 max-w-2xl mx-auto"
          >
            <h3 className="font-sora font-semibold text-text-primary text-lg mb-2">Stay Informed</h3>
            <p className="text-text-muted text-sm m-0">
              Always verify election information through official sources like your state's Secretary of State 
              website, vote.gov, or the Cybersecurity and Infrastructure Security Agency (CISA).
            </p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
