export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto w-full px-8 py-6 bg-white border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest">
        © {new Date().getFullYear()} Jane Hannah S Portfolio • Built with Passion
      </p>
      <div className="flex gap-4">
        <a href="#" className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-[10px] font-bold hover:bg-zinc-200 transition-colors">GH</a>
        <a href="#" className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-[10px] font-bold hover:bg-zinc-200 transition-colors">LI</a>
      </div>
    </footer>
  );
}
