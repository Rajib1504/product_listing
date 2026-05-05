const Header = ({ totalItems, loading }) => {
  return (
    <header className="border-b border-orange-950/50 bg-[#0c0804]">
      {/* Top orange accent bar */}
      <div className="h-1 bg-gradient-to-r from-orange-600 via-amber-400 to-orange-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Zest
            </span>
            <span
              className="text-2xl font-extrabold tracking-tight
                         bg-gradient-to-r from-orange-400 to-amber-400
                         bg-clip-text text-transparent"
            >
              Market
            </span>
          </div>
          <p className="text-[0.7rem] text-orange-200/25 font-medium tracking-widest uppercase">
            Premium Products Store
          </p>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {!loading && totalItems > 0 && (
            <span
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold
                         text-orange-300/70 bg-orange-500/10 border border-orange-900/50
                         px-3.5 py-2 rounded-full"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42-.39-.39-1.02-.39-1.41 0l-6.59 6.59c-.39.39-.39 1.02 0 1.41l6.59 6.59c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/>
              </svg>
              {totalItems.toLocaleString()} items
            </span>
          )}

          {/* Cart icon */}
          <button
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       border border-orange-900/50 bg-orange-500/10
                       hover:bg-orange-500/20 hover:border-orange-500/50
                       transition-all duration-200 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-orange-400">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 5.9 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.45 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
