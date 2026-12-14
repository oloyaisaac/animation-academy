export default function World({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 600 390"
      role="img"
      aria-label="An original little explorer finding a world of animation"
      className={small ? "world small" : "world"}
    >
      <defs>
        <linearGradient id="bg" x2="0" y2="1">
          <stop stopColor="var(--art-sky-start)" />
          <stop offset="1" stopColor="var(--art-sky-end)" />
        </linearGradient>
        <linearGradient id="hill">
          <stop stopColor="var(--art-hill-start)" />
          <stop offset="1" stopColor="var(--art-hill-end)" />
        </linearGradient>
        <linearGradient id="body">
          <stop stopColor="#e4a962" />
          <stop offset="1" stopColor="#bd7738" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodOpacity=".15" />
        </filter>
      </defs>
      <circle cx="350" cy="176" r="171" fill="url(#bg)" />
      <circle cx="418" cy="80" r="32" fill="var(--art-sun)" />
      <path
        d="M160 260Q210 180 275 242Q350 122 435 218Q500 172 546 260L540 313H160Z"
        fill="#829e7f"
      />
      <path
        d="M126 305Q222 233 337 282Q453 200 568 281L554 334Q328 389 126 334Z"
        fill="url(#hill)"
      />
      <path
        d="M240 338Q330 300 400 327Q451 342 485 338"
        fill="none"
        stroke="#d5c29a"
        strokeWidth="27"
      />
      <g fill="#496c58">
        <path d="M471 288L497 140L524 288Z" />
        <path d="M439 292L460 181L484 292Z" />
        <path d="M172 296L195 189L220 296Z" />
      </g>
      <g stroke="#4c5b41" strokeWidth="5">
        <path d="M498 291V189M195 302V227" />
      </g>
      <g transform="translate(270 130)" filter="url(#shadow)">
        <ellipse
          cx="31"
          cy="187"
          rx="72"
          ry="12"
          fill="#385943"
          opacity=".19"
        />
        <path
          d="M1 145L-9 179Q3 190 20 180L27 148M44 147L51 181Q68 188 77 176L66 140"
          fill="#885733"
        />
        <path
          d="M-6 71Q-35 88-39 130Q-33 142-21 133L0 106M66 74Q84 88 99 70L113 79Q93 118 64 111"
          fill="url(#body)"
        />
        <path d="M-7 85Q-18 116-6 151Q26 172 68 148L68 89" fill="#b5783f" />
        <path d="M0 80Q26 99 64 81L59 113Q29 126 1 110Z" fill="#e4b06d" />
        <path d="M-17 32L-26-4L5 6M49 5L76-5L72 33" fill="#c78443" />
        <path
          d="M-12 32Q-12-2 28 0Q78-1 78 39Q77 80 33 85Q-13 77-12 32"
          fill="url(#body)"
        />
        <path
          d="M-3 40Q3 22 20 39Q32 32 42 39Q59 22 70 42L63 62Q29 88 3 62Z"
          fill="#f3dab0"
        />
        <ellipse cx="12" cy="39" rx="5" ry="8" fill="#2f3530" />
        <ellipse cx="52" cy="39" rx="5" ry="8" fill="#2f3530" />
        <ellipse cx="32" cy="54" rx="8" ry="6" fill="#61452f" />
        <path
          d="M27 64Q34 70 41 62"
          fill="none"
          stroke="#754d32"
          strokeWidth="2"
        />
        <path d="M-3 85L64 139" stroke="#5f6d47" strokeWidth="9" />
        <rect x="39" y="118" width="39" height="30" rx="7" fill="#5d704b" />
        <path
          d="M43 121L58 133L74 121"
          fill="none"
          stroke="#91a076"
          strokeWidth="2"
        />
      </g>
      <g transform="translate(386 162) rotate(12)">
        <rect width="73" height="56" rx="5" fill="#f3e5c7" />
        <path d="M9 13h49M9 23h33M9 33h44" stroke="#c7b488" strokeWidth="3" />
        <path d="M-3 0L33-15L74 0" fill="#e6cb9c" />
      </g>
      <g fill="#e8c980">
        <circle cx="220" cy="151" r="4" />
        <circle cx="456" cy="146" r="3" />
        <path d="M249 77l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" />
        <path d="M548 187l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
      </g>
      <g fill="#eee0b5">
        <path d="M170 330q-9-31-19-15q-9 14 19 15M527 315q-7-30-17-14q-8 15 17 14" />
      </g>
    </svg>
  );
}
