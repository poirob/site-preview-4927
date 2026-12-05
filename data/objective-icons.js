/* ==========================================================================
   RESTORE BRITAIN — BROADCAST-QUALITY ANIMATED OBJECTIVE EMBLEMS
   10 precision multi-layered SVG artworks faithful to the official national
   iconography, engineered for smooth 60fps GPU-accelerated hover choreography.
   ========================================================================== */

window.OBJECTIVE_SVGS = {
  /* ------------------------------------------------------------------------
     01. REVERSE MASS IMMIGRATION — Jetliner flying dynamically with contrails
     & parallax cloud layers
     ------------------------------------------------------------------------ */
  deport: `
    <svg class="obj-svg obj-svg--deport" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aircraft in flight">
      <defs>
        <linearGradient id="deportTrail" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
          <stop offset="45%" stop-color="#cf1721" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="deportWind" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <filter id="deportGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="deportFrame"><rect x="0" y="0" width="240" height="180"/></clipPath>
      </defs>

      <g clip-path="url(#deportFrame)">
        <!-- Distant atmospheric cloud wisps (parallax layer 1) -->
        <g class="dep-clouds-back">
          <path d="M210 38 H248 C254 38 258 34 258 29 C258 24 253 21 247 21 C245 15 239 11 232 11 C224 11 218 16 216 23 C211 24 206 28 206 33 C206 36 208 38 210 38 Z" fill="rgba(255,255,255,0.14)"/>
          <path d="M18 148 H74 C80 148 84 144 84 139 C84 134 79 131 73 131 C71 124 64 120 56 120 C47 120 40 126 39 133 C32 133 27 137 27 142 C27 145 22 148 18 148 Z" fill="rgba(255,255,255,0.12)"/>
        </g>

        <!-- High-altitude airflow speed streaks -->
        <g class="dep-streaks" stroke="url(#deportWind)" stroke-width="1.6" stroke-linecap="round">
          <line class="dep-streak s1" x1="185" y1="30" x2="232" y2="17"/>
          <line class="dep-streak s2" x1="26" y1="74" x2="88" y2="57"/>
          <line class="dep-streak s3" x1="150" y1="146" x2="218" y2="127"/>
          <line class="dep-streak s4" x1="48" y1="126" x2="112" y2="108"/>
        </g>

        <!-- Jet contrails streaming behind engines -->
        <g class="dep-contrails" fill="none" stroke-linecap="round">
          <path class="dep-trail t1" d="M120 90 L14 122" stroke="url(#deportTrail)" stroke-width="3.2"/>
          <path class="dep-trail t2" d="M142 108 L36 140" stroke="url(#deportTrail)" stroke-width="3.2"/>
        </g>

        <!-- Official Jetliner Silhouette (climbing left-to-right) -->
        <g class="dep-plane">
          <g transform="translate(120, 92) rotate(-17) translate(-120, -92)">
            <!-- Upper far wing -->
            <path d="M126 83 L76 47 L89 45 L146 79 Z" fill="#e8eef7"/>
            <path d="M97 64 L92 67 L95 69 L101 66 Z M110 73 L105 76 L108 78 L114 75 Z" fill="#dbe4f2"/>
            <!-- Tail horizontal stabilizer -->
            <path d="M62 92 L41 85 L47 81 L70 87 Z" fill="#eef3fa"/>
            <!-- Vertical tail fin -->
            <path d="M60 88 L50 56 L59 54 L80 84 Z" fill="#ffffff"/>
            <!-- Fuselage body -->
            <path d="M56 91 C56 85 72 82 106 82 L168 82 C184 82 195 86 196 92 C197 97 187 101 171 101 L104 101 C78 101 64 98 58 95 L56 91 Z" fill="#ffffff"/>
            <!-- Tail cone fairing -->
            <path d="M64 96 L70 103 L75 102 L72 97 Z" fill="#ffffff"/>
            <!-- Cockpit windshield -->
            <path d="M180 85.5 L189 86.2 C190.5 87.3 190.8 88.2 189.2 88.8 L180.5 88.4 Z" fill="#051e40"/>
            <!-- Cabin windows row -->
            <g fill="#051e40">
              <circle cx="171" cy="88.5" r="1.35"/>
              <circle cx="165.5" cy="88.5" r="1.35"/>
              <circle cx="160" cy="88.5" r="1.35"/>
              <circle cx="154.5" cy="88.5" r="1.35"/>
              <circle cx="149" cy="88.5" r="1.35"/>
              <circle cx="143.5" cy="88.5" r="1.35"/>
              <circle cx="138" cy="88.5" r="1.35"/>
              <circle cx="132.5" cy="88.5" r="1.35"/>
              <circle cx="127" cy="88.5" r="1.35"/>
              <circle cx="121.5" cy="88.5" r="1.35"/>
              <circle cx="116" cy="88.5" r="1.35"/>
              <circle cx="101" cy="88.5" r="1.25"/>
              <circle cx="96" cy="88.5" r="1.25"/>
              <circle cx="91" cy="88.5" r="1.25"/>
              <circle cx="86" cy="88.5" r="1.25"/>
              <circle cx="81" cy="88.5" r="1.25"/>
            </g>
            <!-- Near lower wing -->
            <path d="M112 95 L138 124 L147 122 L141 96 Z" fill="#ffffff"/>
            <!-- Wing flap canoes -->
            <path d="M123 108 L119 112 L123 114 L127 110 Z M131 116 L127 120 L131 122 L135 118 Z" fill="#eef3fa"/>
            <!-- Engine nacelle 1 (upper/mid) -->
            <g class="dep-engine">
              <ellipse cx="134" cy="88" rx="3.4" ry="5.6" fill="#051e40" stroke="#ffffff" stroke-width="1.4"/>
              <path d="M125 83 L134 82.4 L134 93.6 L125 93 Z" fill="#ffffff"/>
              <ellipse cx="134" cy="88" rx="2.6" ry="4.5" fill="#051e40"/>
              <ellipse class="dep-afterburner" cx="123" cy="88" rx="5" ry="2.6" fill="#cf1721" filter="url(#deportGlow)"/>
            </g>
            <!-- Engine nacelle 2 (lower near wing) -->
            <g class="dep-engine">
              <path d="M141 104 L154 103.5 L154 114.5 L141 114 Z" fill="#ffffff"/>
              <ellipse cx="154" cy="109" rx="3.2" ry="5.5" fill="#051e40" stroke="#ffffff" stroke-width="1.4"/>
              <ellipse class="dep-afterburner" cx="139" cy="109" rx="5.5" ry="2.8" fill="#cf1721" filter="url(#deportGlow)"/>
            </g>
          </g>
        </g>

        <!-- Foreground wisp cloud -->
        <g class="dep-clouds-front">
          <path d="M156 164 H222 C228 164 232 160 232 155 C232 150 227 147 221 147 C219 140 212 136 204 136 C195 136 188 141 186 149 C179 149 174 153 174 158 C174 161 162 164 156 164 Z" fill="rgba(255,255,255,0.18)"/>
        </g>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     02. REWARD THE NATION'S GRAFTERS — Bars populating in sequence while the
     trend arrow sweeps dynamically across the top
     ------------------------------------------------------------------------ */
  economy: `
    <svg class="obj-svg obj-svg--economy" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rising economic growth graph">
      <defs>
        <linearGradient id="econBarFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#cf1721" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#cf1721" stop-opacity="0.08"/>
        </linearGradient>
        <filter id="econGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.6" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Subtle broadcast gridlines -->
      <g class="econ-grid" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="3 4">
        <line x1="48" y1="48" x2="192" y2="48"/>
        <line x1="48" y1="78" x2="192" y2="78"/>
        <line x1="48" y1="108" x2="192" y2="108"/>
      </g>

      <!-- 4 Bars (exact official heights: short, tall, medium, tallest) -->
      <g class="econ-bars">
        <!-- Bar 1 -->
        <g class="econ-bar econ-bar-1">
          <rect class="econ-bar-glow" x="61" y="96" width="22" height="44" rx="3.5" fill="url(#econBarFill)"/>
          <path d="M61 140 V100 A4 4 0 0 1 65 96 H79 A4 4 0 0 1 83 100 V140" fill="none" stroke="#ffffff" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
        <!-- Bar 2 -->
        <g class="econ-bar econ-bar-2">
          <rect class="econ-bar-glow" x="93" y="77" width="22" height="63" rx="3.5" fill="url(#econBarFill)"/>
          <path d="M93 140 V81 A4 4 0 0 1 97 77 H111 A4 4 0 0 1 115 81 V140" fill="none" stroke="#ffffff" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
        <!-- Bar 3 -->
        <g class="econ-bar econ-bar-3">
          <rect class="econ-bar-glow" x="125" y="88" width="22" height="52" rx="3.5" fill="url(#econBarFill)"/>
          <path d="M125 140 V92 A4 4 0 0 1 129 88 H143 A4 4 0 0 1 147 92 V140" fill="none" stroke="#ffffff" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
        <!-- Bar 4 -->
        <g class="econ-bar econ-bar-4">
          <rect class="econ-bar-glow" x="157" y="64" width="22" height="76" rx="3.5" fill="url(#econBarFill)"/>
          <path d="M157 140 V68 A4 4 0 0 1 161 64 H175 A4 4 0 0 1 179 68 V140" fill="none" stroke="#ffffff" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
      </g>

      <!-- Baseline -->
      <line x1="52" y1="140" x2="188" y2="140" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>

      <!-- Rising trendline arrow (sweeps across top of bars) -->
      <path class="econ-arrow-shadow" d="M58 82 L104 54 L136 69 L181 36" fill="none" stroke="#cf1721" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#econGlow)"/>
      <path class="econ-arrow-line" d="M58 82 L104 54 L136 69 L181 36" fill="none" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="econ-arrow-head" d="M167 34 L183 35 L180 51" fill="none" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Luminous data nodes at peaks -->
      <circle class="econ-node n1" cx="104" cy="54" r="3.5" fill="#cf1721" stroke="#ffffff" stroke-width="1.6"/>
      <circle class="econ-node n2" cx="136" cy="69" r="3.5" fill="#cf1721" stroke="#ffffff" stroke-width="1.6"/>
      <circle class="econ-node n3" cx="182" cy="35" r="4.5" fill="#ffffff" filter="url(#econGlow)"/>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     03. PUT BRITISH INTERESTS FIRST — Plane orbiting cleanly around the globe
     ------------------------------------------------------------------------ */
  foreign: `
    <svg class="obj-svg obj-svg--foreign" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aircraft orbiting globe">
      <defs>
        <radialGradient id="globeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.28"/>
          <stop offset="68%" stop-color="#1d4ed8" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#051e40" stop-opacity="0"/>
        </radialGradient>
        <filter id="orbitGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="globeClip">
          <circle cx="116" cy="84" r="37"/>
        </clipPath>
      </defs>

      <!-- Atmospheric halo -->
      <circle class="for-aura" cx="116" cy="84" r="56" fill="url(#globeAura)"/>

      <!-- Dashed flight orbit ring around globe -->
      <circle class="for-orbit-ring" cx="116" cy="84" r="54" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="4.5 9"/>
      <circle class="for-orbit-glow" cx="116" cy="84" r="54" fill="none" stroke="#cf1721" stroke-width="2" stroke-linecap="round" stroke-dasharray="32 310" filter="url(#orbitGlow)"/>

      <!-- Official Globe Silhouette & Continents -->
      <g class="for-globe">
        <circle cx="116" cy="84" r="37" fill="#051e40" stroke="#ffffff" stroke-width="4"/>
        <g clip-path="url(#globeClip)" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
          <g class="for-continents">
            <!-- Americas / Europe / Africa stylised contours faithful to official icon -->
            <path d="M84 68 C90 66 95 62 98 55"/>
            <path d="M81 82 C88 85 90 92 88 99 C87 104 92 108 98 109"/>
            <path d="M118 48 C119 56 112 58 110 64 C109 69 116 70 122 68 C128 66 132 72 126 77 C118 82 104 78 102 87 C100 94 108 98 117 98"/>
            <path d="M148 70 C142 71 138 76 141 81 C143 85 138 89 135 92"/>
            <path d="M104 114 C109 110 116 111 122 115"/>
            <!-- Subtle meridian grid that shimmers on hover -->
            <ellipse class="for-meridian" cx="116" cy="84" rx="18" ry="37" stroke="rgba(255,255,255,0.2)" stroke-width="1.4"/>
            <line class="for-meridian" x1="79" y1="84" x2="153" y2="84" stroke="rgba(255,255,255,0.2)" stroke-width="1.4"/>
          </g>
        </g>
      </g>

      <!-- Orbiting Aircraft (orbits smoothly around center 116,84 at radius 54) -->
      <g class="for-plane-orbit">
        <g class="for-plane" transform="translate(154, 122) rotate(-52)">
          <!-- Crisp white outline aircraft matching official icon -->
          <path d="M0 -21 C2.2 -21 3.8 -18 3.8 -13 L3.8 -4 L21 5.5 L21 10.5 L3.8 5 L3.8 14 L10.5 18.5 L10.5 22 L0 19 L-10.5 22 L-10.5 18.5 L-3.8 14 L-3.8 5 L-21 10.5 L-21 5.5 L-3.8 -4 L-3.8 -13 C-3.8 -18 -2.2 -21 0 -21 Z" fill="#051e40" stroke="#ffffff" stroke-width="3.6" stroke-linejoin="round"/>
          <circle class="for-plane-beacon" cx="0" cy="-16" r="2.2" fill="#cf1721"/>
        </g>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     04. REBUILD INDUSTRY, INFRASTRUCTURE & ENERGY — Cog turning smoothly
     under the city skyline while power illuminates the towers
     ------------------------------------------------------------------------ */
  infrastructure: `
    <svg class="obj-svg obj-svg--infrastructure" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="City skyline atop turning gear">
      <defs>
        <clipPath id="cogLowerHalf">
          <rect x="30" y="106" width="180" height="74"/>
        </clipPath>
        <filter id="infraGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Rotating Full 12-Tooth Mechanical Cog (cleanly clipped below ground line!) -->
      <g clip-path="url(#cogLowerHalf)">
        <g class="infra-cog-rotor">
          <!-- Outer precision 12-tooth gear wheel centered at (120, 102) -->
          <g fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
            <path d="
              M 114,48 L 126,48 L 129,57 A 45,45 0 0,1 140,60 L 147,53 L 157,59 L 154,68 A 45,45 0 0,1 162,76 L 171,73 L 177,83 L 169,90 A 45,45 0 0,1 172,101 L 181,104 L 181,116 L 172,119 A 45,45 0 0,1 169,130 L 176,137 L 170,147 L 161,144 A 45,45 0 0,1 153,152 L 156,161 L 146,167 L 139,159 A 45,45 0 0,1 128,162 L 125,171 L 113,171 L 110,162 A 45,45 0 0,1 99,159 L 92,166 L 82,160 L 85,151 A 45,45 0 0,1 77,143 L 68,146 L 62,136 L 70,129 A 45,45 0 0,1 67,118 L 58,115 L 58,103 L 67,100 A 45,45 0 0,1 70,89 L 63,82 L 69,72 L 78,75 A 45,45 0 0,1 86,67 L 83,58 L 93,52 L 100,60 A 45,45 0 0,1 111,57 Z
            " transform="translate(0, -6)"/>
            <circle cx="120" cy="103" r="35" stroke-width="4.2"/>
            <!-- Subtle mechanical spokes visible inside inner hub on hover -->
            <g class="infra-spokes" stroke="rgba(207,23,33,0.72)" stroke-width="2.2">
              <line x1="120" y1="71" x2="120" y2="135"/>
              <line x1="88" y1="103" x2="152" y2="103"/>
              <line x1="97" y1="80" x2="143" y2="126"/>
              <line x1="143" y1="80" x2="97" y2="126"/>
            </g>
            <circle cx="120" cy="103" r="16" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
          </g>
        </g>
      </g>

      <!-- Horizontal Structural Ground Beam -->
      <line x1="56" y1="104" x2="184" y2="104" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round"/>
      <line class="infra-energy-bar" x1="56" y1="104" x2="184" y2="104" stroke="#cf1721" stroke-width="2.4" stroke-linecap="round" filter="url(#infraGlow)"/>

      <!-- Official 5-Building City Skyline -->
      <g class="infra-city" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Far left low block -->
        <path d="M64 104 V64 H82"/>
        <!-- Peaked roof building -->
        <path d="M82 104 V44 L95 33 L108 44 V104"/>
        <!-- Center mid tower -->
        <path d="M108 55 H128"/>
        <!-- Tallest skyscraper -->
        <path d="M128 104 V31 H154 V104"/>
        <!-- Far right block -->
        <path d="M154 67 H174 V104"/>
      </g>

      <!-- Illuminated Building Windows (light up warmly on hover) -->
      <g class="infra-windows">
        <rect class="infra-win w1" x="90" y="49" width="10" height="4.2" rx="1" fill="#ffffff"/>
        <rect class="infra-win w2" x="90" y="59" width="10" height="4.2" rx="1" fill="#ffffff"/>

        <rect class="infra-win w3" x="135" y="41" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
        <rect class="infra-win w4" x="143" y="41" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
        <rect class="infra-win w5" x="135" y="51" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
        <rect class="infra-win w6" x="143" y="51" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
        <rect class="infra-win w7" x="135" y="61" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
        <rect class="infra-win w8" x="143" y="61" width="4.5" height="4.5" rx="0.8" fill="#ffffff"/>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     05. RESTORE SOCIAL & CULTURAL FOUNDATIONS — Veil lifts cleanly off the
     woman and her long flowing hair flicks out gracefully
     ------------------------------------------------------------------------ */
  burqa: `
    <svg class="obj-svg obj-svg--burqa" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unveiling woman with flowing hair">
      <defs>
        <filter id="hairGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Subtle warm golden-crimson liberation glow behind figure on hover -->
      <circle class="burqa-aura" cx="120" cy="86" r="48" fill="rgba(207,23,33,0.18)" filter="url(#hairGlow)"/>

      <!-- LAYER 1: Unveiled Woman + Long Flowing Hair (emerges & flicks out on hover!) -->
      <g class="burqa-revealed">
        <!-- Long flowing hair strands that flick out gracefully to left & right -->
        <g class="burqa-hair-left" fill="none" stroke="#ffffff" stroke-linecap="round">
          <path d="M106 54 C92 60 88 80 76 96 C66 109 56 112 48 107" stroke-width="4.2"/>
          <path d="M104 64 C93 74 90 95 79 112 C71 124 60 128 52 124" stroke-width="3.4"/>
          <path d="M107 76 C99 90 96 108 87 124 C81 134 73 139 66 138" stroke-width="2.6" stroke-opacity="0.85"/>
        </g>
        <g class="burqa-hair-right" fill="none" stroke="#ffffff" stroke-linecap="round">
          <path d="M134 54 C148 60 153 80 166 95 C177 108 188 110 196 103" stroke-width="4.2"/>
          <path d="M136 64 C148 74 152 94 164 110 C173 122 185 125 194 119" stroke-width="3.4"/>
          <path d="M133 76 C142 90 146 108 156 123 C163 133 172 137 180 135" stroke-width="2.6" stroke-opacity="0.85"/>
        </g>

        <!-- Poised head, crown hair wave, neck & shoulders -->
        <path d="M103 63 C103 48 111 40 120 40 C129 40 137 48 137 63" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/>
        <!-- Soft hair parting wave across forehead -->
        <path d="M104 61 C111 58 117 53 122 47 C127 54 132 58 136 61" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Face oval -->
        <path d="M105 63 C105 79 111 89 120 91 C129 89 135 79 135 63" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round"/>
        <!-- Subtle serene facial features -->
        <path d="M111 69 Q114 67 117 69" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M123 69 Q126 67 129 69" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M115 80 Q120 84 125 80" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Neck & shoulders -->
        <path d="M114 90 V101 C102 104 92 114 89 134 H151 C148 114 138 104 126 101 V90" fill="none" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      </g>

      <!-- LAYER 2: Official Burqa / Niqab Veil (idle state; lifts & blows away cleanly on hover) -->
      <g class="burqa-veil-group" fill="#051e40" stroke="#ffffff" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Outer headscarf / cloak matching official burqa.png exactly -->
        <path d="M95 62 C95 41 106 31 120 31 C134 31 145 41 145 62 C145 81 159 95 160 119 L160 140 L80 140 L80 119 C81 95 95 81 95 62 Z"/>
        <!-- Horizontal brow band -->
        <line x1="95" y1="62" x2="145" y2="62"/>
        <!-- Inner shoulder drape curves -->
        <path d="M104 92 C101 112 91 128 80 140" fill="none"/>
        <path d="M136 92 C139 112 149 128 160 140" fill="none"/>
        <!-- Niqab face veil panel -->
        <path d="M104 62 V114 C104 119 108 122 113 122 H127 C132 122 136 119 136 114 V62"/>
        <!-- V-shaped eye-slit fold -->
        <path d="M104 75 L120 81 L136 75" fill="none"/>
      </g>

      <!-- Subtle breeze ribbons accompanying the unveiling -->
      <g class="burqa-breeze" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round">
        <path d="M158 56 C174 52 186 44 198 34"/>
        <path d="M168 74 C182 70 194 64 206 56"/>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     06. MAKE BRITAIN SAFE AGAIN — Scales of justice oscillating dynamically
     with counter-rotated hanging pans until locking into balance
     ------------------------------------------------------------------------ */
  legal: `
    <svg class="obj-svg obj-svg--legal" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balancing scales of justice">
      <defs>
        <filter id="scaleGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Static Central Pillar & Base -->
      <g class="leg-stand">
        <rect x="116.5" y="48" width="7" height="90" rx="2" fill="#ffffff"/>
        <rect x="92" y="135" width="56" height="10" rx="3" fill="#ffffff"/>
      </g>

      <!-- Pivoting Beam Assembly (origin at fulcrum 120, 46) -->
      <g class="leg-beam">
        <!-- Crossbar -->
        <rect x="66" y="42.5" width="108" height="7" rx="3.5" fill="#ffffff"/>

        <!-- Left Hanging Pan Assembly (counter-rotates around 74,46 to stay gravity-vertical!) -->
        <g class="leg-pan-left">
          <line x1="74" y1="48" x2="54" y2="104" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <line x1="74" y1="48" x2="94" y2="104" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <path d="M49 104 H99 C96 116 86 122 74 122 C62 122 52 116 49 104 Z" fill="#ffffff"/>
        </g>

        <!-- Right Hanging Pan Assembly (counter-rotates around 166,46 to stay gravity-vertical!) -->
        <g class="leg-pan-right">
          <line x1="166" y1="48" x2="146" y2="104" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <line x1="166" y1="48" x2="186" y2="104" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <path d="M141 104 H191 C188 116 178 122 166 122 C154 122 144 116 141 104 Z" fill="#ffffff"/>
        </g>
      </g>

      <!-- Fulcrum Crown Ring & Equilibrium Spark -->
      <circle cx="120" cy="45" r="9.5" fill="#ffffff"/>
      <circle class="leg-fulcrum-core" cx="120" cy="45" r="3.8" fill="#051e40"/>
      <circle class="leg-spark" cx="120" cy="45" r="14" fill="none" stroke="#cf1721" stroke-width="2.5" filter="url(#scaleGlow)"/>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     07. RESTORE THE NHS — Live cardiac ECG pulseometer sweeping straight
     through the bold NHS emblem with phosphor glow
     ------------------------------------------------------------------------ */
  nhs: `
    <svg class="obj-svg obj-svg--nhs" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NHS emblem with pulseometer">
      <defs>
        <filter id="ecgGlow" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="3.2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="nhsBoxClip">
          <rect x="30" y="54" width="180" height="72"/>
        </clipPath>
      </defs>

      <!-- Subtle cardiac monitor grid behind badge on hover -->
      <g class="nhs-monitor-grid" stroke="rgba(255,255,255,0.12)" stroke-width="1">
        <line x1="20" y1="90" x2="220" y2="90"/>
        <line x1="60" y1="36" x2="60" y2="144"/>
        <line x1="120" y1="36" x2="120" y2="144"/>
        <line x1="180" y1="36" x2="180" y2="144"/>
      </g>

      <!-- Official Bold White NHS Lozenge Block -->
      <g class="nhs-badge">
        <rect x="30" y="54" width="180" height="72" rx="2" fill="#ffffff"/>
        <!-- Iconic slanted bold NHS lettering -->
        <text x="119" y="110" text-anchor="middle" fill="#051e40" font-family="'Montserrat', 'Arial Black', sans-serif" font-weight="900" font-style="italic" font-size="60" letter-spacing="1.5">NHS</text>
      </g>

      <!-- Live ECG / Pulseometer Waveform running right through the NHS logo -->
      <g class="nhs-ecg-layer">
        <!-- Dim baseline guide across emblem -->
        <path class="nhs-ecg-ghost" d="M12 92 H64 L74 92 L82 81 L90 92 H99 L106 105 L118 51 L130 124 L140 83 L148 92 H164 L173 84 L182 92 H228" fill="none" stroke="rgba(207,23,33,0.22)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Outer crimson CRT glow trace -->
        <path class="nhs-ecg-glow" d="M12 92 H64 L74 92 L82 81 L90 92 H99 L106 105 L118 51 L130 124 L140 83 L148 92 H164 L173 84 L182 92 H228" fill="none" stroke="#cf1721" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#ecgGlow)"/>
        <!-- Razor-sharp bright cardiac pulse core -->
        <path class="nhs-ecg-core" d="M12 92 H64 L74 92 L82 81 L90 92 H99 L106 105 L118 51 L130 124 L140 83 L148 92 H164 L173 84 L182 92 H228" fill="none" stroke="#ff3b47" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- White hot leading spark tip -->
        <path class="nhs-ecg-tip" d="M12 92 H64 L74 92 L82 81 L90 92 H99 L106 105 L118 51 L130 124 L140 83 L148 92 H164 L173 84 L182 92 H228" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#ecgGlow)"/>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     08. RESTORE CIVIL LIBERTIES — Judge's gavel banging decisively onto the
     sound block with shockwave rings and tactile strike impact
     ------------------------------------------------------------------------ */
  'civil-liberties': `
    <svg class="obj-svg obj-svg--gavel" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gavel striking sound block">
      <defs>
        <filter id="gavelGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Expanding Shockwave Impact Arcs (fire on gavel strike!) -->
      <g class="gav-impacts" fill="none" stroke-linecap="round">
        <path class="gav-ring r1" d="M68 118 A38 18 0 0 1 136 118" stroke="#cf1721" stroke-width="3.2" filter="url(#gavelGlow)"/>
        <path class="gav-ring r2" d="M54 114 A54 26 0 0 1 150 114" stroke="#ffffff" stroke-width="2.2"/>
        <!-- Impact burst rays -->
        <line class="gav-spark s1" x1="88" y1="114" x2="76" y2="100" stroke="#ffffff" stroke-width="2.8"/>
        <line class="gav-spark s2" x1="76" y1="120" x2="58" y2="115" stroke="#cf1721" stroke-width="2.6"/>
        <line class="gav-spark s3" x1="122" y1="115" x2="136" y2="104" stroke="#ffffff" stroke-width="2.6"/>
      </g>

      <!-- Official Stepped Sound Block -->
      <g class="gav-block" fill="#ffffff">
        <path d="M72 132 C72 128.5 75 126 78.5 126 H125.5 C129 126 132 128.5 132 132 L134 134 H70 Z"/>
        <path d="M65 139 H139 L142 147 C142.5 149.5 140.5 151.5 138 151.5 H66 C63.5 151.5 61.5 149.5 62 147 Z"/>
      </g>

      <!-- Pivoting Gavel Assembly (pivots around bottom-right handle grip 172, 125) -->
      <g class="gav-hammer">
        <g transform="translate(116, 74) rotate(40)">
          <!-- Handle extending down-right -->
          <rect x="14" y="-5.5" width="68" height="11" rx="5.5" fill="#ffffff"/>
          <!-- Collar joining handle to head -->
          <rect x="6" y="-10.5" width="13" height="21" rx="3" fill="#ffffff"/>
          <!-- Main Gavel Head Barrel -->
          <rect x="-20" y="-25" width="28" height="50" rx="2.5" fill="#ffffff"/>
          <!-- Top Striker Cap (separated by crisp dark seam) -->
          <rect x="-24" y="-38" width="36" height="10" rx="4.5" fill="#ffffff"/>
          <!-- Bottom Striker Cap (separated by crisp dark seam) -->
          <rect x="-24" y="28" width="36" height="10" rx="4.5" fill="#ffffff"/>
        </g>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     09. RESTORE A PRO-BRITISH EDUCATION SYSTEM — Mortarboard thrown high
     into the air with buoyant spin & swinging tassel
     ------------------------------------------------------------------------ */
  education: `
    <svg class="obj-svg obj-svg--education" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mortarboard tossed in celebration">
      <defs>
        <filter id="eduGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Upward celebration motion trails & star glints -->
      <g class="edu-celebration" fill="none" stroke-linecap="round">
        <path class="edu-arc a1" d="M68 144 C64 126 66 108 74 92" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-dasharray="4 6"/>
        <path class="edu-arc a2" d="M172 144 C176 126 174 108 166 92" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-dasharray="4 6"/>
        <!-- Sparkle stars -->
        <path class="edu-star s1" d="M62 56 L64.5 62.5 L71 65 L64.5 67.5 L62 74 L59.5 67.5 L53 65 L59.5 62.5 Z" fill="#ffffff" filter="url(#eduGlow)"/>
        <path class="edu-star s2" d="M178 48 L180 53 L185 55 L180 57 L178 62 L176 57 L171 55 L176 53 Z" fill="#cf1721" filter="url(#eduGlow)"/>
        <path class="edu-star s3" d="M120 26 L121.8 30.2 L126 32 L121.8 33.8 L120 38 L118.2 33.8 L114 32 L118.2 30.2 Z" fill="#ffffff"/>
      </g>

      <!-- Ground shadow beneath cap (shrinks as cap flies up!) -->
      <ellipse class="edu-shadow" cx="120" cy="150" rx="34" ry="5.5" fill="rgba(0,0,0,0.38)"/>

      <!-- Official Mortarboard Cap (launches upward with celebration spin!) -->
      <g class="edu-cap">
        <!-- Curved Skullcap Base -->
        <path d="M88 100 L84 127 C99 139 141 139 156 127 L152 100 Z" fill="#ffffff"/>
        <!-- Diamond Top Board -->
        <polygon points="120,62 184,91 120,120 56,91" fill="#ffffff" stroke="#051e40" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Cord & Tassel Assembly (swings with secondary physics!) -->
        <g class="edu-tassel">
          <!-- Center crown button & cord draped to left rim -->
          <path d="M120 91 L82 101 L82 114" fill="none" stroke="#051e40" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M120 91 L82 101 L82 114" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="120" cy="91" rx="5.5" ry="3.4" fill="#ffffff" stroke="#051e40" stroke-width="2"/>
          <!-- Swinging tassel drop -->
          <g class="edu-tassel-drop">
            <circle cx="82" cy="115" r="4" fill="#ffffff" stroke="#051e40" stroke-width="1.8"/>
            <path d="M79 118 L77 137 C80 139 84 139 87 137 L85 118 Z" fill="#ffffff" stroke="#051e40" stroke-width="1.8" stroke-linejoin="round"/>
          </g>
        </g>
      </g>
    </svg>
  `,

  /* ------------------------------------------------------------------------
     10. SAFEGUARD ELECTION INTEGRITY — Hand smoothly posting marked ballot
     paper right down through the slot into the ballot box
     ------------------------------------------------------------------------ */
  elections: `
    <svg class="obj-svg obj-svg--elections" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Posting ballot paper into ballot box">
      <defs>
        <!-- Clean clip boundary right at the ballot box slot line (y=98) -->
        <clipPath id="ballotSlotClip">
          <rect x="40" y="10" width="160" height="88"/>
        </clipPath>
        <filter id="ballotGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Ballot Box Assembly (subtle tactile confirmation bounce when ballot drops in) -->
      <g class="elec-box" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Box body -->
        <path d="M73 114 V145 A5 5 0 0 0 78 150 H162 A5 5 0 0 0 167 145 V114" fill="#051e40"/>
        <!-- Box lid front lip -->
        <rect x="66" y="102" width="108" height="12" rx="2.5" fill="#051e40"/>
        <!-- Box angled top lid -->
        <path d="M66 102 L75 86 H165 L174 102 Z" fill="#051e40"/>
        <!-- Top ballot slot -->
        <line x1="91" y1="98" x2="149" y2="98" stroke="#ffffff" stroke-width="4.4"/>
        <!-- Crimson verification shimmer along slot -->
        <line class="elec-slot-flash" x1="92" y1="98" x2="148" y2="98" stroke="#cf1721" stroke-width="5" filter="url(#ballotGlow)"/>
      </g>

      <!-- Ballot Paper (clipped at y=98 so it genuinely posts INSIDE the box!) -->
      <g clip-path="url(#ballotSlotClip)">
        <g class="elec-paper">
          <rect x="97" y="45" width="41" height="55" rx="3" fill="#051e40" stroke="#ffffff" stroke-width="4.2"/>
          <!-- Subtle ballot vote lines & crisp red X mark -->
          <line x1="106" y1="59" x2="122" y2="59" stroke="rgba(255,255,255,0.48)" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="106" y1="71" x2="120" y2="71" stroke="rgba(255,255,255,0.48)" stroke-width="2.4" stroke-linecap="round"/>
          <path class="elec-vote-x" d="M125 56 L132 63 M132 56 L125 63" stroke="#cf1721" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Posting Hand & Cuff (lowers ballot smoothly then lifts clear) -->
      <g class="elec-hand" fill="#051e40" stroke="#ffffff" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round">
        <!-- Hand gripping top-right edge of ballot paper -->
        <path d="M167 43 L143 37 C137 36 131 39 124 44 L138 45 C144 45 147 48 147 52 C147 55 144 57 139 58 L131 61 C127 63 126 67 129 70 C132 72 136 72 141 69 L154 63 L167 62 Z"/>
        <!-- Sleeve Cuff -->
        <rect x="167" y="39" width="15" height="27" rx="2.5"/>
      </g>

      <!-- Crisp confirmation checkmark badge that flashes softly on box front -->
      <path class="elec-check" d="M111 132 L118 139 L131 124" fill="none" stroke="#cf1721" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#ballotGlow)"/>
    </svg>
  `
};
