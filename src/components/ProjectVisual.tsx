interface ProjectVisualProps {
  projectId: 'attendance-tracker' | '2d-graphics-editor';
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'attendance-tracker') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-4">
        <svg
          viewBox="0 0 420 160"
          className="h-full w-full"
          role="img"
          aria-label="RFID, Arduino UNO, and MIT App Inventor attendance system schematic"
        >
          <defs>
            <pattern id="grid-att" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="420" height="160" fill="url(#grid-att)" />

          {/* Connecting lines */}
          <line x1="118" y1="80" x2="162" y2="80" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="258" y1="80" x2="302" y2="80" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Node 1: RFID Card */}
          <rect x="24" y="46" width="94" height="68" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="44" cy="68" r="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
          <path d="M 41 68 C 43 65, 45 65, 47 68" fill="none" stroke="#2563EB" strokeWidth="1.2" />
          <text x="34" y="92" fontSize="10" fontWeight="600" fill="#0F172A" fontFamily="Plus Jakarta Sans, sans-serif">
            RFID Reader
          </text>
          <text x="34" y="105" fontSize="8.5" fill="#64748B" fontFamily="JetBrains Mono, monospace">
            ID Scan Input
          </text>

          {/* Node 2: Arduino UNO */}
          <rect x="162" y="40" width="96" height="80" rx="6" fill="#0F172A" />
          <rect x="172" y="50" width="24" height="14" rx="2" fill="#2563EB" />
          <text x="172" y="84" fontSize="10" fontWeight="600" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">
            Arduino UNO
          </text>
          <text x="172" y="98" fontSize="8.5" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
            Serial Controller
          </text>
          <circle cx="242" cy="57" r="3" fill="#60A5FA" />

          {/* Node 3: MIT App Inventor */}
          <rect x="302" y="46" width="94" height="68" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="312" y="56" width="74" height="10" rx="2" fill="#EFF6FF" />
          <rect x="312" y="72" width="48" height="6" rx="2" fill="#CBD5E1" />
          <text x="312" y="94" fontSize="10" fontWeight="600" fill="#0F172A" fontFamily="Plus Jakarta Sans, sans-serif">
            App Inventor
          </text>
          <text x="312" y="106" fontSize="8.5" fill="#64748B" fontFamily="JetBrains Mono, monospace">
            Attendance Log
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-4">
      <svg
        viewBox="0 0 420 160"
        className="h-full w-full"
        role="img"
        aria-label="2D Graphics Editor coordinate grid and geometric primitives visual"
      >
        <defs>
          <pattern id="grid-gfx" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="420" height="160" fill="url(#grid-gfx)" />

        {/* Editor Window Frame */}
        <rect x="28" y="18" width="364" height="124" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="28" y1="40" x2="392" y2="40" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="86" y1="40" x2="86" y2="142" stroke="#E2E8F0" strokeWidth="1" />

        {/* Toolbar primitives */}
        <rect x="42" y="52" width="30" height="18" rx="3" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1" />
        <circle cx="57" cy="61" r="4" fill="none" stroke="#2563EB" strokeWidth="1.2" />
        <rect x="42" y="78" width="30" height="18" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="51" y="83" width="12" height="8" fill="none" stroke="#475569" strokeWidth="1.2" />
        <rect x="42" y="104" width="30" height="18" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <polygon points="57,108 63,118 51,118" fill="none" stroke="#475569" strokeWidth="1.2" />

        {/* Header title */}
        <text x="42" y="32" fontSize="9" fontWeight="600" fill="#334155" fontFamily="JetBrains Mono, monospace">
          ACP-MiniProject.c — 2D Canvas
        </text>

        {/* Coordinate axes & geometric shapes */}
        <line x1="110" y1="126" x2="365" y2="126" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="110" y1="54" x2="110" y2="126" stroke="#CBD5E1" strokeWidth="1" />

        <rect x="136" y="64" width="64" height="44" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="242" cy="86" r="24" fill="none" stroke="#0F172A" strokeWidth="1.5" />
        <polygon points="318,58 352,112 284,112" fill="#F1F5F9" stroke="#2563EB" strokeWidth="1.5" />

        {/* Anchor vertices */}
        <rect x="133" y="61" width="6" height="6" fill="#2563EB" />
        <rect x="197" y="105" width="6" height="6" fill="#2563EB" />
        <text x="315" y="136" fontSize="8" fill="#64748B" fontFamily="JetBrains Mono, monospace">
          (x, y) : C99
        </text>
      </svg>
    </div>
  );
}
