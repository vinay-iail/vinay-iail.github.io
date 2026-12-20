interface SchematicProps {
  kind: 'rag' | 'fraud' | 'lakehouse' | 'insurtech';
}

export function SystemSchematic({ kind }: SchematicProps) {
  if (kind === 'rag') {
    return (
      <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
        {/* Input Query Node */}
        <rect x="20" y="72" width="54" height="36" rx="4" fill="#14201E" />
        <rect x="28" y="84" width="38" height="4" rx="2" fill="#F6F3EC" />
        <rect x="28" y="93" width="24" height="4" rx="2" fill="#E6A23C" />

        {/* Dual Paths: Dense + BM25 */}
        <path
          d="M74 84 C 102 84, 102 46, 130 46"
          fill="none"
          stroke="#1A4D3E"
          strokeWidth="2.5"
          pathLength={1}
          className="svg-draw"
        />
        <path
          d="M74 96 C 102 96, 102 134, 130 134"
          fill="none"
          stroke="#1E3A5F"
          strokeWidth="2.5"
          pathLength={1}
          className="svg-draw"
        />

        {/* Dense Vector Card */}
        <rect x="130" y="26" width="76" height="40" rx="4" fill="#1A4D3E" />
        <circle cx="148" cy="46" r="5" fill="#2DD4A0" />
        <circle cx="168" cy="39" r="4" fill="#F6F3EC" />
        <circle cx="186" cy="52" r="5" fill="#E6A23C" />
        <line x1="148" y1="46" x2="168" y2="39" stroke="#F6F3EC" strokeWidth="1.2" opacity="0.65" />
        <line x1="168" y1="39" x2="186" y2="52" stroke="#F6F3EC" strokeWidth="1.2" opacity="0.65" />

        {/* BM25 Lexical Bars */}
        <rect x="130" y="114" width="76" height="40" rx="4" fill="#1E3A5F" />
        <rect x="142" y="124" width="44" height="5" rx="2" fill="#F6F3EC" />
        <rect x="142" y="133" width="52" height="5" rx="2" fill="#E6A23C" />
        <rect x="142" y="142" width="32" height="5" rx="2" fill="#2DD4A0" />

        {/* Merge to Reranker & Self-RAG Verifier */}
        <path
          d="M206 46 C 232 46, 232 90, 256 90"
          fill="none"
          stroke="#1A4D3E"
          strokeWidth="2.5"
          pathLength={1}
          className="svg-draw"
        />
        <path
          d="M206 134 C 232 134, 232 90, 256 90"
          fill="none"
          stroke="#1E3A5F"
          strokeWidth="2.5"
          pathLength={1}
          className="svg-draw"
        />

        {/* Cross-Encoder + Grounded Gate */}
        <circle cx="288" cy="90" r="32" fill="#E05A3F" />
        <circle cx="288" cy="90" r="22" fill="none" stroke="#F6F3EC" strokeWidth="1.5" strokeDasharray="3 3" />
        <path
          d="M278 90 L285 97 L300 82"
          fill="none"
          stroke="#F6F3EC"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="328" y="82" width="14" height="16" rx="2" fill="#14201E" />
      </svg>
    );
  }

  if (kind === 'fraud') {
    return (
      <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
        {/* Kafka Stream Lanes */}
        <line x1="20" y1="54" x2="340" y2="54" stroke="#14201E" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
        <line x1="20" y1="92" x2="340" y2="92" stroke="#14201E" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
        <line x1="20" y1="130" x2="340" y2="130" stroke="#14201E" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />

        {/* Stream Packets */}
        <rect x="28" y="45" width="22" height="18" rx="3" fill="#1E3A5F" />
        <rect x="64" y="45" width="22" height="18" rx="3" fill="#1A4D3E" />
        <rect x="44" y="83" width="22" height="18" rx="3" fill="#1A4D3E" />
        <rect x="82" y="121" width="22" height="18" rx="3" fill="#1E3A5F" />

        {/* Anomaly Probability Waveform */}
        <path
          d="M 118 118 L 146 114 L 166 122 L 188 106 L 210 116 L 232 34 L 254 114 L 278 108 L 304 118 L 336 112"
          fill="none"
          stroke="#14201E"
          strokeWidth="3"
          strokeLinejoin="round"
          pathLength={1}
          className="svg-draw"
        />

        {/* Threshold Line */}
        <line x1="118" y1="68" x2="340" y2="68" stroke="#E05A3F" strokeWidth="2" strokeDasharray="6 4" />

        {/* Flagged Fraud Spike Highlight */}
        <circle cx="232" cy="34" r="11" fill="#E05A3F" />
        <circle cx="232" cy="34" r="18" fill="none" stroke="#E05A3F" strokeWidth="1.5" opacity="0.55" />
        <rect x="256" y="24" width="76" height="22" rx="3" fill="#14201E" />
        <rect x="266" y="33" width="56" height="4" rx="2" fill="#E6A23C" />
      </svg>
    );
  }

  if (kind === 'lakehouse') {
    return (
      <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
        {/* 4 Heterogeneous Telemetry Sources */}
        <rect x="22" y="26" width="44" height="20" rx="3" fill="#1A4D3E" />
        <rect x="22" y="60" width="44" height="20" rx="3" fill="#1E3A5F" />
        <rect x="22" y="94" width="44" height="20" rx="3" fill="#E6A23C" />
        <rect x="22" y="128" width="44" height="20" rx="3" fill="#E05A3F" />

        {/* Converging Schema Registry Flows */}
        <path d="M66 36 C 102 36, 102 90, 134 90" fill="none" stroke="#1A4D3E" strokeWidth="2" pathLength={1} className="svg-draw" />
        <path d="M66 70 C 102 70, 102 90, 134 90" fill="none" stroke="#1E3A5F" strokeWidth="2" pathLength={1} className="svg-draw" />
        <path d="M66 104 C 102 104, 102 90, 134 90" fill="none" stroke="#C68425" strokeWidth="2" pathLength={1} className="svg-draw" />
        <path d="M66 138 C 102 138, 102 90, 134 90" fill="none" stroke="#E05A3F" strokeWidth="2" pathLength={1} className="svg-draw" />

        {/* Medallion Bronze -> Silver -> Gold Layers */}
        <rect x="134" y="38" width="38" height="104" rx="4" fill="#9A5B36" />
        <rect x="180" y="48" width="38" height="84" rx="4" fill="#475569" />
        <rect x="226" y="58" width="38" height="64" rx="4" fill="#E6A23C" />

        {/* Claude Narrative Output */}
        <line x1="264" y1="90" x2="286" y2="90" stroke="#14201E" strokeWidth="2.5" />
        <rect x="286" y="48" width="54" height="84" rx="5" fill="#14201E" />
        <circle cx="313" cy="70" r="9" fill="#2DD4A0" />
        <rect x="296" y="88" width="34" height="4" rx="2" fill="#F6F3EC" />
        <rect x="296" y="98" width="26" height="4" rx="2" fill="#F6F3EC" opacity="0.7" />
        <rect x="296" y="108" width="30" height="4" rx="2" fill="#E05A3F" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {/* Unstructured Claims Documents */}
      <rect x="26" y="42" width="56" height="74" rx="4" fill="#F6F3EC" stroke="#14201E" strokeWidth="2.2" />
      <rect x="38" y="54" width="56" height="74" rx="4" fill="#F6F3EC" stroke="#14201E" strokeWidth="2.2" />
      <rect x="48" y="68" width="34" height="5" rx="2" fill="#E05A3F" />
      <rect x="48" y="80" width="26" height="4" rx="2" fill="#14201E" opacity="0.6" />
      <rect x="48" y="90" width="36" height="4" rx="2" fill="#14201E" opacity="0.6" />
      <rect x="48" y="100" width="20" height="4" rx="2" fill="#1A4D3E" />

      {/* OCR / NLP Orchestration Bridge */}
      <path d="M96 90 L 146 90" stroke="#14201E" strokeWidth="2.5" strokeDasharray="5 4" pathLength={1} className="svg-draw" />
      <rect x="146" y="54" width="70" height="72" rx="6" fill="#1A4D3E" />
      <circle cx="181" cy="82" r="14" fill="none" stroke="#E6A23C" strokeWidth="3" />
      <rect x="163" y="104" width="36" height="6" rx="3" fill="#2DD4A0" />

      {/* Structured Multi-Tenant Schemas */}
      <path d="M216 74 L 258 56" stroke="#1E3A5F" strokeWidth="2.2" />
      <path d="M216 90 L 258 90" stroke="#1A4D3E" strokeWidth="2.2" />
      <path d="M216 106 L 258 124" stroke="#E05A3F" strokeWidth="2.2" />

      <rect x="258" y="40" width="76" height="24" rx="4" fill="#1E3A5F" />
      <rect x="258" y="78" width="76" height="24" rx="4" fill="#14201E" />
      <rect x="258" y="116" width="76" height="24" rx="4" fill="#E05A3F" />
      <rect x="268" y="50" width="44" height="4" rx="2" fill="#F6F3EC" />
      <rect x="268" y="88" width="52" height="4" rx="2" fill="#2DD4A0" />
      <rect x="268" y="126" width="38" height="4" rx="2" fill="#F6F3EC" />
    </svg>
  );
}

export function FooterBlueprintEmblem() {
  return (
    <div className="bg-plate-cream relative aspect-[16/10] w-full overflow-hidden border border-[#14201E]/85 p-4 shadow-[6px_6px_0px_#14201E]">
      <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden="true">
        {/* Corner Registration Marks */}
        <path d="M12 24 L12 12 L24 12" fill="none" stroke="#14201E" strokeWidth="2" />
        <path d="M376 12 L388 12 L388 24" fill="none" stroke="#14201E" strokeWidth="2" />
        <path d="M12 216 L12 228 L24 228" fill="none" stroke="#14201E" strokeWidth="2" />
        <path d="M376 228 L388 228 L388 216" fill="none" stroke="#14201E" strokeWidth="2" />

        {/* Architectural Concentric Arcs & Nodes */}
        <circle cx="152" cy="120" r="74" fill="#1A4D3E" />
        <circle cx="152" cy="120" r="50" fill="none" stroke="#F6F3EC" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="152" cy="120" r="24" fill="#E05A3F" />

        {/* Connected Systems Pipeline Geometry */}
        <path d="M176 120 L272 64" stroke="#14201E" strokeWidth="2.5" />
        <path d="M176 120 L272 120" stroke="#14201E" strokeWidth="2.5" />
        <path d="M176 120 L272 176" stroke="#14201E" strokeWidth="2.5" />

        <rect x="272" y="46" width="84" height="36" rx="4" fill="#1E3A5F" />
        <rect x="272" y="102" width="84" height="36" rx="4" fill="#14201E" />
        <rect x="272" y="158" width="84" height="36" rx="4" fill="#E6A23C" />

        <rect x="286" y="61" width="54" height="5" rx="2.5" fill="#F6F3EC" />
        <rect x="286" y="117" width="46" height="5" rx="2.5" fill="#2DD4A0" />
        <rect x="286" y="173" width="56" height="5" rx="2.5" fill="#14201E" />

        {/* Accent Calibration Ticks */}
        <circle cx="52" cy="64" r="10" fill="#E6A23C" />
        <circle cx="52" cy="176" r="10" fill="#1E3A5F" />
        <line x1="52" y1="74" x2="52" y2="166" stroke="#14201E" strokeWidth="1.5" strokeDasharray="3 4" />
      </svg>
    </div>
  );
}
