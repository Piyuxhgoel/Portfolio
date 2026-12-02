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
        {/* Subtle grid */}
        <g stroke="#DFD3C3" strokeWidth="1" strokeDasharray="3 3">
          <line x1="48" y1="36" x2="368" y2="36" />
          <line x1="48" y1="80" x2="368" y2="80" />
          <line x1="48" y1="124" x2="368" y2="124" />
          <line x1="48" y1="168" x2="368" y2="168" />
        </g>
        {/* Axes */}
        <line x1="48" y1="28" x2="48" y2="176" stroke="#6B4E3D" strokeWidth="1.5" />
        <line x1="48" y1="176" x2="372" y2="176" stroke="#6B4E3D" strokeWidth="1.5" />
        {/* Confidence band */}
        <polygon
          points="56,162 360,44 360,64 56,170"
          fill="#A46B3F"
          fillOpacity="0.14"
        />
        {/* Regression Line */}
        <line
          x1="56"
          y1="166"
          x2="360"
          y2="54"
          stroke="#A46B3F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Data Points */}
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
        {/* Label chip */}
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
      {/* Layer blocks */}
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
      {/* Mini accuracy curve on right */}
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
      {/* Bottom footer bar */}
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

export function StackBadgeIcon({ id }: { id: string }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <path d="M12 3c-3 0-4 1.3-4 3v2h4v1H6.5C4.6 9 3 10.4 3 12.5S4.6 16 6.5 16H8v-2c0-1.7 1.3-3 3-3h4c1.1 0 2-.9 2-2V6c0-1.7-1.5-3-5-3Z" />
          <path d="M12 21c3 0 4-1.3 4-3v-2h-4v-1h5.5c1.9 0 3.5-1.4 3.5-3.5S19.4 8 17.5 8H16v2c0 1.7-1.3 3-3 3H9c-1.1 0-2 .9-2 2v3c0 1.7 1.5 3 5 3Z" />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
          <path d="m3 7 9 5 9-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 10h16" />
          <path d="M10 4v16" />
        </svg>
      );
    case "matplotlib":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <path d="M3 3v18h18" />
          <path d="m7 15 4-4 3 3 5-6" />
        </svg>
      );
    case "seaborn":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <circle cx="12" cy="12" r="9" />
          <path d="M7 15c2-5 4-5 5-1s3 4 5-3" />
        </svg>
      );
    case "machine-learning":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5 11 16" />
          <path d="M16 7.5 13 16" />
          <path d="M8.5 6h7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
          <circle cx="5" cy="7" r="2" />
          <circle cx="5" cy="17" r="2" />
          <circle cx="12" cy="5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="19" r="2" />
          <circle cx="19" cy="12" r="2" />
          <path d="M7 7h3M7 17h3M7 7l3 5M7 17l3-5M14 5l3 7M14 12h3M14 19l3-7" />
        </svg>
      );
  }
}
