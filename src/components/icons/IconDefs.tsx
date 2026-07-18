export const ICON_VIEWBOX: Record<string, string> = {
  almond: "0 0 100 120",
  walnut: "0 0 120 120",
  apricot: "0 0 115 110",
  fig: "0 0 110 122",
  date: "0 0 90 122",
  berry: "0 0 120 110",
  honey: "0 0 120 130",
  saffron: "0 0 125 110",
  chilli: "0 0 100 120",
  powder: "0 0 120 120",
  chinar: "0 0 240 260",
};

export default function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="pencil">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={3} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={4} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="pencilFine">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={19} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.2} xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <g id="fr-almond">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M50 7 C30 18 22 52 33 88 C38 107 62 107 67 88 C78 52 70 18 50 7 Z" />
            <path d="M50 12 C45 42 45 76 51 100" strokeWidth={1.3} />
          </g>
          <g stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.5} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M58 30 l6 8 M60 42 l6 8 M61 54 l6 8 M60 66 l5 8 M57 78 l5 7" />
            <path d="M40 34 l-5 7 M39 48 l-5 7 M41 60 l-5 7" />
          </g>
        </g>

        <g id="fr-walnut">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M60 10 C40 10 22 24 20 48 C18 70 32 96 60 108 C88 96 102 70 100 48 C98 24 80 10 60 10 Z" />
            <path d="M60 12 C57 40 63 70 60 106" strokeWidth={1.4} />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth={1} strokeOpacity={0.6} strokeLinecap="round" filter="url(#pencilFine)">
            <path d="M52 26 C42 30 44 40 53 42 M50 46 C40 50 42 60 51 62 M50 66 C41 70 44 80 52 82 M51 86 C44 88 47 94 54 94" />
            <path d="M68 26 C78 30 76 40 67 42 M70 46 C80 50 78 60 69 62 M70 66 C79 70 76 80 68 82 M69 86 C76 88 73 94 66 94" />
          </g>
        </g>

        <g id="fr-apricot">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M57 22 C34 22 20 40 22 64 C24 88 40 104 58 104 C76 104 92 88 94 64 C96 40 80 22 57 22 Z" />
            <path d="M57 24 C49 44 49 84 57 102" strokeWidth={1.3} />
            <path d="M57 22 C58 14 55 9 60 4" strokeWidth={1.6} />
            <path d="M60 8 C69 3 78 6 75 15 C68 17 61 14 60 8 Z" strokeWidth={1.6} />
          </g>
          <g stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.45} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M34 52 l7 6 M32 64 l7 6 M33 76 l6 6 M38 86 l6 5" />
          </g>
        </g>

        <g id="fr-fig">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M55 20 C40 26 26 44 28 74 C30 100 44 116 55 116 C66 116 80 100 82 74 C84 44 70 26 55 20 Z" />
            <path d="M55 20 C54 12 51 6 57 2" strokeWidth={1.6} />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth={1} strokeOpacity={0.55} strokeLinecap="round" filter="url(#pencilFine)">
            <path d="M55 24 C55 60 55 90 55 112 M43 30 C39 60 41 92 48 110 M67 30 C71 60 69 92 62 110 M35 48 C32 72 35 94 42 108 M75 48 C78 72 75 94 68 108" />
            <path d="M50 113 L60 113" strokeWidth={1.4} strokeOpacity={0.8} />
          </g>
        </g>

        <g id="fr-date">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M45 6 C30 12 26 40 28 70 C30 100 38 118 45 118 C52 118 60 100 62 70 C64 40 60 12 45 6 Z" />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth={1} strokeOpacity={0.55} strokeLinecap="round" filter="url(#pencilFine)">
            <path d="M45 10 C44 50 44 90 45 114 M36 16 C33 50 34 88 40 112 M54 16 C57 50 56 88 50 112 M31 36 C29 62 31 90 37 108 M59 36 C61 62 59 90 53 108" />
          </g>
        </g>

        <g id="fr-berry">
          <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M60 14 C74 18 82 30 78 40" strokeWidth={1.6} />
            <path d="M60 40 C40 40 30 54 34 74 C37 90 52 96 60 90 C68 96 83 90 86 74 C90 54 80 40 60 40 Z" strokeWidth={2.2} />
            <circle cx={46} cy={70} r={15} strokeWidth={2.1} />
            <circle cx={74} cy={70} r={15} strokeWidth={2.1} />
            <circle cx={60} cy={92} r={15} strokeWidth={2.1} />
            <circle cx={60} cy={52} r={13} strokeWidth={2} />
          </g>
          <g stroke="currentColor" strokeWidth={0.7} strokeOpacity={0.45} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M42 66 l6 6 M70 66 l6 6 M56 88 l6 6 M56 48 l5 5" />
          </g>
        </g>

        <g id="fr-honey">
          <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M40 44 L80 44 L80 112 Q80 118 74 118 L46 118 Q40 118 40 112 Z" strokeWidth={2.2} />
            <path d="M44 44 L44 32 Q44 26 50 26 L70 26 Q76 26 76 32 L76 44" strokeWidth={2} />
            <path d="M40 60 L80 60" strokeWidth={1.6} />
            <path d="M52 26 L52 18 Q52 12 60 12 Q68 12 68 18 L68 26" strokeWidth={1.6} />
          </g>
          <g stroke="currentColor" strokeWidth={1} strokeOpacity={0.55} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M48 74 q12 8 24 0 M48 86 q12 8 24 0 M48 98 q12 8 24 0" />
          </g>
        </g>

        <g id="fr-saffron">
          <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M60 102 C48 72 40 46 34 22" />
            <path d="M34 22 C28 15 26 24 31 28 M34 22 C41 20 43 26 38 30" />
            <path d="M62 102 C62 68 62 40 62 15" />
            <path d="M62 15 C56 8 53 17 59 21 M62 15 C69 10 71 19 65 22" />
            <path d="M64 102 C78 72 86 46 92 22" />
            <path d="M92 22 C98 15 100 24 95 28 M92 22 C85 20 83 26 88 30" />
          </g>
        </g>

        <g id="fr-chilli">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M42 16 C46 8 55 8 62 14" />
            <path d="M54 18 C74 24 90 48 84 82 C80 104 60 118 44 108 C33 102 34 90 45 89 C61 87 72 72 69 52 C67 38 59 28 48 23 Z" />
          </g>
          <g stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.45} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M58 40 l7 5 M62 54 l7 5 M63 68 l6 5 M58 82 l6 4" />
          </g>
        </g>

        <g id="fr-powder">
          <g fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M20 74 C20 100 42 114 60 114 C78 114 100 100 100 74 Z" />
            <path d="M28 74 C40 52 52 44 60 44 C68 44 80 52 92 74 Z" />
          </g>
          <g stroke="currentColor" strokeWidth={0.9} strokeOpacity={0.5} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M44 64 l3 4 M56 58 l3 4 M68 64 l3 4 M50 70 l3 4 M62 70 l3 4" />
          </g>
        </g>

        <g id="lf-chinar">
          <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" filter="url(#pencil)">
            <path d="M120 150 L121 252" strokeWidth={2.4} />
            <path
              d="M120 150 Q95 146 80 151 Q54 156 26 122 Q60 120 71 101 Q56 83 61 55 Q86 76 96 61 Q106 44 120 20 Q134 44 145 61 Q155 76 179 55 Q184 83 169 101 Q180 120 214 122 Q186 156 160 151 Q145 146 120 150 Z"
              strokeWidth={2.2}
            />
            <path
              d="M120 150 Q95 146 80 151 Q54 156 26 122 Q60 120 71 101 Q56 83 61 55 Q86 76 96 61 Q106 44 120 20 Q134 44 145 61 Q155 76 179 55 Q184 83 169 101 Q180 120 214 122 Q186 156 160 151 Q145 146 120 150 Z"
              strokeWidth={0.7}
              strokeOpacity={0.5}
              transform="translate(1.4,-1)"
            />
          </g>
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={1.15} strokeOpacity={0.8} filter="url(#pencilFine)">
            <path d="M120 150 L120 26" />
            <path d="M120 150 L66 60 M120 150 L33 118 M120 150 L174 60 M120 150 L207 118" />
            <path d="M120 108 L98 78 M120 108 L142 78 M120 82 L104 60 M120 82 L136 60" />
            <path d="M104 128 L78 108 M100 138 L64 128 M136 128 L162 108 M140 138 L176 128" />
          </g>
          <g stroke="currentColor" strokeWidth={0.7} strokeOpacity={0.4} strokeLinecap="round" fill="none" filter="url(#pencilFine)">
            <path d="M88 92 l10 12 M92 88 l10 12 M96 84 l10 12" />
            <path d="M140 92 l-10 12 M136 88 l-10 12 M132 84 l-10 12" />
            <path d="M60 120 l14 6 M62 126 l14 6 M180 120 l-14 6 M178 126 l-14 6" />
          </g>
        </g>
      </defs>
    </svg>
  );
}
