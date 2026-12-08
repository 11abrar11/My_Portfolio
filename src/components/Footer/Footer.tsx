export function Footer() {
  return (
    <footer className="w-full bg-[#030305]/90 py-4 px-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 text-center shrink-0">
      <p className="text-white/45 text-[13px] font-sans font-medium">
        Designed and engineered by Mohammed Abrar Hussain &copy; 2026
      </p>
      <span className="hidden sm:inline text-white/20">•</span>
      <a
        href="https://www.mohammedabrarhussain.com"
        className="text-sky-400/75 hover:text-sky-300 text-[13px] font-mono transition-colors"
      >
        mohammedabrarhussain.com
      </a>
    </footer>
  );
}
