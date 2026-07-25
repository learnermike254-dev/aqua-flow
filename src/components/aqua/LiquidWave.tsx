export function LiquidWave() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gradient base */}
      <div className="absolute inset-0 gradient-liquid" />
      {/* Floating blobs */}
      <div className="absolute -top-24 -left-24 h-[40rem] w-[40rem] rounded-full bg-azure/30 blur-3xl animate-float-blob" />
      <div className="absolute -bottom-32 -right-24 h-[36rem] w-[36rem] rounded-full bg-ocean/40 blur-3xl animate-float-blob [animation-delay:-4s]" />

      {/* SVG waves stacked at bottom */}
      <svg className="absolute bottom-0 left-0 w-[200%] animate-wave-slow opacity-40" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path fill="oklch(0.68 0.18 235 / 0.6)" d="M0,96 C240,160 480,32 720,80 C960,128 1200,192 1440,112 L1440,200 L0,200 Z" />
        <path fill="oklch(0.68 0.18 235 / 0.6)" transform="translate(1440,0)" d="M0,96 C240,160 480,32 720,80 C960,128 1200,192 1440,112 L1440,200 L0,200 Z" />
      </svg>
      <svg className="absolute bottom-0 left-0 w-[200%] animate-wave opacity-60" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path fill="oklch(0.55 0.2 225 / 0.75)" d="M0,128 C240,64 480,192 720,144 C960,96 1200,32 1440,96 L1440,200 L0,200 Z" />
        <path fill="oklch(0.55 0.2 225 / 0.75)" transform="translate(1440,0)" d="M0,128 C240,64 480,192 720,144 C960,96 1200,32 1440,96 L1440,200 L0,200 Z" />
      </svg>

      {/* Bubble specks */}
      <div className="absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-white/30 animate-float-blob"
            style={{
              width: `${6 + (i % 5) * 4}px`,
              height: `${6 + (i % 5) * 4}px`,
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 90}%`,
              animationDelay: `${-(i % 7)}s`,
              filter: "blur(1px)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
