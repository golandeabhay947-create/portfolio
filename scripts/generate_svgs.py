import os

os.makedirs('public/assets/projects', exist_ok=True)

# 1. TRIO HMS
svg_trio = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="trio-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#081225"/>
      <stop offset="50%" stop-color="#0c1b33"/>
      <stop offset="100%" stop-color="#040a14"/>
    </linearGradient>
    <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00f2fe"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
    <linearGradient id="card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.08)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.02)"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="800" height="450" fill="url(#trio-bg)" rx="16"/>
  
  <!-- Subtle Grid Lines -->
  <g opacity="0.12" stroke="#00f2fe" stroke-width="1">
    <line x1="0" y1="75" x2="800" y2="75"/>
    <line x1="0" y1="150" x2="800" y2="150"/>
    <line x1="0" y1="225" x2="800" y2="225"/>
    <line x1="0" y1="300" x2="800" y2="300"/>
    <line x1="0" y1="375" x2="800" y2="375"/>
    <line x1="160" y1="0" x2="160" y2="450"/>
    <line x1="320" y1="0" x2="320" y2="450"/>
    <line x1="480" y1="0" x2="480" y2="450"/>
    <line x1="640" y1="0" x2="640" y2="450"/>
  </g>

  <!-- Ambient Glow Orbs -->
  <circle cx="680" cy="90" r="130" fill="#00f2fe" opacity="0.14" filter="url(#glow)"/>
  <circle cx="140" cy="360" r="110" fill="#06b6d4" opacity="0.12" filter="url(#glow)"/>

  <!-- Application Window Frame -->
  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(0, 242, 254, 0.25)" stroke-width="1.5"/>
  
  <!-- App Header / Navigation Bar -->
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(11, 17, 30, 0.9)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <!-- Hospital Branding & System Tag -->
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc" letter-spacing="0.5">TRIO HMS</text>
  <rect x="200" y="41" width="130" height="18" rx="9" fill="rgba(0,242,254,0.12)" stroke="rgba(0,242,254,0.3)" stroke-width="1"/>
  <text x="214" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#00f2fe" letter-spacing="0.8">HOSPITAL SYSTEM</text>

  <!-- Live Pulse Dot -->
  <circle cx="670" cy="50" r="4" fill="#10b981" filter="url(#glow)"/>
  <text x="684" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#10b981">OPERATIONAL</text>

  <!-- Left Sidebar Mini Menu -->
  <rect x="54" y="88" width="120" height="314" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.1)"/>
  <rect x="64" y="104" width="100" height="28" rx="6" fill="rgba(0,242,254,0.15)" stroke="rgba(0,242,254,0.3)"/>
  <text x="80" y="122" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#00f2fe">Dashboard</text>
  <text x="80" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Patients</text>
  <text x="80" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Wards &amp; Beds</text>
  <text x="80" y="224" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Staff Roster</text>
  <text x="80" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Pharmacy</text>
  <text x="80" y="292" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Reports</text>

  <!-- Main Content Cards -->
  <!-- Stat Card 1 -->
  <rect x="190" y="88" width="170" height="82" rx="10" fill="url(#card-grad)" stroke="rgba(0,242,254,0.18)"/>
  <text x="206" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#94a3b8" letter-spacing="0.6">ACTIVE BEDS</text>
  <text x="206" y="142" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="bold" fill="#f8fafc">142 <tspan font-size="12" fill="#00f2fe">/ 160</tspan></text>
  <text x="206" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#10b981">88.7% Occupancy Rate</text>

  <!-- Stat Card 2 -->
  <rect x="376" y="88" width="170" height="82" rx="10" fill="url(#card-grad)" stroke="rgba(0,242,254,0.18)"/>
  <text x="392" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#94a3b8" letter-spacing="0.6">SURGERIES TODAY</text>
  <text x="392" y="142" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="bold" fill="#38bdf8">18</text>
  <text x="392" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#38bdf8">4 in progress · 14 scheduled</text>

  <!-- Stat Card 3 -->
  <rect x="562" y="88" width="182" height="82" rx="10" fill="url(#card-grad)" stroke="rgba(0,242,254,0.18)"/>
  <text x="578" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#94a3b8" letter-spacing="0.6">ON-CALL SPECIALISTS</text>
  <text x="578" y="142" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="bold" fill="#f8fafc">26</text>
  <text x="578" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#10b981">Full coverage active</text>

  <!-- Live Vital ECG Telemetry Monitor Graph -->
  <rect x="190" y="186" width="356" height="216" rx="12" fill="url(#card-grad)" stroke="rgba(0,242,254,0.2)"/>
  <text x="210" y="214" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="bold" fill="#f8fafc">Live ICU Patient Telemetry</text>
  <text x="210" y="228" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#94a3b8">Real-time vitals monitoring · Landmark Techedge Engine</text>

  <!-- ECG Waveform Polyline -->
  <polyline fill="none" stroke="#00f2fe" stroke-width="2.5" filter="url(#glow)"
    points="206,310 240,310 252,285 260,335 268,260 278,350 286,295 296,310 340,310 352,285 360,335 368,260 378,350 386,295 396,310 440,310 452,285 460,335 468,260 478,350 486,295 496,310 530,310"/>
  <text x="440" y="380" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#00f2fe">74 BPM · Stable</text>

  <!-- Right Side Patients Activity Table Card -->
  <rect x="562" y="186" width="182" height="216" rx="12" fill="url(#card-grad)" stroke="rgba(0,242,254,0.2)"/>
  <text x="578" y="214" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#f8fafc">Recent Admissions</text>
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="9">
    <rect x="574" y="230" width="158" height="36" rx="6" fill="rgba(255,255,255,0.04)"/>
    <text x="584" y="246" font-weight="bold" fill="#f8fafc">Ward A - Bed 04</text>
    <text x="584" y="258" fill="#10b981">Admitted · Cardiology</text>
    <rect x="574" y="274" width="158" height="36" rx="6" fill="rgba(255,255,255,0.04)"/>
    <text x="584" y="290" font-weight="bold" fill="#f8fafc">Ward C - Bed 12</text>
    <text x="584" y="302" fill="#38bdf8">Observation · Surgery</text>
    <rect x="574" y="318" width="158" height="36" rx="6" fill="rgba(255,255,255,0.04)"/>
    <text x="584" y="334" font-weight="bold" fill="#f8fafc">ICU - Bed 02</text>
    <text x="584" y="346" fill="#f59e0b">Telemetry Monitor</text>
    <rect x="574" y="362" width="158" height="28" rx="6" fill="rgba(0,242,254,0.1)" stroke="rgba(0,242,254,0.25)"/>
    <text x="608" y="380" font-weight="bold" fill="#00f2fe">View all 42 beds</text>
  </g>
</svg>"""

with open('public/assets/projects/trio-hms.svg', 'w', encoding='utf-8') as f:
    f.write(svg_trio)

# 2. JBT TRADER
svg_jbt = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="jbt-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b171c"/>
      <stop offset="50%" stop-color="#10252b"/>
      <stop offset="100%" stop-color="#050e11"/>
    </linearGradient>
    <linearGradient id="teal-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
    <filter id="glow-jbt" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#jbt-bg)" rx="16"/>
  <circle cx="700" cy="110" r="140" fill="#06b6d4" opacity="0.12" filter="url(#glow-jbt)"/>
  
  <!-- Outer Window Frame -->
  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(6, 182, 212, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(8, 20, 26, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">JBT TRADER</text>
  <rect x="230" y="41" width="150" height="18" rx="9" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)"/>
  <text x="244" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#22d3ee">INDUSTRIAL COMMERCE</text>

  <!-- Hero Banner inside app -->
  <rect x="54" y="88" width="692" height="136" rx="12" fill="linear-gradient(135deg, rgba(6,182,212,0.15) 0%, rgba(15,23,42,0.6) 100%)" stroke="rgba(6,182,212,0.2)"/>
  <text x="80" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="bold" fill="#f8fafc">Premium Industrial Lubricants &amp; Greases</text>
  <text x="80" y="152" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#94a3b8">B2B bulk supply chain, automated viscosity matching &amp; procurement engine</text>
  <rect x="80" y="170" width="130" height="32" rx="16" fill="#06b6d4"/>
  <text x="108" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#042f2e">Request Quote</text>
  <rect x="220" y="170" width="130" height="32" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)"/>
  <text x="248" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#f8fafc">Catalog 2026</text>

  <!-- Product Category Cards -->
  <g font-family="Plus Jakarta Sans, sans-serif">
    <!-- Card 1 -->
    <rect x="54" y="240" width="218" height="162" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(6,182,212,0.2)"/>
    <circle cx="90" cy="276" r="18" fill="rgba(6,182,212,0.15)"/>
    <text x="84" y="282" font-size="14" fill="#22d3ee">⚙️</text>
    <text x="120" y="278" font-size="13" font-weight="bold" fill="#f8fafc">Lithium Greases</text>
    <text x="70" y="312" font-size="10" fill="#94a3b8">NLGI Grade 00 to 3 heavy machinery heat-resistant formulations</text>
    <rect x="70" y="356" width="90" height="24" rx="12" fill="rgba(6,182,212,0.1)"/>
    <text x="84" y="372" font-size="9" font-weight="bold" fill="#22d3ee">In Stock · 500L+</text>

    <!-- Card 2 -->
    <rect x="290" y="240" width="218" height="162" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(6,182,212,0.2)"/>
    <circle cx="326" cy="276" r="18" fill="rgba(14,165,233,0.15)"/>
    <text x="320" y="282" font-size="14" fill="#38bdf8">🛢️</text>
    <text x="356" y="278" font-size="13" font-weight="bold" fill="#f8fafc">Hydraulic Fluids</text>
    <text x="306" y="312" font-size="10" fill="#94a3b8">ISO VG 32/46/68 anti-wear hydraulic oil for high-pressure systems</text>
    <rect x="306" y="356" width="90" height="24" rx="12" fill="rgba(14,165,233,0.1)"/>
    <text x="320" y="372" font-size="9" font-weight="bold" fill="#38bdf8">Certified ISO</text>

    <!-- Card 3 -->
    <rect x="526" y="240" width="220" height="162" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(6,182,212,0.2)"/>
    <circle cx="562" cy="276" r="18" fill="rgba(16,185,129,0.15)"/>
    <text x="556" y="282" font-size="14" fill="#34d399">📦</text>
    <text x="592" y="278" font-size="13" font-weight="bold" fill="#f8fafc">Industrial Supply</text>
    <text x="542" y="312" font-size="10" fill="#94a3b8">Direct B2B fleet logistics across Maharashtra industrial corridors</text>
    <rect x="542" y="356" width="100" height="24" rx="12" fill="rgba(16,185,129,0.1)"/>
    <text x="554" y="372" font-size="9" font-weight="bold" fill="#34d399">24h Dispatch</text>
  </g>
</svg>"""

with open('public/assets/projects/jbt-trader.svg', 'w', encoding='utf-8') as f:
    f.write(svg_jbt)

# 3. WANDERLUST
svg_wanderlust = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="wl-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141c2b"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="sunset" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
    <filter id="glow-wl" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#wl-bg)" rx="16"/>
  <circle cx="680" cy="110" r="130" fill="#f97316" opacity="0.12" filter="url(#glow-wl)"/>

  <!-- Window Frame -->
  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="rgba(249, 115, 22, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(11, 17, 30, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">WanderLust</text>
  <rect x="230" y="41" width="130" height="18" rx="9" fill="rgba(249,115,22,0.15)" stroke="rgba(249,115,22,0.3)"/>
  <text x="244" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#fb923c">FULL-STACK MVC</text>

  <!-- Search Filter Bar -->
  <rect x="54" y="88" width="692" height="46" rx="23" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)"/>
  <text x="80" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#94a3b8">🔍  Anywhere in India  |  Any week  |  Add guests</text>
  <circle cx="718" cy="111" r="16" fill="url(#sunset)"/>
  <text x="712" y="115" font-size="11" fill="#fff">→</text>

  <!-- Listing Cards -->
  <!-- Card 1 -->
  <g font-family="Plus Jakarta Sans, sans-serif">
    <rect x="54" y="150" width="218" height="252" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(249,115,22,0.2)"/>
    <!-- Image Box -->
    <rect x="62" y="158" width="202" height="130" rx="8" fill="linear-gradient(135deg, #1e3a8a, #0369a1)"/>
    <text x="120" y="228" font-size="28">🏔️</text>
    <rect x="70" y="166" width="60" height="18" rx="4" fill="rgba(0,0,0,0.6)"/>
    <text x="76" y="179" font-size="9" font-weight="bold" fill="#fff">⭐ 4.96</text>
    <text x="64" y="308" font-size="12" font-weight="bold" fill="#f8fafc">Manali Pine Chalet</text>
    <text x="64" y="324" font-size="10" fill="#94a3b8">Himalayan view · Mountain balcony</text>
    <text x="64" y="342" font-size="10" fill="#94a3b8">Oct 12 - 18 · Hosted by Rohit</text>
    <text x="64" y="380" font-size="13" font-weight="bold" fill="#f8fafc">₹4,200 <tspan font-size="10" font-weight="normal" fill="#94a3b8">/ night</tspan></text>

    <!-- Card 2 -->
    <rect x="290" y="150" width="218" height="252" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(249,115,22,0.2)"/>
    <rect x="298" y="158" width="202" height="130" rx="8" fill="linear-gradient(135deg, #065f46, #0d9488)"/>
    <text x="356" y="228" font-size="28">🌴</text>
    <rect x="306" y="166" width="60" height="18" rx="4" fill="rgba(0,0,0,0.6)"/>
    <text x="312" y="179" font-size="9" font-weight="bold" fill="#fff">⭐ 4.91</text>
    <text x="300" y="308" font-size="12" font-weight="bold" fill="#f8fafc">Goa Beachfront Villa</text>
    <text x="300" y="324" font-size="10" fill="#94a3b8">Private pool · 50m from Arabian Sea</text>
    <text x="300" y="342" font-size="10" fill="#94a3b8">Nov 2 - 8 · Superhost</text>
    <text x="300" y="380" font-size="13" font-weight="bold" fill="#f8fafc">₹8,500 <tspan font-size="10" font-weight="normal" fill="#94a3b8">/ night</tspan></text>

    <!-- Card 3 -->
    <rect x="526" y="150" width="220" height="252" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(249,115,22,0.2)"/>
    <rect x="534" y="158" width="204" height="130" rx="8" fill="linear-gradient(135deg, #831843, #be185d)"/>
    <text x="592" y="228" font-size="28">🏰</text>
    <rect x="542" y="166" width="60" height="18" rx="4" fill="rgba(0,0,0,0.6)"/>
    <text x="548" y="179" font-size="9" font-weight="bold" fill="#fff">⭐ 4.88</text>
    <text x="536" y="308" font-size="12" font-weight="bold" fill="#f8fafc">Udaipur Heritage Palace</text>
    <text x="536" y="324" font-size="10" fill="#94a3b8">Lake Pichola view · Royal Courtyard</text>
    <text x="536" y="342" font-size="10" fill="#94a3b8">Nov 14 - 20 · Breakfast included</text>
    <text x="536" y="380" font-size="13" font-weight="bold" fill="#f8fafc">₹11,200 <tspan font-size="10" font-weight="normal" fill="#94a3b8">/ night</tspan></text>
  </g>
</svg>"""

with open('public/assets/projects/wanderlust.svg', 'w', encoding='utf-8') as f:
    f.write(svg_wanderlust)

# 4. ALZHEIMER'S ML
svg_alzheimers = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="ai-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="50%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#060910"/>
    </linearGradient>
    <filter id="glow-ai" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#ai-bg)" rx="16"/>
  <circle cx="680" cy="110" r="140" fill="#a855f7" opacity="0.14" filter="url(#glow-ai)"/>

  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(168, 85, 247, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(11, 17, 30, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">NEUROSCAN AI</text>
  <rect x="250" y="41" width="160" height="18" rx="9" fill="rgba(168,85,247,0.15)" stroke="rgba(168,85,247,0.3)"/>
  <text x="264" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#c084fc">ALZHEIMER'S ML PIPELINE</text>

  <!-- Left: MRI Brain Visualization -->
  <rect x="54" y="88" width="310" height="314" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(168,85,247,0.2)"/>
  <text x="74" y="118" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="bold" fill="#f8fafc">MRI Brain Scan Segmentation</text>
  <text x="74" y="132" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#94a3b8">Axial slice feature extraction · OASIS dataset</text>
  
  <!-- Stylized Brain Contour -->
  <path d="M 210 160 C 160 160, 130 190, 130 230 C 130 270, 150 310, 190 330 C 200 340, 220 340, 230 330 C 270 310, 290 270, 290 230 C 290 190, 260 160, 210 160 Z"
    fill="rgba(168,85,247,0.12)" stroke="#c084fc" stroke-width="2" filter="url(#glow-ai)"/>
  <path d="M 160 210 C 180 190, 200 230, 220 200 C 240 230, 260 210, 270 230"
    fill="none" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4,4"/>
  <circle cx="210" cy="240" r="28" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="186" y="244" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="bold" fill="#fca5a5">ATROPHY</text>
  <text x="74" y="380" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#10b981">Stage: Very Mild Dementia (CDR: 0.5)</text>

  <!-- Right: ML Architecture & Metrics -->
  <rect x="380" y="88" width="366" height="150" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(168,85,247,0.2)"/>
  <text x="400" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="bold" fill="#f8fafc">Model Classification Accuracy</text>
  <text x="400" y="130" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#94a3b8">Convolutional Neural Network (CNN) + VGG16 Transfer Learning</text>
  
  <text x="400" y="172" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="bold" fill="#c084fc">94.8% <tspan font-size="12" fill="#94a3b8">Validation Accuracy</tspan></text>
  <text x="400" y="200" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#34d399">Precision: 0.93  ·  Recall: 0.95  ·  F1-Score: 0.94</text>
  <rect x="400" y="214" width="320" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
  <rect x="400" y="214" width="304" height="8" rx="4" fill="linear-gradient(90deg, #a855f7, #38bdf8)"/>

  <!-- Confusion Matrix Box -->
  <rect x="380" y="252" width="366" height="150" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(168,85,247,0.2)"/>
  <text x="400" y="278" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#f8fafc">Multi-Class Confusion Matrix (4 Classes)</text>
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#f8fafc">
    <rect x="400" y="294" width="76" height="30" rx="4" fill="rgba(168,85,247,0.4)"/>
    <text x="414" y="313">Non: 98%</text>
    <rect x="482" y="294" width="76" height="30" rx="4" fill="rgba(168,85,247,0.3)"/>
    <text x="496" y="313">V.Mild: 93%</text>
    <rect x="564" y="294" width="76" height="30" rx="4" fill="rgba(168,85,247,0.35)"/>
    <text x="578" y="313">Mild: 95%</text>
    <rect x="646" y="294" width="76" height="30" rx="4" fill="rgba(168,85,247,0.45)"/>
    <text x="656" y="313">Mod: 97%</text>
  </g>
  <text x="400" y="354" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#94a3b8">Trained on 6,400 MRI axial images with Scikit-learn, TensorFlow &amp; OpenCV</text>
  <rect x="400" y="366" width="120" height="22" rx="11" fill="rgba(168,85,247,0.15)"/>
  <text x="418" y="381" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#c084fc">Python · TensorFlow</text>
</svg>"""

with open('public/assets/projects/alzheimers-ml.svg', 'w', encoding='utf-8') as f:
    f.write(svg_alzheimers)

# 5. SMART INDIA HACKATHON
svg_sih = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="sih-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a1420"/>
      <stop offset="50%" stop-color="#132238"/>
      <stop offset="100%" stop-color="#060c14"/>
    </linearGradient>
    <filter id="glow-sih" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#sih-bg)" rx="16"/>
  <circle cx="680" cy="110" r="140" fill="#3b82f6" opacity="0.15" filter="url(#glow-sih)"/>

  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(59, 130, 246, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(11, 17, 30, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">INTERNSHIP PORTAL</text>
  <rect x="270" y="41" width="150" height="18" rx="9" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.3)"/>
  <text x="282" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#60a5fa">SMART INDIA HACKATHON</text>

  <!-- 24-Hour Sprint Badge -->
  <rect x="580" y="39" width="164" height="22" rx="11" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.3)"/>
  <text x="594" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#fbbf24">⏱️ 24-HOUR SPRINT BUILD</text>

  <!-- Left: Candidate Profile & ATS Score -->
  <rect x="54" y="88" width="310" height="314" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(59,130,246,0.2)"/>
  <circle cx="100" cy="134" r="26" fill="rgba(59,130,246,0.2)"/>
  <text x="88" y="142" font-size="20">👨‍💻</text>
  <text x="140" y="130" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">Aman Deshmukh</text>
  <text x="140" y="146" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">B.E. Computer Science · SPPU</text>

  <!-- ATS Gauge Circle -->
  <circle cx="209" cy="230" r="48" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="8"/>
  <circle cx="209" cy="230" r="48" fill="none" stroke="#3b82f6" stroke-width="8" stroke-dasharray="270 30" stroke-linecap="round"/>
  <text x="194" y="234" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="bold" fill="#60a5fa">89<tspan font-size="12">%</tspan></text>
  <text x="180" y="250" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="bold" fill="#94a3b8">ATS MATCH</text>

  <text x="74" y="310" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#f8fafc">Extracted Skills Matching:</text>
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="8">
    <rect x="74" y="322" width="60" height="20" rx="10" fill="rgba(59,130,246,0.15)"/>
    <text x="86" y="335" fill="#60a5fa">React.js</text>
    <rect x="140" y="322" width="64" height="20" rx="10" fill="rgba(59,130,246,0.15)"/>
    <text x="152" y="335" fill="#60a5fa">Node.js</text>
    <rect x="210" y="322" width="64" height="20" rx="10" fill="rgba(59,130,246,0.15)"/>
    <text x="222" y="335" fill="#60a5fa">MongoDB</text>
    <rect x="74" y="348" width="56" height="20" rx="10" fill="rgba(59,130,246,0.15)"/>
    <text x="86" y="361" fill="#60a5fa">REST API</text>
    <rect x="136" y="348" width="60" height="20" rx="10" fill="rgba(59,130,246,0.15)"/>
    <text x="148" y="361" fill="#60a5fa">JWT Auth</text>
  </g>
  <text x="74" y="390" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#10b981">✓ Verified with 100+ simulated candidate records</text>

  <!-- Right: Applications Pipeline -->
  <rect x="380" y="88" width="366" height="314" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(59,130,246,0.2)"/>
  <text x="400" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="bold" fill="#f8fafc">Live Matching Opportunities</text>
  <g font-family="Plus Jakarta Sans, sans-serif">
    <!-- Opportunity 1 -->
    <rect x="400" y="134" width="326" height="74" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(59,130,246,0.15)"/>
    <text x="414" y="156" font-size="11" font-weight="bold" fill="#f8fafc">Full Stack Developer Intern</text>
    <text x="414" y="172" font-size="9" fill="#94a3b8">Cloudscale Pune · Stipend: ₹25,000 / mo</text>
    <rect x="414" y="180" width="80" height="18" rx="9" fill="rgba(16,185,129,0.15)"/>
    <text x="424" y="193" font-size="8" font-weight="bold" fill="#34d399">94% Fit Score</text>
    <rect x="640" y="150" width="70" height="26" rx="13" fill="#3b82f6"/>
    <text x="656" y="167" font-size="9" font-weight="bold" fill="#fff">Apply</text>

    <!-- Opportunity 2 -->
    <rect x="400" y="218" width="326" height="74" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(59,130,246,0.15)"/>
    <text x="414" y="240" font-size="11" font-weight="bold" fill="#f8fafc">Frontend React Intern</text>
    <text x="414" y="256" font-size="9" fill="#94a3b8">Apex Labs Bengaluru · Remote</text>
    <rect x="414" y="264" width="80" height="18" rx="9" fill="rgba(16,185,129,0.15)"/>
    <text x="424" y="277" font-size="8" font-weight="bold" fill="#34d399">91% Fit Score</text>
    <rect x="640" y="234" width="70" height="26" rx="13" fill="#3b82f6"/>
    <text x="656" y="251" font-size="9" font-weight="bold" fill="#fff">Apply</text>

    <!-- Hackathon Banner Box -->
    <rect x="400" y="304" width="326" height="84" rx="8" fill="linear-gradient(135deg, rgba(59,130,246,0.15), rgba(15,23,42,0.8))" stroke="rgba(59,130,246,0.2)"/>
    <text x="414" y="328" font-size="11" font-weight="bold" fill="#f8fafc">Smart India Hackathon Team Finalist</text>
    <text x="414" y="344" font-size="9" fill="#94a3b8">End-to-end MERN architecture built, tested, and deployed within 24h sprint</text>
    <text x="414" y="366" font-size="9" font-weight="bold" fill="#60a5fa">MongoDB · Express · React · Node.js · JWT</text>
  </g>
</svg>"""

with open('public/assets/projects/sih-platform.svg', 'w', encoding='utf-8') as f:
    f.write(svg_sih)

# 6. SPOTIFY CLONE
svg_spotify = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="spot-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b130e"/>
      <stop offset="50%" stop-color="#121f17"/>
      <stop offset="100%" stop-color="#050a07"/>
    </linearGradient>
    <filter id="glow-spot" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#spot-bg)" rx="16"/>
  <circle cx="680" cy="110" r="140" fill="#22c55e" opacity="0.14" filter="url(#glow-spot)"/>

  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="rgba(34, 197, 94, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(9, 14, 11, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">Spotify Web UI</text>
  <rect x="240" y="41" width="130" height="18" rx="9" fill="rgba(34,197,94,0.15)" stroke="rgba(34,197,94,0.3)"/>
  <text x="254" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#4ade80">PIXEL-PERFECT CLONE</text>

  <!-- Left Sidebar -->
  <rect x="54" y="88" width="130" height="236" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)"/>
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="10">
    <text x="74" y="118" font-weight="bold" fill="#f8fafc">🏠  Home</text>
    <text x="74" y="146" fill="#94a3b8">🔍  Search</text>
    <text x="74" y="174" fill="#94a3b8">📚  Your Library</text>
    <line x1="68" y1="194" x2="170" y2="194" stroke="rgba(255,255,255,0.1)"/>
    <text x="74" y="220" fill="#94a3b8">➕  Create Playlist</text>
    <text x="74" y="248" fill="#94a3b8">💜  Liked Songs</text>
    <text x="74" y="276" fill="#94a3b8">🎧  Podcasts</text>
  </g>

  <!-- Main Playlist View -->
  <rect x="200" y="88" width="546" height="236" rx="10" fill="linear-gradient(180deg, rgba(34,197,94,0.15) 0%, rgba(255,255,255,0.02) 100%)" stroke="rgba(34,197,94,0.18)"/>
  <!-- Album Art Cover -->
  <rect x="220" y="104" width="100" height="100" rx="8" fill="linear-gradient(135deg, #059669, #10b981)"/>
  <text x="252" y="162" font-size="34">🎵</text>
  <text x="336" y="126" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#4ade80" letter-spacing="1">PLAYLIST</text>
  <text x="336" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="bold" fill="#f8fafc">Deep Focus &amp; Coding</text>
  <text x="336" y="180" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Curated atmospheric lo-fi &amp; electronic synth beats · 124,500 saves</text>

  <!-- Track Rows -->
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#f8fafc">
    <rect x="220" y="220" width="506" height="28" rx="4" fill="rgba(255,255,255,0.05)"/>
    <text x="232" y="238">▶ 1</text>
    <text x="260" y="238" font-weight="bold">Resonance</text>
    <text x="400" y="238" fill="#94a3b8">HOME</text>
    <text x="560" y="238" fill="#94a3b8">Odyssey</text>
    <text x="686" y="238">3:32</text>

    <rect x="220" y="254" width="506" height="28" rx="4" fill="rgba(255,255,255,0.02)"/>
    <text x="232" y="272" fill="#94a3b8">2</text>
    <text x="260" y="272" font-weight="bold">Midnight City</text>
    <text x="400" y="272" fill="#94a3b8">M83</text>
    <text x="560" y="272" fill="#94a3b8">Hurry Up</text>
    <text x="686" y="272">4:03</text>

    <rect x="220" y="288" width="506" height="28" rx="4" fill="rgba(255,255,255,0.02)"/>
    <text x="232" y="306" fill="#94a3b8">3</text>
    <text x="260" y="306" font-weight="bold">Starboy - Synth Edit</text>
    <text x="400" y="306" fill="#94a3b8">The Weeknd</text>
    <text x="560" y="306" fill="#94a3b8">Starboy</text>
    <text x="686" y="306">3:50</text>
  </g>

  <!-- Bottom Player Bar -->
  <rect x="54" y="336" width="692" height="66" rx="10" fill="rgba(11,17,30,0.95)" stroke="rgba(34,197,94,0.25)"/>
  <!-- Track info -->
  <rect x="68" y="348" width="42" height="42" rx="6" fill="#059669"/>
  <text x="82" y="374" font-size="16">🎵</text>
  <text x="120" y="366" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#f8fafc">Resonance</text>
  <text x="120" y="380" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#94a3b8">HOME · Playing</text>

  <!-- Controls Center -->
  <circle cx="400" cy="360" r="14" fill="#22c55e"/>
  <text x="396" y="364" font-size="12" fill="#052e16">❚❚</text>
  <text x="368" y="364" font-size="12" fill="#94a3b8">⏮</text>
  <text x="428" y="364" font-size="12" fill="#94a3b8">⏭</text>

  <!-- Scrubber -->
  <rect x="280" y="384" width="240" height="4" rx="2" fill="rgba(255,255,255,0.1)"/>
  <rect x="280" y="384" width="140" height="4" rx="2" fill="#22c55e"/>
  <circle cx="420" cy="386" r="4" fill="#fff"/>
  <text x="254" y="388" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="#94a3b8">1:48</text>
  <text x="528" y="388" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="#94a3b8">3:32</text>
</svg>"""

with open('public/assets/projects/spotify-clone.svg', 'w', encoding='utf-8') as f:
    f.write(svg_spotify)

# 7. SIMON SAYS GAME
svg_simon = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="sim-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#111827"/>
      <stop offset="50%" stop-color="#1f2937"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <filter id="glow-sim" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <rect width="800" height="450" fill="url(#sim-bg)" rx="16"/>
  
  <rect x="36" y="28" width="728" height="394" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="rgba(244, 63, 94, 0.3)" stroke-width="1.5"/>
  <rect x="36" y="28" width="728" height="44" rx="14" fill="rgba(11, 17, 30, 0.95)"/>
  <circle cx="62" cy="50" r="5" fill="#ef4444" opacity="0.85"/>
  <circle cx="78" cy="50" r="5" fill="#eab308" opacity="0.85"/>
  <circle cx="94" cy="50" r="5" fill="#22c55e" opacity="0.85"/>
  
  <text x="122" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">Simon Says Game</text>
  <rect x="260" y="41" width="140" height="18" rx="9" fill="rgba(244,63,94,0.15)" stroke="rgba(244,63,94,0.3)"/>
  <text x="274" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="bold" fill="#fb7185">MEMORY ARCADE</text>

  <!-- Left: Game Circular Console -->
  <g transform=\"translate(220, 245)\">
    <!-- Green Quadrant (Top Left) -->
    <path d=\"M -15 -15 L -95 -15 A 110 110 0 0 1 -15 -95 Z\" fill=\"#10b981\" stroke=\"#059669\" stroke-width=\"2\" filter=\"url(#glow-sim)\" opacity=\"0.9\"/>
    <!-- Red Quadrant (Top Right) -->
    <path d=\"M 15 -15 L 15 -95 A 110 110 0 0 1 95 -15 Z\" fill=\"#f43f5e\" stroke=\"#e11d48\" stroke-width=\"2\" filter=\"url(#glow-sim)\" opacity=\"0.9\"/>
    <!-- Yellow Quadrant (Bottom Left) -->
    <path d=\"M -15 15 L -95 15 A 110 110 0 0 0 -15 95 Z\" fill=\"#f59e0b\" stroke=\"#d97706\" stroke-width=\"2\" filter=\"url(#glow-sim)\" opacity=\"0.9\"/>
    <!-- Blue Quadrant (Bottom Right) -->
    <path d=\"M 15 15 L 15 95 A 110 110 0 0 0 95 15 Z\" fill=\"#06b6d4\" stroke=\"#0891b2\" stroke-width=\"2\" filter=\"url(#glow-sim)\" opacity=\"0.9\"/>
    <!-- Center Console Hub -->
    <circle cx=\"0\" cy=\"0\" r=\"36\" fill=\"#0f172a\" stroke=\"#334155\" stroke-width=\"3\"/>
    <text x=\"-22\" y=\"-4\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#f8fafc\">SIMON</text>
    <text x=\"-18\" y=\"12\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"8\" font-weight=\"bold\" fill=\"#00f2fe\">GAME</text>
  </g>

  <!-- Right: Score Panel & Dynamic Gameplay -->
  <rect x="420" y="88" width="326" height="314" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(244,63,94,0.2)"/>
  <text x="444" y="122" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="bold" fill="#f8fafc">Current Challenge</text>
  <text x="444" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">Interactive progressive sequence game</text>

  <rect x="444" y="156" width="278" height="64" rx="8" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.25)"/>
  <text x="460" y="184" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="bold" fill="#fb7185">LEVEL REACHED</text>
  <text x="460" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="bold" fill="#f8fafc">Level 12 <tspan font-size="11" fill="#34d399">· High Score: 18</tspan></text>

  <text x="444" y="248" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#f8fafc">Key Technical Features:</text>
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94a3b8">
    <text x="444" y="272">✓ Dynamic algorithmic sequence generation</text>
    <text x="444" y="294">✓ Progressive audio-visual timing curves</text>
    <text x="444" y="316">✓ Zero-dependency pure JavaScript DOM state</text>
    <text x="444" y="338">✓ Touch &amp; keyboard adaptive controls</text>
  </g>
  <rect x="444" y="356" width="130" height="32" rx="16" fill="linear-gradient(135deg, #f43f5e, #e11d48)"/>
  <text x="472" y="376" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="bold" fill="#fff">Play Live Game</text>
</svg>"""

with open('public/assets/projects/simon-says.svg', 'w', encoding='utf-8') as f:
    f.write(svg_simon)

print('All 7 project SVGs successfully generated!')
