import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Crown, Clock, Users, BookOpen, Megaphone, MapPin, ChevronDown } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/journey', label: 'Journey' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/counting', label: 'Counting' },
  { to: '/dates', label: 'Dates' },
  { to: '/myths', label: 'Myths' },
];

const knowSubLinks = [
  { to: '/know/roles', label: 'Who\'s Who', desc: 'PM, President, MP, MLA explained', icon: Crown },
  { to: '/know/history', label: 'Election History', desc: '18 elections from 1951–2024', icon: Clock },
  { to: '/know/parties', label: 'Parties', desc: 'National & regional parties', icon: Users },
  { to: '/know/leaders', label: 'Leaders', desc: 'Political leaders directory', icon: BookOpen },
  { to: '/know/schemes', label: 'Schemes', desc: 'Government schemes database', icon: BookOpen },
  { to: '/know/protests', label: 'Movements', desc: 'Major protests & movements', icon: Megaphone },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [knowOpen, setKnowOpen] = useState(false);
  const [mobileKnowOpen, setMobileKnowOpen] = useState(false);
  const location = useLocation();
  const isKnowActive = location.pathname.startsWith('/know');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-light border-b border-navy-700/50" aria-label="Main navigation">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 no-underline" aria-label="ElectIQ Home">
            <span className="font-sora font-extrabold text-xl text-text-primary tracking-tight">
              Elect<span className="text-amber-500">IQ</span>
            </span>
            <span className="text-amber-500 text-2xl leading-none">•</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => {
              const isActive = location.pathname === link.to;
              return (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors no-underline ${
                      isActive
                        ? 'text-amber-500'
                        : 'text-text-muted hover:text-text-primary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}

            {/* Know Your Democracy dropdown */}
            <div className="relative" onMouseEnter={() => setKnowOpen(true)} onMouseLeave={() => setKnowOpen(false)}>
              <Link
                to="/know"
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors no-underline flex items-center gap-1 ${
                  isKnowActive ? 'text-amber-500' : 'text-text-muted hover:text-text-primary'
                }`}
              >
                Know
                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500 text-navy-900 rounded-full leading-none">NEW</span>
                <ChevronDown size={12} className={`transition-transform ${knowOpen ? 'rotate-180' : ''}`} />
                {isKnowActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              <AnimatePresence>
                {knowOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-1 w-72 glass border border-navy-700/50 rounded-xl shadow-2xl overflow-hidden"
                  >
                    <div className="p-2">
                      {knowSubLinks.map((sub) => {
                        const Icon = sub.icon;
                        return (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-amber-500/10 transition-colors no-underline group"
                            onClick={() => setKnowOpen(false)}
                          >
                            <Icon size={16} className="text-amber-500 mt-0.5 shrink-0" />
                            <div>
                              <div className="text-sm font-medium text-text-primary group-hover:text-amber-500 transition-colors">{sub.label}</div>
                              <div className="text-xs text-text-muted">{sub.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-text-primary hover:text-amber-500 transition-colors bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-light border-t border-navy-700/50 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors no-underline ${
                      isActive
                        ? 'text-amber-500 bg-amber-500/10'
                        : 'text-text-muted hover:text-text-primary hover:bg-navy-800/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Mobile Know Section */}
              <button
                onClick={() => setMobileKnowOpen(!mobileKnowOpen)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors bg-transparent border-none cursor-pointer ${
                  isKnowActive ? 'text-amber-500 bg-amber-500/10' : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <span className="flex items-center gap-2">
                  Know Your Democracy
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500 text-navy-900 rounded-full leading-none">NEW</span>
                </span>
                <ChevronDown size={14} className={`transition-transform ${mobileKnowOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {mobileKnowOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pl-4 space-y-1"
                  >
                    <Link
                      to="/know"
                      onClick={() => { setMobileOpen(false); setMobileKnowOpen(false); }}
                      className="block px-4 py-2 rounded-lg text-sm text-amber-500 font-medium no-underline hover:bg-amber-500/10"
                    >
                      🇮🇳 Hub Overview
                    </Link>
                    {knowSubLinks.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        onClick={() => { setMobileOpen(false); setMobileKnowOpen(false); }}
                        className="block px-4 py-2 rounded-lg text-sm text-text-muted no-underline hover:text-text-primary hover:bg-navy-800/50"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
