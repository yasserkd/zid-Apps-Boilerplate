const palette = [
  { name: 'Lavender', swatch: 'bg-zid-lavender-500', className: 'zid-lavender' },
  { name: 'Desert', swatch: 'bg-zid-desert-400', className: 'zid-desert' },
  { name: 'Gold', swatch: 'bg-zid-gold-300', className: 'zid-gold' },
  { name: 'Sky', swatch: 'bg-zid-sky-300', className: 'zid-sky' },
  { name: 'Emerald', swatch: 'bg-zid-emerald-300', className: 'zid-emerald' },
  { name: 'Dates', swatch: 'bg-zid-dates-800', className: 'zid-dates' },
];

export function ColorPaletteStrip() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-900/5">
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-4">
        Brand Palette
      </p>
      <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
        {palette.map((color) => (
          <div key={color.name} className="flex flex-col items-center gap-2">
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${color.swatch} shadow-sm transition-transform hover:scale-110`}
            />
            <span className="text-xs font-medium text-slate-600">{color.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
