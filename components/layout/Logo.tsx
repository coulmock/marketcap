/** MarketCap brand mark: an upward line-chart glyph on a violet gradient tile. */
export function Logo({ showWordmark = true }: { showWordmark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#7d6bff] to-[#5842d6] shadow-[0_6px_16px_rgba(109,93,251,0.4)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 15l4.5-5 3.5 3.5L20 6"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="6" r="1.7" fill="white" />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-lg font-extrabold tracking-tight">MarketCap</span>
      )}
    </div>
  );
}
