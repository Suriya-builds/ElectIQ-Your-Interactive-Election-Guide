import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="min-h-[80vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="text-8xl mb-6">🗳️</div>
          <h1 className="font-sora font-extrabold text-4xl text-text-primary mb-4">404</h1>
          <p className="text-text-muted text-lg mb-2">Lost your way?</p>
          <p className="text-text-muted text-base mb-8">
            Democracy isn't lost — but this page might be. Let's get you back on track.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl gradient-amber text-navy-900 font-dm font-bold text-sm no-underline hover:opacity-90 transition-opacity"
          >
            <Home size={16} />
            Back to Home
          </Link>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
