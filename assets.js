/* Ilustraciones vectoriales originales de PetCare. Sin recursos externos. */
(function () {
  'use strict';
  const svg = (viewBox, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${label}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const hero = svg('0 0 520 420', 'Un perro y un gato juntos, rodeados de plantas y detalles de cuidado', `
    <path d="M63 124C91 42 196 22 270 48c83-32 166 4 192 76 30 82-7 186-83 224-84 43-219 27-279-22C42 279 36 204 63 124Z" fill="#E7F3EE"/>
    <circle cx="401" cy="80" r="29" fill="#E6B66B"/>
    <path d="M401 34v-9m0 110v-9m46-46h9M346 80h9m79-33 6-6m-78 78 6-6m66 0 6 6m-78-78 6 6" stroke="#E6B66B" stroke-width="3"/>
    <path d="M50 333c14-47 34-76 60-98M72 292c-22-3-29-17-25-32 18 1 29 13 25 32Zm14-26c-2-20 8-31 23-31 4 17-6 29-23 31Zm-22 49c-25 2-39-7-42-23 22-5 37 2 42 23Z" fill="#0E665C" stroke="#0E665C" stroke-width="2.2"/>
    <path d="M457 334c-3-30-1-61 8-91m-5 55c21-1 31-12 29-26-17-1-29 8-29 26Zm-1-24c-18-3-26-15-22-29 16 2 25 13 22 29Z" fill="#0E665C" stroke="#0E665C" stroke-width="2.2"/>
    <ellipse cx="261" cy="354" rx="177" ry="18" fill="#D9E3DE"/>
    <path d="M183 247c-37 8-71 27-77 63-3 21 15 29 31 21 14-8 26-26 36-34" fill="#E9D6B8" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M183 212c-28 20-40 60-40 109v17h138c11-39 5-92-21-123" fill="#E9D6B8" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M196 253c-10 22-13 49-13 75m52-75c11 20 14 47 14 75" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M164 329h30c10 0 16 7 16 16v5h-62v-6c0-9 7-15 16-15Zm69 0h31c9 0 16 7 16 16v5h-62v-6c0-9 7-15 15-15Z" fill="#F6F7F5" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M161 344v6m17-6v6m55-6v6m17-6v6" stroke="#183B3C" stroke-width="2.4"/>
    <path d="M156 141c-18-17-34-8-40 18-7 31-6 58 8 65 18 9 30-14 42-44m102-39c18-17 34-8 40 18 7 31 6 58-8 65-18 9-30-14-42-44" fill="#C8AB86" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M144 165c0-39 26-67 68-67s68 28 68 67v22c0 39-28 62-68 62s-68-23-68-62v-22Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="3.3"/>
    <path d="M213 102c-8 16-12 34-7 50" stroke="#C8AB86" stroke-width="8"/>
    <path d="M166 181c2-9 7-13 14-13s12 4 14 13m36 0c2-9 7-13 14-13s12 4 14 13" stroke="#183B3C" stroke-width="3.5"/>
    <ellipse cx="212" cy="209" rx="34" ry="26" fill="#F6F7F5"/>
    <path d="M203 196c5-4 14-4 19 0 2 4-4 10-9 12-6-2-12-8-10-12Z" fill="#183B3C"/>
    <path d="M212 207v9m0 0c-6 9-15 10-20 4m20-4c6 9 15 10 20 4" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M171 237c22 13 60 13 82 0l-2 15c-22 11-57 11-78 0l-2-15Z" fill="#0E665C"/>
    <circle cx="213" cy="258" r="11" fill="#E6B66B" stroke="#183B3C" stroke-width="2.4"/>
    <path d="m213 253 2 3 4 1-3 3v3l-3-2-3 2v-3l-3-3 4-1 2-3Z" fill="#183B3C" stroke="none"/>
    <path d="M390 304c30-8 42-2 41 14-1 22-29 35-54 32" stroke="#0E665C" stroke-width="20"/>
    <path d="M321 250c-15 20-19 57-14 94h87c5-37 0-75-15-94" fill="#0E665C" stroke="#183B3C" stroke-width="3.3"/>
    <path d="m312 221-3-64 42 27 42-27-3 64c14 33-2 62-39 62s-53-29-39-62Z" fill="#0E665C" stroke="#183B3C" stroke-width="3.3"/>
    <path d="m319 199-2-25 20 17m28 0 20-17-2 25" fill="#E9D6B8" stroke="none"/>
    <path d="m351 187 0 15m-13-16 5 14m21-14-5 14" stroke="#084C45" stroke-width="5"/>
    <path d="M327 224c4-5 10-5 14 0m20 0c4-5 10-5 14 0" stroke="#F6F7F5" stroke-width="3"/>
    <path d="m346 239 5 5 5-5" fill="#E9D6B8" stroke="#E9D6B8" stroke-width="2.2"/>
    <path d="M351 245v5m0 0c-4 5-8 5-12 1m12-1c4 5 8 5 12 1" stroke="#F6F7F5" stroke-width="2.3"/>
    <path d="m325 241-20-4m20 12-20 2m72-10 20-4m-20 12 20 2" stroke="#183B3C" stroke-width="2.3"/>
    <path d="M336 282c-7 15-8 38-6 60m28-60c6 15 8 38 6 60" stroke="#183B3C" stroke-width="3"/>
    <path d="M317 338h24c7 0 12 5 12 12h-49c0-7 5-12 13-12Zm48 0h22c7 0 13 5 13 12h-48c0-7 5-12 13-12Z" fill="#F6F7F5" stroke="#183B3C" stroke-width="3"/>
    <path d="M95 121c-9-11-21-1-16 8 4 8 16 15 16 15s12-7 16-15c5-9-7-19-16-8Z" fill="#E6B66B"/>
    <circle cx="447" cy="178" r="4" fill="#E6B66B"/><circle cx="87" cy="197" r="4" fill="#0E665C"/>
    <path d="m120 67 0 13m-6-6h13m312 289v13m-6-6h13" stroke="#0E665C" stroke-width="2.5"/>
  `);
  const grooming = svg('0 0 400 220', 'Perro en una tina con burbujas y un peine', `
    <path d="M50 151c-18-45 9-88 55-105 51-18 125-15 184 5 57 19 81 64 58 105-29 52-259 50-297-5Z" fill="#E7F3EE"/>
    <ellipse cx="199" cy="192" rx="125" ry="10" fill="#D9E3DE"/>
    <path d="M138 99c-13-27-27-29-36-10-10 21-8 43 7 43 11 0 19-11 29-33Zm111 0c13-27 27-29 36-10 10 21 8 43-7 43-11 0-19-11-29-33Z" fill="#C8AB86" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M132 105c0-34 24-54 61-54s61 20 61 54v16c0 25-23 43-61 43s-61-18-61-43v-16Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M153 107c4-7 11-7 15 0m49 0c4-7 11-7 15 0" stroke="#183B3C" stroke-width="2.8"/>
    <ellipse cx="193" cy="129" rx="25" ry="19" fill="#F6F7F5"/>
    <path d="m186 119 7 7 7-7Z" fill="#183B3C"/><path d="M193 126v8m0 0c-5 5-10 6-14 1m14-1c5 5 10 6 14 1" stroke="#183B3C" stroke-width="2.3"/>
    <path d="M94 143h204l-13 34c-4 9-12 13-22 13H129c-10 0-18-4-22-13l-13-34Z" fill="#0E665C" stroke="#183B3C" stroke-width="2.8"/>
    <rect x="87" y="134" width="217" height="16" rx="8" fill="#FFFFFF" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M126 190v9m138-9v9" stroke="#183B3C" stroke-width="5"/>
    <circle cx="134" cy="130" r="11" fill="#FFFFFF" stroke="#183B3C" stroke-width="2"/><circle cx="151" cy="126" r="8" fill="#FFFFFF" stroke="#183B3C" stroke-width="2"/>
    <circle cx="263" cy="128" r="12" fill="#FFFFFF" stroke="#183B3C" stroke-width="2"/><circle cx="281" cy="128" r="8" fill="#FFFFFF" stroke="#183B3C" stroke-width="2"/>
    <circle cx="281" cy="59" r="12" stroke="#0E665C" stroke-width="2.2"/><circle cx="305" cy="85" r="6" stroke="#0E665C" stroke-width="2.2"/>
    <g transform="translate(64 61) rotate(-18)"><rect x="0" y="0" width="49" height="10" rx="4" fill="#E6B66B" stroke="#183B3C" stroke-width="2.3"/><path d="M6 11v15m9-15v15m9-15v15m9-15v15m9-15v15" stroke="#183B3C" stroke-width="3"/></g>
    <path d="m322 118 0 12m-6-6h12" stroke="#E6B66B" stroke-width="2.5"/>
  `);
  const walk = svg('0 0 400 220', 'Perro paseando con correa en un entorno con plantas', `
    <path d="M51 149C30 96 81 42 152 39c83-4 156 27 181 70 17 29 5 64-18 72H85c-15-3-27-13-34-32Z" fill="#E7F3EE"/>
    <circle cx="310" cy="55" r="20" fill="#E6B66B"/>
    <path d="M46 184h309" stroke="#748987" stroke-width="2"/>
    <path d="M91 181c0-21-3-40-13-57m11 29c-20-1-28-10-26-24 16 0 25 8 26 24Zm-7 27c-16-1-24-7-24-18 14-2 23 5 24 18Z" fill="#0E665C" stroke="#0E665C" stroke-width="2.1"/>
    <path d="M157 125c-24-1-44-15-46-31-1-9 7-12 12-5 8 13 19 17 36 14" fill="#E9D6B8" stroke="#183B3C" stroke-width="3"/>
    <path d="M152 116c18-16 65-17 94-7l24 8-7 35-40 5-11 26h-17l8-31h-36l-6 31h-18l1-46c0-9 2-15 8-21Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="3"/>
    <path d="m258 145 19 29-14 9-23-32" fill="#C8AB86" stroke="#183B3C" stroke-width="3"/>
    <path d="M239 111c-2-22 4-43 22-48 20-6 37 8 36 28l19 10c5 3 4 12-1 16l-12 8c-20 12-40 10-56-1" fill="#E9D6B8" stroke="#183B3C" stroke-width="3"/>
    <path d="M261 69c-18-8-26 7-24 24 2 17 14 19 19 10l5-34Z" fill="#C8AB86" stroke="#183B3C" stroke-width="2.7"/>
    <circle cx="284" cy="88" r="3" fill="#183B3C"/><path d="m309 101 11 3-7 7Z" fill="#183B3C"/>
    <path d="M294 117c6 2 10 1 14-2" stroke="#183B3C" stroke-width="2.4"/>
    <path d="m240 115 21 18" stroke="#0E665C" stroke-width="10"/>
    <path d="M250 117C208 85 192 64 176 47" stroke="#0E665C" stroke-width="3.3"/>
    <rect x="158" y="30" width="25" height="18" rx="9" transform="rotate(37 170 39)" fill="#FFFFFF" stroke="#0E665C" stroke-width="3.3"/>
    <path d="m344 151-5 31m-4-18c-15-4-15-17-10-22 11 3 14 10 10 22Zm7 6c2-13 12-18 21-15-1 11-8 16-21 15Z" fill="#0E665C" stroke="#0E665C" stroke-width="2"/>
    <path d="M184 194h22m53 0h22" stroke="#D9E3DE" stroke-width="4"/>
  `);
  const care = svg('0 0 400 220', 'Un gato junto a una casita, un plato y una pelota', `
    <path d="M49 154c-19-42 4-80 54-101 59-25 165-21 218 18 35 26 46 77 15 101-27 21-259 25-287-18Z" fill="#E7F3EE"/>
    <path d="M59 184h284" stroke="#748987" stroke-width="2"/>
    <path d="M95 104v75h139v-75L164 48l-69 56Z" fill="#FFFFFF" stroke="#183B3C" stroke-width="2.8"/>
    <path d="m80 112 84-70 84 70" stroke="#0E665C" stroke-width="10"/>
    <path d="M137 178v-39c0-16 12-28 27-28s27 12 27 28v39" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.8"/>
    <circle cx="164" cy="87" r="10" fill="#E7F3EE" stroke="#183B3C" stroke-width="2.5"/>
    <path d="M296 155c24-5 29 10 17 21-10 9-29 11-42 4" stroke="#0E665C" stroke-width="13"/>
    <path d="M247 126c-11 14-15 36-11 55h65c4-23-3-48-15-57" fill="#0E665C" stroke="#183B3C" stroke-width="2.7"/>
    <path d="m237 101-2-37 30 19 30-19-2 37c8 23-3 39-28 39s-36-16-28-39Z" fill="#0E665C" stroke="#183B3C" stroke-width="2.7"/>
    <path d="m243 88-1-11 11 8m24 0 11-8-1 11" fill="#E9D6B8"/>
    <path d="M247 107c3-4 7-4 10 0m16 0c3-4 7-4 10 0" stroke="#F6F7F5" stroke-width="2.6"/>
    <path d="m261 115 4 4 4-4" fill="#E9D6B8" stroke="#E9D6B8" stroke-width="2"/>
    <path d="M265 120v4m0 0c-4 4-7 4-10 0m10 0c4 4 7 4 10 0" stroke="#F6F7F5" stroke-width="2"/>
    <path d="m244 117-12-2m12 9-12 1m54-8 12-2m-12 9 12 1" stroke="#183B3C" stroke-width="2"/>
    <path d="M256 143v34m19-34v34" stroke="#183B3C" stroke-width="2.7"/>
    <path d="M183 174h55l-6 18h-43l-6-18Z" fill="#E6B66B" stroke="#183B3C" stroke-width="2.5"/>
    <ellipse cx="210" cy="173" rx="28" ry="7" fill="#FFFFFF" stroke="#183B3C" stroke-width="2.5"/>
    <path d="M201 171h5m5 3h5m0-5h5" stroke="#C8AB86" stroke-width="3"/>
    <circle cx="85" cy="176" r="15" fill="#E6B66B" stroke="#183B3C" stroke-width="2.5"/>
    <path d="M71 171c10 1 16 8 17 19m5-27c-9 4-12 10-11 19" stroke="#F6F7F5" stroke-width="2.5"/>
    <path d="M328 103c-7-8-16 0-12 7 3 5 12 11 12 11s9-6 12-11c4-7-5-15-12-7Z" fill="#E6B66B"/>
  `);
  const veterinary = svg('0 0 400 220', 'Una ficha de cuidado con huella y un perro tranquilo', `
    <path d="M52 151c-21-45 10-89 66-106 63-19 153-11 198 21 37 27 49 74 19 101-32 29-252 26-283-16Z" fill="#E7F3EE"/>
    <ellipse cx="204" cy="188" rx="133" ry="10" fill="#D9E3DE"/>
    <rect x="81" y="47" width="133" height="139" rx="12" fill="#FFFFFF" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M128 41h38c5 0 9 4 9 9v5h-56v-5c0-5 4-9 9-9Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.7"/>
    <path d="M147 86c-8-10-20-2-16 7 3 7 16 16 16 16s13-9 16-16c4-9-8-17-16-7Z" fill="#0E665C"/>
    <path d="M109 131h78m-78 16h63m-63 16h42" stroke="#748987" stroke-width="3"/>
    <path d="M248 131c-16 12-24 30-21 53h79c3-24-6-43-21-55" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M244 86c-10-15-24-13-30 7-6 19-2 37 9 37 11 0 17-15 21-26m43-18c10-15 24-13 30 7 6 19 2 37-9 37-11 0-17-15-21-26" fill="#C8AB86" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M233 104c0-28 13-43 33-43s33 15 33 43v15c0 25-13 40-33 40s-33-15-33-40v-15Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.8"/>
    <path d="M245 109c3-5 7-5 10 0m23 0c3-5 7-5 10 0" stroke="#183B3C" stroke-width="2.7"/>
    <ellipse cx="266" cy="131" rx="21" ry="17" fill="#F6F7F5"/>
    <path d="m260 122 6 6 6-6Z" fill="#183B3C"/><path d="M266 128v6m0 0c-4 5-8 5-11 1m11-1c4 5 8 5 11 1" stroke="#183B3C" stroke-width="2"/>
    <path d="M246 153c12 5 29 5 41 0" stroke="#0E665C" stroke-width="8"/>
    <circle cx="267" cy="162" r="6" fill="#E6B66B" stroke="#183B3C" stroke-width="1.8"/>
    <path d="M245 175v11m42-11v11" stroke="#183B3C" stroke-width="2.8"/>
    <path d="m326 64 0 14m-7-7h14m-6 68v10m-5-5h10" stroke="#E6B66B" stroke-width="3"/>
    <circle cx="64" cy="104" r="5" fill="#E6B66B"/>
  `);
  const paw = svg('0 0 64 64', 'Huella PetCare', `
    <path d="M18 42c3-5 6-12 14-12s11 7 14 12c6 9-1 16-9 12-3-2-7-2-10 0-8 4-15-3-9-12Z" fill="currentColor"/>
    <ellipse cx="15" cy="27" rx="6" ry="8" transform="rotate(-25 15 27)" fill="currentColor"/>
    <ellipse cx="27" cy="17" rx="6" ry="8" transform="rotate(-8 27 17)" fill="currentColor"/>
    <ellipse cx="40" cy="18" rx="6" ry="8" transform="rotate(13 40 18)" fill="currentColor"/>
    <ellipse cx="50" cy="29" rx="6" ry="8" transform="rotate(29 50 29)" fill="currentColor"/>
  `);
  const dog = svg('0 0 64 64', 'Perro', `
    <path d="M18 22C8 12 3 20 5 34c2 12 8 13 14 3m27-15c10-10 15-2 13 12-2 12-8 13-14 3" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.5"/>
    <path d="M16 28c0-13 6-20 16-20s16 7 16 20v13c0 10-6 16-16 16s-16-6-16-16V28Z" fill="#E9D6B8" stroke="#183B3C" stroke-width="2.5"/>
    <circle cx="24" cy="31" r="2" fill="#183B3C"/><circle cx="40" cy="31" r="2" fill="#183B3C"/>
    <ellipse cx="32" cy="43" rx="10" ry="9" fill="#F6F7F5"/><path d="m28 39 4 4 4-4Z" fill="#183B3C"/>
    <path d="M32 43v4m0 0c-3 3-5 3-7 0m7 0c3 3 5 3 7 0" stroke="#183B3C" stroke-width="2"/>
  `);
  const cat = svg('0 0 64 64', 'Gato', `
    <path d="m12 29-1-22 21 13L53 7l-1 22c8 17-1 29-20 29S4 46 12 29Z" fill="#0E665C" stroke="#183B3C" stroke-width="2.5"/>
    <path d="m17 23-1-8 9 6m14 0 9-6-1 8" fill="#E9D6B8"/>
    <path d="M19 34c3-4 6-4 9 0m8 0c3-4 6-4 9 0" stroke="#F6F7F5" stroke-width="2.3"/>
    <path d="m29 41 3 3 3-3Z" fill="#E9D6B8"/><path d="M32 44v4m0 0c-3 3-5 3-7 0m7 0c3 3 5 3 7 0" stroke="#F6F7F5" stroke-width="1.8"/>
    <path d="m18 42-12-2m12 8L6 49m40-7 12-2m-12 8 12 1" stroke="#183B3C" stroke-width="2"/>
  `);
  window.PetCareArt = Object.freeze({hero, grooming, walk, care, veterinary, paw, dog, cat});
})();
