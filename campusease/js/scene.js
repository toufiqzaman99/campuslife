/* ============================================================
 * CampusEase — cinematic collegiate SVG scenes
 * ------------------------------------------------------------
 * Oxford / Cambridge atmosphere: dusk navy sky, gothic stone
 * architecture with glowing arched windows, fog bands, a
 * lantern by the cobbled path, distant spires and stars.
 * Motion: slow kenburns, drifting fog, pulsing lantern light,
 * parallax layers (.scene-far / .scene-mid / .scene-fg).
 * ============================================================ */
const EDU_SCENE = `
<svg viewBox="0 0 520 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Collegiate university campus at dusk">
  <defs>
    <linearGradient id="ce-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0F1B29"/>
      <stop offset="0.55" stop-color="#1B2E44"/>
      <stop offset="0.85" stop-color="#2E4156"/>
      <stop offset="1" stop-color="#5A4A3A"/>
    </linearGradient>
    <linearGradient id="ce-glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F0C684"/>
      <stop offset="1" stop-color="#C08B4A"/>
    </linearGradient>
    <linearGradient id="ce-stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C4B69A"/>
      <stop offset="1" stop-color="#9E9074"/>
    </linearGradient>
    <linearGradient id="ce-stone2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#B4A689"/>
      <stop offset="1" stop-color="#8E8067"/>
    </linearGradient>
    <radialGradient id="ce-lantern" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#F5CE93" stop-opacity="0.95"/>
      <stop offset="0.4" stop-color="#E9B96B" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#E9B96B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ce-moon" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#F4E7CE" stop-opacity="0.9"/>
      <stop offset="0.35" stop-color="#E9D5AE" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#E9D5AE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ce-fog" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#C9D5E0" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#C9D5E0" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#C9D5E0" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g class="kenburns">
    <!-- sky -->
    <rect width="520" height="380" fill="url(#ce-sky)"/>

    <!-- stars -->
    <g fill="#E8E2D4">
      <circle cx="52" cy="34" r="1.3" opacity="0.8"/>
      <circle cx="120" cy="58" r="1" opacity="0.6"/>
      <circle cx="198" cy="24" r="1.2" opacity="0.75"/>
      <circle cx="282" cy="44" r="1" opacity="0.55"/>
      <circle cx="356" cy="22" r="1.3" opacity="0.8"/>
      <circle cx="472" cy="40" r="1" opacity="0.6"/>
      <circle cx="72" cy="86" r="1" opacity="0.5"/>
      <circle cx="330" cy="76" r="1" opacity="0.5"/>
    </g>

    <!-- moon -->
    <circle cx="438" cy="66" r="46" fill="url(#ce-moon)"/>
    <circle cx="438" cy="66" r="15" fill="#E9D5AE" opacity="0.92"/>

    <!-- light rays -->
    <g fill="#E9D5AE" opacity="0.05">
      <polygon points="20,0 150,0 60,380 0,380"/>
      <polygon points="150,0 240,0 160,380 90,380"/>
    </g>

    <!-- ============ far layer: distant spires ============ -->
    <g class="scene-far" fill="#22384F" opacity="0.85">
      <rect x="30" y="150" width="10" height="110"/>
      <polygon points="27,150 35,118 43,150"/>
      <rect x="70" y="162" width="9" height="98"/>
      <polygon points="67,162 74.5,132 82,162"/>
      <path d="M96 170 h60 l6 90 h-72 Z"/>
      <polygon points="118,170 126,144 134,170"/>
      <circle cx="126" cy="136" r="8"/>
      <rect x="330" y="158" width="10" height="102"/>
      <polygon points="327,158 335,126 343,158"/>
      <rect x="352" y="166" width="8" height="94"/>
      <polygon points="349,166 356,140 363,166"/>
      <path d="M372 174 h44 l4 86 h-52 Z"/>
    </g>

    <!-- ============ mid layer: main collegiate buildings ============ -->
    <g class="scene-mid">
      <!-- left wing -->
      <rect x="44" y="196" width="104" height="104" fill="url(#ce-stone2)" stroke="#6E6250" stroke-width="2"/>
      <rect x="38" y="188" width="116" height="12" rx="2" fill="#1C2B3E"/>
      <g stroke="#1C2B3E" stroke-width="2">
        <line x1="38" y1="198" x2="154" y2="198"/>
        <line x1="38" y1="214" x2="154" y2="214"/>
      </g>
      <g>
        <path d="M60 238 v26 q10 -8 20 0 v-26 Z" fill="url(#ce-glow)"/>
        <path d="M96 238 v26 q10 -8 20 0 v-26 Z" fill="url(#ce-glow)" opacity="0.9"/>
        <path d="M60 252 q10 -8 20 0 M96 252 q10 -8 20 0" stroke="#7A5B2E" stroke-width="1.6" fill="none"/>
      </g>

      <!-- central hall with tower -->
      <rect x="158" y="168" width="212" height="132" fill="url(#ce-stone)" stroke="#6E6250" stroke-width="2"/>
      <rect x="150" y="158" width="228" height="14" rx="2" fill="#1C2B3E"/>
      <rect x="150" y="168" width="228" height="8" fill="#22384F"/>
      <!-- gothic windows -->
      <g>
        <path d="M176 214 v40 q11 -9 22 0 v-40 Z" fill="url(#ce-glow)"/>
        <path d="M216 214 v40 q11 -9 22 0 v-40 Z" fill="url(#ce-glow)"/>
        <path d="M286 214 v40 q11 -9 22 0 v-40 Z" fill="url(#ce-glow)" opacity="0.9"/>
        <path d="M326 214 v40 q11 -9 22 0 v-40 Z" fill="url(#ce-glow)" opacity="0.85"/>
        <path d="M176 232 q11 -9 22 0 M216 232 q11 -9 22 0 M286 232 q11 -9 22 0 M326 232 q11 -9 22 0"
              stroke="#7A5B2E" stroke-width="1.6" fill="none"/>
      </g>
      <!-- arched door -->
      <path d="M252 300 v-36 q12 -12 24 0 v36 Z" fill="#22384F"/>
      <!-- tower -->
      <rect x="238" y="96" width="26" height="64" fill="url(#ce-stone)" stroke="#6E6250" stroke-width="2"/>
      <path d="M232 96 v-14 q11 -10 22 0 v14 Z" fill="#1C2B3E"/>
      <rect x="232" y="76" width="38" height="14" fill="#1C2B3E"/>
      <path d="M248 76 q3 -8 6 0 l-2 12 h-8 Z" fill="#1C2B3E"/>
      <circle cx="251" cy="112" r="8" fill="#22384F"/>
      <circle cx="251" cy="112" r="5.5" fill="#E9D5AE" opacity="0.85"/>
      <g class="flag">
        <path d="M251 60 L268 66 L251 72 Z" fill="#A98F5F"/>
      </g>
      <!-- battlements -->
      <g fill="#1C2B3E">
        <rect x="150" y="152" width="12" height="10"/>
        <rect x="174" y="152" width="12" height="10"/>
        <rect x="198" y="152" width="12" height="10"/>
        <rect x="222" y="152" width="12" height="10"/>
        <rect x="262" y="152" width="12" height="10"/>
        <rect x="286" y="152" width="12" height="10"/>
        <rect x="310" y="152" width="12" height="10"/>
        <rect x="334" y="152" width="12" height="10"/>
        <rect x="358" y="152" width="12" height="10"/>
      </g>

      <!-- right wing -->
      <rect x="380" y="206" width="110" height="94" fill="url(#ce-stone2)" stroke="#6E6250" stroke-width="2"/>
      <rect x="374" y="198" width="122" height="12" rx="2" fill="#1C2B3E"/>
      <path d="M400 244 v26 q9 -8 18 0 v-26 Z" fill="url(#ce-glow)" opacity="0.85"/>
      <path d="M436 244 v26 q9 -8 18 0 v-26 Z" fill="url(#ce-glow)" opacity="0.8"/>
      <rect x="412" y="258" width="30" height="42" fill="#22384F" opacity="0.9"/>

      <!-- trees -->
      <g>
        <rect x="24" y="252" width="6" height="30" fill="#3A3126"/>
        <ellipse cx="27" cy="244" rx="20" ry="24" fill="#22384F"/>
        <rect x="506" y="248" width="6" height="34" fill="#3A3126"/>
        <ellipse cx="509" cy="240" rx="21" ry="25" fill="#1B2E44"/>
      </g>
    </g>

    <!-- ============ foreground: archway, path, lantern ============ -->
    <g class="scene-fg">
      <!-- cobbled path -->
      <path d="M226 300 L266 380 L180 380 Z" fill="#2A3544"/>
      <path d="M212 322 L236 380 M240 316 L250 380" stroke="#3A4759" stroke-width="2"/>
      <!-- lantern pole -->
      <rect x="212" y="212" width="5" height="96" fill="#0D1622"/>
      <rect x="206" y="208" width="17" height="8" rx="2" fill="#0D1622"/>
      <g class="lantern">
        <circle cx="214.5" cy="206" r="34" fill="url(#ce-lantern)"/>
        <path d="M207 204 h15 l-2.5 14 h-10 Z" fill="#F0C684" stroke="#7A5B2E" stroke-width="1.6"/>
        <rect x="204" y="200" width="21" height="4" rx="2" fill="#0D1622"/>
      </g>
      <!-- bush silhouettes -->
      <ellipse cx="150" cy="306" rx="34" ry="14" fill="#182636"/>
      <ellipse cx="330" cy="308" rx="30" ry="12" fill="#182636"/>
      <ellipse cx="96" cy="302" rx="24" ry="10" fill="#182636"/>
    </g>

    <!-- fog bands -->
    <ellipse class="fog-band" cx="260" cy="312" rx="300" ry="22" fill="url(#ce-fog)"/>
    <ellipse class="fog-band f2" cx="220" cy="180" rx="260" ry="14" fill="url(#ce-fog)"/>

    <!-- birds -->
    <g stroke="#9FB3C8" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8">
      <path class="drift" d="M300 84 q5 -6 10 0 q5 -6 10 0"/>
      <path class="drift" style="animation-delay:-6s" d="M336 100 q4 -5 8 0 q4 -5 8 0"/>
    </g>
  </g>
</svg>`;

/* Smaller dusk scene for the auth side panel */
const EDU_SCENE_SMALL = `
<svg viewBox="0 0 300 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Education illustration at dusk">
  <g class="kenburns">
    <circle cx="228" cy="52" r="42" fill="url(#ce-moon)"/>
    <circle cx="228" cy="52" r="13" fill="#E9D5AE" opacity="0.9"/>
    <g fill="#E8E2D4">
      <circle cx="40" cy="34" r="1.2" opacity="0.8"/>
      <circle cx="96" cy="20" r="1" opacity="0.6"/>
      <circle cx="160" cy="38" r="1.2" opacity="0.7"/>
      <circle cx="126" cy="66" r="1" opacity="0.5"/>
    </g>

    <g class="bob">
      <path d="M86 104 L138 130 L86 156 L34 130 Z" fill="#B7A98D"/>
      <path d="M86 104 L138 130 L138 146 L86 120 Z" fill="#8E8067"/>
      <path d="M138 130 L138 152" stroke="#E9D5AE" stroke-width="2.6"/>
      <circle cx="138" cy="158" r="5.5" fill="#E9D5AE"/>
    </g>

    <g class="float-slow">
      <path d="M210 172 q-18 -9 -34 0 q-18 -9 -34 0 v20 q16 -9 34 0 q18 -9 34 0 Z"
            fill="#24374F" stroke="#E9D5AE" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M176 172 v20" stroke="#E9D5AE" stroke-width="1.6"/>
    </g>

    <g class="float-slower">
      <circle cx="150" cy="222" r="17" fill="#22384F" stroke="#E9D5AE" stroke-width="1.6"/>
      <ellipse cx="150" cy="222" rx="7" ry="17" fill="none" stroke="#E9D5AE" stroke-width="1.2"/>
      <path d="M135 222 h30" stroke="#E9D5AE" stroke-width="1.2"/>
    </g>

    <ellipse class="fog-band" cx="150" cy="240" rx="190" ry="16" fill="url(#ce-fog)"/>

    <g fill="#E9D5AE">
      <circle class="particle" cx="64" cy="150" r="2.2" style="animation-delay:0s"/>
      <circle class="particle" cx="236" cy="118" r="2.2" style="animation-delay:1s"/>
      <circle class="particle" cx="112" cy="206" r="1.8" style="animation-delay:1.9s"/>
      <circle class="particle" cx="196" cy="234" r="2.2" style="animation-delay:0.6s"/>
    </g>
  </g>
</svg>`;
