/* ==========================================================================
   ENGRAVED PLATE ILLUSTRATIONS
   Hand-drawn SVG line engravings in the manner of nineteenth-century
   natural-history plates, used for cabinet emblems and specimen details.
   ========================================================================== */

export const MUSEUM_PLATES = (function () {
  const s = 'stroke="#4a3120" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const thin = 'stroke="#6b4b31" fill="none" stroke-width="0.7" stroke-linecap="round"';
  const wash = 'fill="#c9a86a" fill-opacity="0.16" stroke="#4a3120" stroke-width="1.2"';
  const hatch =
    '<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
    '<line x1="0" y1="0" x2="0" y2="5" stroke="#6b4b31" stroke-width="0.55" stroke-opacity="0.55"/>' +
    "</pattern>";

  function frame(inner, caption) {
    return (
      '<svg class="plate-svg" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engraved natural history plate">' +
      "<defs>" + hatch + "</defs>" +
      '<ellipse cx="130" cy="126" rx="112" ry="104" fill="#f4ead5" fill-opacity="0.55" stroke="#9c7a48" stroke-width="0.9"/>' +
      '<ellipse cx="130" cy="126" rx="106" ry="98" fill="none" stroke="#c0a06b" stroke-width="0.5" stroke-dasharray="2 3"/>' +
      inner +
      '<text x="130" y="247" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="2.4" fill="#6b4b31">' +
      caption.toUpperCase() +
      "</text>" +
      "</svg>"
    );
  }

  const plates = {
    sponge: () =>
      frame(
        `<g ${s} stroke-width="1.3">
          <path d="M130 214 C126 198 120 184 116 168 C108 150 96 134 90 112 C86 96 88 80 94 70" ${wash}/>
          <path d="M116 168 C126 152 132 134 134 110 C136 90 138 68 148 52" ${wash}/>
          <path d="M132 174 C148 162 162 152 172 132 C180 116 182 98 178 84" ${wash}/>
          <path d="M108 196 C92 186 76 176 68 158 C62 144 62 128 66 116" ${wash}/>
          <path d="M146 200 C160 188 178 184 192 172 C202 162 206 150 206 140" ${wash}/>
          <ellipse cx="95" cy="68" rx="6" ry="3.4" transform="rotate(-18 95 68)" fill="#4a3120" fill-opacity="0.55"/>
          <ellipse cx="149" cy="50" rx="6" ry="3.4" transform="rotate(10 149 50)" fill="#4a3120" fill-opacity="0.55"/>
          <ellipse cx="178" cy="83" rx="5.5" ry="3" transform="rotate(22 178 83)" fill="#4a3120" fill-opacity="0.55"/>
          <ellipse cx="66" cy="114" rx="5" ry="2.8" transform="rotate(-25 66 114)" fill="#4a3120" fill-opacity="0.55"/>
          <ellipse cx="206" cy="138" rx="5" ry="2.8" transform="rotate(30 206 138)" fill="#4a3120" fill-opacity="0.55"/>
          <path d="M92 204 Q130 194 168 204 Q182 212 174 218 Q130 226 86 218 Q78 212 92 204 Z" fill="url(#hatch)" stroke-width="1"/>
          <g ${thin}>
            <path d="M102 158 l10 -6 M98 144 l11 -6 M96 130 l12 -6 M96 116 l12 -5 M98 102 l11 -5 M102 88 l10 -4"/>
            <path d="M124 152 l12 4 M128 136 l12 4 M130 120 l12 4 M132 104 l11 4 M136 88 l10 5 M140 72 l9 5"/>
            <path d="M150 158 l12 -8 M158 146 l12 -8 M164 132 l12 -8 M170 118 l11 -7 M174 104 l10 -6"/>
            <path d="M82 180 l10 -6 M76 166 l11 -6 M160 188 l11 -4 M176 184 l10 -5"/>
            <circle cx="120" cy="182" r="1.4"/><circle cx="139" cy="186" r="1.4"/>
            <circle cx="108" cy="146" r="1.2"/><circle cx="155" cy="130" r="1.2"/>
            <circle cx="132" cy="94" r="1.2"/><circle cx="176" cy="142" r="1.2"/>
          </g>
        </g>`,
        "Porifera"
      ),
    medusa: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M52 126 C52 78 86 50 130 50 C174 50 208 78 208 126 C190 132 176 124 158 130 C142 135 118 135 102 130 C84 124 70 132 52 126 Z" ${wash}/>
          <path d="M60 116 C72 78 98 60 130 60 C162 60 188 78 200 116" ${thin}/>
          <path d="M130 54 L130 131 M106 58 C104 84 104 108 102 130 M154 58 C156 84 156 108 158 130 M82 66 C84 88 88 110 84 127 M178 66 C176 88 172 110 176 127" ${thin}/>
          <path d="M112 100 C114 86 124 82 130 86 C136 82 146 86 148 100 C142 106 136 104 130 100 C124 104 118 106 112 100 Z" fill="#8c5a2b" fill-opacity="0.28" stroke-width="0.9"/>
          <path d="M84 102 C86 92 94 90 98 96 C96 104 90 108 84 102 Z M176 102 C174 92 166 90 162 96 C164 104 170 108 176 102 Z" fill="#8c5a2b" fill-opacity="0.22" stroke-width="0.8"/>
          <path d="M64 128 C62 156 56 176 60 200 M76 130 C74 158 70 182 74 206 M90 131 C88 160 84 178 90 204 M104 132 C102 158 98 190 104 212 M118 133 C116 162 114 184 118 208 M130 133 C128 162 132 190 130 216 M142 133 C144 162 146 184 142 208 M156 132 C158 158 162 190 156 212 M170 131 C172 160 176 178 170 204 M184 130 C186 158 190 182 186 206 M196 128 C198 156 204 176 200 200" ${thin}/>
          <path d="M56 126 Q130 142 204 126" stroke-width="1"/>
          <circle cx="130" cy="72" r="1.4" fill="#4a3120"/>
        </g>`,
        "Cnidaria"
      ),
    worm: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M48 128 C62 106 78 104 92 126 C106 148 122 148 136 126 C150 104 166 104 180 126 C192 144 206 144 214 128" ${wash}/>
          <g ${thin}>
            <path d="M62 116 Q66 128 62 139 M74 111 Q79 127 74 142 M86 113 Q91 128 86 142 M98 127 Q102 139 98 148 M110 139 Q114 148 110 153 M122 144 Q126 150 122 154 M134 138 Q138 144 134 150 M146 118 Q150 128 146 138 M158 109 Q162 122 158 134 M170 111 Q174 124 170 136 M182 126 Q186 136 182 144 M194 139 Q198 145 194 149 M205 138 Q208 143 205 147"/>
          </g>
          <circle cx="48" cy="128" r="8" fill="#e7d6b4" stroke-width="1.1"/>
          <path d="M41 124 L35 119 M41 132 L35 137 M55 124 L60 119 M55 132 L60 137" ${thin}/>
          <path d="M44 121 L47 116 M48 120 L48 115 M52 121 L49 116" ${thin}/>
          <path d="M214 128 l8 -6 M214 128 l9 0 M214 128 l8 6" ${thin}/>
          <g ${thin}>
            <path d="M78 122 l5 4 M90 122 l5 4 M102 132 l5 4 M114 143 l5 3 M144 124 l5 4 M156 115 l5 4 M168 117 l5 4 M180 130 l5 4"/>
            <circle cx="88" cy="133" r="1"/><circle cx="128" cy="137" r="1"/><circle cx="164" cy="123" r="1"/>
          </g>
        </g>`,
        "Vermes"
      ),
    crustacean: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M84 112 C84 88 104 74 130 74 C156 74 176 88 176 112 C176 138 156 154 130 154 C104 154 84 138 84 112 Z" ${wash}/>
          <path d="M92 104 Q130 90 168 104 M86 122 Q130 132 174 122" ${thin}/>
          <path d="M130 76 L130 152 M110 80 Q114 116 110 150 M150 80 Q146 116 150 150" ${thin}/>
          <path d="M118 74 L112 62 M142 74 L148 62" stroke-width="1"/>
          <circle cx="110" cy="59" r="3.4" fill="#4a3120"/><circle cx="150" cy="59" r="3.4" fill="#4a3120"/>
          <path d="M94 100 C74 90 62 92 52 104 C42 102 34 106 32 114 C40 122 54 122 62 116 C70 118 80 114 90 110" ${wash}/>
          <path d="M166 100 C186 90 198 92 208 104 C218 102 226 106 228 114 C220 122 206 122 198 116 C190 118 180 114 170 110" ${wash}/>
          <path d="M40 112 L58 112 M202 112 L220 112" ${thin}/>
          <g stroke-width="1.1">
            <path d="M88 126 L66 140 L52 160 L42 174 M98 140 L80 156 L70 178 L62 192 M112 148 L102 168 L96 190"/>
            <path d="M172 126 L194 140 L208 160 L218 174 M162 140 L180 156 L190 178 L198 192 M148 148 L158 168 L164 190"/>
          </g>
          <g ${thin}>
            <path d="M100 96 l8 -3 M112 92 l8 -3 M140 92 l8 3 M152 96 l8 3 M104 128 l8 2 M148 128 l8 -2"/>
            <circle cx="120" cy="108" r="1.3"/><circle cx="140" cy="108" r="1.3"/><circle cx="130" cy="120" r="1.3"/>
          </g>
        </g>`,
        "Crustacea"
      ),
    beetle: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <ellipse cx="130" cy="144" rx="34" ry="50" ${wash}/>
          <path d="M130 96 L130 192" stroke-width="1.2"/>
          <path d="M98 128 C98 108 110 94 130 94 C150 94 162 108 162 128 C162 134 156 138 148 138 L112 138 C104 138 98 134 98 128 Z" ${wash}/>
          <path d="M114 96 C110 84 112 74 118 68 C112 62 106 56 98 54 M146 96 C150 84 148 74 142 68 C148 62 154 56 162 54" stroke-width="1.3"/>
          <path d="M114 66 C108 60 102 56 94 58 M146 66 C152 60 158 56 166 58" ${thin}/>
          <path d="M108 92 Q100 84 92 80 M152 92 Q160 84 168 80" ${thin}/>
          <g stroke-width="1.1">
            <path d="M100 118 L78 110 L62 120 L54 134 M98 140 L74 142 L58 156 L52 170 M104 162 L82 174 L72 192"/>
            <path d="M160 118 L182 110 L198 120 L206 134 M162 140 L186 142 L202 156 L208 170 M156 162 L178 174 L188 192"/>
          </g>
          <g ${thin}>
            <path d="M110 146 Q112 168 122 186 M120 144 Q122 168 128 190 M140 144 Q138 168 132 190 M150 146 Q148 168 138 186"/>
            <path d="M106 106 l10 -5 M144 106 l10 5 M104 120 l10 -2 M146 120 l10 2"/>
            <circle cx="120" cy="106" r="1.1"/><circle cx="140" cy="106" r="1.1"/>
          </g>
        </g>`,
        "Insecta"
      ),
    mollusc: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M130 128 C130 92 164 74 184 96 C204 118 190 158 154 170 C112 184 72 162 68 124 C64 84 98 56 136 58 C172 60 198 84 202 118 C206 156 178 188 136 196 C96 204 56 180 52 144" ${wash}/>
          <path d="M130 128 C130 108 150 96 164 106 C178 116 172 138 154 144 C132 152 110 142 108 124 C106 104 124 88 146 88 C170 88 186 106 186 128" ${thin}/>
          <g ${thin}>
            <path d="M130 128 L130 90 M130 128 L160 92 M130 128 L178 108 M130 128 L184 132 M130 128 L172 156 M130 128 L146 168 M130 128 L116 166 M130 128 L92 154 M130 128 L80 130 M130 128 L90 102 M130 128 L112 84"/>
            <path d="M164 146 Q176 152 188 150 M150 162 Q162 172 174 172 M114 168 Q126 178 138 180 M86 146 Q96 158 108 162"/>
          </g>
          <path d="M132 128 C138 122 144 124 146 130 C148 136 142 140 136 138 C130 136 128 132 132 128 Z" fill="#c9a86a" stroke-width="0.9"/>
          <path d="M64 198 Q84 190 104 198 Q114 204 106 210 Q84 216 62 210 Q54 204 64 198 Z" ${thin}/>
          <path d="M70 204 Q84 200 100 204" ${thin}/>
        </g>`,
        "Mollusca"
      ),
    echinoderm: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M130 56 L142 106 L190 106 L152 136 L166 184 L130 154 L94 184 L108 136 L70 106 L118 106 Z" ${wash}/>
          <path d="M130 70 L130 134 M130 134 L176 114 M130 134 L160 170 M130 134 L100 170 M130 134 L84 114" ${thin}/>
          <g fill="#6b4b31">
            <circle cx="130" cy="86" r="1.2"/><circle cx="130" cy="100" r="1.2"/><circle cx="130" cy="114" r="1.2"/>
            <circle cx="150" cy="114" r="1.2"/><circle cx="166" cy="114" r="1.2"/><circle cx="144" cy="148" r="1.2"/>
            <circle cx="156" cy="164" r="1.2"/><circle cx="116" cy="148" r="1.2"/><circle cx="104" cy="164" r="1.2"/>
            <circle cx="110" cy="114" r="1.2"/><circle cx="94" cy="114" r="1.2"/><circle cx="130" cy="134" r="2"/>
          </g>
          <circle cx="198" cy="178" r="26" ${wash}/>
          <g ${thin}>
            <path d="M198 152 L198 204 M172 178 L224 178 M179 159 L217 197 M217 159 L179 197"/>
            <path d="M186 156 L190 162 M210 156 L206 162 M174 170 L182 173 M222 170 L214 173 M174 186 L182 183 M222 186 L214 183 M186 200 L190 194 M210 200 L206 194"/>
          </g>
        </g>`,
        "Echinodermata"
      ),
    chordate: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M48 130 C64 112 96 104 138 108 C174 112 202 120 218 130 C202 140 174 148 138 152 C96 156 64 148 48 130 Z" ${wash}/>
          <path d="M48 130 C86 126 150 126 216 130" ${thin}/>
          <g ${thin}>
            <path d="M72 116 L76 144 M82 112 L86 148 M92 110 L96 150 M102 108 L106 152 M112 107 L116 153 M122 107 L126 153 M132 107 L136 153 M142 108 L146 152 M152 109 L156 151 M162 111 L166 149 M172 113 L176 147 M182 116 L186 144 M192 119 L196 141"/>
            <path d="M54 124 L42 116 M54 130 L40 130 M54 136 L42 144"/>
            <circle cx="62" cy="124" r="1.6" fill="#4a3120"/>
          </g>
          <path d="M138 108 L148 92 L168 88 L182 96 L174 108" ${thin}/>
          <path d="M134 152 L144 168 L164 172 L178 164 L170 152" ${thin}/>
        </g>`,
        "Protochordata"
      ),
    fish: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M50 130 C72 102 112 92 150 100 C176 105 190 118 200 130 C190 142 176 155 150 160 C112 168 72 158 50 130 Z" ${wash}/>
          <path d="M198 130 L228 100 L218 130 L228 160 Z" ${wash}/>
          <path d="M110 99 C118 80 136 70 154 74 L148 102 M112 161 C120 178 138 188 154 184 L148 158" ${wash}/>
          <path d="M92 110 L72 92 L86 118 M94 150 L74 168 L88 142" fill="#c9a86a" fill-opacity="0.16"/>
          <path d="M88 104 C96 114 96 146 88 156" stroke-width="1.1"/>
          <circle cx="70" cy="122" r="6" fill="#f4ead5" stroke-width="1"/>
          <circle cx="69" cy="122" r="2.7" fill="#4a3120"/>
          <path d="M52 130 Q60 128 66 132" ${thin}/>
          <g ${thin}>
            <path d="M104 104 Q108 130 104 156 M116 100 Q120 130 116 160 M128 99 Q132 130 128 161 M140 100 Q144 130 140 160 M152 103 Q156 130 152 157 M164 108 Q168 130 164 152 M176 115 Q180 130 176 145"/>
            <path d="M118 80 L124 98 M132 75 L136 99 M146 75 L148 100 M120 182 L124 161 M134 186 L136 160 M148 183 L148 158"/>
            <path d="M202 130 L222 108 M202 130 L216 130 M202 130 L222 152"/>
            <circle cx="96" cy="122" r="1"/><circle cx="96" cy="136" r="1"/>
          </g>
        </g>`,
        "Pisces"
      ),
    frog: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M82 140 C82 108 102 84 130 84 C158 84 178 108 178 140 C178 164 158 180 130 180 C102 180 82 164 82 140 Z" ${wash}/>
          <path d="M100 94 C92 84 94 74 104 76 C112 78 116 86 116 92 M160 94 C168 84 166 74 156 76 C148 78 144 86 144 92" ${wash}/>
          <circle cx="104" cy="88" r="5" fill="#f4ead5" stroke-width="1"/>
          <circle cx="156" cy="88" r="5" fill="#f4ead5" stroke-width="1"/>
          <circle cx="104" cy="88" r="2.2" fill="#4a3120"/><circle cx="156" cy="88" r="2.2" fill="#4a3120"/>
          <path d="M84 136 C62 140 52 156 56 170 C60 180 72 180 80 172 L92 160" ${wash}/>
          <path d="M176 136 C198 140 208 156 204 170 C200 180 188 180 180 172 L168 160" ${wash}/>
          <path d="M88 172 C78 186 68 196 58 200 M88 172 C82 190 80 200 76 206 M88 172 L94 198" ${thin}/>
          <path d="M172 172 C182 186 192 196 202 200 M172 172 C178 190 180 200 184 206 M172 172 L166 198" ${thin}/>
          <path d="M116 146 Q130 152 144 146" ${thin}/>
          <g fill="#8c5a2b" fill-opacity="0.32">
            <ellipse cx="112" cy="112" rx="6" ry="4"/><ellipse cx="148" cy="112" rx="6" ry="4"/>
            <ellipse cx="130" cy="128" rx="7" ry="5"/><ellipse cx="104" cy="138" rx="5" ry="3.5"/>
            <ellipse cx="156" cy="138" rx="5" ry="3.5"/><ellipse cx="120" cy="160" rx="5" ry="3.5"/>
            <ellipse cx="140" cy="160" rx="5" ry="3.5"/>
          </g>
        </g>`,
        "Amphibia"
      ),
    reptile: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M130 54 C112 54 100 70 100 92 C100 106 110 116 116 124 C110 148 92 162 76 160 C60 158 56 142 68 134 C80 126 96 136 92 146" ${wash}/>
          <path d="M130 54 C148 54 160 70 160 92 C160 106 150 116 144 124 C150 148 168 162 184 160 C200 158 204 142 192 134 C180 126 164 136 168 146" ${wash}/>
          <path d="M112 98 C118 114 124 130 130 148 C136 130 142 114 148 98" ${wash}/>
          <path d="M112 98 C120 104 126 108 130 108 C134 108 140 104 148 98" ${thin}/>
          <circle cx="118" cy="82" r="3.5" fill="#f4ead5" stroke-width="0.9"/>
          <circle cx="142" cy="82" r="3.5" fill="#f4ead5" stroke-width="0.9"/>
          <path d="M118 82 L118 82 M142 82 L142 82" stroke-width="2"/>
          <path d="M122 70 L130 76 L138 70" ${thin}/>
          <path d="M130 54 L130 46 M130 46 L126 41 M130 46 L134 41" ${thin}/>
          <g ${thin}>
            <path d="M106 90 Q112 94 116 90 M154 90 Q148 94 144 90 M116 118 Q130 124 144 118 M120 134 Q130 140 140 134"/>
            <path d="M108 70 l6 4 M152 70 l-6 4 M112 60 l6 5 M148 60 l-6 5"/>
          </g>
        </g>`,
        "Reptilia"
      ),
    bird: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M86 106 C86 82 106 66 130 66 C154 66 172 84 172 108 C172 134 154 156 126 160 C104 162 86 142 86 106 Z" ${wash}/>
          <path d="M106 70 C108 52 122 44 136 48 C148 52 150 62 146 70" ${wash}/>
          <circle cx="136" cy="58" r="3" fill="#f4ead5" stroke-width="0.9"/>
          <circle cx="136" cy="58" r="1.4" fill="#4a3120"/>
          <path d="M148 58 L202 64 L150 66" ${wash}/>
          <path d="M126 158 L154 202 L172 206 L150 156" ${wash}/>
          <path d="M92 122 C70 132 62 150 68 164 C76 174 92 170 100 158" ${wash}/>
          <path d="M114 142 L110 174 M126 146 L124 176" stroke-width="1"/>
          <path d="M110 174 L102 180 M110 174 L116 182 M124 176 L118 182 M124 176 L132 182" ${thin}/>
          <path d="M54 186 Q130 178 206 190" stroke-width="1.4"/>
          <g ${thin}>
            <path d="M96 104 Q116 114 134 112 M96 118 Q116 128 138 126 M100 132 Q120 142 142 140 M110 90 Q128 98 150 96 M114 76 Q132 84 156 84"/>
            <path d="M134 164 L152 198 M142 162 L160 199 M150 160 L166 200"/>
            <path d="M74 140 Q84 146 92 142 M74 152 Q84 158 92 154"/>
          </g>
        </g>`,
        "Aves"
      ),
    mammal: () =>
      frame(
        `<g ${s} stroke-width="1.2">
          <path d="M72 130 C72 94 98 70 132 70 C168 70 192 94 188 128 C186 146 174 158 158 164 L156 186 L138 186 L136 166 C120 166 104 160 94 148 L82 156 L76 142 Z" ${wash}/>
          <path d="M76 128 C62 126 54 134 56 146 C58 156 68 158 76 152" ${wash}/>
          <ellipse cx="128" cy="116" rx="19" ry="17" fill="#f4ead5" stroke-width="1.1"/>
          <path d="M114 126 Q128 138 142 126" ${thin}/>
          <path d="M88 122 L108 116 M88 134 L106 132" ${thin}/>
          <path d="M148 154 L148 176 M154 154 L154 176 M160 152 L160 178 M166 150 L166 176" ${thin}/>
          <path d="M90 154 L92 168 M98 157 L100 171 M106 159 L108 172" ${thin}/>
          <path d="M112 84 Q132 76 154 86 M104 94 Q130 86 162 96" ${thin}/>
          <g fill="#6b4b31" fill-opacity="0.28">
            <path d="M164 136 L180 146 L174 154 L160 148 Z"/>
          </g>
          <g ${thin}>
            <circle cx="106" cy="106" r="1.4"/><circle cx="100" cy="114" r="1.4"/>
            <path d="M144 72 l4 8 M154 76 l4 8 M164 82 l4 8"/>
          </g>
        </g>`,
        "Mammalia"
      )
  };

  return {
    get: function (key) {
      return (plates[key] || plates.mollusc)();
    },
    keys: Object.keys(plates)
  };
})();
