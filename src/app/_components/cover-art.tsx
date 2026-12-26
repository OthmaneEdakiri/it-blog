export type CoverVariant = "hero" | "index" | "cache" | "note" | "architecture";

function HeroCover() {
  return (
    <svg
      viewBox="0 0 432 244"
      className="h-full w-full"
      role="img"
      aria-label="Architectures of data — distributed networks diagram"
    >
      <rect width="432" height="244" fill="#f2efe6" />
      <g stroke="#dfdcd0" strokeWidth="1" fill="none">
        <path d="M0 40H432M0 122H432M0 204H432" />
        <path d="M54 0V244M162 0V244M270 0V244M378 0V244" />
      </g>
      <circle cx="324" cy="122" r="98" fill="#e9e7db" />
      <circle cx="324" cy="122" r="76" fill="none" stroke="#d4cdc3" strokeWidth="1" />
      <circle cx="324" cy="122" r="52" fill="none" stroke="#d4cdc3" strokeWidth="1" />
      <path d="M24 212C90 212 108 150 168 150C228 150 240 84 330 84" stroke="#95002a" strokeWidth="1.5" fill="none" />
      <path d="M24 224C98 224 126 178 188 178C248 178 268 122 352 122" stroke="#004d46" strokeWidth="1" fill="none" strokeDasharray="3 3" />
      <g fill="#95002a">
        <circle cx="168" cy="150" r="4" />
        <circle cx="330" cy="84" r="4" />
      </g>
      <g fill="#004d46">
        <circle cx="188" cy="178" r="3" />
        <circle cx="352" cy="122" r="3" />
      </g>
      <g fill="#271718">
        <rect x="24" y="24" width="6" height="6" />
        <rect x="402" y="214" width="6" height="6" />
      </g>
      <text x="24" y="32" fill="#5b4041" fontSize="8" letterSpacing="2.2" fontFamily="var(--font-geist-mono), monospace">
        ARCHITECTURES OF DATA
      </text>
      <text x="24" y="164" fill="#271718" fontSize="19" fontWeight="700" fontFamily="var(--font-heading), Georgia, serif">
        DISTRIBUTED NETWORKS
      </text>
      <text x="24" y="184" fill="#5b4041" fontSize="7.5" letterSpacing="1.6" fontFamily="var(--font-geist-mono), monospace">
        VOL. 04 / TECHNICAL JOURNAL
      </text>
      <text x="24" y="214" fill="#5b4041" fontSize="7" letterSpacing="1.3" fontFamily="var(--font-geist-mono), monospace">
        INFRASTRUCTURE &amp; CONNECTIVITY
      </text>
      <text x="342" y="214" fill="#5b4041" fontSize="7" letterSpacing="1.3" fontFamily="var(--font-geist-mono), monospace">
        OCTOBER 2023
      </text>
    </svg>
  );
}

function Node({ x, y, w = 84, label, sub, fill = "#ffffff" }: { x: number; y: number; w?: number; label: string; sub?: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={sub ? 30 : 20} rx="3" fill={fill} stroke="#d4cdc3" />
      <text x={x + w / 2} y={sub ? y + 13 : y + 13} textAnchor="middle" fill="#271718" fontSize="6.5" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 24} textAnchor="middle" fill="#5b4041" fontSize="6" fontFamily="var(--font-geist-mono), monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

function IndexCover() {
  return (
    <svg
      viewBox="0 0 540 300"
      className="h-full w-full"
      role="img"
      aria-label="Database index structures: B-Tree and GIN diagrams"
    >
      <rect width="540" height="300" fill="#f2efe6" />
      <g stroke="#e1ddd2" strokeWidth="1" fill="none">
        <path d="M0 60H540M0 150H540M0 240H540" />
        <path d="M135 0V300M270 0V300M405 0V300" />
      </g>
      <text x="30" y="42" fill="#271718" fontSize="11" fontWeight="700" letterSpacing="1.1" fontFamily="var(--font-geist-mono), monospace">
        DATABASE INDEX STRUCTURES: B-Tree &amp; GIN
      </text>
      <text x="30" y="86" fill="#5b4041" fontSize="7" letterSpacing="1.4" fontFamily="var(--font-geist-mono), monospace">
        ROOT NODE
      </text>
      <g stroke="#c9c4b9" strokeWidth="1" fill="none">
        <path d="M105 106V128M210 106V128M270 106V128M345 106V128M420 106V128" />
        <path d="M105 148V176M210 148V176M345 148V176M420 148V176" />
      </g>
      <Node x={63} y={86} w={84} label="[K3,7, K1,5]" fill="#e9e7db" />
      <Node x={63} y={128} w={84} label="Intermediate" sub="Node" />
      <Node x={63} y={176} w={84} label="Leaf Node" sub="(K1-K2)" />
      <Node x={168} y={176} w={84} label="(K4-K6)" />
      <Node x={273} y={176} w={84} label="(K8-K12)" />
      <Node x={378} y={176} w={84} label="(K15-K20)" />
      <text x="72" y="252" fill="#271718" fontSize="12" fontWeight="700" fontFamily="var(--font-heading), Georgia, serif">
        B-TREE
      </text>
      <text x="72" y="268" fill="#5b4041" fontSize="8" letterSpacing="0.8" fontFamily="var(--font-geist-mono), monospace">
        (BALANCED TREE)
      </text>
      <g stroke="#c9c4b9" strokeWidth="1" fill="none">
        <path d="M330 106V128M420 106V128M330 148V176M420 148V176" />
        <path d="M378 192H462" strokeDasharray="2 2" />
      </g>
      <Node x={288} y={86} w={84} label="Posting Tree" sub="(CRIMSON)" />
      <Node x={378} y={86} w={84} label="Inverted List" sub="(CRIMSON)" />
      <Node x={288} y={128} w={84} label="(CRIMSON)" />
      <Node x={378} y={128} w={84} label="(TEAL)" />
      <g fill="#5b4041" fontSize="7" fontFamily="var(--font-geist-mono), monospace">
        <text x="390" y="155">&quot;apple&quot;</text>
        <text x="390" y="168">&quot;banana&quot;</text>
        <text x="390" y="215">&quot;apple&quot;</text>
        <text x="390" y="228">&quot;banana&quot;</text>
      </g>
      <text x="290" y="252" fill="#271718" fontSize="12" fontWeight="700" fontFamily="var(--font-heading), Georgia, serif">
        GIN
      </text>
      <text x="290" y="268" fill="#5b4041" fontSize="8" letterSpacing="0.6" fontFamily="var(--font-geist-mono), monospace">
        (GENERALIZED INVERTED INDEX)
      </text>
    </svg>
  );
}

function Layer({ x, y, w, text }: { x: number; y: number; w: number; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="26" rx="3" fill="#ffffff" stroke="#d4cdc3" />
      <text x={x + w / 2} y={y + 16} textAnchor="middle" fill="#271718" fontSize="7" letterSpacing="1" fontFamily="var(--font-geist-mono), monospace">
        {text}
      </text>
    </g>
  );
}

function CacheCover() {
  return (
    <svg
      viewBox="0 0 540 300"
      className="h-full w-full"
      role="img"
      aria-label="Deterministic cache revalidation flow diagram"
    >
      <rect width="540" height="300" fill="#f2efe6" />
      <g stroke="#e1ddd2" strokeWidth="1" fill="none">
        <path d="M0 50H540M0 100H540M0 150H540M0 200H540M0 250H540" />
        <path d="M180 0V300M270 0V300M360 0V300" />
      </g>
      <text x="24" y="28" fill="#5b4041" fontSize="7" letterSpacing="1.4" fontFamily="var(--font-geist-mono), monospace">
        DESIGNATED SYSTEMS
      </text>
      <text x="24" y="88" fill="#5b4041" fontSize="7" letterSpacing="1.2" fontFamily="var(--font-geist-mono), monospace">
        INVALIDATION
      </text>
      <text x="24" y="100" fill="#5b4041" fontSize="7" letterSpacing="1.2" fontFamily="var(--font-geist-mono), monospace">
        REQUEST
      </text>
      <text x="372" y="88" fill="#5b4041" fontSize="7" letterSpacing="1.2" fontFamily="var(--font-geist-mono), monospace">
        STALE CONTENT
      </text>
      <text x="372" y="100" fill="#5b4041" fontSize="7" letterSpacing="1.2" fontFamily="var(--font-geist-mono), monospace">
        FLUSHED
      </text>
      <path d="M112 94H230" stroke="#95002a" strokeWidth="1.5" fill="none" />
      <path d="M222 90L230 94L222 98" stroke="#95002a" strokeWidth="1.5" fill="none" />
      <path d="M310 94H428" stroke="#95002a" strokeWidth="1.5" fill="none" />
      <path d="M420 90L428 94L420 98" stroke="#95002a" strokeWidth="1.5" fill="none" />
      <Layer x={230} y={42} w={80} text="CLIENT" />
      <Layer x={205} y={92} w={130} text="EDGE CACHE LAYER" />
      <Layer x={205} y={142} w={130} text="APPLICATION LOGIC" />
      <Layer x={230} y={192} w={80} text="DATA LAYERS" />
      <Layer x={230} y={242} w={80} text="ORIGIN SERVER" />
      <path d="M270 68V92M270 118V142M270 168V192M270 218V242" stroke="#004d46" strokeWidth="1" strokeDasharray="3 3" />
      <text x="330" y="212" fill="#5b4041" fontSize="7" letterSpacing="1" fontFamily="var(--font-geist-mono), monospace">
        CACHE INVAL. SIGNAL
      </text>
      <path d="M310 226H270" stroke="#004d46" strokeWidth="1" fill="none" />
      <text x="372" y="254" fill="#5b4041" fontSize="7" letterSpacing="1" fontFamily="var(--font-geist-mono), monospace">
        ORIGIN
      </text>
      <text x="372" y="266" fill="#5b4041" fontSize="7" letterSpacing="1" fontFamily="var(--font-geist-mono), monospace">
        REVALIDATION
      </text>
    </svg>
  );
}

function FramedCover({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 540 300"
      className="h-full w-full"
      role="img"
      aria-label={`${label} cover illustration`}
    >
      <rect width="540" height="300" fill="#fff0f0" />
      <rect x="25" y="25" width="490" height="275" fill="#fff0f0" stroke="#e3bdbf" strokeWidth="1" />
      <g stroke="#edd6d7" strokeWidth="1" fill="none" strokeDasharray="3 4">
        <path d="M25 150H515M270 25V300" />
        <circle cx="270" cy="162" r="76" />
      </g>
      <g stroke="#e3bdbf" strokeWidth="1" fill="none">
        <path d="M60 70H112M428 70H480M60 244H112M428 244H480" />
        <rect x="120" y="96" width="300" height="132" rx="4" />
      </g>
      <text x="270" y="163" textAnchor="middle" fill="#5b4041" fontSize="10" letterSpacing="2.4" fontFamily="var(--font-geist-mono), monospace">
        {label}
      </text>
    </svg>
  );
}

export function CoverArt({ variant }: { variant: CoverVariant }) {
  switch (variant) {
    case "hero":
      return <HeroCover />;
    case "index":
      return <IndexCover />;
    case "cache":
      return <CacheCover />;
    case "note":
      return <FramedCover label="IT Blog • Technical Note" />;
    case "architecture":
      return <FramedCover label="IT Blog • Architecture" />;
  }
}
