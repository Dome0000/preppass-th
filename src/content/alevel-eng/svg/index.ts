/**
 * Original inline SVGs for A-Level 82 English (Visual Reading).
 * Every SVG uses explicit viewBox coordinates, generous spacing to prevent label overlap,
 * English-only visual labels, and zero scripts/foreignObject/event handlers.
 */

// 1. Mock 1 Visual 1: Bar Chart — University Library Study Space Usage by Time Slot (Weekday vs Weekend)
export const MOCK1_VISUAL_LIBRARY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320" width="560" height="320">
  <rect width="560" height="320" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="280" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0F172A">Northgate University Library: Average Hourly Visitors</text>
  <text x="280" y="46" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">Spring Semester Survey (Number of Students per Time Slot)</text>
  <!-- Legend -->
  <rect x="180" y="58" width="12" height="12" rx="2" fill="#0284C7"/>
  <text x="198" y="68" font-family="sans-serif" font-size="11" fill="#334155">Weekdays (Mon–Fri)</text>
  <rect x="325" y="58" width="12" height="12" rx="2" fill="#F59E0B"/>
  <text x="343" y="68" font-family="sans-serif" font-size="11" fill="#334155">Weekends (Sat–Sun)</text>
  <!-- Horizontal Gridlines (Y: 0 to 300, y=260 is 0, y=80 is 300 => 0.6 px per unit) -->
  <line x1="65" y1="260" x2="530" y2="260" stroke="#94A3B8" stroke-width="1.2"/>
  <line x1="65" y1="200" x2="530" y2="200" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="65" y1="140" x2="530" y2="140" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="65" y1="80" x2="530" y2="80" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Y-Axis Labels -->
  <text x="55" y="264" text-anchor="end" font-family="sans-serif" font-size="11" fill="#475569">0</text>
  <text x="55" y="204" text-anchor="end" font-family="sans-serif" font-size="11" fill="#475569">100</text>
  <text x="55" y="144" text-anchor="end" font-family="sans-serif" font-size="11" fill="#475569">200</text>
  <text x="55" y="84" text-anchor="end" font-family="sans-serif" font-size="11" fill="#475569">300</text>
  <!-- Group 1: 8 AM - 11 AM (Weekday 120 => h=72, y=188; Weekend 50 => h=30, y=230) -->
  <rect x="85" y="188" width="34" height="72" rx="3" fill="#0284C7"/>
  <text x="102" y="182" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">120</text>
  <rect x="123" y="230" width="34" height="30" rx="3" fill="#F59E0B"/>
  <text x="140" y="224" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#B45309">50</text>
  <text x="121" y="280" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">8–11 AM</text>
  <!-- Group 2: 11 AM - 2 PM (Weekday 240 => h=144, y=116; Weekend 140 => h=84, y=176) -->
  <rect x="200" y="116" width="34" height="144" rx="3" fill="#0284C7"/>
  <text x="217" y="110" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">240</text>
  <rect x="238" y="176" width="34" height="84" rx="3" fill="#F59E0B"/>
  <text x="255" y="170" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#B45309">140</text>
  <text x="236" y="280" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">11 AM–2 PM</text>
  <!-- Group 3: 2 PM - 5 PM (Weekday 280 => h=168, y=92; Weekend 210 => h=126, y=134) -->
  <rect x="315" y="92" width="34" height="168" rx="3" fill="#0284C7"/>
  <text x="332" y="86" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">280</text>
  <rect x="353" y="134" width="34" height="126" rx="3" fill="#F59E0B"/>
  <text x="370" y="128" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#B45309">210</text>
  <text x="351" y="280" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2–5 PM</text>
  <!-- Group 4: 5 PM - 8 PM (Weekday 160 => h=96, y=164; Weekend 90 => h=54, y=206) -->
  <rect x="430" y="164" width="34" height="96" rx="3" fill="#0284C7"/>
  <text x="447" y="158" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">160</text>
  <rect x="468" y="206" width="34" height="54" rx="3" fill="#F59E0B"/>
  <text x="485" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#B45309">90</text>
  <text x="466" y="280" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">5–8 PM</text>
  <text x="280" y="305" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Note: Library closes at 8:00 PM on Saturdays and Sundays, and at 10:00 PM on weekdays.</text>
</svg>`;

// 2. Mock 1 Visual 2: Comparison Table — Regional Rail Pass Options
export const MOCK1_VISUAL_RAILPASS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 285" width="580" height="285">
  <rect width="580" height="285" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="290" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0F172A">Coastal Rail Network — Tourist Pass Comparison</text>
  <!-- Header Row -->
  <rect x="20" y="44" width="540" height="32" rx="4" fill="#0F172A"/>
  <text x="34" y="64" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Pass Tier</text>
  <text x="155" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Validity</text>
  <text x="235" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Price (USD)</text>
  <text x="335" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Express Trains</text>
  <text x="475" y="64" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Seat Reservations</text>
  <!-- Row 1 -->
  <rect x="20" y="76" width="540" height="40" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="100" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">Day Hopper</text>
  <text x="155" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">1 day</text>
  <text x="235" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$24</text>
  <text x="335" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#B91C1C">Not included</text>
  <text x="475" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Not available</text>
  <!-- Row 2 -->
  <rect x="20" y="116" width="540" height="40" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="140" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">Weekend Flex</text>
  <text x="155" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">3 consec. days</text>
  <text x="235" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$58</text>
  <text x="335" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included</text>
  <text x="475" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2 free ($5 each after)</text>
  <!-- Row 3 -->
  <rect x="20" y="156" width="540" height="40" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="180" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">Explorer 5</text>
  <text x="155" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Any 5 in 14 days</text>
  <text x="235" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$95</text>
  <text x="335" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included</text>
  <text x="475" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">5 free ($5 each after)</text>
  <!-- Row 4 -->
  <rect x="20" y="196" width="540" height="40" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="220" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">Grand Coastal</text>
  <text x="155" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">7 consec. days</text>
  <text x="235" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$120</text>
  <text x="335" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included + Ferry</text>
  <text x="475" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Unlimited free</text>
  <!-- Footnote -->
  <text x="24" y="258" font-family="sans-serif" font-size="10" fill="#475569">* Students aged 12–25 with valid ID receive 15% off all tiers except Day Hopper.</text>
  <text x="24" y="274" font-family="sans-serif" font-size="10" fill="#475569">* All passes include unlimited local commuter trains and city buses within Zone A.</text>
</svg>`;

// 3. Practice Figure-MCQ 1 (kept compatible with seed ID alevel-eng-p-vis-003): Commute Mode Bar Chart
export const PRACTICE_VIS_COMMUTE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 200" width="380" height="200">
  <rect width="380" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="190" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Riverside District Commute Mode (%)</text>
  <line x1="35" y1="158" x2="350" y2="158" stroke="#94A3B8" stroke-width="1"/>
  <rect x="52" y="68" width="54" height="90" rx="4" fill="#0284C7"/>
  <text x="79" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">45%</text>
  <text x="79" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Rail</text>
  <rect x="130" y="108" width="54" height="50" rx="4" fill="#0EA5E9"/>
  <text x="157" y="101" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">25%</text>
  <text x="157" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Bus</text>
  <rect x="208" y="122" width="54" height="36" rx="4" fill="#38BDF8"/>
  <text x="235" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">18%</text>
  <text x="235" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Car</text>
  <rect x="286" y="134" width="54" height="24" rx="4" fill="#7DD3FC"/>
  <text x="313" y="127" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">12%</text>
  <text x="313" y="177" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Bike</text>
</svg>`;

// 4. Practice Figure-MCQ 2: Line Chart — Monthly Solar Output (kWh)
export const PRACTICE_VIS_SOLAR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 250" width="460" height="250">
  <rect width="460" height="250" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="230" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">School Rooftop Solar Output (Jan–Jun, kWh)</text>
  <!-- Gridlines: y=200 is 0, y=50 is 600 => 0.25 px per kWh -->
  <line x1="60" y1="200" x2="430" y2="200" stroke="#94A3B8" stroke-width="1.2"/>
  <line x1="60" y1="150" x2="430" y2="150" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="60" y1="100" x2="430" y2="100" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="60" y1="50" x2="430" y2="50" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <text x="52" y="204" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">0</text>
  <text x="52" y="154" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">200</text>
  <text x="52" y="104" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">400</text>
  <text x="52" y="54" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">600</text>
  <!-- Points: Jan 320 (y=120), Feb 380 (y=105), Mar 460 (y=85), Apr 540 (y=65), May 480 (y=80), Jun 360 (y=110) -->
  <polyline fill="none" stroke="#0284C7" stroke-width="2.5" points="90,120 155,105 220,85 285,65 350,80 415,110"/>
  <circle cx="90" cy="120" r="4" fill="#0284C7"/>
  <text x="90" y="111" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">320</text>
  <circle cx="155" cy="105" r="4" fill="#0284C7"/>
  <text x="155" y="96" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">380</text>
  <circle cx="220" cy="85" r="4" fill="#0284C7"/>
  <text x="220" y="76" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">460</text>
  <circle cx="285" cy="65" r="4" fill="#0284C7"/>
  <text x="285" y="56" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">540</text>
  <circle cx="350" cy="80" r="4" fill="#0284C7"/>
  <text x="350" y="71" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">480</text>
  <circle cx="415" cy="110" r="4" fill="#0284C7"/>
  <text x="415" y="101" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">360</text>
  <!-- X-Axis Months -->
  <text x="90" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Jan</text>
  <text x="155" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Feb</text>
  <text x="220" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Mar</text>
  <text x="285" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Apr</text>
  <text x="350" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">May</text>
  <text x="415" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Jun</text>
  <text x="230" y="240" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Cloudy monsoon weather began in mid-May.</text>
</svg>`;

// 5. Practice Figure-MCQ 3: Horizontal Bar Chart — Teen Reading Format Preferences
export const PRACTICE_VIS_READING_FORMAT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 220" width="460" height="220">
  <rect width="460" height="220" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="230" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Preferred Book Format Among High Schoolers (n = 400)</text>
  <!-- Scale: x=140 is 0%, 1% = 5px (50% = 250px => x=390) -->
  <text x="130" y="72" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">Printed Books</text>
  <rect x="140" y="56" width="210" height="24" rx="4" fill="#0284C7"/>
  <text x="358" y="72" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">42%</text>
  <text x="130" y="110" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">E-Books (Tablet)</text>
  <rect x="140" y="94" width="155" height="24" rx="4" fill="#0EA5E9"/>
  <text x="303" y="110" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">31%</text>
  <text x="130" y="148" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">Audiobooks</text>
  <rect x="140" y="132" width="90" height="24" rx="4" fill="#38BDF8"/>
  <text x="238" y="148" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">18%</text>
  <text x="130" y="186" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">Web Comics / Serials</text>
  <rect x="140" y="170" width="45" height="24" rx="4" fill="#7DD3FC"/>
  <text x="193" y="186" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">9%</text>
</svg>`;

// 6. Practice Figure-MCQ 4: Stacked Percentage Bar — Municipal Water Usage
export const PRACTICE_VIS_WATER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 215" width="480" height="215">
  <rect width="480" height="215" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="240" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Household Indoor Water Use Breakdown (%)</text>
  <!-- Horizontal stacked bar total width = 400 (x=40 to x=440, 1% = 4px) -->
  <!-- Showers 28% (112), Toilets 24% (96), Laundry 20% (80), Faucets 16% (64), Leaks 12% (48) -->
  <rect x="40" y="55" width="112" height="44" fill="#0369A1"/>
  <text x="96" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">28%</text>
  <rect x="152" y="55" width="96" height="44" fill="#0284C7"/>
  <text x="200" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">24%</text>
  <rect x="248" y="55" width="80" height="44" fill="#0EA5E9"/>
  <text x="288" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">20%</text>
  <rect x="328" y="55" width="64" height="44" fill="#38BDF8"/>
  <text x="360" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0F172A">16%</text>
  <rect x="392" y="55" width="48" height="44" fill="#F59E0B"/>
  <text x="416" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">12%</text>
  <!-- Legend Row 1 -->
  <rect x="45" y="122" width="12" height="12" rx="2" fill="#0369A1"/>
  <text x="63" y="132" font-family="sans-serif" font-size="11" fill="#334155">Showers &amp; Baths (28%)</text>
  <rect x="205" y="122" width="12" height="12" rx="2" fill="#0284C7"/>
  <text x="223" y="132" font-family="sans-serif" font-size="11" fill="#334155">Toilets (24%)</text>
  <rect x="335" y="122" width="12" height="12" rx="2" fill="#0EA5E9"/>
  <text x="353" y="132" font-family="sans-serif" font-size="11" fill="#334155">Laundry (20%)</text>
  <!-- Legend Row 2 -->
  <rect x="45" y="150" width="12" height="12" rx="2" fill="#38BDF8"/>
  <text x="63" y="160" font-family="sans-serif" font-size="11" fill="#334155">Faucets &amp; Dishwashing (16%)</text>
  <rect x="245" y="150" width="12" height="12" rx="2" fill="#F59E0B"/>
  <text x="263" y="160" font-family="sans-serif" font-size="11" fill="#334155">Unrepaired Leaks (12%)</text>
  <text x="240" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Source: Greenvalley Municipal Water Audit (Average daily use: 250 L per household)</text>
</svg>`;

// 7. Practice Figure-MCQ 5: Schedule Table — Weekend Community Workshops
export const PRACTICE_VIS_WORKSHOP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 230" width="520" height="230">
  <rect width="520" height="230" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="260" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Civic Arts Center — Saturday Workshop Schedule</text>
  <rect x="20" y="42" width="480" height="28" rx="4" fill="#0F172A"/>
  <text x="34" y="60" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Workshop</text>
  <text x="195" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Time</text>
  <text x="295" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Fee</text>
  <text x="370" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Max Seats</text>
  <text x="452" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Materials</text>
  <rect x="20" y="70" width="480" height="34" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="91" font-family="sans-serif" font-size="11" fill="#0F172A">Ceramic Mugs</text>
  <text x="195" y="91" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">09:30–11:30</text>
  <text x="295" y="91" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$25</text>
  <text x="370" y="91" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">12</text>
  <text x="452" y="91" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included</text>
  <rect x="20" y="104" width="480" height="34" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="125" font-family="sans-serif" font-size="11" fill="#0F172A">Urban Sketching</text>
  <text x="195" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">13:00–15:00</text>
  <text x="295" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$15</text>
  <text x="370" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">20</text>
  <text x="452" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#B45309">Bring pad</text>
  <rect x="20" y="138" width="480" height="34" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="159" font-family="sans-serif" font-size="11" fill="#0F172A">Podcast Basics</text>
  <text x="195" y="159" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">14:00–16:30</text>
  <text x="295" y="159" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Free</text>
  <text x="370" y="159" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">16</text>
  <text x="452" y="159" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included</text>
  <rect x="20" y="172" width="480" height="34" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="193" font-family="sans-serif" font-size="11" fill="#0F172A">Natural Dyeing</text>
  <text x="195" y="193" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">16:00–18:00</text>
  <text x="295" y="193" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">$20</text>
  <text x="370" y="193" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">10</text>
  <text x="452" y="193" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">Included</text>
</svg>`;

// 8. Practice Figure-MCQ 6: Dual-Line Chart — EV vs Petrol Sales Index
export const PRACTICE_VIS_EV_TREND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 265" width="480" height="265">
  <rect width="480" height="265" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="240" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Metro City New Vehicle Registrations (Thousands)</text>
  <rect x="130" y="38" width="12" height="10" rx="2" fill="#0284C7"/>
  <text x="148" y="47" font-family="sans-serif" font-size="11" fill="#334155">Electric Vehicles</text>
  <rect x="265" y="38" width="12" height="10" rx="2" fill="#64748B"/>
  <text x="283" y="47" font-family="sans-serif" font-size="11" fill="#334155">Petrol Cars</text>
  <!-- Grid: y=210 is 0, y=70 is 70 => 2 px per thousand -->
  <line x1="60" y1="210" x2="440" y2="210" stroke="#94A3B8" stroke-width="1.2"/>
  <line x1="60" y1="170" x2="440" y2="170" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="60" y1="130" x2="440" y2="130" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="60" y1="90" x2="440" y2="90" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <text x="52" y="214" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">0</text>
  <text x="52" y="174" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">20</text>
  <text x="52" y="134" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">40</text>
  <text x="52" y="94" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">60</text>
  <!-- Petrol: 2021=62 (y=86), 2022=56 (y=98), 2023=48 (y=114), 2024=38 (y=134), 2025=30 (y=150) -->
  <polyline fill="none" stroke="#64748B" stroke-width="2.5" stroke-dasharray="6,3" points="90,86 170,98 250,114 330,134 410,150"/>
  <circle cx="90" cy="86" r="4" fill="#64748B"/>
  <text x="90" y="78" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">62</text>
  <circle cx="170" cy="98" r="4" fill="#64748B"/>
  <text x="170" y="90" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">56</text>
  <circle cx="250" cy="114" r="4" fill="#64748B"/>
  <text x="250" y="106" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">48</text>
  <circle cx="330" cy="134" r="4" fill="#64748B"/>
  <text x="330" y="126" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">38</text>
  <circle cx="410" cy="150" r="4" fill="#64748B"/>
  <text x="410" y="166" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">30</text>
  <!-- EV: 2021=8 (y=194), 2022=15 (y=180), 2023=26 (y=158), 2024=38 (y=134), 2025=52 (y=106) -->
  <polyline fill="none" stroke="#0284C7" stroke-width="2.5" points="90,194 170,180 250,158 330,134 410,106"/>
  <circle cx="90" cy="194" r="4" fill="#0284C7"/>
  <text x="90" y="186" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">8</text>
  <circle cx="170" cy="180" r="4" fill="#0284C7"/>
  <text x="170" y="172" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">15</text>
  <circle cx="250" cy="158" r="4" fill="#0284C7"/>
  <text x="250" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">26</text>
  <circle cx="330" cy="134" r="4" fill="#0284C7"/>
  <text x="330" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">38</text>
  <circle cx="410" cy="106" r="4" fill="#0284C7"/>
  <text x="410" y="98" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">52</text>
  <!-- Years -->
  <text x="90" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2021</text>
  <text x="170" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2022</text>
  <text x="250" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2023</text>
  <text x="330" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2024</text>
  <text x="410" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2025</text>
  <text x="240" y="252" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Note: Both categories tied at 38,000 registrations in 2024.</text>
</svg>`;

// 9. Practice Passage-Group Visual 1: Bar Chart — Campus Cafeteria Food Waste Reduction
export const PRACTICE_VIS_WASTE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 275" width="520" height="275">
  <rect width="520" height="275" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="260" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Campus Cafeteria Weekly Food Waste (kg): Before vs After Trayless Policy</text>
  <rect x="145" y="40" width="12" height="10" rx="2" fill="#94A3B8"/>
  <text x="163" y="49" font-family="sans-serif" font-size="11" fill="#334155">Before Policy</text>
  <rect x="275" y="40" width="12" height="10" rx="2" fill="#0284C7"/>
  <text x="293" y="49" font-family="sans-serif" font-size="11" fill="#334155">After Policy</text>
  <!-- Grid: y=225 is 0, y=75 is 150 kg => 1 px per kg -->
  <line x1="55" y1="225" x2="490" y2="225" stroke="#94A3B8" stroke-width="1.2"/>
  <line x1="55" y1="175" x2="490" y2="175" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="55" y1="125" x2="490" y2="125" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="55" y1="75" x2="490" y2="75" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <text x="47" y="229" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">0</text>
  <text x="47" y="179" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">50</text>
  <text x="47" y="129" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">100</text>
  <text x="47" y="79" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">150</text>
  <!-- Rice & Grains: 140 vs 85 -->
  <rect x="75" y="85" width="32" height="140" rx="3" fill="#94A3B8"/>
  <text x="91" y="79" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">140</text>
  <rect x="111" y="140" width="32" height="85" rx="3" fill="#0284C7"/>
  <text x="127" y="134" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">85</text>
  <text x="109" y="244" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Rice &amp; Grains</text>
  <!-- Vegetables: 90 vs 60 -->
  <rect x="190" y="135" width="32" height="90" rx="3" fill="#94A3B8"/>
  <text x="206" y="129" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">90</text>
  <rect x="226" y="165" width="32" height="60" rx="3" fill="#0284C7"/>
  <text x="242" y="159" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">60</text>
  <text x="224" y="244" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Vegetables</text>
  <!-- Meat & Fish: 70 vs 55 -->
  <rect x="305" y="155" width="32" height="70" rx="3" fill="#94A3B8"/>
  <text x="321" y="149" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">70</text>
  <rect x="341" y="170" width="32" height="55" rx="3" fill="#0284C7"/>
  <text x="357" y="164" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">55</text>
  <text x="339" y="244" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Meat &amp; Fish</text>
  <!-- Desserts: 60 vs 20 -->
  <rect x="415" y="165" width="32" height="60" rx="3" fill="#94A3B8"/>
  <text x="431" y="159" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">60</text>
  <rect x="451" y="205" width="32" height="20" rx="3" fill="#0284C7"/>
  <text x="467" y="199" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">20</text>
  <text x="449" y="244" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Desserts</text>
  <text x="260" y="264" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Total weekly waste dropped from 360 kg to 220 kg across 1,500 daily diners.</text>
</svg>`;

// 10. Practice Passage-Group Visual 2: Table — Sleep Duration & Study Habits Survey
export const PRACTICE_VIS_SLEEP_TABLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 245" width="540" height="245">
  <rect width="540" height="245" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="270" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Grade 12 Sleep Duration vs. Academic Focus Survey (n = 600)</text>
  <rect x="20" y="42" width="500" height="30" rx="4" fill="#0F172A"/>
  <text x="34" y="61" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Avg. Nightly Sleep</text>
  <text x="195" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Share of Students</text>
  <text x="325" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Late Screen Use*</text>
  <text x="455" y="61" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF">Alert in Class</text>
  <rect x="20" y="72" width="500" height="36" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="94" font-family="sans-serif" font-size="11" fill="#0F172A">Under 6 hours</text>
  <text x="195" y="94" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">22%</text>
  <text x="325" y="94" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#B91C1C">84%</text>
  <text x="455" y="94" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#B91C1C">31%</text>
  <rect x="20" y="108" width="500" height="36" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="130" font-family="sans-serif" font-size="11" fill="#0F172A">6 to 6.9 hours</text>
  <text x="195" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">38%</text>
  <text x="325" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#B45309">65%</text>
  <text x="455" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">54%</text>
  <rect x="20" y="144" width="500" height="36" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="34" y="166" font-family="sans-serif" font-size="11" fill="#0F172A">7 to 7.9 hours</text>
  <text x="195" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">28%</text>
  <text x="325" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#0369A1">39%</text>
  <text x="455" y="166" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">79%</text>
  <rect x="20" y="180" width="500" height="36" fill="#F1F5F9" stroke="#E2E8F0"/>
  <text x="34" y="202" font-family="sans-serif" font-size="11" fill="#0F172A">8+ hours</text>
  <text x="195" y="202" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">12%</text>
  <text x="325" y="202" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">21%</text>
  <text x="455" y="202" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">88%</text>
  <text x="24" y="233" font-family="sans-serif" font-size="10" fill="#64748B">*Late Screen Use = using a phone or tablet within 30 minutes of bedtime on school nights.</text>
</svg>`;

// 11. Practice Passage-Group Visual 3: Chart — Youth Volunteer Hours by Sector
export const PRACTICE_VIS_VOLUNTEER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 260" width="500" height="260">
  <rect width="500" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="250" y="26" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Youth Volunteer Hours Contributed in Harbor City (2024 vs 2025)</text>
  <rect x="160" y="38" width="12" height="10" rx="2" fill="#7DD3FC"/>
  <text x="178" y="47" font-family="sans-serif" font-size="11" fill="#334155">2024 (Hours)</text>
  <rect x="280" y="38" width="12" height="10" rx="2" fill="#0369A1"/>
  <text x="298" y="47" font-family="sans-serif" font-size="11" fill="#334155">2025 (Hours)</text>
  <!-- Grid: y=210 is 0, y=70 is 1400 => 0.1 px per hour -->
  <line x1="60" y1="210" x2="470" y2="210" stroke="#94A3B8" stroke-width="1.2"/>
  <line x1="60" y1="160" x2="470" y2="160" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <line x1="60" y1="110" x2="470" y2="110" stroke="#E2E8F0" stroke-dasharray="4,3"/>
  <text x="52" y="214" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">0</text>
  <text x="52" y="164" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">500</text>
  <text x="52" y="114" text-anchor="end" font-family="sans-serif" font-size="10" fill="#475569">1,000</text>
  <!-- Environment: 800 (y=130) vs 1200 (y=90) -->
  <rect x="80" y="130" width="30" height="80" rx="3" fill="#7DD3FC"/>
  <text x="95" y="124" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#0369A1">800</text>
  <rect x="114" y="90" width="30" height="120" rx="3" fill="#0369A1"/>
  <text x="129" y="84" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">1,200</text>
  <text x="112" y="230" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Environment</text>
  <!-- Tutoring: 950 (y=115) vs 1050 (y=105) -->
  <rect x="185" y="115" width="30" height="95" rx="3" fill="#7DD3FC"/>
  <text x="200" y="109" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#0369A1">950</text>
  <rect x="219" y="105" width="30" height="105" rx="3" fill="#0369A1"/>
  <text x="234" y="99" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">1,050</text>
  <text x="217" y="230" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Tutoring</text>
  <!-- Elder Care: 600 (y=150) vs 750 (y=135) -->
  <rect x="290" y="150" width="30" height="60" rx="3" fill="#7DD3FC"/>
  <text x="305" y="144" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#0369A1">600</text>
  <rect x="324" y="135" width="30" height="75" rx="3" fill="#0369A1"/>
  <text x="339" y="129" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">750</text>
  <text x="322" y="230" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Elder Care</text>
  <!-- Animal Shelter: 500 (y=160) vs 450 (y=165) -->
  <rect x="395" y="160" width="30" height="50" rx="3" fill="#7DD3FC"/>
  <text x="410" y="154" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#0369A1">500</text>
  <rect x="429" y="165" width="30" height="45" rx="3" fill="#0369A1"/>
  <text x="444" y="159" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369A1">450</text>
  <text x="427" y="230" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Animal Shelter</text>
  <text x="250" y="250" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">Annual Report — Harbor City Youth Civic Council</text>
</svg>`;
