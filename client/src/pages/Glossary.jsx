import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MessageCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useChatContext } from '../context/ChatContext';
import glossaryData from '../data/glossary';

const categoryColors = {
  'Voting Methods': 'bg-amber-500/20 text-amber-500',
  'Ballot': 'bg-purple-400/20 text-purple-400',
  'Elections': 'bg-sky-400/20 text-sky-400',
  'Districts': 'bg-orange-400/20 text-orange-400',
  'Voting': 'bg-teal-400/20 text-teal-400',
  'Administration': 'bg-indigo-400/20 text-indigo-400',
};

export default function Glossary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTerm, setSelectedTerm] = useState(null);
  const { prefillAndOpen } = useChatContext();

  const categories = useMemo(() => {
    const cats = [...new Set(glossaryData.map(g => g.category))];
    return ['All', ...cats.sort()];
  }, []);

  const filteredTerms = useMemo(() => {
    return glossaryData.filter(term => {
      const matchSearch = !searchQuery || 
        term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = activeCategory === 'All' || term.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [searchQuery, activeCategory]);

  // A-Z filter
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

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
              Election <span className="gradient-amber-text">Glossary</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              Plain-English definitions for every election term you need to know.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto mb-8"
          >
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Search terms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-navy-800/60 border border-navy-700/50 text-text-primary text-sm font-dm placeholder-text-muted focus:outline-none focus:border-amber-500/50 transition-colors"
                aria-label="Search glossary terms"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary bg-transparent border-none cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? 'gradient-amber text-navy-900 border-amber-500'
                    : 'bg-navy-800/50 text-text-muted border-navy-700/50 hover:border-amber-500/30 hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Terms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTerms.map((item, i) => (
              <motion.div
                key={item.term}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.5) }}
                layout
              >
                <motion.div
                  onClick={() => setSelectedTerm(item)}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-card bg-navy-800/50 border border-navy-700/30 cursor-pointer group hover:border-amber-500/30 transition-all h-full flex flex-col"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-sora font-semibold text-text-primary text-base m-0 group-hover:text-amber-500 transition-colors">
                      {item.term}
                    </h3>
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold mb-3 w-fit ${categoryColors[item.category] || 'bg-navy-700/50 text-text-muted'}`}>
                    {item.category}
                  </span>
                  <p className="text-text-muted text-sm leading-relaxed m-0 flex-1">
                    {item.definition.length > 100 ? item.definition.slice(0, 100) + '...' : item.definition}
                  </p>
                  <p className="text-amber-500 text-xs font-semibold mt-3 m-0 group-hover:underline">View Details →</p>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg">No terms found. Try a different search or filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTerm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedTerm(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full max-w-md bg-navy-800 border border-navy-700/50 rounded-2xl overflow-hidden shadow-2xl pointer-events-auto"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-sora font-bold text-text-primary text-2xl m-0 mb-2">{selectedTerm.term}</h2>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[selectedTerm.category] || 'bg-navy-700/50 text-text-muted'}`}>
                        {selectedTerm.category}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedTerm(null)}
                      className="p-2 text-text-muted hover:text-text-primary transition-colors bg-transparent border-none cursor-pointer rounded-lg hover:bg-navy-700/50"
                      aria-label="Close modal"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <p className="text-text-primary text-sm leading-relaxed mb-6">{selectedTerm.definition}</p>

                  <button
                    onClick={() => {
                      setSelectedTerm(null);
                      prefillAndOpen(`Can you explain "${selectedTerm.term}" in simple terms?`);
                    }}
                    className="w-full py-3 px-4 rounded-xl gradient-amber text-navy-900 font-dm font-bold text-sm flex items-center justify-center gap-2 border-none cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle size={16} />
                    Ask Vox: Explain "{selectedTerm.term}"
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
