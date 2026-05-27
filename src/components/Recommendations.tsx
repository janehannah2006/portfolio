import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

interface Recommendation {
  id: string;
  text: string;
}

const initialRecommendations: Recommendation[] = [
  { id: '1', text: 'Excellent developer with great creativity.' },
  { id: '2', text: 'Very hardworking and passionate.' },
  { id: '3', text: 'Strong React and Python skills.' },
];

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>(initialRecommendations);
  const [newRec, setNewRec] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRec.trim()) return;

    const rec: Recommendation = {
      id: Date.now().toString(),
      text: newRec.trim(),
    };

    setRecommendations((prev) => [...prev, rec]);
    setNewRec('');
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* List Section */}
      <motion.section
        id="recommendations"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex-1 bg-indigo-50 border border-indigo-100 rounded-3xl p-6 shadow-sm flex flex-col overflow-hidden"
      >
        <h2 className="text-lg font-bold text-indigo-900 mb-4 tracking-tight">Recommendations</h2>
        <div className="space-y-3 overflow-y-auto pr-1">
          <AnimatePresence mode="popLayout">
            {recommendations.map((rec) => (
              <motion.div
                key={rec.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-white p-4 rounded-2xl shadow-sm italic text-xs text-indigo-800 border-l-4 border-indigo-400 leading-relaxed"
              >
                "{rec.text}"
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Form Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm flex flex-col shrink-0"
      >
        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Add Recommendation</h2>
        <form onSubmit={handleSubmit} className="flex gap-2 h-20">
          <textarea
            value={newRec}
            onChange={(e) => setNewRec(e.target.value)}
            className="flex-1 bg-zinc-50 border border-zinc-100 rounded-xl p-3 text-xs resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-300"
            placeholder="Write something nice..."
            required
          />
          <button
            type="submit"
            className="px-4 bg-indigo-600 text-white rounded-xl font-bold text-[10px] hover:bg-indigo-700 transition-all uppercase tracking-tighter shrink-0 flex items-center justify-center gap-1"
          >
            <span>Submit</span>
            <Send size={12} />
          </button>
        </form>
      </motion.section>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            id="c8x4np"
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.5, x: '-50%' }}
            className="fixed bottom-12 left-1/2 z-50 bg-white shadow-2xl rounded-full px-6 py-3 flex items-center space-x-3 border border-indigo-100"
          >
            <CheckCircle2 className="text-green-500" size={20} />
            <span className="text-gray-900 font-bold text-sm text-center">Thank you for leaving a recommendation!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
