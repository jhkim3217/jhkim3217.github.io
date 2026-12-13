'use strict';
// Coordinates in this hand-drawn route diagram are for label layout only.
const maps=[
 {coast:'M178 -8 Q171 2 147 7T121 14L120 21L102 27L90 23L86 35L96 44Q138 47 132 71C124 89 121 105 98 104L86 98L71 108L75 121L61 125L65 137L83 141L86 151L130 158L122 172L104 173L110 184L127 188L137 204L132 218L141 238L135 244L142 253L157 249L165 263L178 267L176 280L202 304H420V-8Z',
  pins:{D:[327,35,'대전',0,-19],B:[127,81,'격포해수욕장',-17,5],H:[162,39,'소노벨 변산',0,-21],C:[91,124,'채석강',-17,5],L:[202,107,'바다마을',17,5],S:[164,247,'솔섬',-18,5]},
  islands:[[37,162,1],[45,175,.45],[101,225,.75],[118,27,.25],[21,39,.54],[89,278,1.3]],
  trees:[[270,53,1.1],[306,133,1.1],[328,135,.9],[371,115,.78],[242,231,1],[255,234,.8],[346,247,1.3],[217,15,.7],[357,75,.65],[191,210,.7],[390,239,.75]],
  roads:['M150 -5Q189 6 180 35T191 77Q232 84 217 117T196 153Q174 176 190 207T210 263L244 308','M395 -1Q385 24 327 35T253 79C248 101 299 111 277 150S250 190 300 213Q310 232 282 278L280 303','M113 43Q147 33 166 78L127 81L120 115L149 170Q170 191 160 225L176 260L195 297','M97 132L133 113Q152 97 185 113Q213 129 256 88L288 93Q366 60 415 84','M145 169L221 195Q247 187 259 164Q302 150 341 177L415 154','M156 245Q190 242 216 257T283 271Q320 247 327 216T414 201','M323 -8L301 24Q304 55 329 64L315 112L390 155L374 208L415 254','M130 13L140 34L183 29L208 52L251 0','M401 26L363 43L386 87L372 120L404 128','M165 140L192 115L183 79L216 72L236 119L246 97','M177 41L224 31L245 69L274 56','M200 74L204 14M115 114L129 144L184 152L157 208M121 83L172 123L148 161M219 200L209 243L241 270'],
  forest:'M273 -13Q260 32 295 69Q351 67 321 87L268 92Q315 143 261 165Q233 209 209 201Q175 230 232 249L271 280L359 281L440 309V-12Z', label:[320,186],boat:[53,207], waves:[[45,93],[17,146],[85,61],[67,248],[102,197],[29,274]]},
 {coast:'M155 -7L127 15L115 11L91 26L77 43L59 42L55 54L69 58L66 68L78 71L61 88L50 79L38 87L53 105L75 99L69 125L80 146L76 160L86 178L120 172L138 195L168 188L197 208L203 197L231 205L255 201L265 231L282 234L297 216L307 228L316 221L326 234L344 219L353 229L377 199L415 209V-7Z',
  pins:{D:[339,35,'대전',-18,5],H:[90,53,'소노벨 변산',25,5],T:[216,139,'내소사',0,-20],G:[318,188,'아리랑 식당',0,-20],F:[270,222,'곰소항',0,28]},
  islands:[[35,138,.7],[87,200,.8],[118,210,.65],[167,236,1.1],[153,253,.5],[366,251,.85]],
  trees:[[206,72,1],[221,76,.83],[266,60,.8],[124,102,.8],[137,104,1.1],[295,116,1.15],[369,145,.85],[266,118,.7],[159,15,.9],[364,92,.9]],
  roads:['M60 43L135 25L188 33L237 11L292 28L325 -1','M82 0Q96 36 87 64L112 125Q111 176 157 165L213 180Q244 198 278 188L328 193Q360 173 410 188','M181 -4L179 48Q122 79 109 64L85 67L44 95','M229 5Q218 33 246 45Q249 67 295 79Q314 95 319 135T357 171L355 199','M400 45Q335 9 338 52L331 94L356 124L386 178L414 188','M55 104L120 94L136 75L207 63Q215 105 163 116L175 141L147 174','M145 36L191 122L213 135L250 167L263 204L330 184L341 222','M401 9L380 25L389 54L376 118L404 145M263 21L276 88L317 99L336 150L406 132M203 134L207 205M114 161L98 82M217 137L333 131'],
  forest:'M-20 -15H420L391 150L331 128L308 159L254 128Q205 150 180 149Q157 175 141 126L103 129L119 70L171 47L206 9L90 45Z',label:[231,88],boat:[55,233],waves:[[19,173],[79,267],[116,234],[342,266],[243,254],[195,214]]}
];
function diagram(plan,d,large=false){
 const {coast,islands,trees,roads,forest,label,boat,waves,pins}=maps[d];
 let clip=large?'cutBig':'cut', seq=plan.order[d].map(i=>places[i].zone);
 let route=[...(d?[]:['D']),...seq,...(d?['D']:['H'])].filter((v,i,a)=>a[i-1]!==v);
 let path=route.map((s,i)=>{
  let [x,y]=pins[s];
  if(i===0)return `M${x},${y}`;
  const [px,py]=pins[route[i-1]];
  return `Q${(x+px)/2+(y-py)*.14} ${(y+py)/2-(x-px)*.14} ${x} ${y}`;
 }).join(' ');
 const walk=roads.join(' ');
 return `<svg class="diagram" viewBox="0 0 400 286" aria-label="${d+1}일차 여행 경로 약도">
 <defs><clipPath id="${clip}"><path d="${coast}"/></clipPath></defs>
 <rect width="400" height="286" fill="#b9e2f7"/>
 <path d="${coast}" fill="#f5f2e7" stroke="#d5eef8" stroke-width="10"/>
 <g clip-path="url(#${clip})"><rect width="400" height="286" fill="#f4f2e7"/>
 <path d="${forest}" fill="#cee9cb" stroke="#dfedd3" stroke-linejoin="round" stroke-width="22"/>
 <path d="${forest}" fill="#c5e4bf" stroke="#d4ebc8" stroke-linejoin="round" stroke-width="9"/>
 <path d="${walk}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
 <path d="${roads.slice(0,3).join(' ')}" stroke="#fff" stroke-width="6" fill="none"/>
 <path d="${roads.slice(0,3).join(' ')}" stroke="#f8d58e" stroke-width="3" fill="none"/>
 ${trees.map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 7V0M-5 -3L0 -12L5 -3L3 -3L6 3L-6 3L-3 -3Z" fill="#72b285" stroke="#72b285" stroke-linejoin="round" stroke-width="1.6"/></g>`).join('')}
 <text x="${label[0]}" y="${label[1]}" class="parklabel">변산반도국립공원</text></g>
 ${islands.map(([x,y,s])=>`<path transform="translate(${x},${y}) scale(${s})" d="M-10 3L-8 -2L-4 -2L-1 -7L4 -4L6 0L11 0L10 4L8 7L2 6L-1 8Z" fill="#b7dab9" stroke="#f6f2dc" stroke-width="2"/>`).join('')}
 ${waves.map(([x,y])=>`<path transform="translate(${x},${y})" d="M-7 0q3 3 7 0q3 3 7 0" stroke="white" stroke-width="1.7" fill="none" opacity=".86" stroke-linecap="round"/>`).join('')}
 <g transform="translate(${boat.join(',')})">
 <path d="M-11 3H12L7 9H-6Z" fill="#4a95bd"/><path fill="white" d="M-9 1L1-15V1Z"/><path fill="#fa9e70" d="M3 1V-11L10 1Z"/><path d="M-13 10H13M-7 13H5" stroke="#81c0de" stroke-width="1.5" stroke-linecap="round"/></g>
 <path d="${path}" stroke="#fff" fill="none" stroke-width="5" stroke-linejoin="round"/>
 <path d="${path}" stroke="#3974e8" fill="none" stroke-linecap="round" stroke-width="3" stroke-dasharray="5 5"/>
 ${Object.entries(pins).map(([z,[x,y,title,ox,oy]])=>{
 const items=seq.map((v,i)=>v===z?i+1:0).filter(Boolean);
 const col=z==='D'?'#233951':'#2264de';
 const width=items.length>2?55:items.length>1?40:26;
 return `<g transform="translate(${x} ${y})" ${items.length?`role="button" tabindex="0" aria-label="${title} 정보" data-zone="${z}"`:''}>
 <text class="maplabel" x="${ox}" y="${oy}" text-anchor="${ox===0?'middle':ox<0?'end':'start'}">${title}</text>
 <rect class="mark" x="${-width/2}" y="-13" rx="13" width="${width}" height="26" fill="${col}" stroke="#fff" stroke-width="2"/>
 ${z==='D'?'<path d="M-7 2V-2L-4-6H4L7-2V4H-7ZM-7-2H7M-4 1H-3M4 1H3M-5 4V6M5 4V6" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':`<text x="0" y="5" fill="white" text-anchor="middle" font-weight="750" font-size="14">${items.join('·')}</text>`}</g>`;
 }).join('')}</svg>`;
}
