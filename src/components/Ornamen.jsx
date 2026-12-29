/**
 * Ornamen ombak & daun sederhana untuk memberi nuansa alami tanpa berlebihan.
 */

export function OmbakPemisah({ className = "text-hijau-muda", flip = false }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-8 w-full md:h-12 ${className}`}
        fill="currentColor"
      >
        <path d="M0 32C160 68 320 68 480 42C640 16 800 4 960 28C1120 52 1280 60 1440 24V72H0V32Z" />
      </svg>
    </div>
  );
}

export function GarisOmbakKecil({ className = "text-hijau" }) {
  return (
    <svg
      viewBox="0 0 96 14"
      fill="none"
      className={`h-3.5 w-24 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 7c8-6 16-6 24 0s16 6 24 0 16-6 24 0 12 6 20 0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
