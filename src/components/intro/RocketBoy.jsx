import { forwardRef } from 'react';

/* Original SVG character. Gradients and highlights give the soft "3D toy" look. */
const RocketBoy = forwardRef(function RocketBoy(_, nozzleRef) {
  return (
    <svg className="rocket-boy" viewBox="0 0 520 380" role="img" aria-label="A happy boy waving while riding a rocket">
      <defs>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#dfe4ff" /><stop offset="1" stopColor="#7c84c4" />
        </linearGradient>
        <linearGradient id="red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a8a" /><stop offset="1" stopColor="#c2255c" />
        </linearGradient>
        <linearGradient id="violet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b79cff" /><stop offset="1" stopColor="#5b34c9" />
        </linearGradient>
        <radialGradient id="skin" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#f6c49a" /><stop offset=".7" stopColor="#dc9a68" /><stop offset="1" stopColor="#b97448" />
        </radialGradient>
        <radialGradient id="hair" cx=".35" cy=".25" r=".8">
          <stop offset="0" stopColor="#5a3a52" /><stop offset="1" stopColor="#1d1020" />
        </radialGradient>
        <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffdc7d" /><stop offset="1" stopColor="#f08c2e" />
        </linearGradient>
        <radialGradient id="glass" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#d6f6ff" /><stop offset=".55" stopColor="#38bdf8" /><stop offset="1" stopColor="#1e3a8a" />
        </radialGradient>
        <linearGradient id="fire" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fff8d6" /><stop offset=".3" stopColor="#ffc857" />
          <stop offset=".7" stopColor="#ff5d73" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* flames */}
      <g className="flame flame-outer"><path d="M92 270C60 232 34 254 0 270C34 286 60 308 92 270Z" fill="url(#fire)" /></g>
      <g className="flame flame-inner"><path d="M92 270C74 250 58 262 36 270C58 278 74 290 92 270Z" fill="#fff3c4" /></g>

      {/* back fin and nozzle */}
      <path d="M150 232L92 184Q88 220 112 250Z" fill="url(#red)" />
      <path d="M112 240L84 248V292L112 300Z" fill="url(#violet)" />
      <circle ref={nozzleRef} cx="84" cy="270" r="2" fill="#ffc857" />

      {/* far leg */}
      <path d="M262 232Q306 252 296 292" fill="none" stroke="#27306e" strokeWidth="30" strokeLinecap="round" />

      {/* hull */}
      <path d="M108 270C108 228 170 214 270 214C370 214 455 236 500 270C455 304 370 326 270 326C170 326 108 312 108 270Z" fill="url(#hull)" />
      <path d="M426 232C460 242 486 256 500 270C486 284 460 298 426 308Q408 270 426 232Z" fill="url(#red)" />
      <path d="M150 224Q134 270 150 316L176 320Q160 270 176 219Z" fill="url(#violet)" />
      <circle cx="370" cy="270" r="27" fill="url(#glass)" stroke="#ffc857" strokeWidth="8" />
      <ellipse cx="361" cy="260" rx="9" ry="6" fill="#fff" opacity=".8" />
      <path d="M190 228Q280 217 390 232" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7" />
      <path d="M180 300L112 356Q190 362 262 318Z" fill="url(#red)" />

      {/* boy */}
      <g className="boy">
        {/* scarf */}
        <path className="scarf" d="M222 142Q170 126 122 150Q160 152 172 168Q196 148 226 160Z" fill="url(#violet)" />
        {/* body */}
        <path d="M206 224Q200 156 240 140Q284 142 286 200L280 228Q244 244 206 224Z" fill="url(#hoodie)" />
        {/* holding arm */}
        <path d="M262 164Q290 190 318 208" fill="none" stroke="#f3a43b" strokeWidth="24" strokeLinecap="round" />
        <circle cx="322" cy="212" r="13" fill="url(#skin)" />
        {/* near leg and shoe */}
        <path d="M232 222Q292 214 292 272" fill="none" stroke="#3b47a0" strokeWidth="34" strokeLinecap="round" />
        <path d="M276 270Q278 258 296 262Q326 270 326 286Q324 298 300 296Q276 296 276 270Z" fill="url(#red)" />
        <path d="M280 292Q304 298 324 290" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />

        {/* waving arm */}
        <g className="wave-arm">
          <path d="M222 162Q190 144 180 100" fill="none" stroke="#ffbe4d" strokeWidth="24" strokeLinecap="round" />
          <circle cx="178" cy="88" r="15" fill="url(#skin)" />
          <path d="M167 82L158 66M176 75L173 56M186 75L191 58M191 86L204 76" stroke="#dc9a68" strokeWidth="8" strokeLinecap="round" />
        </g>

        {/* head */}
        <circle cx="200" cy="100" r="11" fill="url(#skin)" opacity="0" />
        <circle cx="253" cy="90" r="58" fill="url(#skin)" />
        <circle cx="200" cy="100" r="11" fill="url(#skin)" />
        <path d="M195 90C184 40 232 16 270 28C306 30 324 60 312 82Q298 60 276 56Q270 72 236 70Q242 62 240 56Q224 76 208 76Q204 88 206 98Z" fill="url(#hair)" />
        <path d="M262 30Q276 6 296 14Q280 18 284 34Z" fill="url(#hair)" />
        <g className="eyes">
          <ellipse cx="252" cy="96" rx="9" ry="12" fill="#241326" />
          <ellipse cx="288" cy="96" rx="8" ry="11" fill="#241326" />
          <circle cx="255" cy="91" r="3.6" fill="#fff" /><circle cx="291" cy="91" r="3.2" fill="#fff" />
        </g>
        <path d="M242 77Q252 71 262 76M282 76Q290 72 298 79" fill="none" stroke="#3a2036" strokeWidth="4" strokeLinecap="round" />
        <path d="M250 117Q272 122 294 114Q288 141 271 140Q255 139 250 117Z" fill="#7a1f3d" />
        <path d="M254 119Q272 123 290 117L287 123Q272 128 257 124Z" fill="#fff" />
        <path d="M262 135Q272 127 283 134Q273 142 262 135Z" fill="#ff7b8f" />
        <ellipse cx="233" cy="118" rx="12" ry="7" fill="#ff6f7d" opacity=".4" />
        <ellipse cx="302" cy="113" rx="7" ry="6" fill="#ff6f7d" opacity=".4" />
        <path d="M272 101Q280 110 271 111" fill="none" stroke="#b97448" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
});

export default RocketBoy;
