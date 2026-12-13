interface WoodSwatchProps {
  toneHex: string;
  grainHex: string;
  name: string;
  hardness: string;
  imageUrl?: string;
}

export function WoodSwatch({
  toneHex,
  grainHex,
  name,
  hardness,
  imageUrl,
}: WoodSwatchProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm border border-walnut-700/80 ${
        imageUrl ? "h-44" : "h-32"
      }`}
      style={
        imageUrl
          ? undefined
          : {
              background: `
          repeating-linear-gradient(
            93deg,
            transparent 0px,
            transparent 7px,
            ${grainHex}55 7px,
            ${grainHex}55 9px,
            transparent 9px,
            transparent 21px,
            ${grainHex}33 21px,
            ${grainHex}33 24px
          ),
          linear-gradient(135deg, ${toneHex} 0%, ${grainHex} 100%)
        `,
            }
      }
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`Madera ${name}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {/* Clean bottom scrim so uploaded photos stay bright & crisp in Light Mode */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b09]/85 via-[#0e0b09]/15 to-transparent" />
      <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
        <span className="font-display text-xl font-bold uppercase tracking-wider text-[#f5efe6] drop-shadow">
          {name}
        </span>
        <span className="rounded-sm border border-white/20 bg-[#0e0b09]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#e5a356] backdrop-blur-sm">
          Dureza {hardness}
        </span>
      </div>
    </div>
  );
}
