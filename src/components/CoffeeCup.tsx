/**
 * Illustrated ceramic cup used by the hero journey.
 * Every animated part carries a `data-cup` hook so the hero timeline can drive it.
 * Default (un-animated) state = a full, finished cup with latte art and steam.
 *
 * ViewBox is 400 x 500. The coffee surface is centred at (200, 126).
 */
export const CUP_CENTER = { x: 200, y: 126, viewW: 400, viewH: 500, top: -140 };

export default function CoffeeCup() {
  return (
    <svg
      viewBox="0 -140 400 500"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="A ceramic cup of coffee with latte art, steaming"
    >
      <defs>
        <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fbf5ea" />
          <stop offset="0.55" stopColor="#e9dcc7" />
          <stop offset="1" stopColor="#b9a687" />
        </linearGradient>
        <linearGradient id="saucer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3e9d8" />
          <stop offset="1" stopColor="#bfae92" />
        </linearGradient>
        <radialGradient id="cavity" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#a8957b" />
          <stop offset="1" stopColor="#6e5c46" />
        </radialGradient>
        <radialGradient id="coffeeSurface" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#d49a5c" />
          <stop offset="0.55" stopColor="#8a5430" />
          <stop offset="1" stopColor="#3b2010" />
        </radialGradient>
        <linearGradient id="steamFade" gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="0" y2="100">
          <stop offset="0" stopColor="#f2e8da" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f2e8da" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f2e8da" stopOpacity="0.8" />
        </linearGradient>
        <clipPath id="cavityClip">
          <ellipse cx="200" cy="124" rx="106" ry="30" />
        </clipPath>
      </defs>

      {/* shadow + saucer */}
      <ellipse cx="200" cy="318" rx="176" ry="26" fill="#000" opacity="0.35" />
      <ellipse cx="200" cy="302" rx="172" ry="30" fill="url(#saucer)" />
      <ellipse cx="200" cy="296" rx="146" ry="21" fill="#f6eddd" opacity="0.9" />
      <ellipse cx="200" cy="296" rx="96" ry="12" fill="#d6c7ae" opacity="0.65" />

      {/* handle (behind body) */}
      <path
        d="M306 150 C 382 138, 386 242, 292 252"
        fill="none"
        stroke="url(#ceramic)"
        strokeWidth="19"
        strokeLinecap="round"
      />

      {/* body */}
      <path
        d="M82 120 C 82 232, 130 298, 200 298 C 270 298, 318 232, 318 120 Z"
        fill="url(#ceramic)"
      />
      <path
        d="M104 150 C 108 222, 140 272, 176 288"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* rim + cavity */}
      <ellipse cx="200" cy="120" rx="118" ry="36" fill="#fbf5ea" />
      <ellipse cx="200" cy="124" rx="106" ry="30" fill="url(#cavity)" />

      {/* coffee */}
      <g clipPath="url(#cavityClip)">
        <g transform="translate(200 126)">
          <g data-cup="coffee">
            <ellipse cx="0" cy="0" rx="104" ry="27" fill="url(#coffeeSurface)" />
            <g data-cup="art">
              <g transform="scale(1 0.26)">
                <g fill="none" stroke="#f3dfc3" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
                  <path d="M0 64 C -92 6, -64 -70, 0 -30 C 64 -70, 92 6, 0 64 Z" strokeWidth="11" />
                  <path d="M0 40 C -58 4, -40 -42, 0 -18 C 40 -42, 58 4, 0 40 Z" strokeWidth="10" />
                  <path d="M0 20 C -26 4, -18 -18, 0 -8 C 18 -18, 26 4, 0 20 Z" strokeWidth="9" />
                </g>
              </g>
            </g>
          </g>
          {/* pour ripples */}
          <ellipse data-cup="ripple" cx="0" cy="0" rx="60" ry="15" fill="none" stroke="#f3dfc3" strokeOpacity="0.8" strokeWidth="2" opacity="0" />
          <ellipse data-cup="ripple" cx="0" cy="0" rx="60" ry="15" fill="none" stroke="#f3dfc3" strokeOpacity="0.8" strokeWidth="2" opacity="0" />
        </g>
      </g>
      <ellipse cx="200" cy="124" rx="106" ry="30" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />

      {/* steam */}
      <g fill="none" stroke="url(#steamFade)" strokeWidth="5" strokeLinecap="round">
        <g className="steam-idle">
          <path data-cup="steam" pathLength={1} strokeDasharray="1" strokeDashoffset="0"
            d="M152 98 C 128 68, 176 40, 150 8 C 130 -18, 168 -52, 150 -96" />
        </g>
        <g className="steam-idle">
          <path data-cup="steam" pathLength={1} strokeDasharray="1" strokeDashoffset="0"
            d="M202 94 C 180 62, 226 34, 204 0 C 186 -28, 224 -64, 204 -118" />
        </g>
        <g className="steam-idle">
          <path data-cup="steam" pathLength={1} strokeDasharray="1" strokeDashoffset="0"
            d="M252 98 C 232 68, 274 42, 252 10 C 238 -14, 272 -46, 256 -88" />
        </g>
      </g>
    </svg>
  );
}
