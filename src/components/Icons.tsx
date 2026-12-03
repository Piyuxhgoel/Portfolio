import React from "react";

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function ArrowUpRightIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function KaggleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 3v18" />
      <path d="M18 9l-8.5 6" />
      <path d="M12.5 12.8 18 21" />
    </svg>
  );
}

export function ProjectVisual({
  slug,
}: {
  slug: "house-price" | "student-performance" | "cnn-vision";
}) {
  if (slug === "house-price") {
    return (
      <svg
        viewBox="0 0 400 210"
        className="h-full w-full"
        role="img"
        aria-label="Regression scatter plot and trend line illustration"
      >
        <rect width="400" height="210" fill="#F3ECE1" />
        <g stroke="#DFD3C3" strokeWidth="1" strokeDasharray="3 3">
          <line x1="48" y1="36" x2="368" y2="36" />
          <line x1="48" y1="80" x2="368" y2="80" />
          <line x1="48" y1="124" x2="368" y2="124" />
          <line x1="48" y1="168" x2="368" y2="168" />
        </g>
        <line x1="48" y1="28" x2="48" y2="176" stroke="#6B4E3D" strokeWidth="1.5" />
        <line x1="48" y1="176" x2="372" y2="176" stroke="#6B4E3D" strokeWidth="1.5" />
        <polygon
          points="56,162 360,44 360,64 56,170"
          fill="#A46B3F"
          fillOpacity="0.16"
        />
        <line
          x1="56"
          y1="166"
          x2="360"
          y2="54"
          stroke="#A46B3F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {[
          [72, 156],
          [88, 160],
          [105, 144],
          [124, 149],
          [142, 130],
          [160, 125],
          [178, 128],
          [196, 112],
          [214, 102],
          [232, 108],
          [250, 91],
          [270, 86],
          [292, 82],
          [314, 70],
          [336, 61],
          [352, 57],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="4.5"
            fill={idx % 3 === 0 ? "#2B1D16" : "#6B4E3D"}
            stroke="#FAF6F0"
            strokeWidth="1.5"
          />
        ))}
        <rect x="248" y="18" width="124" height="24" rx="12" fill="#2B1D16" />
        <text
          x="310"
          y="34"
          textAnchor="middle"
          fill="#FAF6F0"
          fontSize="10"
          fontFamily="monospace"
        >
          R² = 0.91 · Ridge/GB
        </text>
      </svg>
    );
  }

  if (slug === "student-performance") {
    const bars = [
      { label: "Prior Score", width: 224, pct: "0.41", dark: true },
      { label: "Study Hours", width: 178, pct: "0.28", dark: false },
      { label: "Attendance", width: 136, pct: "0.18", dark: false },
      { label: "Prep Course", width: 92, pct: "0.09", dark: false },
      { label: "Assignments", width: 64, pct: "0.04", dark: false },
    ];
    return (
      <svg
        viewBox="0 0 400 210"
        className="h-full w-full"
        role="img"
        aria-label="Feature importance horizontal bar chart illustration"
      >
        <rect width="400" height="210" fill="#F3ECE1" />
        <text
          x="24"
          y="28"
          fill="#4A3428"
          fontSize="11"
          fontWeight="600"
          fontFamily="monospace"
        >
          FEATURE IMPORTANCE (SHAP / GINI)
        </text>
        {bars.map((bar, i) => {
          const y = 46 + i * 31;
          return (
            <g key={bar.label}>
              <text
                x="24"
                y={y + 14}
                fill="#4A3428"
                fontSize="11"
                fontFamily="sans-serif"
              >
                {bar.label}
              </text>
              <rect
                x="114"
                y={y + 2}
                width="244"
                height="16"
                rx="8"
                fill="#E8DACA"
              />
              <rect
                x="114"
                y={y + 2}
                width={bar.width}
                height="16"
                rx="8"
                fill={bar.dark ? "#2B1D16" : i === 1 ? "#A46B3F" : "#6B4E3D"}
              />
              <text
                x="366"
                y={y + 14}
                fill="#2B1D16"
                fontSize="10"
                fontFamily="monospace"
              >
                {bar.pct}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 210"
      className="h-full w-full"
      role="img"
      aria-label="Convolutional Neural Network architecture and accuracy curve illustration"
    >
      <rect width="400" height="210" fill="#2B1D16" />
      <text
        x="24"
        y="28"
        fill="#E8DACA"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="monospace"
      >
        CNN ARCHITECTURE · CONV2D → POOL → DENSE
      </text>
      <g>
        <rect x="24" y="48" width="44" height="72" rx="6" fill="#FAF6F0" />
        <rect x="30" y="56" width="32" height="32" rx="3" fill="#A46B3F" fillOpacity="0.35" />
        <text x="46" y="108" textAnchor="middle" fill="#2B1D16" fontSize="9" fontFamily="monospace">
          Input
        </text>
        <line x1="72" y1="84" x2="88" y2="84" stroke="#A46B3F" strokeWidth="1.5" />
        <rect x="92" y="54" width="38" height="60" rx="6" fill="#E8DACA" />
        <rect x="98" y="60" width="38" height="60" rx="6" fill="#DFD3C3" />
        <text x="117" y="94" textAnchor="middle" fill="#2B1D16" fontSize="9" fontFamily="monospace">
          Conv×2
        </text>
        <line x1="140" y1="84" x2="156" y2="84" stroke="#A46B3F" strokeWidth="1.5" />
        <rect x="160" y="62" width="36" height="44" rx="6" fill="#A46B3F" />
        <text x="178" y="88" textAnchor="middle" fill="#FAF6F0" fontSize="9" fontFamily="monospace">
          Pool
        </text>
        <line x1="200" y1="84" x2="216" y2="84" stroke="#A46B3F" strokeWidth="1.5" />
        <rect x="220" y="68" width="40" height="32" rx="6" fill="#6B4E3D" />
        <text x="240" y="88" textAnchor="middle" fill="#FAF6F0" fontSize="9" fontFamily="monospace">
          Dense
        </text>
      </g>
      <rect x="274" y="46" width="104" height="76" rx="8" fill="#1C120D" stroke="#6B4E3D" />
      <path
        d="M284 110 C 302 106, 316 74, 336 66 C 350 61, 360 58, 370 57"
        fill="none"
        stroke="#E8DACA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <text x="284" y="116" fill="#A46B3F" fontSize="8.5" fontFamily="monospace">
        Val Acc: 94.8%
      </text>
      <rect x="24" y="142" width="354" height="44" rx="8" fill="#4A3428" fillOpacity="0.65" />
      <text x="40" y="162" fill="#FAF6F0" fontSize="10.5" fontFamily="monospace">
        Augmentation: Flip · Rotation · Normalize
      </text>
      <text x="40" y="177" fill="#DFD3C3" fontSize="9.5" fontFamily="monospace">
        Regularization: BatchNorm2d + Dropout(0.35)
      </text>
    </svg>
  );
}

/**
 * Dimensional 3D-styled SVG icons crafted in Cream, Caramel & Espresso tones
 */
export function Stack3DIcon({
  id,
  className = "h-14 w-14",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="pyTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4B3429" />
              <stop offset="100%" stopColor="#1E140F" />
            </linearGradient>
            <linearGradient id="pyBot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D79964" />
              <stop offset="100%" stopColor="#8D5832" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="18" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* Top Snake */}
          <path
            d="M31.5 8C20.5 8 21.2 12.8 21.2 12.8L21.3 18H31.8V19.6H16.8C16.8 19.6 10 18.8 10 29.8C10 40.8 15.9 40.4 15.9 40.4H19.6V35.2C19.6 35.2 19.4 29.3 25.4 29.3H36.1C36.1 29.3 41.8 29.4 41.8 23.8V14C41.8 14 42.6 8 31.5 8Z"
            fill="url(#pyTop)"
          />
          <circle cx="26.2" cy="13.4" r="1.9" fill="#FAF6F0" />
          {/* Bottom Snake */}
          <path
            d="M32.5 54C43.5 54 42.8 49.2 42.8 49.2L42.7 44H32.2V42.4H47.2C47.2 42.4 54 43.2 54 32.2C54 21.2 48.1 21.6 48.1 21.6H44.4V26.8C44.4 26.8 44.6 32.7 38.6 32.7H27.9C27.9 32.7 22.2 32.6 22.2 38.2V48C22.2 48 21.4 54 32.5 54Z"
            fill="url(#pyBot)"
          />
          <circle cx="37.8" cy="48.6" r="1.9" fill="#FAF6F0" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="npTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAF6F0" />
              <stop offset="100%" stopColor="#DFD3C3" />
            </linearGradient>
            <linearGradient id="npLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C88753" />
              <stop offset="100%" stopColor="#8D5832" />
            </linearGradient>
            <linearGradient id="npRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A3428" />
              <stop offset="100%" stopColor="#1E140F" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="19" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D Isometric Cube */}
          <polygon points="32,8 53,20 32,32 11,20" fill="url(#npTop)" stroke="#6B4E3D" strokeWidth="1.2" />
          <polygon points="11,20 32,32 32,54 11,42" fill="url(#npLeft)" />
          <polygon points="53,20 32,32 32,54 53,42" fill="url(#npRight)" />
          {/* Isometric grid lines + N */}
          <path d="M21.5 14L42.5 26M42.5 14L21.5 26" stroke="#6B4E3D" strokeWidth="1.1" strokeOpacity="0.45" />
          <path d="M16 40V27L27 45V32" fill="none" stroke="#FAF6F0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 35L47 30M38 42L47 37" stroke="#EADBC0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "pandas":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="57" rx="17" ry="3.2" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D DataFrame Pillars */}
          <rect x="17" y="13" width="7" height="17" rx="2" fill="#2B1D16" />
          <rect x="17" y="34" width="7" height="17" rx="2" fill="#2B1D16" />
          <rect x="17" y="30" width="7" height="4" rx="1" fill="#D79964" />

          <rect x="28.5" y="9" width="7" height="44" rx="2" fill="#4A3428" />
          <rect x="28.5" y="18" width="7" height="6" rx="1" fill="#FAF6F0" />

          <rect x="40" y="12" width="7" height="17" rx="2" fill="#8D5832" />
          <rect x="40" y="33" width="7" height="17" rx="2" fill="#8D5832" />
          <rect x="40" y="29" width="7" height="4" rx="1" fill="#2B1D16" />
        </svg>
      );

    case "matplotlib":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="mplBg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FAF6F0" />
              <stop offset="100%" stopColor="#DFD3C3" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="19" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D Radar / Polar Disc */}
          <circle cx="32" cy="31" r="22" fill="#2B1D16" />
          <circle cx="32" cy="29" r="21" fill="url(#mplBg)" stroke="#6B4E3D" strokeWidth="1.4" />
          <circle cx="32" cy="29" r="14" fill="none" stroke="#6B4E3D" strokeOpacity="0.35" strokeDasharray="2 2" />
          <circle cx="32" cy="29" r="7" fill="none" stroke="#6B4E3D" strokeOpacity="0.35" />
          <path d="M32 29L32 10A19 19 0 0 1 49 21Z" fill="#A46B3F" fillOpacity="0.88" />
          <path d="M32 29L49 21A19 19 0 0 1 40 46Z" fill="#2B1D16" fillOpacity="0.86" />
          <path d="M32 29L18 40A19 19 0 0 1 20 14Z" fill="#6B4E3D" fillOpacity="0.72" />
          <circle cx="32" cy="29" r="3" fill="#FAF6F0" stroke="#2B1D16" strokeWidth="1.5" />
        </svg>
      );

    case "seaborn":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sbWave1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C88753" />
              <stop offset="100%" stopColor="#8D5832" />
            </linearGradient>
            <linearGradient id="sbWave2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A3428" />
              <stop offset="100%" stopColor="#1E140F" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="19" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D Layered KDE / Ridge Distribution Sphere */}
          <circle cx="32" cy="31" r="22" fill="#2B1D16" />
          <circle cx="32" cy="29" r="21" fill="#F3ECE1" stroke="#6B4E3D" strokeWidth="1.4" />
          <path
            d="M12 31C17 20 22 18 27 26C32 34 38 15 44 21C48 25 50 28 52 31L52 40C45 47 38 49 32 49C23 49 16 44 12 36Z"
            fill="url(#sbWave1)"
          />
          <path
            d="M13 36C19 29 25 29 31 35C37 41 44 29 51 34C48 44 40 49 32 49C23 49 16 44 13 36Z"
            fill="url(#sbWave2)"
          />
        </svg>
      );

    case "machine-learning":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="57" rx="19" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D Isometric Decision / ML Graph Tile */}
          <rect x="11" y="13" width="42" height="40" rx="11" fill="#2B1D16" />
          <rect x="11" y="9" width="42" height="40" rx="11" fill="#3A271E" stroke="#A46B3F" strokeWidth="1.3" />
          <path d="M21 20L32 36L43 20M21 20H43" stroke="#EADBC0" strokeWidth="2" strokeLinecap="round" />
          <circle cx="21" cy="20" r="4.5" fill="#D79964" stroke="#FAF6F0" strokeWidth="1.4" />
          <circle cx="43" cy="20" r="4.5" fill="#D79964" stroke="#FAF6F0" strokeWidth="1.4" />
          <circle cx="32" cy="36" r="5" fill="#FAF6F0" stroke="#A46B3F" strokeWidth="2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="57" rx="19" ry="3.5" fill="#2B1D16" fillOpacity="0.18" />
          {/* 3D Stacked Neural Layers */}
          <polygon points="32,33 52,42 32,51 12,42" fill="#2B1D16" />
          <polygon points="32,24 52,33 32,42 12,33" fill="#8D5832" stroke="#FAF6F0" strokeWidth="1" />
          <polygon points="32,14 52,23 32,32 12,23" fill="#FAF6F0" stroke="#6B4E3D" strokeWidth="1.2" />
          <circle cx="32" cy="23" r="3" fill="#A46B3F" />
          <circle cx="23" cy="23" r="2" fill="#2B1D16" />
          <circle cx="41" cy="23" r="2" fill="#2B1D16" />
        </svg>
      );
  }
}

export function About3DBadge({ number }: { number: string }) {
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-mocha-800 to-espresso-950 font-mono text-sm font-semibold text-cream-display shadow-[0_6px_0_#A46B3F,0_12px_20px_-6px_rgba(43,29,22,0.45)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_8px_0_#A46B3F,0_16px_26px_-6px_rgba(43,29,22,0.5)]">
      {number}
    </div>
  );
}
