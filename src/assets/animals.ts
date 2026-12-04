/**
 * 12 Bespoke Q-Style Kawaii Animal Illustrations (治愈系奶油手账风 SVG)
 *
 * Stored as self-contained SVG strings (viewBox 0 0 240 240) so they render
 * razor-sharp in the UI AND draw directly onto the 1080×1440 Canvas export card
 * with zero external network requests or CORS issues.
 */

const STROKE = '#4A3528';

function wrapSvg(inner: string, haloColor: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <radialGradient id="halo" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="${haloColor}" stop-opacity="0.72" />
      <stop offset="100%" stop-color="${haloColor}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <circle cx="120" cy="124" r="96" fill="url(#halo)" />
  <ellipse cx="120" cy="202" rx="58" ry="11" fill="#4A3528" opacity="0.1" />
  ${inner}
</svg>`;
}

export const ANIMAL_SVGS: Record<string, string> = {
  capybara: wrapSvg(
    `
    <!-- Ears -->
    <ellipse cx="74" cy="92" rx="13" ry="15" transform="rotate(-20 74 92)" fill="#B4825A" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="75" cy="93" rx="6" ry="7" transform="rotate(-20 75 93)" fill="#D9A882"/>
    <ellipse cx="166" cy="92" rx="13" ry="15" transform="rotate(20 166 92)" fill="#B4825A" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="165" cy="93" rx="6" ry="7" transform="rotate(20 165 93)" fill="#D9A882"/>
    <!-- Chubby Body -->
    <path d="M58 148 C54 114, 72 86, 120 86 C168 86, 186 114, 182 148 C180 182, 162 198, 120 198 C78 198, 60 182, 58 148 Z" fill="#C49168" stroke="${STROKE}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Belly patch -->
    <ellipse cx="120" cy="168" rx="38" ry="24" fill="#DFB895"/>
    <!-- Snout -->
    <rect x="92" y="114" width="56" height="36" rx="18" fill="#A5734E" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="120" cy="124" rx="11" ry="6.5" fill="${STROKE}"/>
    <path d="M120 131 L120 138 M112 139 Q120 144 128 139" fill="none" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Zen chill eyes -->
    <path d="M77 118 Q84 112 91 118" fill="none" stroke="${STROKE}" stroke-width="4" stroke-linecap="round"/>
    <path d="M149 118 Q156 112 163 118" fill="none" stroke="${STROKE}" stroke-width="4" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="75" cy="131" rx="10" ry="6" fill="#FFAEA0" opacity="0.72"/>
    <ellipse cx="165" cy="131" rx="10" ry="6" fill="#FFAEA0" opacity="0.72"/>
    <!-- Little Paws -->
    <ellipse cx="94" cy="176" rx="11" ry="8" fill="#B4825A" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="146" cy="176" rx="11" ry="8" fill="#B4825A" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Yuzu Orange on Head -->
    <circle cx="120" cy="68" r="19" fill="#FFAE38" stroke="${STROKE}" stroke-width="4"/>
    <circle cx="114" cy="62" r="4" fill="#FFE09C" opacity="0.8"/>
    <path d="M120 49 Q128 36 141 42 Q132 54 120 49 Z" fill="#77B868" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Sparkles -->
    <path d="M46 78 L49 85 L56 88 L49 91 L46 98 L43 91 L36 88 L43 85 Z" fill="#F8C86A"/>
    <circle cx="192" cy="84" r="4" fill="#FFAE38" opacity="0.8"/>
  `,
    '#FDE6C4'
  ),

  otter: wrapSvg(
    `
    <!-- Tail -->
    <path d="M168 176 Q198 176 196 154 Q194 142 174 152 Z" fill="#A6795A" stroke="${STROKE}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Ears -->
    <circle cx="72" cy="88" r="14" fill="#B68A6B" stroke="${STROKE}" stroke-width="4"/>
    <circle cx="72" cy="88" r="6" fill="#E8C7AD"/>
    <circle cx="168" cy="88" r="14" fill="#B68A6B" stroke="${STROKE}" stroke-width="4"/>
    <circle cx="168" cy="88" r="6" fill="#E8C7AD"/>
    <!-- Body -->
    <path d="M64 148 C62 114, 78 96, 120 96 C162 96, 178 114, 176 148 C174 184, 156 198, 120 198 C84 198, 66 184, 64 148 Z" fill="#C79B7B" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Cream Belly & Face -->
    <ellipse cx="120" cy="166" rx="40" ry="28" fill="#F8EBDC"/>
    <ellipse cx="120" cy="108" rx="48" ry="38" fill="#C79B7B" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="120" cy="116" rx="34" ry="24" fill="#F8EBDC"/>
    <!-- Eyes -->
    <circle cx="96" cy="106" r="7.5" fill="${STROKE}"/>
    <circle cx="93.5" cy="103.5" r="2.6" fill="#FFF"/>
    <circle cx="144" cy="106" r="7.5" fill="${STROKE}"/>
    <circle cx="141.5" cy="103.5" r="2.6" fill="#FFF"/>
    <!-- Nose & Happy Smile -->
    <ellipse cx="120" cy="113" rx="9" ry="6.5" fill="${STROKE}"/>
    <path d="M111 124 Q120 132 129 124" fill="none" stroke="${STROKE}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Whiskers -->
    <path d="M76 116 L60 113 M76 123 L62 125" stroke="${STROKE}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M164 116 L180 113 M164 123 L178 125" stroke="${STROKE}" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="83" cy="119" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.8"/>
    <ellipse cx="157" cy="119" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.8"/>
    <!-- Scallop Shell held in Paws -->
    <path d="M100 166 C98 150, 142 150, 140 166 C138 178, 128 182, 120 182 C112 182, 102 178, 100 166 Z" fill="#FFB7C5" stroke="${STROKE}" stroke-width="3.5"/>
    <path d="M120 182 L120 156 M112 180 L108 158 M128 180 L132 158" stroke="#E8889E" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Paws -->
    <ellipse cx="95" cy="166" rx="11" ry="8" transform="rotate(20 95 166)" fill="#B68A6B" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="145" cy="166" rx="11" ry="8" transform="rotate(-20 145 166)" fill="#B68A6B" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Water Bubbles -->
    <circle cx="52" cy="70" r="6" fill="#B5E3F5" stroke="${STROKE}" stroke-width="2.5"/>
    <circle cx="192" cy="76" r="4.5" fill="#B5E3F5" stroke="${STROKE}" stroke-width="2"/>
  `,
    '#D5F1FA'
  ),

  rabbit: wrapSvg(
    `
    <!-- Long Ears -->
    <ellipse cx="92" cy="64" rx="16" ry="38" transform="rotate(-12 92 64)" fill="#FFFDF9" stroke="${STROKE}" stroke-width="4.2"/>
    <ellipse cx="93" cy="66" rx="8" ry="26" transform="rotate(-12 93 66)" fill="#FFD3DC"/>
    <ellipse cx="148" cy="64" rx="16" ry="38" transform="rotate(12 148 64)" fill="#FFFDF9" stroke="${STROKE}" stroke-width="4.2"/>
    <ellipse cx="147" cy="66" rx="8" ry="26" transform="rotate(12 147 66)" fill="#FFD3DC"/>
    <!-- Body -->
    <ellipse cx="120" cy="162" rx="46" ry="36" fill="#FFFDF9" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Head -->
    <ellipse cx="120" cy="116" rx="50" ry="42" fill="#FFFDF9" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Eyes -->
    <circle cx="98" cy="114" r="7.5" fill="${STROKE}"/>
    <circle cx="95.5" cy="111.5" r="2.8" fill="#FFF"/>
    <circle cx="142" cy="114" r="7.5" fill="${STROKE}"/>
    <circle cx="139.5" cy="111.5" r="2.8" fill="#FFF"/>
    <!-- Pink Nose & Bunny Mouth -->
    <ellipse cx="120" cy="122" rx="5.5" ry="4" fill="#FF9EB5"/>
    <path d="M120 126 L120 131 M113 132 Q120 137 120 131 Q120 137 127 132" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="84" cy="126" rx="10" ry="6" fill="#FFB7C5" opacity="0.8"/>
    <ellipse cx="156" cy="126" rx="10" ry="6" fill="#FFB7C5" opacity="0.8"/>
    <!-- Clover Leaf Prop -->
    <path d="M120 176 L120 158" stroke="#6BAF6A" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="114" cy="154" r="7" fill="#8CD188" stroke="${STROKE}" stroke-width="2.6"/>
    <circle cx="126" cy="154" r="7" fill="#8CD188" stroke="${STROKE}" stroke-width="2.6"/>
    <circle cx="120" cy="146" r="7" fill="#8CD188" stroke="${STROKE}" stroke-width="2.6"/>
    <!-- Paws -->
    <ellipse cx="96" cy="166" rx="12" ry="8" transform="rotate(18 96 166)" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="144" cy="166" rx="12" ry="8" transform="rotate(-18 144 166)" fill="#FFFDF9" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Floating Heart -->
    <path d="M178 96 C178 91, 185 91, 185 96 C185 91, 192 91, 192 96 C192 102, 185 107, 185 107 C185 107, 178 102, 178 96 Z" fill="#FF9EB5"/>
  `,
    '#FFE4EC'
  ),

  cat: wrapSvg(
    `
    <!-- Curled Tail -->
    <path d="M164 176 C196 176, 200 144, 184 138" fill="none" stroke="#F4C78D" stroke-width="14" stroke-linecap="round"/>
    <path d="M164 176 C196 176, 200 144, 184 138" fill="none" stroke="${STROKE}" stroke-width="4" stroke-linecap="round"/>
    <!-- Body -->
    <ellipse cx="120" cy="164" rx="44" ry="34" fill="#FFF7EA" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Pointy Ears -->
    <path d="M74 102 L72 62 L104 82 Z" fill="#F4C78D" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M80 92 L80 73 L95 83 Z" fill="#FFD3DC"/>
    <path d="M166 102 L168 62 L136 82 Z" fill="#F4C78D" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M160 92 L160 73 L145 83 Z" fill="#FFD3DC"/>
    <!-- Head -->
    <ellipse cx="120" cy="112" rx="50" ry="41" fill="#FFF7EA" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Cute Forehead Tabby Stripes -->
    <path d="M112 75 L112 87 M120 73 L120 89 M128 75 L128 87" stroke="#E3A562" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Relaxed Cat Eyes -->
    <circle cx="97" cy="112" r="7" fill="${STROKE}"/>
    <circle cx="94.5" cy="109.5" r="2.5" fill="#FFF"/>
    <circle cx="143" cy="112" r="7" fill="${STROKE}"/>
    <circle cx="140.5" cy="109.5" r="2.5" fill="#FFF"/>
    <!-- Cat Mouth :3 -->
    <polygon points="116,120 124,120 120,125" fill="#FF9EB5"/>
    <path d="M111 129 Q116 134 120 128 Q124 134 129 129" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Whiskers -->
    <path d="M72 115 L55 112 M72 123 L56 126" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M168 115 L185 112 M168 123 L184 126" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="83" cy="123" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.72"/>
    <ellipse cx="157" cy="123" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.72"/>
    <!-- Red Ribbon Collar & Gold Bell -->
    <path d="M88 148 Q120 158 152 148" fill="none" stroke="#E86B6B" stroke-width="7" stroke-linecap="round"/>
    <circle cx="120" cy="157" r="9" fill="#FFD56B" stroke="${STROKE}" stroke-width="3.2"/>
    <circle cx="120" cy="159" r="2.2" fill="${STROKE}"/>
    <!-- Paws -->
    <ellipse cx="98" cy="184" rx="12" ry="8" fill="#FFF7EA" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="142" cy="184" rx="12" ry="8" fill="#FFF7EA" stroke="${STROKE}" stroke-width="3.5"/>
  `,
    '#FCECD2'
  ),

  fox: wrapSvg(
    `
    <!-- Big Fluffy Tail -->
    <path d="M150 176 C202 184, 212 132, 184 114 C168 122, 166 150, 150 166 Z" fill="#F28C4B" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M184 114 C194 122, 198 134, 192 144 C182 142, 178 132, 184 114 Z" fill="#FFF8EE"/>
    <!-- Body -->
    <ellipse cx="116" cy="164" rx="40" ry="34" fill="#F28C4B" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="116" cy="170" rx="22" ry="22" fill="#FFF8EE"/>
    <!-- Big Fox Ears -->
    <path d="M68 102 L60 54 L102 80 Z" fill="#F28C4B" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M74 92 L70 68 L92 82 Z" fill="#FFF8EE"/>
    <path d="M164 102 L172 54 L130 80 Z" fill="#F28C4B" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M158 92 L162 68 L140 82 Z" fill="#FFF8EE"/>
    <!-- Head -->
    <path d="M66 112 C66 84, 88 72, 116 72 C144 72, 166 84, 166 112 C166 138, 144 150, 116 150 C88 150, 66 138, 66 112 Z" fill="#F28C4B" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- White Fox Cheek Fur -->
    <path d="M68 118 Q92 114 116 136 Q140 114 164 118 C160 140, 140 150, 116 150 C92 150, 72 140, 68 118 Z" fill="#FFF8EE"/>
    <!-- Clever Eyes -->
    <path d="M88 108 Q96 101 104 108" fill="none" stroke="${STROKE}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M128 108 Q136 101 144 108" fill="none" stroke="${STROKE}" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Nose & Sly Cute Smile -->
    <polygon points="111,120 121,120 116,126" fill="${STROKE}"/>
    <path d="M108 131 Q116 137 124 131" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="84" cy="122" rx="9" ry="5" fill="#FFAEA0" opacity="0.78"/>
    <ellipse cx="148" cy="122" rx="9" ry="5" fill="#FFAEA0" opacity="0.78"/>
    <!-- Paws -->
    <ellipse cx="96" cy="184" rx="11" ry="8" fill="#5A4236" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="136" cy="184" rx="11" ry="8" fill="#5A4236" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Sparkle -->
    <path d="M46 84 L49 90 L55 93 L49 96 L46 102 L43 96 L37 93 L43 90 Z" fill="#FFB957"/>
  `,
    '#FFE3C8'
  ),

  red_panda: wrapSvg(
    `
    <!-- Striped Fluffy Tail -->
    <path d="M154 176 C204 184, 212 136, 184 126 C168 132, 166 156, 152 168 Z" fill="#D46B3C" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M170 156 Q186 158 192 148 M178 140 Q190 142 195 134" stroke="#8C3D21" stroke-width="6" stroke-linecap="round"/>
    <!-- Body -->
    <ellipse cx="118" cy="166" rx="44" ry="32" fill="#5A392C" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Round White-Rimmed Ears -->
    <circle cx="76" cy="82" r="17" fill="#FFF8EE" stroke="${STROKE}" stroke-width="4"/>
    <circle cx="76" cy="84" r="9" fill="#C95F35"/>
    <circle cx="160" cy="82" r="17" fill="#FFF8EE" stroke="${STROKE}" stroke-width="4"/>
    <circle cx="160" cy="84" r="9" fill="#C95F35"/>
    <!-- Head -->
    <ellipse cx="118" cy="112" rx="50" ry="40" fill="#D46B3C" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- White Eyebrows & Mask -->
    <ellipse cx="97" cy="96" rx="10" ry="5.5" transform="rotate(-10 97 96)" fill="#FFF8EE"/>
    <ellipse cx="139" cy="96" rx="10" ry="5.5" transform="rotate(10 139 96)" fill="#FFF8EE"/>
    <ellipse cx="86" cy="122" rx="15" ry="12" fill="#FFF8EE"/>
    <ellipse cx="150" cy="122" rx="15" ry="12" fill="#FFF8EE"/>
    <ellipse cx="118" cy="124" rx="18" ry="13" fill="#FFF8EE"/>
    <!-- Tear Markings -->
    <path d="M98 118 L94 134 M138 118 L142 134" stroke="#8C3D21" stroke-width="6" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="98" cy="112" r="6.8" fill="${STROKE}"/>
    <circle cx="95.8" cy="109.8" r="2.4" fill="#FFF"/>
    <circle cx="138" cy="112" r="6.8" fill="${STROKE}"/>
    <circle cx="135.8" cy="109.8" r="2.4" fill="#FFF"/>
    <!-- Nose & Mouth -->
    <ellipse cx="118" cy="121" rx="6.5" ry="4.5" fill="${STROKE}"/>
    <path d="M111 129 Q118 134 125 129" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="82" cy="124" rx="8" ry="5" fill="#FFAEA0" opacity="0.8"/>
    <ellipse cx="154" cy="124" rx="8" ry="5" fill="#FFAEA0" opacity="0.8"/>
    <!-- Paws raised shyly -->
    <ellipse cx="94" cy="162" rx="12" ry="9" transform="rotate(24 94 162)" fill="#4A2E23" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="142" cy="162" rx="12" ry="9" transform="rotate(-24 142 162)" fill="#4A2E23" stroke="${STROKE}" stroke-width="3.5"/>
  `,
    '#FDE2D2'
  ),

  squirrel: wrapSvg(
    `
    <!-- Giant Swirled Fluffy Tail -->
    <path d="M150 176 C210 178, 214 96, 174 74 C150 62, 134 86, 152 104 C166 116, 170 144, 148 164 Z" fill="#D98B4E" stroke="${STROKE}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M172 90 C186 102, 184 134, 166 154" fill="none" stroke="#F6CFA4" stroke-width="8" stroke-linecap="round"/>
    <!-- Body -->
    <ellipse cx="112" cy="164" rx="40" ry="34" fill="#E39A5E" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="112" cy="170" rx="24" ry="22" fill="#FFF5E4"/>
    <!-- Ears -->
    <ellipse cx="82" cy="78" rx="12" ry="18" transform="rotate(-15 82 78)" fill="#E39A5E" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="140" cy="78" rx="12" ry="18" transform="rotate(15 140 78)" fill="#E39A5E" stroke="${STROKE}" stroke-width="4"/>
    <!-- Head with Puffy Cheeks -->
    <path d="M66 114 C66 86, 86 76, 112 76 C138 76, 158 86, 158 114 C162 134, 144 148, 112 148 C80 148, 62 134, 66 114 Z" fill="#E39A5E" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="112" cy="126" rx="34" ry="18" fill="#FFF5E4"/>
    <!-- Sparkly Eyes -->
    <circle cx="94" cy="108" r="7.5" fill="${STROKE}"/>
    <circle cx="91.5" cy="105.5" r="2.8" fill="#FFF"/>
    <circle cx="130" cy="108" r="7.5" fill="${STROKE}"/>
    <circle cx="127.5" cy="105.5" r="2.8" fill="#FFF"/>
    <!-- Nose & Happy Buck Tooth -->
    <ellipse cx="112" cy="117" rx="5.5" ry="4" fill="${STROKE}"/>
    <path d="M104 125 Q112 132 120 125" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <rect x="108.5" y="127" width="7" height="6" rx="2" fill="#FFF" stroke="${STROKE}" stroke-width="2"/>
    <!-- Cheeks -->
    <ellipse cx="78" cy="122" rx="9" ry="6" fill="#FFAEA0" opacity="0.82"/>
    <ellipse cx="146" cy="122" rx="9" ry="6" fill="#FFAEA0" opacity="0.82"/>
    <!-- Acorn Prop -->
    <ellipse cx="112" cy="166" rx="13" ry="14" fill="#C27B43" stroke="${STROKE}" stroke-width="3.2"/>
    <path d="M97 160 C97 148, 127 148, 127 160 Z" fill="#7D4E2D" stroke="${STROKE}" stroke-width="3.2"/>
    <path d="M112 150 L112 144" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Paws -->
    <ellipse cx="95" cy="166" rx="10" ry="7.5" fill="#E39A5E" stroke="${STROKE}" stroke-width="3.2"/>
    <ellipse cx="129" cy="166" rx="10" ry="7.5" fill="#E39A5E" stroke="${STROKE}" stroke-width="3.2"/>
  `,
    '#FDE8C8'
  ),

  deer: wrapSvg(
    `
    <!-- Little Antlers with Blossoms -->
    <path d="M96 80 L84 52 M89 64 L76 58 M91 68 L98 56" fill="none" stroke="#A67C5B" stroke-width="5" stroke-linecap="round"/>
    <path d="M144 80 L156 52 M151 64 L164 58 M149 68 L142 56" fill="none" stroke="#A67C5B" stroke-width="5" stroke-linecap="round"/>
    <!-- Tiny Pink Blossoms on Antlers -->
    <circle cx="82" cy="52" r="6" fill="#FFB5C8" stroke="${STROKE}" stroke-width="2.2"/>
    <circle cx="82" cy="52" r="2" fill="#FFF3A8"/>
    <circle cx="158" cy="54" r="6" fill="#FFB5C8" stroke="${STROKE}" stroke-width="2.2"/>
    <circle cx="158" cy="54" r="2" fill="#FFF3A8"/>
    <!-- Ears -->
    <ellipse cx="66" cy="96" rx="18" ry="10" transform="rotate(-24 66 96)" fill="#DFB287" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="67" cy="97" rx="10" ry="5" transform="rotate(-24 67 97)" fill="#FFD5DC"/>
    <ellipse cx="174" cy="96" rx="18" ry="10" transform="rotate(24 174 96)" fill="#DFB287" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="173" cy="97" rx="10" ry="5" transform="rotate(24 173 97)" fill="#FFD5DC"/>
    <!-- Body -->
    <ellipse cx="120" cy="166" rx="40" ry="32" fill="#DFB287" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="120" cy="172" rx="22" ry="20" fill="#FFF6EA"/>
    <!-- Head -->
    <ellipse cx="120" cy="114" rx="46" ry="38" fill="#DFB287" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Fawn Spots -->
    <circle cx="106" cy="88" r="3.8" fill="#FFF6EA"/>
    <circle cx="120" cy="84" r="4.5" fill="#FFF6EA"/>
    <circle cx="134" cy="88" r="3.8" fill="#FFF6EA"/>
    <!-- Gentle Doe Eyes -->
    <circle cx="99" cy="114" r="7.5" fill="${STROKE}"/>
    <circle cx="96.5" cy="111.5" r="2.8" fill="#FFF"/>
    <circle cx="141" cy="114" r="7.5" fill="${STROKE}"/>
    <circle cx="138.5" cy="111.5" r="2.8" fill="#FFF"/>
    <!-- Soft Muzzle -->
    <ellipse cx="120" cy="128" rx="16" ry="11" fill="#FFF6EA"/>
    <ellipse cx="120" cy="124" rx="5.5" ry="4" fill="${STROKE}"/>
    <path d="M114 132 Q120 136 126 132" fill="none" stroke="${STROKE}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Cheeks -->
    <ellipse cx="86" cy="126" rx="9" ry="5.5" fill="#FFB5C5" opacity="0.8"/>
    <ellipse cx="154" cy="126" rx="9" ry="5.5" fill="#FFB5C5" opacity="0.8"/>
    <!-- Paws -->
    <ellipse cx="102" cy="186" rx="10" ry="7.5" fill="#A67C5B" stroke="${STROKE}" stroke-width="3.2"/>
    <ellipse cx="138" cy="186" rx="10" ry="7.5" fill="#A67C5B" stroke="${STROKE}" stroke-width="3.2"/>
  `,
    '#F9E5DC'
  ),

  snow_leopard: wrapSvg(
    `
    <!-- Long Fluffy Spotted Tail -->
    <path d="M154 176 C206 182, 212 132, 186 120 C172 126, 170 152, 152 166 Z" fill="#E4E9EE" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <circle cx="184" cy="144" r="5" fill="#A3B0BC"/>
    <circle cx="176" cy="162" r="4.5" fill="#A3B0BC"/>
    <!-- Round Ears -->
    <circle cx="78" cy="82" r="15" fill="#E4E9EE" stroke="${STROKE}" stroke-width="4.2"/>
    <circle cx="78" cy="84" r="7" fill="#C4CED8"/>
    <circle cx="162" cy="82" r="15" fill="#E4E9EE" stroke="${STROKE}" stroke-width="4.2"/>
    <circle cx="162" cy="84" r="7" fill="#C4CED8"/>
    <!-- Body -->
    <ellipse cx="120" cy="164" rx="44" ry="34" fill="#E4E9EE" stroke="${STROKE}" stroke-width="4.5"/>
    <ellipse cx="120" cy="170" rx="26" ry="22" fill="#FFFFFF"/>
    <!-- Head -->
    <ellipse cx="120" cy="112" rx="48" ry="40" fill="#E4E9EE" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Soft Rosette Spots -->
    <circle cx="100" cy="86" r="4.2" fill="#9AA8B6"/>
    <circle cx="120" cy="82" r="4.8" fill="#9AA8B6"/>
    <circle cx="140" cy="86" r="4.2" fill="#9AA8B6"/>
    <circle cx="80" cy="108" r="3.5" fill="#9AA8B6"/>
    <circle cx="160" cy="108" r="3.5" fill="#9AA8B6"/>
    <!-- Cool Icy-Blue Eyes -->
    <circle cx="98" cy="112" r="7.5" fill="#5D89B3" stroke="${STROKE}" stroke-width="2.4"/>
    <circle cx="98" cy="112" r="3.6" fill="${STROKE}"/>
    <circle cx="95.5" cy="109.5" r="2.2" fill="#FFF"/>
    <circle cx="142" cy="112" r="7.5" fill="#5D89B3" stroke="${STROKE}" stroke-width="2.4"/>
    <circle cx="142" cy="112" r="3.6" fill="${STROKE}"/>
    <circle cx="139.5" cy="109.5" r="2.2" fill="#FFF"/>
    <!-- Nose & Calm Smile -->
    <polygon points="114,121 126,121 120,127" fill="#7D8C9A"/>
    <path d="M113 132 Q120 136 127 132" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Cozy Sky-Blue Scarf -->
    <path d="M84 146 Q120 158 156 146 L152 160 Q120 170 88 160 Z" fill="#89B4D8" stroke="${STROKE}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M132 156 L142 182 L126 184 L120 160 Z" fill="#72A1C9" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Paws -->
    <ellipse cx="98" cy="186" rx="12" ry="8" fill="#E4E9EE" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="142" cy="186" rx="12" ry="8" fill="#E4E9EE" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Snowflake -->
    <path d="M50 74 L50 90 M42 82 L58 82 M44 76 L56 88 M56 76 L44 88" stroke="#9AC2E4" stroke-width="2.5" stroke-linecap="round"/>
  `,
    '#DDECF7'
  ),

  wolf: wrapSvg(
    `
    <!-- Fluffy Wolf Tail -->
    <path d="M154 176 C198 178, 206 136, 182 122 C168 128, 166 152, 152 166 Z" fill="#8B9BB4" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M182 122 C192 130, 194 142, 186 150 C178 144, 176 134, 182 122 Z" fill="#EFF3F8"/>
    <!-- Body -->
    <ellipse cx="120" cy="164" rx="44" ry="34" fill="#8B9BB4" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Fluffy Chest Tuft -->
    <path d="M96 150 Q120 144 144 150 L136 176 L120 184 L104 176 Z" fill="#EFF3F8" stroke="${STROKE}" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Pointy Wolf Ears -->
    <path d="M72 102 L68 56 L104 80 Z" fill="#8B9BB4" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M78 92 L76 68 L94 82 Z" fill="#D4DCE8"/>
    <path d="M168 102 L172 56 L136 80 Z" fill="#8B9BB4" stroke="${STROKE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M162 92 L164 68 L146 82 Z" fill="#D4DCE8"/>
    <!-- Head -->
    <ellipse cx="120" cy="112" rx="48" ry="40" fill="#8B9BB4" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Light Wolf Face Mask -->
    <path d="M76 118 Q100 110 120 128 Q140 110 164 118 C160 140, 142 150, 120 150 C98 150, 80 140, 76 118 Z" fill="#EFF3F8"/>
    <!-- Determined Cool Eyes -->
    <circle cx="98" cy="110" r="7" fill="#E8B256" stroke="${STROKE}" stroke-width="2.4"/>
    <circle cx="98" cy="110" r="3.4" fill="${STROKE}"/>
    <circle cx="96" cy="108" r="2" fill="#FFF"/>
    <circle cx="142" cy="110" r="7" fill="#E8B256" stroke="${STROKE}" stroke-width="2.4"/>
    <circle cx="142" cy="110" r="3.4" fill="${STROKE}"/>
    <circle cx="140" cy="108" r="2" fill="#FFF"/>
    <!-- Nose & Calm Smirk -->
    <polygon points="114,120 126,120 120,126" fill="${STROKE}"/>
    <path d="M113 132 Q120 135 128 131" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linecap="round"/>
    <!-- Golden Crescent Charm -->
    <path d="M123 156 A8 8 0 1 0 123 170 A6 6 0 1 1 123 156 Z" fill="#F8C86A" stroke="${STROKE}" stroke-width="2.4"/>
    <!-- Paws -->
    <ellipse cx="98" cy="186" rx="12" ry="8" fill="#EFF3F8" stroke="${STROKE}" stroke-width="3.5"/>
    <ellipse cx="142" cy="186" rx="12" ry="8" fill="#EFF3F8" stroke="${STROKE}" stroke-width="3.5"/>
  `,
    '#E0E6F2'
  ),

  owl: wrapSvg(
    `
    <!-- Plump Owl Body -->
    <ellipse cx="120" cy="136" rx="58" ry="60" fill="#A9866A" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Ear Tufts -->
    <path d="M72 90 L64 64 L92 78 Z" fill="#8C6B52" stroke="${STROKE}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M168 90 L176 64 L148 78 Z" fill="#8C6B52" stroke="${STROKE}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Wings -->
    <ellipse cx="66" cy="144" rx="14" ry="30" transform="rotate(14 66 144)" fill="#8C6B52" stroke="${STROKE}" stroke-width="4"/>
    <ellipse cx="174" cy="144" rx="14" ry="30" transform="rotate(-14 174 144)" fill="#8C6B52" stroke="${STROKE}" stroke-width="4"/>
    <!-- Cream Belly with Feather Scallops -->
    <ellipse cx="120" cy="158" rx="38" ry="32" fill="#F7ECD8"/>
    <path d="M100 152 Q106 158 112 152 M116 152 Q122 158 128 152 M132 152 Q138 158 144 152" fill="none" stroke="#C7A688" stroke-width="3" stroke-linecap="round"/>
    <path d="M108 166 Q114 172 120 166 M124 166 Q130 172 136 166" fill="none" stroke="#C7A688" stroke-width="3" stroke-linecap="round"/>
    <!-- Eye Discs -->
    <circle cx="96" cy="112" r="22" fill="#FFF7EA" stroke="${STROKE}" stroke-width="3.2"/>
    <circle cx="144" cy="112" r="22" fill="#FFF7EA" stroke="${STROKE}" stroke-width="3.2"/>
    <!-- Big Wise Amber Eyes -->
    <circle cx="96" cy="112" r="10" fill="#F0B14B" stroke="${STROKE}" stroke-width="2.5"/>
    <circle cx="96" cy="112" r="5" fill="${STROKE}"/>
    <circle cx="93" cy="109" r="2.6" fill="#FFF"/>
    <circle cx="144" cy="112" r="10" fill="#F0B14B" stroke="${STROKE}" stroke-width="2.5"/>
    <circle cx="144" cy="112" r="5" fill="${STROKE}"/>
    <circle cx="141" cy="109" r="2.6" fill="#FFF"/>
    <!-- Cute Round Glasses Bridge -->
    <path d="M118 112 L122 112" stroke="${STROKE}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Beak -->
    <polygon points="113,121 127,121 120,133" fill="#F4A847" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Little Feet -->
    <path d="M102 194 L98 202 M106 194 L106 202 M110 194 L114 202" stroke="#F4A847" stroke-width="4" stroke-linecap="round"/>
    <path d="M130 194 L126 202 M134 194 L134 202 M138 194 L142 202" stroke="#F4A847" stroke-width="4" stroke-linecap="round"/>
    <!-- Star -->
    <path d="M188 74 L191 81 L198 84 L191 87 L188 94 L185 87 L178 84 L185 81 Z" fill="#F8C86A"/>
  `,
    '#EFE5D6'
  ),

  dolphin: wrapSvg(
    `
    <!-- Dorsal Fin -->
    <path d="M104 82 C108 58, 134 54, 140 78 Z" fill="#7ABBE6" stroke="${STROKE}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Tail Fluke -->
    <path d="M172 152 C198 148, 206 164, 192 174 C184 168, 180 166, 174 166 C182 176, 184 188, 168 188 C158 184, 158 168, 162 158 Z" fill="#7ABBE6" stroke="${STROKE}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Chubby Dolphin Body -->
    <path d="M58 134 C56 96, 86 76, 126 78 C166 80, 184 114, 176 152 C168 184, 136 194, 102 190 C70 186, 58 164, 58 134 Z" fill="#89C7EE" stroke="${STROKE}" stroke-width="4.5"/>
    <!-- Soft Cream-White Belly -->
    <path d="M62 146 C76 138, 108 138, 134 150 C148 158, 154 170, 146 182 C122 194, 72 188, 62 146 Z" fill="#F4FBFF"/>
    <!-- Cute Snout -->
    <path d="M58 128 C40 128, 38 144, 56 146" fill="#89C7EE" stroke="${STROKE}" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Flipper -->
    <ellipse cx="118" cy="158" rx="16" ry="9" transform="rotate(-24 118 158)" fill="#7ABBE6" stroke="${STROKE}" stroke-width="3.5"/>
    <!-- Happy Eyes -->
    <circle cx="88" cy="118" r="7.5" fill="${STROKE}"/>
    <circle cx="85.5" cy="115.5" r="2.8" fill="#FFF"/>
    <circle cx="130" cy="118" r="7.5" fill="${STROKE}"/>
    <circle cx="127.5" cy="115.5" r="2.8" fill="#FFF"/>
    <!-- Happy Smile -->
    <path d="M98 131 Q109 140 120 131" fill="none" stroke="${STROKE}" stroke-width="3.4" stroke-linecap="round"/>
    <!-- Rosy Cheeks -->
    <ellipse cx="76" cy="130" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.78"/>
    <ellipse cx="142" cy="130" rx="9" ry="5.5" fill="#FFAEA0" opacity="0.78"/>
    <!-- Water Bubbles Crown -->
    <circle cx="72" cy="68" r="7" fill="#D5F1FA" stroke="${STROKE}" stroke-width="2.5"/>
    <circle cx="164" cy="68" r="5.5" fill="#D5F1FA" stroke="${STROKE}" stroke-width="2.2"/>
    <circle cx="178" cy="84" r="4" fill="#D5F1FA" stroke="${STROKE}" stroke-width="2"/>
  `,
    '#D5EEFC'
  ),
};

export function getAnimalSvg(id: string): string {
  return ANIMAL_SVGS[id] ?? ANIMAL_SVGS.capybara;
}

export function getAnimalDataUri(id: string): string {
  const svg = getAnimalSvg(id);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
