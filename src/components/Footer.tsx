export default function Footer() {
  return (
    <footer className="border-t border-eco-100/80 bg-white/60 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Eco Campaign. Greener Together.</p>
        <p>Built for impact, collaboration, and measurable climate action.</p>
      </div>
    </footer>
  );
}
