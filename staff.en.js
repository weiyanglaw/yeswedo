// 德威陽城堡員工 Q 版造型：依事務所角色設定圖（assets/characters-art.png），不戴眼鏡
const CHIBI_STAFF_BASE = [
  { name:'Attorney Pochun Lin', role:'Managing Attorney', gender:'male', skinHex:'#F6D3BC', hairHex:'#3A2A22', hair:'lin', headSY:1.0, noAhoge:true, prop:'book',
    face:{ eye:'#3E271E', eyeW:0.98, eyeH:0.88, browThick:0.032, browTilt:-0.005, browY:0.0, mouth:'grin', browColor:'#33241D', lashes:false },
    fit:{ top:'#2E3138', shirt:'#FFFFFF', tie:'#2B3E6B', tieStripe:'#8FA6CF', bottom:'#2E3138', shoes:'#1A1A1E', lapels:'#24272D', pin:'#D4AF5A' } },
  { name:'Professor Dream', role:'Administration & Client Service', gender:'female', noClip:true, skinHex:'#F8D9C5', hairHex:'#7A4A30', hair:'ponylong', tie:'#2B3A66', prop:'tablet',
    face:{ eye:'#8A5A3A', eyeType:'sparkle', eyeW:1.12, eyeH:1.12, mouth:'open', lashes:true, blush:'rgba(255,110,145,.85)' },
    fit:{ top:'#FFFFFF', bottom:'#5577A6', jeans:true, shoes:'#FFFFFF', logo:'#D4AF5A', lanyard:'#1E1E22' } },
  { name:'Prince Hamlet', role:'Web & Tech Support', gender:'male', skinHex:'#F6D3BC', hairHex:'#1F1A1C', hair:'bowl', noAhoge:true, prop:'laptop',
    face:{ eyeType:'bean', eyeW:1.55, eyeH:1.05, browThick:0.022, browTilt:0.02, browY:0.0, mouth:'fang', lashes:false, browColor:'#1F1A1C' },
    fit:{ top:'#232329', bottom:'#B8A27E', shoes:'#FFFFFF', logo:'#D4AF5A', lanyard:'#1E1E22', headphones:'#15151A' } },
  { name:'Captain Payday', role:'Accounting & Billing', gender:'female', noClip:true, skinHex:'#F8D9C5', hairHex:'#8A5636', hair:'messybun', prop:'calculator', point:true,
    face:{ eye:'#B07A45', eyeW:1.02, eyeH:1.08, crease:true, lashes:false, mouth:'smile', blush:'rgba(255,130,150,.75)' },
    fit:{ top:'#F6C3D2', collar:'#FFFFFF', knitVest:'#D9C3A0', bottom:'#5E6470', shoes:'#3A2A24', lanyard:'#1E1E22' } },
];

// v477 潮流公仔寫實風（定稿 2026-11-15）
const TOY_MOUTH = ['smile', 'comic', 'fang', 'comic'];
export const CHIBI_STAFF = CHIBI_STAFF_BASE.map((b, i) => ({
  ...b, style: 'toy2',
  ...(i === 1 ? { combBack: true, puff: true, smoothTail: true } : {}),
  face: { ...(b.face || {}), eyeType: 'toy2', mouth: TOY_MOUTH[i], softBlush: true, blush: 'rgba(235,95,95,.6)', browThick: 0.014, browY: 0.07, lashes: i === 1 || i === 3 },
}));
