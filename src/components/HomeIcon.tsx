import { motion } from 'motion/react';

export default function HomeIcon() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      id="home-icon"
      onClick={scrollToTop}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 w-12 h-12 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center text-xl cursor-pointer z-50 overflow-hidden"
      aria-label="Scroll to top"
    >
      🏠
    </motion.button>
  );
}
