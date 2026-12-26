// v524 德威陽扭蛋機（陳老闆 11-24 定稿：外型、配色、獎品與機制見專案文件「有法度-扭蛋獎品規劃（11-24）」「有法度-扭蛋機討論（11-24）」）
// 這是事務所，不是遊戲公司：不用保底、抽卡、稀有、大獎等字；不做新手禮；介面不顯示第幾次
// 外圈 6 座橋各一台（雙色、造型統一）＋城堡 2F 本店；每天最多扭 3 台（台北時間半夜重置）
// 橋上扭到的是未開的蛋，帶進兩端建築由同仁幫忙開；本店扭了直接開
import { buildMachine, mergeByMaterial, slimUp } from './wy-gacha3d.en.js?v=963e';
import * as EF from './wy-eggfx.en.js?v=892';

const ISL = { castle: ['Castle', '#5277CC'], lit: ['Resolution Island', '#EF9B6B'], med: ['Care Island', '#5CBF9B'], fam: ['Harmony Island', '#D46F84'], biz: ['Venture Island', '#9A80D0'], know: ['Law Quest Island', '#1E9AAE'] };
const IDX = ['castle', 'lit', 'med', 'fam', 'biz', 'know'];
// 6 台：底座＝一端島色；頂蓋與球座色圈＝另一端島色
const MACH = [['castle', 'lit'], ['lit', 'med'], ['med', 'know'], ['castle', 'fam'], ['fam', 'biz'], ['biz', 'know']];
const PAIR = [[0, 1], [1, 2], [2, 5], [0, 3], [3, 4], [4, 5]];
const STAFF = { castle: 'Professor Dream', lit: 'Professor Dream', med: 'Captain Payday', fam: 'Prince Hamlet', biz: 'Attorney Pochun Lin', know: 'Prince Hamlet' }; // v542：企業＝林律師、知識島＝哈姆太郎（在建築物外面開）
const OPEN_SAY = { know: 'Let me draw it for you on my laptop!', castle: 'Opening eggs at the castle feels like a ceremony!', lit: 'Opening an egg is like a verdict. So tense before the reveal!', med: 'Hold it gently, as carefully as a medical record.', fam: 'Opening eggs together as a family is the best!', biz: 'Read the terms before opening... just kidding, let’s go!' };

// ---------- 獎品 ----------
// 服裝：fit＝角色造型資料（兩種版本 A 長褲／B 裙裝，誰都能穿）
const O = (id, name, fit, where) => ({ id, name, cat: 'outfit', fit, where });
// v527 定稿服裝（11-26）：fit＝男款，fitB＝女款（沒有 fitB 就是男女同款）
const FIT = {"judge": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#2F6FD0", "bigTrim": true, "scales": true}, "b": null}, "prosecutor": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#7B3FA6", "bigTrim": true, "magnifier": true}, "b": null}, "defender": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#2E9B5A", "bigTrim": true, "shield": "#2E9B5A"}, "b": null}, "lawyer": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#FFFFFF", "bigTrim": true, "lawBook": "#1F2E5C"}, "b": null}, "clerk": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#3B3B46", "glossTrim": true, "bigTrim": true, "quill": "#3B3B46"}, "b": null}, "scrubs": {"a": {"wyOutfit": true, "top": "#3FA79A", "bottom": "#3FA79A", "shoes": "#FFFFFF", "hat": "scrubcap", "capColor": "#3FA79A", "bigStetho": true, "clipboard": true, "logo": "./logo-cup.png"}, "b": null}, "groom": {"a": {"wyOutfit": true, "top": "#1E2A4A", "shirt": "#FFFFFF", "bottom": "#1E2A4A", "shoes": "#111111", "hat": "tophat", "longTie": "#E8B8A8", "shoulderRose": "#F7B8C8", "ringBox": "#1F2E5C", "goldTrim": true, "vest": "#E8D8B0", "aura": ["#FFE08A", "#FFD0F0"]}, "b": null}, "bride": {"a": {"wyOutfit": true, "gown": "#FFFFFF", "shoes": "#FFFFFF", "sash": "#E8A8B8", "hat": "bridal", "bouquet": true, "sequins": "#FFFFFF", "aura": ["#FFE08A", "#FFD0F0", "#C8F0FF"], "bridalColors": true, "bridalApplique": true}, "b": null}, "onesie": {"a": {"wyOutfit": true, "top": "#C8884A", "bottom": "#C8884A", "shoes": "#F6E6C8", "hat": "bear", "bearColor": "#C8884A", "bearBelly": true, "honeyPot": true, "bearDeco": true}, "b": null}, "pilot": {"a": {"wyOutfit": true, "top": "#1F2E5C", "shirt": "#FFFFFF", "bottom": "#1F2E5C", "shoes": "#111111", "bigTie": "#E2B65A", "tieStripe2": "#1F2E5C", "hat": "captain", "epaulet": "#1F2E5C", "bigBag": "#2A2A33"}, "b": {"wyOutfit": true, "top": "#1F2E5C", "shirt": "#FFFFFF", "skirt": "#1F2E5C", "tights": "#F0D4C0", "shoes": "#111111", "bigScarf": "#4AA8D8", "bigScarf2": "#FFFFFF", "hat": "captain", "hatTilt": 0.22, "epaulet": "#1F2E5C", "bigBag": "#2A2A33"}}, "chairman": {"a": {"wyOutfit": true, "top": "#3A3F4A", "shirt": "#FFFFFF", "bottom": "#3A3F4A", "shoes": "#2A1E1A", "vest": "#2E323A", "bigTie": "#8E1F2E", "tieStripe2": "#E2B65A", "bigPen": "#1A1A22", "folio": "#6A4228", "goldTrim": true}, "b": {"wyOutfit": true, "top": "#8E1F2E", "shirt": "#FFFFFF", "skirt": "#8E1F2E", "tights": "#F0D4C0", "shoes": "#2A1E1A", "pearls": true, "bigPen": "#1A1A22", "folio": "#6A4228", "goldTrim": true, "goldHemY": 0.34}}, "wizard": {"a": {"wyOutfit": true, "robe": "#155F6C", "trim": "#E8C072", "hat": "wizard", "robeStars": true, "spellbook": "#7A2E5A", "wand": "#9AD8FF", "magicMist": true}, "b": null}, "cape": {"a": {"wyOutfit": true, "top": "#FBF6EC", "bottom": "#8E1F2E", "shoes": "#2A1E1A", "royalTex": "#8E1F2E", "royalCape": "#8E1F2E", "royalTrain": true, "frogging": true, "goldTrim": true, "scepter": true, "logo": "./logo-cup.png", "aura": ["#FFE08A", "#FFFFFF"]}, "b": {"wyOutfit": true, "top": "#8E1F2E", "skirt": "#8E1F2E", "tights": "#F0D4C0", "shoes": "#E2B65A", "royalTex": "#8E1F2E", "ballGown": "#8E1F2E", "royalCape": "#8E1F2E", "royalTrain": true, "laurel": true, "pearls": true, "scepter": true, "logo": "./logo-cup.png", "aura": ["#FFE08A", "#FFFFFF"]}}, "sakurahaori": {"a": {"top": "#2F4A7A", "hakama": "#5A5F6E", "shoes": "#F4EEE6", "bigSleeves": "#2F4A7A", "sleeveEdge": "#FFFFFF", "waveCuff": "#8FB4E0", "fujiBack": "#5E86C2", "sensu": "#2F4A7A", "wyOutfit": true, "sensuMotif": "wave", "petals": true}, "b": {"top": "#FFF0F4", "skirt": "#FFF0F4", "skirtLong": true, "shoes": "#F4EEE6", "bigSleeves": "#FFF0F4", "sleeveLen": 0.5, "sleeveEdge": "#F7A8C0", "sakuraPrint": "#F7A8C0", "obiWide": "#C8323E", "obiCord": "#F2C14E", "obiKnot": true, "kanzashi": "#F7A8C0", "sensu": "#F7A8C0", "wyOutfit": true, "petals": true}}, "yukata": {"a": {"yukata": "#2E3F7A", "yukataEdge": "#1A2550", "obi": "#C8A271", "obiCord": "#1A2550", "yStripe": "#E8EEF8", "shoes": "#C8A271", "hat": "kitsune", "wyOutfit": true, "fanFold": "#1A2550", "fireworks": true}, "b": {"yukata": "#F7FAFF", "yukataEdge": "#3E5BB8", "obi": "#F2B33D", "obiCord": "#D23A3A", "shoes": "#F4EEE6", "flowers": ["#5B6FD6", "#8E5BC9", "#E77FA6"], "hat": "kitsune", "fan": true, "wyOutfit": true, "fireworks": true}}, "nytrench": {"a": {"wyOutfit": true, "top": "#F2EEE6", "coat": "#C8A271", "trench": "#C8A271", "lapel": "#B08A58", "belt": "#7A5236", "bottom": "#3E4B5E", "shoes": "#5A3A24", "plaid": ["#9E3B32", "#E8C072", "#2A2030"], "hat": "fedora", "bigCup": "#1F2E5C", "cupLogo": "./logo-cup.png"}, "b": {"wyOutfit": true, "top": "#F2EEE6", "coat": "#C8A271", "trench": "#C8A271", "trenchFlare": true, "belt": "#7A5236", "skirt": "#C8A271", "tights": "#4A3A40", "shoes": "#5A3A24", "plaid": ["#E8C072", "#9E3B32", "#FFFFFF"], "hat": "beret2", "hatColor": "#9E3B32", "bigCup": "#7A2E3A", "cupLogo": "./logo-cup.png"}}, "earmuffcape": {"a": {"top": "#F4EEE6", "capelet": "#8E2B3A", "fur": "#D9C2A5", "bottom": "#3E4B5E", "snowBoots": "#7A4A32", "hat": "earmuff", "earmuffFur": "#D9C2A5", "earmuffBand": "#8E2B3A", "mittens": "#D9C2A5", "sled": "#8E2B3A", "sledRope": "#E2B65A", "wyOutfit": true, "plum": true, "sledEdge": "#D9C2A5", "snowfall": true}, "b": {"top": "#F4EEE6", "capelet": "#8E2B3A", "fur": "#D9C2A5", "capeSkirt": "#8E2B3A", "skirt": "#8E2B3A", "tights": "#F4EEE6", "snowBoots": "#F4EEE6", "hat": "earmuff", "earmuffFur": "#D9C2A5", "earmuffBand": "#8E2B3A", "snowman": "#8E2B3A", "wyOutfit": true, "plum": true, "snowfall": true}}, "icecoat": {"a": {"wyOutfit": true, "top": "#E6F6FC", "bottom": "#E6F6FC", "shoes": "#FFFFFF", "iceCoat": "#4A9AD0", "hat": "icecrys", "iceStaff": true, "aura": ["#FFFFFF", "#BFE7F5"]}, "b": {"wyOutfit": true, "top": "#E6F6FC", "skirt": "#E6F6FC", "tights": "#FFFFFF", "shoes": "#FFFFFF", "iceCoat": "#5AA8DA", "iceFlare": true, "hat": "icecrys", "iceOrb": true, "aura": ["#FFFFFF", "#BFE7F5"], "sequins": "#E8F8FF"}}, "gardencoat": {"a": {"wyOutfit": true, "top": "#4E8A62", "bottom": "#F4E7C8", "shoes": "#C8A060", "goldVine": true, "shoulderFlower": "#E86A8A", "hat": "boater", "hatBand": "#2E6A4A", "hatFlower": "#F2C14E", "wateringCan": true, "aura": ["#FFE08A", "#F7A8C0"], "brocade": {"base": "#3E7A54", "motif": "floral"}}, "b": {"wyOutfit": true, "top": "#6AA67A", "skirt": "#F6E6C0", "skirtLong": true, "shoes": "#E8C072", "goldVine": true, "shoulderFlower": "#F2C14E", "hat": "gardenHat", "flowerBasket": true, "aura": ["#FFE08A", "#F7A8C0"], "sequins": "#FFE08A", "brocade": {"base": "#5E9A6E", "motif": "floral"}}}, "yacht": {"a": {"wyOutfit": true, "top": "#FFFFFF", "bottom": "#1F2E5C", "shoes": "#FFFFFF", "goldTrim": true, "epaulet": "#1F2E5C", "hat": "yachtcap", "shipWheel": true, "aiguillette": true, "aura": ["#FFE08A", "#FFFFFF"], "brocade": {"base": "#FFFFFF", "motif": "anchor", "line": "#D8B060", "buttons": true}}, "b": {"wyOutfit": true, "top": "#FFFFFF", "skirt": "#1F2E5C", "tights": "#F0D4C0", "shoes": "#FFFFFF", "sailorCollar": true, "hat": "sailor", "lifebuoy": true, "goldTrim": true, "goldHemY": 0.34, "aura": ["#FFE08A", "#FFFFFF"], "brocade": {"base": "#FFFFFF", "motif": "anchor", "line": "#D8B060"}}}, "velvet": {"a": {"wyOutfit": true, "top": "#7A1F2E", "bottom": "#2B2B33", "shoes": "#2A1E1A", "velvet": "#7A1F2E", "hat": "velvetHat", "pocketWatch": true, "goldTrim": true, "aura": ["#FFE08A", "#E8556A"]}, "b": {"wyOutfit": true, "top": "#7A1F2E", "skirt": "#2B2B33", "skirtLong": true, "shoes": "#2A1E1A", "velvet": "#7A1F2E", "velvetCapelet": true, "hat": "velvetBand", "handMirror": true, "pearls": true, "aura": ["#FFE08A", "#E8556A"], "sequins": "#E8C46A"}}, "lion": {"a": {"wyOutfit": true, "top": "#D8323E", "bottom": "#F2C14E", "shoes": "#D8323E", "hat": "lionhead", "lionCape": "#D8323E", "silkBall": true, "lionTail": true}, "b": null}, "fortune": {"a": {"wyOutfit": true, "robe": "#C8282E", "trim": "#E2B65A", "hat": "wusha", "ingot": true, "cloudTrim": true, "coinRain": true, "bigCoin": true}, "b": {"wyOutfit": true, "qipao": "#D2393F", "trim": "#E2B65A", "shoes": "#2B2321", "bigSleeves": "#E8556A", "sleeveLen": 0.45, "sleeveEdge": "#E2B65A", "hat": "fortuneF", "ruyiTassel": "#F2C14E", "luckyBag": true, "cloudTrim": true, "coinRain": true, "fortuneScroll": true}}, "tangyuan": {"a": {"wyOutfit": true, "top": "#FFFDF8", "bottom": "#B89AE0", "shoes": "#F6CE6A", "hat": "tangyuan", "bowl": true, "tyRim": true, "soupSpoon": true}, "b": null}, "cupid": {"a": {"wyOutfit": true, "top": "#BFE3FF", "bottom": "#F6E6B8", "shoes": "#E2B65A", "toga": true, "wings": true, "halo": true, "bow": "#C8506A", "wingTip": "#F2C14E"}, "b": {"wyOutfit": true, "top": "#FFB8CF", "skirt": "#FFB8CF", "tutu": "#FF8AB0", "shoes": "#E2B65A", "wings": true, "halo": true, "bow": "#C8506A", "wingTip": "#F2C14E"}}, "dragonboat": {"a": {"wyOutfit": true, "top": "#1E9A8A", "bottom": "#F2B33D", "shoes": "#1E9A8A", "boat": {"hull": "#E8323E", "scale": "#F2C14E", "horn": "#1E9A8A"}, "headband": "#E8323E", "paddle": "#E8323E"}, "b": {"wyOutfit": true, "top": "#F27A8A", "skirt": "#F2B33D", "shoes": "#F27A8A", "boat": {"hull": "#1E9A8A", "scale": "#F2C14E", "horn": "#E8323E"}, "headband": "#F2B33D", "paddle": "#1E9A8A"}}, "starcape": {"a": {"wyOutfit": true, "top": "#2A2E6A", "skirt": "#3A2E7A", "tights": "#2A2E6A", "shoes": "#E2B65A", "starCape": "#1F2E5C", "hat": "crescent", "starLantern": true, "aura": ["#FFF2B0", "#C8F0FF", "#FFD0F0"]}, "b": null}, "rabbit": {"a": {"wyOutfit": true, "top": "#F0E4FF", "skirt": "#FFC8DA", "tights": "#FFFFFF", "shoes": "#F6CE6A", "hat": "bunny", "mooncake": true, "bunnyTail": true, "bunnyGarland": true, "tutu": "#FFD8A8", "mochiMill": true}, "b": null}, "reindeer": {"a": {"wyOutfit": true, "top": "#8B5A3C", "bottom": "#8B5A3C", "shoes": "#5A3A2A", "hat": "antlers", "bigScarf": "#C8323E", "bigScarf2": "#FFFFFF", "bellStaff": true, "deerBelly": true, "antlerDeco": true}, "b": null}, "doctor": {"a": {"wyOutfit": true, "top": "#BFD8EE", "shirt": "#FFFFFF", "bottom": "#3E4B5E", "shoes": "#2A1E1A", "longTie": "#1F2E5C", "whiteCoat": true, "bigStetho": true, "docBag": true, "coatDetail": true, "logo": "./logo-cup.png", "stethoColor": "#1F2E5C", "reelColor": "#2EA86A", "pipe": "#1F2E5C"}, "b": {"wyOutfit": true, "top": "#F6D8E0", "skirt": "#3E4B5E", "tights": "#F0D4C0", "shoes": "#2A1E1A", "whiteCoat": true, "coatFlare": true, "bigStetho": true, "medBottle": true, "pearls": true, "coatDetail": true, "logo": "./logo-cup.png", "stethoColor": "#C8506A", "reelColor": "#F7A8C0", "pipe": "#C8506A"}}, "nurse": {"a": {"wyOutfit": true, "top": "#7EC8E0", "bottom": "#7EC8E0", "shoes": "#FFFFFF", "tunicTrim": true, "aidKit": true}, "b": {"wyOutfit": true, "top": "#F7B8CC", "skirt": "#F7B8CC", "tights": "#FFFFFF", "shoes": "#FFFFFF", "nurseDress": "#F7B8CC", "hat": "nurseCap", "bigSyringe": true}}};
const FX = it => { const f = FIT[it.id]; if (f) { it.fit = f.a; if (f.b) it.fitB = f.b } return it };
const OUTFITS = [
  O('judge', 'Judge’s Robe', { robe: '#1F1F26', trim: '#2F6FD0' }, ['castle-lit', 'lit-med']),
  O('prosecutor', 'Prosecutor’s Robe', { robe: '#1F1F26', trim: '#7B3FA6' }, ['castle-lit', 'lit-med']),
  O('defender', 'Public Defender’s Robe', { robe: '#1F1F26', trim: '#2E9B5A' }, ['castle-lit', 'lit-med']),
  O('lawyer', 'Attorney’s Robe', { robe: '#1F1F26', trim: '#FFFFFF' }, ['castle-lit', 'lit-med']),
  O('clerk', 'Court Clerk’s Robe', { robe: '#1F1F26', trim: '#3B3B46', glossTrim: true }, ['castle-lit', 'lit-med']),
  O('scrubs', 'Surgical Scrubs', { top: '#3FA79A', bottom: '#3FA79A', shoes: '#FFFFFF', stetho: true }, ['lit-med', 'med-know']),
  O('doctor', 'Doctor’s White Coat', {}, ['lit-med', 'med-know']),
  O('nurse', 'Nurse’s Uniform', {}, ['lit-med', 'med-know']),
  O('groom', 'Groom’s Tuxedo', { top: '#1E1E26', shirt: '#FFFFFF', bottom: '#1E1E26', shoes: '#111111', bowtie: '#1E1E26', flower: '#FFFFFF' }, ['castle-fam', 'fam-biz']),
  O('bride', 'Wedding Dress', { gown: '#FFFFFF', shoes: '#FFFFFF', sash: '#E8C072' }, ['castle-fam', 'fam-biz']),
  O('onesie', 'Animal Onesie', { top: '#F6D28A', bottom: '#F6D28A', shoes: '#FFF4DE', puffy: true, hat: 'beanie' }, ['castle-fam', 'fam-biz']),
  O('pilot', 'Pilot Uniform', { top: '#1F2E5C', shirt: '#FFFFFF', bottom: '#1F2E5C', shoes: '#111111', tie: '#C6A25D', hat: 'detective' }, ['fam-biz', 'biz-know']),
  O('chairman', 'Chairman’s Three-Piece Suit', { top: '#4A4F5A', shirt: '#FFFFFF', bottom: '#4A4F5A', shoes: '#3A2A24', tie: '#9A1F2E', vest: '#3A3F48' }, ['fam-biz', 'biz-know']),
  O('wizard', 'Wizard Academy Robe', { robe: '#155F6C', trim: '#E8C072' }, ['med-know', 'biz-know']),
  O('cape', 'Wei & Yang Royal Cape', { robe: '#8E1F2E', trim: '#E8C072' }, ['store']),
];
const P = (id, name, cat, look) => ({ id, name, cat, look });
const EMOTES = [P('wave', 'Wave', 'emote'), P('thumb', 'Thumbs Up', 'emote'), P('bow', 'Bow', 'emote'), P('spin', 'Spin', 'emote'), P('dance', 'Dance', 'emote'), P('hop', 'Happy Jump', 'emote'), P('clap', 'Clap', 'emote'), P('heart', 'Heart Hands', 'emote')];
const FRAMES = [P('fr-book', 'Spellbook Frame', 'frame', '#7A4E14'), P('fr-letter', 'Envelope Frame', 'frame', '#1A2750'), P('fr-mirror', 'Magic Mirror Frame', 'frame', '#E8C072'), P('fr-portal', 'Starlight Gate Frame', 'frame', '#1F2E5C'), P('fr-passport', 'Island Passport Frame', 'frame', '#1E2F66'), P('fr-scale', 'Scales of Justice Frame', 'frame', '#E8C072'), P('fr-award', 'Certificate Frame', 'frame', '#B33A4A')];
/* v528 本店限定相框 5 款（只從本店扭蛋，機率 10%；畫面只寫「本店限定」） */
const STORE_FRAMES = [P('fr-codex', 'Golden Law Book Frame', 'frame', '#C99A44'), P('fr-museum', 'Gallery Frame', 'frame', '#1E4A3A'), P('fr-magazine', 'Magazine Cover Frame', 'frame', '#C9463B'), P('fr-premiere', 'Premiere Night Frame', 'frame', '#7A1F2E'), P('fr-cup', 'YES, WE DO! Trophy Frame', 'frame', '#E8C072')];
const HAIRS = [P('h-gold', 'Shining Gold Hair', 'hair', '#F2C14E'), P('h-teal', 'Lake Teal Hair', 'hair', '#1E9AAE'), P('h-mint', 'Mint Green Hair', 'hair', '#7FD8B0'), P('h-pink', 'Cherry Blossom Pink Hair', 'hair', '#F6A6C1'), P('h-silver', 'Silver White Hair', 'hair', '#E2E4EC'), P('h-blue', 'Royal Blue Hair', 'hair', '#3F63B5'), P('h-lilac', 'Wisteria Purple Hair', 'hair', '#9A80D0'), P('h-caramel', 'Caramel Orange Hair', 'hair', '#E09A4E')];
const PROPS = [P('gavel', 'Gavel', 'prop', '#8A5A2B'), P('wand', 'Magic Wand', 'prop', '#E8C072'), P('stetho', 'Stethoscope', 'prop', '#5BB4E5'), P('bouquet', 'Bouquet', 'prop', '#F6A6C1'), P('potion', 'Potion Bottle', 'prop', '#1E9AAE'), P('briefcase', 'Briefcase', 'prop', '#6B4A2E'), P('globe', 'Mini Globe', 'prop', '#3F63B5'), P('scale', 'Mini Scales', 'prop', '#E8C072')];
const EFFECTS = [P('fx-flower', 'Flower Footprints', 'effect', '#F6A6C1'), P('fx-star', 'Star Footprints', 'effect', '#F2C14E'), P('fx-heart', 'Heart Footprints', 'effect', '#E86A8A'), P('fx-leaf', 'Leaf Footprints', 'effect', '#7FC67A')];
// 橋上當季小物（親切款）
const SEASON_BRIDGE = {
  winter: [O('earmuffcape', 'Fluffy Earmuff Cape', { top: '#F4EEE6', capelet: '#A8323E', fur: '#FFF8EE', bottom: '#3E4B5E', shoes: '#7A4A32', hat: 'earmuff' }, ['all']), P('cocoa', 'Hot Cocoa', 'prop', '#8A5A3C'), P('fx-snow', 'Snowflake Footprints', 'effect', '#E6F4FF')],
  spring: [O('sakurahaori', 'Tokyo Sakura Haori', { top: '#FFF6F2', coat: '#F4A9BE', bottom: '#4B5B8A', shoes: '#E9D9C8', sash: '#C9463B', hat: 'sakura' }, ['all']), P('dandelion', 'Rainbow Pinwheel', 'prop', '#FFFFFF'), P('umbrella', 'Glowing Cherry Blossom', 'prop', '#D2393F')],
  summer: [O('yukata', 'Festival Yukata', { yukata: '#F7FAFF', yukataEdge: '#3E5BB8', obi: '#F2B33D', obiCord: '#D23A3A', shoes: '#F4EEE6', flowers: ['#5B6FD6', '#8E5BC9', '#E77FA6'], hat: 'kitsune', fan: true }, ['all']), P('shaved', 'Ramune Soda', 'prop', '#F7B23B'), P('crab', 'Little Sea Turtle Buddy', 'follower', '#E86A4A')],
  autumn: [O('nytrench', 'New York Autumn Trench', { top: '#F2EEE6', coat: '#C8A271', bottom: '#3E4B5E', shoes: '#5A3A24', scarf: '#9E3B32', hat: 'fedora' }, ['all']), P('potato', 'Little Pumpkin Lantern', 'prop', '#B8562E'), P('fx-ginkgo', 'Ginkgo Leaf Footprints', 'effect', '#F2C14E')],
};
// 本店：限定 5 件＋每季豪華新品（每季 3 件，第 3 件為當季限定）
const STORE_ONLY = [OUTFITS.find(x => x.id === 'cape'), P('sunbuddy', 'Golden Lion Cub Buddy', 'follower', '#FFC93C'), P('jsun', 'Jeweled Sunflower', 'prop', '#FFCF4D'), P('fx-sunflower', 'Golden Sunflower Footprints', 'effect', '#FFCF4D')];
const SEASON_STORE = {
  winter: [O('icecoat', 'Ice Crystal Long Coat', { top: '#E6F6FC', coat: '#BFE7F5', bottom: '#E6F6FC', shoes: '#FFFFFF' }, ['store']), P('icescepter', 'Crystal Snowflake Scepter', 'prop', '#BFE7F5'), P('fx-diamond', 'Ice Crystal Footprints', 'effect', '#DFF6FF')],
  spring: [O('gardencoat', 'Gold-Embroidered Garden Coat', { top: '#F4E7C8', coat: '#7FB58A', bottom: '#F4E7C8', shoes: '#E8C072' }, ['store']), P('goldcan', 'Jeweled Music Box', 'prop', '#E8C072'), P('bird', 'Golden Hummingbird Buddy', 'follower', '#E8C072')],
  summer: [O('yacht', 'White Yacht Captain Outfit', { top: '#FFFFFF', bottom: '#FFFFFF', shoes: '#FFFFFF', buttons: '#E8C072', hat: 'detective' }, ['store']), P('scope', 'Golden Telescope', 'prop', '#E8C072'), P('fx-wave', 'Golden Wave Footprints', 'effect', '#7FD3F0')],
  autumn: [O('velvet', 'Burgundy Velvet Jacket', { top: '#7A1F2E', bottom: '#2B2B33', shoes: '#3A2A24', buttons: '#E8C072' }, ['store']), P('quill', 'Golden Quill', 'prop', '#E8C072'), P('squirrel', 'Golden Squirrel Buddy', 'follower', '#C98A54')],
};
const SEASON_LIMITED = new Set(['fx-diamond', 'bird', 'fx-wave', 'squirrel']);
// 節日（一般 1 週；春節、元宵約 1 個月）
const FESTS = [
  { k: 'cny', n: 'Lunar New Year', from: '01-25', to: '02-21', items: [O('lion', 'Lion Dance Hoodie', { top: '#D2393F', bottom: '#E8C072', shoes: '#D2393F', puffy: true, hat: 'beanie' }, ['all']), O('fortune', 'God of Wealth Outfit', { qipao: '#D2393F', trim: '#E8C072', shoes: '#2B2321' }, ['all']), P('moneytree', 'Money Tree', 'prop', '#3FA35A'), P('couplet', 'Spring Couplet Scroll', 'prop', '#D2393F')] },
  { k: 'lantern', n: 'Lantern Festival', from: '02-14', to: '03-10', items: [O('tangyuan', 'Tangyuan Hoodie', { top: '#FFF6E8', bottom: '#FFF6E8', shoes: '#F6A6C1', puffy: true, hat: 'beanie' }, ['all']), P('skylantern', 'Zodiac Lantern', 'prop', '#F2A33A')] },
  { k: 'val', n: 'Valentine’s Day', from: '02-10', to: '02-16', items: [O('cupid', 'Cupid Wings Outfit', { top: '#FFD1DC', bottom: '#FFFFFF', shoes: '#F6A6C1' }, ['all']), P('heartballoon', 'Heart Balloon', 'prop', '#E86A8A')] },
  { k: 'dragon', n: 'Dragon Boat Festival', from: '06-04', to: '06-11', items: [O('dragonboat', 'Dragon Boat Belt Outfit', { top: '#2E8B57', bottom: '#E8C072', shoes: '#2E8B57' }, ['all']), P('egg', 'Dragon Boat Sachet', 'prop', '#F7F0E0')] },
  { k: 'qixi', n: 'Qixi Festival', from: '08-05', to: '08-11', items: [O('starcape', 'Starry Sky Cape', { robe: '#1F2E5C', trim: '#C9B8FF' }, ['all']), P('sparkler', 'Sparkler', 'prop', '#FFE08A')] },
  { k: 'moon', n: 'Mid-Autumn Festival', from: '09-12', to: '09-18', items: [O('rabbit', 'Jade Rabbit Hoodie', { top: '#FFFFFF', bottom: '#FFD1DC', shoes: '#FFFFFF', puffy: true, hat: 'beanie' }, ['all']), P('tongs', 'Wentan Pomelo', 'prop', '#9AA3AE')] },
  { k: 'xmas', n: 'Christmas', from: '12-20', to: '12-26', items: [O('reindeer', 'Reindeer Hoodie', { top: '#8B5A3C', bottom: '#8B5A3C', shoes: '#5A3A2A', puffy: true, scarf: '#D24B4B', hat: 'beanie' }, ['all']), P('stocking', 'Candy Cane', 'prop', '#D24B4B')] },
];
// Wei & Yang Fortune Cookie（一句格言；不寫運勢、保證、一定、絕對、可以做到、法條）
// v528 幸運餅乾定稿（11-27）：一般 60 句、金色 8 句、節日 21 句
const COOKIES = ["Black and white on paper outlasts a hundred promises.", "The smallest print in a contract often matters most.", "Attorney Pochun Lin says: However well the deal goes, put it in the contract.", "Attorney Pochun Lin says: Across borders, we can talk in Chinese, English or Japanese.", "The day a formal demand letter arrives is the right day to call Wei & Yang.", "Pausing three seconds before you sign is a gift to yourself.", "A clear IOU keeps a friendship going.", "Let Wei & Yang guard the details while you grow your business.", "Evidence can’t talk, but it speaks for you.", "Asking up front beats regretting later.", "Attorney Pochun Lin says: The appendix matters as much as the main text.", "A good contract keeps good friends good friends.", "Court deadlines wait for no one. Check the date before anything else.", "Attorney Pochun Lin says: Circle the appeal deadline on any official decision.", "Attorney Pochun Lin says: Follow up a verbal promise with a written note.", "When a contract changes, reread every page.", "Save a screenshot today, skip an argument tomorrow.", "Attorney Pochun Lin says: The sooner you ask, the more options you have.", "Attorney Pochun Lin says: Even one comma in an English contract is worth asking about.", "Agreements within a family deserve to be written down too.", "A will written early saves your family worry.", "The articles of incorporation are the shareholders’ founding understanding.", "Attorney Pochun Lin says: After a board meeting, read the minutes.", "To keep good people, make the rules clear.", "A letter from the court? Don’t panic. We’ll read it with you page by page.", "Attorney Pochun Lin says: In a medical dispute, the records are the most honest witness.", "Protect your trade secrets so your good ideas pay off.", "Register your trademark early and avoid a fight over your brand.", "Attorney Pochun Lin says: What you say online counts too.", "Some things can’t be rushed. Some deadlines can’t be missed.", "Attorney Pochun Lin says: Set emotions aside and write the facts down.", "Treasure good neighbors, and read the community rules closely.", "Attorney Pochun Lin says: My years as a listed company’s General Counsel go into your contracts.", "Every document deserves a careful read to the end.", "Wei & Yang turns complicated situations into clear next steps.", "Secure your position before you negotiate. That’s your leverage.", "Attorney Pochun Lin says: The clearer the settlement, the cleaner the ending.", "Check the title before you buy a home.", "Photograph the place before you move in. It helps when you move out.", "Attorney Pochun Lin says: Taiwan and US law differ. Cross-border matters need both views.", "A good start begins with saying things clearly.", "As your company grows, your legal support should grow too.", "Attorney Pochun Lin says: A term sheet looks simple but is the hardest thing to change.", "Unpaid invoices are easier to collect the sooner you act.", "Wei & Yang believes most problems have a lawful way out.", "Attorney Pochun Lin says: Read the contract. There’s still time to be angry after.", "Keep the company seals safe, with clear rules on who uses them and how.", "An NDA is the best handshake before working together.", "Attorney Pochun Lin says: In a bilingual contract, state which language controls.", "Before you concede, write down your bottom line.", "With family matters in order, your mind can rest.", "A legal worry keeping you up? Ask Wei & Yang tomorrow.", "Attorney Pochun Lin says: Facing a scam? Stop, check, then call Wei & Yang.", "Before you transfer money, make one more call to confirm.", "Ask when in doubt. Asking isn’t embarrassing. Signing the wrong thing is.", "Attorney Pochun Lin says: Helping more people understand the law is why we built these islands.", "Before you partner up, agree on how you’d part ways.", "A well-written employee handbook halves your management headaches.", "Attorney Pochun Lin says: Every case is a major moment for a family or a company.", "YES, WE DO! That’s how Wei & Yang works."];
const GOLD_COOKIES = ["Attorney Pochun Lin says: Thank you for exploring every island. The law can be friendly.", "Attorney Pochun Lin says: I hope you never need a lawyer, but you’ll know who to call if you do.", "Attorney Pochun Lin says: A good lawyer wins cases, and a better one keeps them from happening.", "Attorney Pochun Lin says: Every engagement is trust, and I treasure it.", "Attorney Pochun Lin says: The law is a set of rules, and the foundation of a secure life.", "Attorney Pochun Lin says: The most important lesson from Taipei and New York: listen first.", "Attorney Pochun Lin says: May your contracts go smoothly and your family stay well.", "Attorney Pochun Lin says: YES, WE DO! is how I feel walking into the office every day."];
const FEST_COOKIES = {"cny": ["Wei & Yang wishes you a peaceful new year with everything in order.", "Attorney Pochun Lin says: May the new year bring you everything you wish for.", "Abundance and peace every year. Wei & Yang welcomes the spring with you."], "lantern": ["Happy Lantern Festival. May your days be full and complete.", "Attorney Pochun Lin says: May every lantern light the path you choose.", "Bright lanterns, a calm heart. Happy Lantern Festival from Wei & Yang."], "val": ["May you be loved well, and love well.", "Attorney Pochun Lin says: The most beautiful promise is two people building a good life together.", "Wei & Yang wishes every couple a sweet day."], "dragon": ["Wei & Yang wishes you a healthy, peaceful Dragon Boat Festival.", "Attorney Pochun Lin says: Dragon boats run on teamwork. So do great teams.", "Rice dumplings across the island. Health and peace to your family."], "qixi": ["May every longing be answered.", "Attorney Pochun Lin says: Treasure the people who keep their promises.", "Under the bright stars, Happy Qixi from Wei & Yang."], "moon": ["A full moon, a full table. Happy Mid-Autumn Festival from Wei & Yang.", "Attorney Pochun Lin says: May everyone you love be by your side.", "May tonight’s moon bring your family harmony and peace."], "xmas": ["Merry Christmas from Wei & Yang. May the warmth stay with you.", "Attorney Pochun Lin says: Thank you for this year together.", "May this year’s hard work bring next year’s good news."]};
const SIGN_IDX = new Set([3, 32, 39, 55, 58]);
const ckText = i => typeof i === 'string' ? ((FEST_COOKIES[i.split(':')[1]] || [])[+i.split(':')[2]] || '') : (COOKIES[i] || '');
const ckSign = (i, gold) => gold || (typeof i === 'string' ? /^(林律師說|Attorney Pochun Lin says)/.test(ckText(i)) : SIGN_IDX.has(i));


/* v542 飛艇看完採訪送的兩樣（不放進扭蛋機） */
const GIFTS = [P('mic', 'Golden Microphone', 'prop', '#F2C14E'), P('fr-tv', 'Wei & Yang TV Frame', 'frame', '#D9263A')];
const ALL0 = [...GIFTS, ...OUTFITS, ...EMOTES, ...FRAMES, ...HAIRS, ...PROPS, ...EFFECTS, ...STORE_ONLY.slice(1), ...STORE_FRAMES, ...Object.values(SEASON_BRIDGE).flat(), ...Object.values(SEASON_STORE).flat(), ...FESTS.flatMap(f => f.items)];
const ALL = ALL0.map(FX);
const BY = {}; for (const it of ALL) BY[it.id] = it;

// ---------- 日期（台北時間） ----------
const tp = () => { const d = new Date(Date.now() + 8 * 3600e3); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), key: d.toISOString().slice(0, 10), md: d.toISOString().slice(5, 10) } };
const season = () => { const m = tp().m; return m <= 3 ? 'winter' : m <= 6 ? 'spring' : m <= 9 ? 'summer' : 'autumn' };
const festNow = () => { const md = tp().md; return FESTS.filter(f => md >= f.from && md <= f.to) };

// ---------- 存檔 ----------
const KEY = 'wyGacha';
let S = load(); if (!S.stash) S.stash = []; if (!S.eggs) S.eggs = [];
function load() { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.v === 1) { const MAP = { 'fr-gold': 'fr-book', 'fr-lace': 'fr-letter', 'fr-star': 'fr-portal', 'fr-sea': 'fr-mirror', 'fr-sakura': 'fr-scale', 'fr-gavel': 'fr-award' }; if (s.own) { for (const k in MAP) if (s.own[k]) { delete s.own[k]; s.own[MAP[k]] = 1 } delete s.own['fr-store'] } return s } } catch (e) { } return { v: 1, day: '', used: [], st: 0, stamps: [], own: {}, cookies: [], eggs: [], pity: 0, fc: 0, eq: {}, tip: 0, store: 0 } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } }
function today() { const k = tp().key; if (S.day !== k) { S.day = k; S.used = []; S.st = 0; save() } }
const exportCode = () => { const j = JSON.stringify(S); return btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
const importCode = c => { try { const b = c.trim().replace(/-/g, '+').replace(/_/g, '/'); const j = JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4))))); if (j && j.v === 1 && j.own) { S = j; save(); applyEquip(); return true } } catch (e) { } return false };

// ---------- 抽獎規則 ----------
const pick = a => a[Math.floor(Math.random() * a.length)];
function featured(mi) { const pool = poolFor(mi, 'small').concat(poolFor(mi, 'outfit')); const h = [...(tp().key + mi)].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7); return pool[h % pool.length] }
function poolFor(mi, tier) {
  const pair = MACH[mi].join('-'); const se = SEASON_BRIDGE[season()];
  if (tier === 'outfit') return OUTFITS.filter(o => o.where.includes(pair)).concat(se.filter(x => x.cat === 'outfit'));
  if (tier === 'small') return [...PROPS, ...EFFECTS, ...se.filter(x => x.cat !== 'outfit')];
  return [...EMOTES, ...FRAMES, ...HAIRS];
}
function roll(mi) {
  const fest = festNow(); S.fc = (S.fc || 0) + 1;
  if (fest.length && S.fc >= 3) { const pool = fest.flatMap(f => f.items).filter(x => !S.own[x.id]); if (pool.length) { S.fc = 0; return pick(pool) } }
  S.pity = (S.pity || 0) + 1;
  /* v535 機率（陳老闆 12-01 13:48 定）：服裝 10%（連 10 顆沒出就給服裝）、小物 22%、動作 15%、相框 13%、髮色 10%、幸運餅乾 30% */
  let r = Math.random(); let tier = r < .10 ? 'outfit' : r < .32 ? 'small' : r < .47 ? 'emote' : r < .60 ? 'frame' : r < .70 ? 'hair' : 'cookie'; if (S.pity >= 10) tier = 'outfit';
  if (tier === 'outfit') S.pity = 0;
  if (tier === 'cookie') return { id: 'cookie', name: 'Wei & Yang Fortune Cookie', cat: 'cookie' };
  if (tier === 'emote' || tier === 'frame' || tier === 'hair') return pick(tier === 'emote' ? EMOTES : tier === 'frame' ? FRAMES : HAIRS);
  const pool = poolFor(mi, tier); const fe = featured(mi); if (pool.includes(fe) && Math.random() < .25) return fe;
  return pick(pool);
}
function storeRoll(allColors) {
  /* v535 本店機率（12-01 13:48 定）：本店服裝 20%、本店小物 45%、本店相框 25%、Golden Fortune Cookie 10% */
  const se = SEASON_STORE[season()]; const bridgeOut = OUTFITS.filter(o => !o.where.includes('store'));
  const all = [...STORE_ONLY, ...se, ...bridgeOut].filter(x => !S.own[x.id]);
  const outs = all.filter(x => x.cat === 'outfit'), smalls = all.filter(x => x.cat !== 'outfit'), sf = STORE_FRAMES.filter(x => !S.own[x.id]);
  if (allColors) { const top = all.filter(x => x.cat === 'outfit' || SEASON_LIMITED.has(x.id)); if (top.length) return pick(top) }
  const r = Math.random(); const want = r < .20 ? outs : r < .65 ? smalls : r < .90 ? sf : null;
  if (want && want.length) return pick(want);
  const any = [...outs, ...smalls, ...sf]; if (r < .90 && any.length) return pick(any);
  return { id: 'goldcookie', name: 'Golden Fortune Cookie', cat: 'goldcookie' };
}
function stampAdd(col) { if ((S.st || 0) >= 2) return false; S.st = (S.st || 0) + 1; S.stamps.push(col); return true }
function grant(it, col) { // 回傳 {dup, stamp}
  if (it.cat === 'cookie') { let i = Math.floor(Math.random() * COOKIES.length); const fz = festNow().filter(f => FEST_COOKIES[f.k]); if (fz.length && Math.random() < 1 / 3) { const f = fz[0].k; const L = FEST_COOKIES[f]; S.fck = (S.fck || 0) + 1; i = 'f:' + f + ':' + (S.fck % L.length) } S.cookies.push(i); it.text = ckText(i); it.sign = ckSign(i); it.fest = typeof i === 'string' ? (FESTS.find(x => x.k === i.split(':')[1]) || {}).n : ''; return { dup: false } }
  if (it.cat === 'goldcookie') { it.text = pick(GOLD_COOKIES); it.sign = true; return { dup: false } }
  if (S.own[it.id]) { const st = col ? stampAdd(col) : false; return { dup: true, stamp: st } }
  S.own[it.id] = 1; if (it.cat === 'outfit') { try { localStorage.setItem('wyOutfit1', '1'); localStorage.setItem('wyMainN', String(OUTFITS.slice(0, 13).filter(o => S.own[o.id]).length)) } catch (e) { } } return { dup: false };
}

// ---------- 介面 ----------
const CSS = `#wyGacha .feat{margin:4px auto 10px;padding:12px 12px 10px;border-radius:20px;background:radial-gradient(circle at 12px 12px,#F3E2BC 1.4px,transparent 1.6px) 0 0/18px 18px,#FFF9EC;border:3px solid #E6C27A;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 4px #7CCBB4,0 4px 0 #C99A45}
#wyGacha .feat .ic{width:60px;height:60px;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 24px/1 inherit;color:#fff;border:3px solid #fff;box-shadow:0 0 0 3px #E6C27A,0 4px 0 3px #C99A45}
#wyGacha .ckwrap{position:relative;padding:0;overflow:hidden;border-radius:18px;aspect-ratio:720/900;width:min(100%,46vh);margin:0 auto;display:block}
#wyGacha .ckwrap img{width:100%;height:100%;object-fit:cover;display:block}
#wyGacha .ckwrap .ckname{position:absolute;left:0;right:0;bottom:8px;text-align:center;color:#1A2A66;font-size:14px;text-shadow:0 1px 0 #fff}
#wyGacha .ckslip{position:absolute;left:5%;right:5%;top:5%;background:#FFFBF0;border:3px solid #D9B25A;border-radius:4px;padding:10px 10px 30px;box-shadow:0 10px 24px rgba(20,60,90,.28);transform:rotate(-1.5deg);animation:wyCkIn .7s cubic-bezier(.2,.9,.3,1.2) both}
#wyGacha .ckslip.gold{border:7px double #C9962E}
#wyGacha .ckslip p{margin:0;text-align:center;color:#1A2A66;font-size:clamp(14px,4.3vw,18px);line-height:1.4;-webkit-text-stroke:.4px #1A2A66}
#wyGacha .ckslip p span{display:block}
#wyGacha .ckslip .seal{position:absolute;left:4px;bottom:0;width:40px;height:40px;background:url(wy-seal-red.png) center/100% 100% no-repeat;color:transparent;font-size:0;text-decoration:none}
#wyGacha .ckslip .firm{position:absolute;right:8px;bottom:4px;color:#6B5A3A;font-size:10px;text-decoration:none}
#wyGacha .ckslip .sig{position:absolute;right:10px;bottom:16px;color:#1A2A66;font-size:16px;font-style:normal}
#wyGacha .ckslip .fest{position:absolute;left:10px;top:-11px;background:#B8322A;color:#fff;font-style:normal;font-size:11px;padding:2px 8px;border-radius:999px}
@keyframes wyCkIn{from{transform:translateY(40px) scale(.6) rotate(4deg);opacity:0}to{transform:rotate(-1.5deg);opacity:1}}
#wyGacha{position:fixed;inset:0;z-index:9300;display:flex;align-items:center;justify-content:center;background:rgba(15,25,55,.38)}
#wyGacha .gc{position:relative;width:min(92vw,420px);max-height:90dvh;overflow:auto;padding:16px 16px 14px;font-family:WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#4A3420}
#wyGacha .h2{font:900 19px/1.3 inherit;color:var(--d,#1A2C66);margin:2px 0 8px}
#wyGacha .tx{font:700 14.5px/1.6 inherit;margin:0 0 10px}
#wyGacha .mc{display:flex;justify-content:center;margin:6px 0 10px}
#wyGacha .knob{position:relative;width:112px;height:112px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 50% 28%,#FFF1B8,#F2C34E 55%,#C98F1F);box-shadow:0 0 0 3.5px #E6C27A,0 7px 0 3.5px #C99A45;cursor:pointer;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
#wyGacha .knob:before{content:"";position:absolute;left:14px;right:14px;top:46px;height:20px;border-radius:10px;background:#fff;box-shadow:0 2px 0 #C99A45}
#wyGacha .knob.go{transform:rotate(360deg)}
#wyGacha .egg{width:64px;height:78px;margin:6px auto;border-radius:50% 50% 50% 50%/58% 58% 42% 42%;background:linear-gradient(var(--e1) 0 50%,var(--e2) 50% 100%);box-shadow:inset -6px -6px 0 rgba(0,0,0,.08),0 5px 0 rgba(0,0,0,.12);animation:gEgg .6s cubic-bezier(.3,1.5,.5,1)}
@keyframes gEgg{0%{transform:translateY(-60px) scale(.6);opacity:0}100%{transform:none;opacity:1}}
#wyGacha .crack{animation:gCrack .7s ease-in-out}@keyframes gCrack{0%,100%{transform:none}20%{transform:rotate(-12deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(8deg)}}
#wyGacha .prize{margin:8px auto 10px;padding:12px;border-radius:20px;background:#fff;border:3px solid #fff;box-shadow:0 0 0 2.5px var(--l,#B4C6EC),0 4px 0 2.5px var(--m,#5277CC);text-align:center;animation:gEgg .5s}
#wyGacha .prize .ic{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 26px/1 inherit;color:#fff;border:3px solid #fff;box-shadow:0 0 0 3px #E6C27A,0 4px 0 3px #C99A45}
#wyGacha .prize b{display:block;font:900 18px/1.3 inherit;color:#1A2C66}#wyGacha .prize small{display:block;font:700 12.5px/1.5 inherit;color:#8A6424;margin-top:3px}
#wyGacha .note{font:800 14px/1.6 inherit;background:#FFF3D2;border-radius:14px;padding:8px 12px;margin:8px 0;color:#6B4A14;text-align:center}
#wyGacha .stp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 10px}#wyGacha .stp i{width:30px;height:30px;border-radius:50%;border:2.5px dashed #E2C88C;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:7.5px;line-height:1;white-space:nowrap;letter-spacing:-.3px;overflow:hidden;color:#fff}/* 12-17 08:3x：原本 font 簡寫寫成 inherit 整行無效，字變大跑出圓圈 */
#wyGacha .stp i.on{border:2.5px solid #fff;box-shadow:0 0 0 2px #E6C27A}
#wyGacha .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px}
#wyGacha .row button,#wyGacha .bt{min-width:120px;padding:10px 16px;font:900 15px inherit;border-radius:999px;cursor:pointer}
#wyGacha .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:4px 0 10px}
#wyGacha .it{position:relative;padding:6px 2px;border-radius:14px;background:#fff;border:2px solid #fff;box-shadow:0 0 0 2px #EBD9B0;text-align:center;font:800 11px/1.25 inherit;color:#4A3420;cursor:pointer;min-height:64px}
#wyGacha .it i{display:block;width:30px;height:30px;margin:0 auto 4px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #E6C27A}
#wyGacha .it.off{color:#B9AA8C;cursor:default}#wyGacha .it.off i{background:#E9E2D2!important;box-shadow:0 0 0 1.5px #D8CDB4}#wyGacha .it.off i:after{content:"?";display:block;font:900 15px/26px inherit;color:#fff}
#wyGacha .it.on{box-shadow:0 0 0 3px #5277CC}
#wyGacha .tabs{display:flex;gap:5px;flex-wrap:wrap;margin:2px 0 8px}#wyGacha .tabs button{flex:1;min-width:60px;padding:6px 4px;border-radius:999px;border:2px solid #fff;background:#FFF3D2;box-shadow:0 0 0 2px #E6C27A;font:900 12.5px inherit;color:#8A6424;cursor:pointer}#wyGacha .tabs button.on{background:#5277CC;color:#fff}
#wyGacha textarea,#wyGacha input{width:100%;box-sizing:border-box;border-radius:12px;border:2px solid #E6C27A;padding:8px;font:700 12px/1.4 WYRound,monospace}
#wyGacha .x{position:absolute}`;
let ov = null, onClose = null;
function panel(isle, title, html, after) {
  if (!document.getElementById('wyGachaCss')) { const s = document.createElement('style'); s.id = 'wyGachaCss'; s.textContent = CSS; document.head.appendChild(s) }
  closePanel(true);
  ov = document.createElement('div'); ov.id = 'wyGacha'; ov.dataset.isle = isle || 'castle';
  const I = ISL[isle] || ISL.castle;
  ov.innerHTML = `<div class="gc" style="--m:${I[1]}"><h2 class="h2">${title}</h2>${html}<button type="button" class="gx" aria-label="Close">×</button></div>`;
  ov.querySelector('.gx').onclick = () => closePanel(); const t0 = performance.now(); ov.addEventListener('click', e => { if (e.target === ov && performance.now() - t0 > 600) closePanel() }); /* 12-12：剛打開 0.6 秒內不因「點外面」關掉（手機觸控補發的相容 click 會誤關） */
  document.body.appendChild(ov);
  try { const L = window.wyLetterDress; if (L) L(ov, isle || 'castle') } catch (e) { }
  if (after) after(ov.querySelector('.gc'));
  return ov.querySelector('.gc');
}
function closePanel(silent) { cheerOff(); if (!ov) return; const f = onClose; ov.remove(); ov = null; onClose = null; if (!silent && f) f() }
const sfx = k => { try { window.wySfx && window.wySfx(k) } catch (e) { } };
const catName = { outfit: 'Outfit', emote: 'Emote', frame: 'Photo Frame', hair: 'Hair Color', prop: 'Handheld Item', effect: 'Walking Effect', follower: 'Buddy', cookie: 'Fortune Cookie', goldcookie: 'Golden Fortune Cookie' };
const icon = it => { const c = it.fit ? (it.fit.robe || it.fit.gown || it.fit.qipao || it.fit.coat || it.fit.top || it.fit.yukata || it.fit.velvet || it.fit.iceCoat || it.fit.nurseDress || '#E8C072') : (it.look || '#F2C14E'); const ch = { outfit: '👗', emote: '💃', frame: '🖼', hair: '💇', prop: '✋', effect: '👣', follower: '🐾', cookie: '🥠', goldcookie: '🥠' }[it.cat] || '🎁'; return `<div class="ic" style="background:${c};${(()=>{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return /^#(FFF|F[0-9A-F]F)/i.test(c);const v=parseInt(m[1],16);return .299*(v>>16)+.587*(v>>8&255)+.114*(v&255)>190})() ? 'color:#6B4A1C' : ''}">${ch}</div>` };
const say = (it, r) => r.dup ? (r.stamp ? 'Already have this one. Stamped for the record!' : 'You already have this. Keep it as a souvenir.') : it.cat === 'frame' ? 'This frame can hold your photo. Want to try?' : it.cat === 'outfit' ? 'This one’s rare! Try it on in My Collection!' : it.cat === 'cookie' || it.cat === 'goldcookie' ? 'Here, crack it open and see what it says.' : (it.cat === 'prop' || it.cat === 'effect' || it.cat === 'follower') ? 'So cute! Switch to it anytime in My Collection.' : 'Added to your collection!';
function slipHTML(it) {
  const g = it.cat === 'goldcookie'; const t = it.text || ''; const k = t.indexOf(': ');
  const lines = t.length > 40 && k > 0 ? [t.slice(0, k + 1), t.slice(k + 1)] : [t];
  return `<div class="ckslip${g ? ' gold' : ''}">${it.fest ? `<i class="fest">${it.fest}</i>` : ''}<p class="wy-hand">${lines.map(l => `<span>${l}</span>`).join('')}</p>${it.sign ? '<em class="wy-hand sig">Pochun Lin</em>' : ''}<u class="wy-hand seal">有法度</u><s class="wy-hand firm">Wei & Yang International Law Firm</s></div>`;
}
function prizeHTML(it, r) {
  if (it.cat === 'cookie' || it.cat === 'goldcookie') return `<div class="prize ckwrap"><img src="${it.cat === 'goldcookie' ? 'ck-shell.jpg' : 'ck-petal.jpg'}" alt="">${slipHTML(it)}<b class="ckname">${it.name}</b></div>`;
  { const sx = ['outfit', 'hair', 'emote'].includes(it.cat) ? '-' + (((window.wyAvatarProfile || {}).gender === 'female') ? 'f' : 'm') : ''; const fr = it.cat === 'frame'; const w = fr ? 120 : 132, h = fr ? 150 : 132; return `<div class="prize"><div style="width:${w}px;height:${h}px;margin:0 auto 6px;display:flex;align-items:center;justify-content:center"><img src="gi-${it.id}${sx}${fr ? '.en' : ''}.webp?v=896" alt="${it.name}" style="max-width:${w}px;max-height:${h}px;object-fit:contain;filter:drop-shadow(0 3px 5px #0003)" onerror="this.outerHTML=this.dataset.fb" data-fb='${icon(it).replace(/'/g, '&#39;')}'></div><b>${it.name}</b><small>${catName[it.cat] || ''}${r.dup ? ' · Already collected' : ''}</small></div>` }/* 12-17 sync zh: prize thumbnail */
  return `<div class="prize">${icon(it)}<b>${it.name}</b><small>${catName[it.cat] || ''}${r.dup ? ' · Already collected' : ''}</small></div>`;
}

// ---------- 橋上扭蛋 ----------
/* 12-12 陳老闆核可新流程：不再點機台開面板。走近出現「☀ 轉扭蛋」→ 鏡頭轉正面 → 按發光旋鈕開始轉（原旋鈕面板移除） */
function openMachine(mi) { const M = machines.find(x => x.mi === mi); if (M) promptGo(M) }
/* 原 openMachine 旋鈕 onclick 那段，抽成共用：today／used／roll／egg／spinShow／askEgg，邏輯不變 */
function spinGo(mi, onStart) {
  const [a, b] = MACH[mi]; const A = ISL[a], B = ISL[b]; sfx('spin');
  setTimeout(() => {
    today(); if (S.used.includes(mi) || S.used.length >= 3) { onStart && onStart(false); return }
    S.used.push(mi); const first = S.used.length === 1; let stamp = false; if (first) stamp = stampAdd(A[1]);
    const it = roll(mi); const tier = it.cat === 'outfit' || SEASON_LIMITED.has(it.id) || festNow().some(f => f.items.includes(it)) ? 'r' : 'n';
    const egg = { m: mi, id: it.id, it: it.cat === 'cookie' ? it : null, c: [A[1], B[1]], t: tier }; S.tip = 1; save(); try { window.wyTrack && window.wyTrack('gacha_spin', { machine: mi }) } catch (e) { }
    closePanel(true);
    const M = machines.find(x => x.mi === mi);
    onStart && onStart(true);
    spinShow(M, egg, obj => askEgg(egg, obj, a === 'castle' ? b : a, stamp));
  }, 650);
}
/* v553 角色先往旁邊讓一步（不擋扭蛋出口）；12-12 抽成共用：按「轉扭蛋」後先讓一步再轉鏡頭，旋鈕、發光圈、手套按我不被人物擋住 */
/* 12-12 far＝轉扭蛋正面鏡頭：人物先讓到機台外側（側距 3.2，正面鏡頭裡站在機台旁、不擋機身）；走不到才照原本 1.7 */
function stepAside(M, far) { let camSide = 1; const gp = M.g.getWorldPosition(new T.Vector3()); try { const F0 = machFrame(M); const ac = ctx.actor(); const tryAt = (sgn, lat) => gp.clone().addScaledVector(F0.fr, 2.5).addScaledVector(F0.rx, (lat || 1.7) * sgn); const ok = q => { try { return !ctx.walkAllowed || ctx.walkAllowed(q.x, q.z) } catch (e) { return true } }; let tgt = null; for (const [sg, lat] of (far ? [[1, 3.2], [-1, 3.2], [1, 1.7], [-1, 1.7]] : [[1, 1.7], [-1, 1.7]])) { const q = tryAt(sg, lat); if (ok(q)) { tgt = q; camSide = sg; break } }
    if (ac && tgt) { const a0 = ac.position.clone(); const lp = ac.parent ? ac.parent.worldToLocal(tgt.clone()) : tgt; const st0 = performance.now(); const face = Math.atan2(gp.x - tgt.x, gp.z - tgt.z); const mv = () => { const k = Math.min(1, (performance.now() - st0) / 450); const e = 1 - Math.pow(1 - k, 3); ac.position.x = a0.x + (lp.x - a0.x) * e; ac.position.z = a0.z + (lp.z - a0.z) * e; if (k >= 1) ac.rotation.y = face; if (k < 1) requestAnimationFrame(mv) }; ac.position.x = a0.x; mv(); ac.position.x = lp.x; ac.position.z = lp.z; ac.updateMatrixWorld(true); ac.position.x = a0.x; ac.position.z = a0.z; ac.__wyStep = { x: lp.x, z: lp.z } } } catch (e) { } return camSide }
/* v550 陳老闆：從哪個方向靠近扭蛋機都一樣，鏡頭自己滑到扭蛋機正前方（動森、寶可夢互動的做法） */
function machFrame(M) { const g = M.g; g.updateMatrixWorld(true); const q = g.getWorldQuaternion(new T.Quaternion()); const fr = new T.Vector3(0, 0, 1).applyQuaternion(q); fr.y = 0; fr.normalize(); const rx = new T.Vector3(1, 0, 0).applyQuaternion(q); rx.y = 0; rx.normalize(); const gp = g.getWorldPosition(new T.Vector3()); let H = M.__H; if (!H) { try { const bb = new T.Box3().setFromObject(g); H = Math.max(3, Math.min(9, bb.max.y - bb.min.y)) } catch (e) { H = 6 } M.__H = H } return { fr, rx, gp, H } }
function camFront(M, ms, side) { try { const { fr, rx, gp, H } = machFrame(M); const D = Math.max(8.5, H * 1.45); const c = gp.clone().addScaledVector(fr, D).addScaledVector(rx, -D * .22 * (side || 1)); c.y = gp.y + H * .62; const L = gp.clone().addScaledVector(fr, .6); L.y = gp.y + H * .42; window.wyCamTo && window.wyCamTo([c.x, c.y, c.z], [L.x, L.y, L.z], ms || 600) } catch (e) { } }
/* 12-12 陳老闆：按「轉扭蛋」→ 鏡頭 0.6 秒滑到機台正前方（不偏、置中），機台撐滿畫面（寬約 8 成、高約 7 成，取較小者） */
function camFocus(M, ms) { try { const { fr, gp } = machFrame(M); const ws = M.g.getWorldScale(new T.Vector3()).x; const lux = M.mi === 'store'; const R = (lux ? 1.2 : 1.15) * ws, TOP = (lux ? 4.3 : 4.0) * ws; const cam = camNow(); const tv = Math.tan(((cam && cam.fov) || 50) * Math.PI / 360), asp = innerWidth / innerHeight;
  const D = R + Math.max(R / (tv * asp) / .8, TOP / 2 / tv / .7); const yc = gp.y + TOP * .5; const c = gp.clone().addScaledVector(fr, D); c.y = yc; window.wyCamTo && window.wyCamTo([c.x, c.y, c.z], [gp.x, yc, gp.z], ms || 600) } catch (e) { } }
/* 12-12 正面專注：focusM＝正在轉的這台。期間所有今日主打立牌（含樣品、金光）、轉扭蛋按鈕、蛋數小卡、開蛋提示都收起，只留旋鈕「按我」；整段結束或取消才恢復 */
let focusM = null;
function focusOff() { const M = focusM; focusM = null; exitBtn(false); document.body.classList.remove('wyGachaFocus'); if (M) { M.__said = false; M.__am = 0; M.__tg = null; M.__fv = 0 } }
/* 「✕ 離開」：同室外全景鈕（#wyIslePano）的樣式（直接沿用它的 inline 樣式），放右側按鈕欄最上面一格 */
function exitBtn(on) { let b = document.getElementById('wyGachaExit'); if (!on) { if (b) b.remove(); return } if (b) return; b = document.createElement('button'); b.type = 'button'; b.id = 'wyGachaExit'; b.textContent = '✕ Not now'; b.setAttribute('aria-label', 'Not now: leave the capsule machine'); /* 12-13 陳老闆 04:52 */
  const ip = document.getElementById('wyIslePano'); b.style.cssText = (ip && ip.style.cssText) || 'position:fixed;right:10px;z-index:60;min-width:58px;padding:7px 12px;border-radius:999px;border:2px solid #E6C27A;background:#1A2B4C;color:#fff;font:700 14px/1.2 WYRound,system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 3px 10px #0003';
  b.style.display = 'block'; b.style.visibility = 'visible'; b.style.opacity = '1'; b.style.pointerEvents = 'auto'; b.style.top = 'auto'; b.style.right = 'auto'; b.style.left = '50%'; b.style.transform = 'translateX(-50%)'; b.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + 18px)'; b.style.whiteSpace = 'nowrap'; b.style.zIndex = '9160'; /* 12-13：畫面最下方置中（正面鏡頭機台約佔畫面高 7 成、置中，不擋機台） */
  b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); exitFocus() }); document.body.appendChild(b) }
/* 按「✕ 離開」：不扭蛋；鏡頭 0.6 秒反向滑回按前的位置、主角回到原位，結束後恢復跟隨與所有收起的東西 */
function exitFocus() { if (!stage || stage.spin) return; const st = stage; clearInterval(camWatch); exitBtn(false); endStage(false); const a = ctx.actor && ctx.actor();
  try { if (st.cs) window.wyCamTo && window.wyCamTo(st.cs.p, st.cs.l, 600) } catch (e) { }
  if (a && st.o0) { const f0 = a.position.clone(), t0 = performance.now(), r0 = a.rotation.y; const mv = () => { const k = Math.min(1, (performance.now() - t0) / 600), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; a.position.x = f0.x + (st.o0.x - f0.x) * e; a.position.z = f0.z + (st.o0.z - f0.z) * e; if (k >= 1) a.rotation.y = st.r0; if (k < 1) requestAnimationFrame(mv) }; mv() }
  setTimeout(() => { try { window.wyCamBack && window.wyCamBack() } catch (e) { } focusOff(); st.M.__said = false }, 640) }
let camWatch = 0; function camWatchStart() { clearInterval(camWatch); let n = 0; camWatch = setInterval(() => { if (!ov && !showing && !stage) { if (++n >= 2) { clearInterval(camWatch); try { window.wyCamBack && window.wyCamBack() } catch (e) { } focusOff() } } else n = 0 }, 300) }
/* v542 出蛋演出（12-03 定稿五點）：鏡頭對準出口；金蛋門晃兩下；彈兩下、長腳、抖一抖、轉身眨眼；金蛋反光掃過；機內滾不超過 2 秒 */
let showing = false;
function spinShow(M, egg, done0) {
  if (!M || !ctx) { done0(null); return } if (typeof M.mi === 'number') { try { realize(M) } catch (e) { console.error('realize', e) } } const done = o => { if (typeof M.mi === 'number') setTimeout(() => { try { unrealize(M) } catch (e) { } }, 400); done0(o) };
  if (!M.door || !M.m) { done(null); return }
  showing = true; EF.eggInit(T); const g = M.g; g.updateMatrixWorld(true);
  const dp = new T.Vector3(); M.door.getWorldPosition(dp);
  const q = g.getWorldQuaternion(new T.Quaternion()); const fr = new T.Vector3(0, 0, 1).applyQuaternion(q); fr.y = 0; fr.normalize(); const sd = new T.Vector3(-fr.z, 0, fr.x);
  const gp = g.getWorldPosition(new T.Vector3()); let land = gp.clone().addScaledVector(fr, 2.25).addScaledVector(sd, .35);
  /* 蛋落在角色腳前（12-03 定）；鏡頭從側面同時看到出口、蛋和角色 */
  /* v553 陳老闆：角色先往旁邊讓一步，不擋扭蛋出口；鏡頭在另一側拉近看機器正面和出口 */
  const foc = focusM === M; /* 12-12 陳老闆：轉扭蛋正面專注中 → 扭蛋過程維持同一個正面鏡頭（整台機器置中、完整入鏡），人物留在機台外側不擋機身 */
  let camSide = stepAside(M, foc);
  try { const ac = ctx.actor(); const ap = ac.getWorldPosition(new T.Vector3()); if (ac.__wyStep && ac.parent) { const w = ac.parent.localToWorld(new T.Vector3(ac.__wyStep.x, ac.position.y, ac.__wyStep.z)); ap.x = w.x; ap.z = w.z; ac.__wyStep = null } const v = new T.Vector3(dp.x - ap.x, 0, dp.z - ap.z); const L = v.length(); const inFront = (ap.x - gp.x) * fr.x + (ap.z - gp.z) * fr.z > 1.2; if (!foc && inFront && L > 1.6 && L < 7) { v.normalize(); land = ap.clone().addScaledVector(v, Math.min(1.1, L * .45)) } } catch (e) { }
  land.y = (() => { try { return ctx.surfaceY(land.x, land.z) } catch (e) { return gp.y } })() + .05;
  const mid = new T.Vector3((dp.x + land.x) / 2, 0, (dp.z + land.z) / 2); const ax = new T.Vector3(land.x - dp.x, 0, land.z - dp.z).normalize(); let sv = new T.Vector3(-ax.z, 0, ax.x); const rx = new T.Vector3(1, 0, 0).applyQuaternion(q); if (sv.dot(rx) > 0) sv.negate(); // 鏡頭在主打小牌的另一側，不會被擋
  const sg = M.sign ? M.sign.getWorldPosition(new T.Vector3()) : null; if (sg && sv.dot(new T.Vector3(sg.x - mid.x, 0, sg.z - mid.z)) > 0) sv.negate();
  /* v550：鏡頭在扭蛋機正前方稍微偏一邊（主打小牌的另一側），整台機器、出口和蛋都看得到 */
  if (foc) camFocus(M, 700); else try { const F = machFrame(M); const D = Math.max(6, F.H * 1.12); const side = F.rx.clone().multiplyScalar(-camSide); const c = mid.clone().addScaledVector(F.fr, D * .9).addScaledVector(side, D * .32); c.y = land.y + F.H * .45; window.wyCamTo && window.wyCamTo([c.x, c.y, c.z], [(dp.x + mid.x) / 2, land.y + F.H * .26, (dp.z + mid.z) / 2], 700) } catch (e) { }
  const o = EF.makeEgg(egg.t, egg.c[0], egg.c[1]); o.visible = false; const SC = 1.6; o.scale.setScalar(SC * .75); (g.parent || ctx.scene).add(o);
  const MB = M.m; const s0 = MB.scale.clone(); const r0 = M.door.userData.rest || 0; const gold = egg.t === 'r';
  const tW = 1.0, tR = 1.6, tWob = gold ? 1.0 : 0, tOpen = .25, tPop = 1.0, tLeg = 1.4;
  const t1 = tW, t2 = t1 + tR, t3 = t2 + tWob, t4 = t3 + tOpen * .4, t5 = t4 + tPop, t6 = t5 + tLeg;
  const st = performance.now(); let popd = false, legd = false;
  const step = () => {
    const t = (performance.now() - st) / 1000;
    if (t < t1) { const b = Math.sin(t * 9) * Math.exp(-t * 2.2); MB.scale.set(s0.x * (1 + b * .06), s0.y * (1 - b * .08), s0.z * (1 + b * .06)) } else MB.scale.copy(s0);
    MB.rotation.z = t > t1 && t < t2 ? Math.sin(t * 40) * .006 : (t > t2 && t < t3 ? Math.sin(t * 30) * .004 : 0);
    if (t > t2 && t < t3) M.door.rotation.x = r0 - Math.abs(Math.sin((t - t2) * Math.PI * 2)) * .22;
    if (t >= t3) { const k = Math.min(1, (t - t3) / tOpen); M.door.rotation.x = r0 + (-1.25 - r0) * (1 - Math.pow(1 - k, 3)) * (t > t6 + .6 ? Math.max(0, 1 - (t - t6 - .6) / .5) : 1) }
    if (t >= t4 && t < t5) { if (!popd) { popd = true; o.visible = true; sfx('pop') } const k = (t - t4) / tPop; o.position.lerpVectors(dp, land, k); let y = dp.y * (1 - k) + land.y * k + Math.sin(Math.min(1, k * 1.5) * Math.PI) * .45; if (k > .66) y = land.y + Math.abs(Math.sin((k - .66) * Math.PI * 3)) * .3 * (1 - k) * 3; o.position.y = y + .3 * SC * .75; o.rotation.x = k < .66 ? -k * Math.PI * 2 : 0; o.scale.setScalar(SC * (.75 + .25 * k)) }
    if (t >= t5) { if (!legd) { legd = true; sfx('puyo') } const t2b = t - t5; const k = Math.min(1, t2b / .35); o.userData.legs.scale.setScalar(Math.max(.01, k < 1 ? k * 1.25 - .25 * Math.sin(k * Math.PI) : 1)); o.position.y = land.y + (.22 + k * .24 + (t2b > .4 && t2b < .9 ? Math.sin(t2b * 40) * .015 : 0)) * SC; o.rotation.z = (t2b > .4 && t2b < .9) ? Math.sin(t2b * 45) * .12 : 0; o.rotation.y = Math.atan2(fr.x, fr.z) - .6 * Math.min(1, Math.max(0, (t2b - .8) / .3)); const bl = (t2b > 1.0 && t2b < 1.12); o.userData.eyes.scale.y = bl ? .12 : 1;
      if (gold) { const sh = o.userData.shine; const kk = Math.min(1, Math.max(0, (t2b - .6) / .6)); sh.material.opacity = Math.sin(kk * Math.PI) * .6; sh.position.y = .32 - kk * .64; sh.scale.setScalar(Math.max(.05, Math.sqrt(Math.max(0, 1 - Math.pow(sh.position.y / .33, 2))))) } }
    if (t < t6 + 1.2) requestAnimationFrame(step); else { MB.scale.copy(s0); MB.rotation.z = 0; M.door.rotation.x = r0; showing = false; done(o) }
    if (t >= t6 && !step.cb) { step.cb = 1; if (gold) sfx('shine') }
  };
  requestAnimationFrame(step);
}
/* v542 扭到蛋就問：現在開還是收起來（信紙顏色跟所在島；寫附近那個人的名字） */
function nearIsle() { try { const a = ctx.actor(); if (!a) return 'castle'; const G = window.__wyGame; if (G && G.inside && G.inside()) { const r = G.room && G.room(); return typeof r === 'number' && r > 0 ? IDX[r] : 'castle' } const p = a.getWorldPosition(new T.Vector3()); let best = 'castle', bd = 1e9; ctx.xy.forEach((q, i) => { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < bd) { bd = d; best = IDX[i] } }); return best } catch (e) { return 'castle' } }
function askEgg(egg, obj, isle, stamp) {
  /* 14:1x 陳老闆：選「Teleport and open it」直接播最近那一館的傳送門轉場送進館內（不再自己走）；知識島沒有館 → 送城堡。提示寫清楚會被傳送到哪、找誰 */
  const nk0 = nearIsle(), dk = nk0 === 'know' ? 'castle' : nk0, who = STAFF[dk] || 'Professor Dream'; const kind = egg.t === 'r' ? 'a golden egg' : egg.t === 's' ? 'a pearl egg' : 'an egg';
  const place = dk === 'castle' ? 'Wei & Yang Castle' : (ISLN[dk] || 'the nearest hall') + ' hall';
  const c = panel(dk || isle, `You got ${kind}!`/* 15:5x 主線：郵票島名跟要傳送去的館一致（原本用機台所在的島，醫療機台會標訴訟島） */, `<p class="tx" style="text-align:center">Curious what’s inside?<br>Your portal is ready.<br><span style="white-space:nowrap">One tap to <b>${place}</b>.</span><br><span style="white-space:nowrap">${who} will open it with you!</span></p>${stamp ? `<div class="note">Today’s spin earns you a YES, WE DO! stamp</div>` : ''}<div class="row"><button type="button" class="bt go">Teleport and open it</button><button type="button" class="bt keep">Save it for later</button></div>`);
  let decided = false;
  const fin = how => { if (decided) return; decided = true; closePanel(true); try { window.wyCamBack && window.wyCamBack() } catch (e) { }
    if (how === 'go') { S.eggs.push(egg); save(); if (obj) { folEgg = obj; folEgg.userData.tier = egg.t } eggHint(true); const di = IDX.indexOf(dk); setTimeout(() => { try { const G = window.__wyGame; if (G && G.enter && !(G.inside && G.inside()) && di >= 0) G.enter(di) } catch (e) { console.error('egg go', e) } }, 450) }
    else { S.stash.push(egg); save(); if (obj) shrinkAway(obj); toast('Saved in the Egg Locker on your glass dome island') }
    refreshEgg() };
  c.querySelector('.bt.go').onclick = () => fin('go'); c.querySelector('.bt.keep').onclick = () => fin('keep');
  onClose = () => fin('keep'); // 按 × 或點外面＝Save it for later，蛋不會不見
}
function shrinkAway(o) { const s0 = o.scale.x, st = performance.now(); const f = () => { const k = Math.min(1, (performance.now() - st) / 450); o.scale.setScalar(s0 * (1 - k)); o.position.y += .02; if (k < 1) requestAnimationFrame(f); else EF.disposeObj(o) }; f() }
function toast(t) { let d = document.getElementById('wyEggToast'); if (!d) { d = document.createElement('div'); d.id = 'wyEggToast'; d.style.cssText = 'position:fixed;left:50%;top:128px;transform:translateX(-50%);z-index:2147483001;padding:8px 16px;border-radius:999px;background:#1A2B4Ce6;color:#FFE7B0;border:2px solid #E6C27A;font:800 15px WYRound,"Noto Sans TC",sans-serif;pointer-events:none;white-space:nowrap'; document.body.appendChild(d) } d.textContent = t; clearTimeout(d._t); d._t = setTimeout(() => d.remove(), 2400) }
/* v542 附近的人提示：每次Take them out／換島都由那位同仁自己說（統一同仁對話框），寫蛋的顆數 */
let hintIsle = null;
function eggHint(force) {
  const n = S.eggs.length; if (!n) { hintIsle = null; return } const k = nearIsle(); if (!force && k === hintIsle) return; hintIsle = k;
  const who = STAFF[k] || 'Professor Dream'; let d = document.getElementById('wyEggHint'); if (d) d.remove();
  d = document.createElement('div'); d.id = 'wyEggHint'; d.style.cssText = 'position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:99980;padding:28px 20px 14px;min-width:230px;max-width:84vw;box-sizing:border-box;text-align:center;color:#4A3420;font:800 16px/1.6 WYRound,"Noto Sans TC",sans-serif;pointer-events:none;transition:opacity .4s;background:radial-gradient(circle at 12px 12px,#F3E2BC 1.4px,transparent 1.6px) 0 0/18px 18px,#FFF9EC;border:4px solid #E6C27A;border-radius:28px;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 4px #F3DDA6,0 6px 0 #C99A45,0 12px 22px rgba(0,0,0,.28)';
  d.innerHTML = `<b style="position:absolute;left:50%;top:-18px;transform:translateX(-50%);padding:5px 28px;background:linear-gradient(var(--wyRibA,#6C8FDB),var(--wyRibB,#4F72C4) 55%,var(--wyRibC,#3A5AA8));color:#FFF8EA;font:900 15px/1.2 WYRound,sans-serif;letter-spacing:1px;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);white-space:nowrap">${who}</b>${(() => { try { return window.__wyGame && window.__wyGame.inside && window.__wyGame.inside() } catch (e) { return false } })() ? (n > 1 ? `You brought ${n} eggs. Let me open them!` : `You brought an egg. Let me open it!`) : (n > 1 ? `You brought ${n} eggs! Come inside and I’ll open them for you!` : `You brought an egg! Come inside and I’ll open it for you!`)}`; document.body.appendChild(d); try { window.wySfx && window.wySfx('ding') } catch (e) { }
  setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 450) }, 4200);
}
// ---------- 進建築開蛋 ----------
/* v553 陳老闆：手上有蛋時，附近島嶼大門上方出現一顆小蛋＋「開蛋」，提醒進去開（只在走近 26 公尺內顯示） */
{ let mk = null, tex = null; const mkTex = () => { /* 14:1x 陳老闆：原本太小、只寫「開蛋」看不懂 → 放大，改「Open it inside」＋往下指門的箭頭 */ const c = document.createElement('canvas'); c.width = 240; c.height = 360; const g = c.getContext('2d'); g.fillStyle = '#FFF8EC'; g.strokeStyle = '#C99A45'; g.lineWidth = 7; g.beginPath(); g.ellipse(120, 70, 46, 58, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = '#F4B860'; g.beginPath(); g.ellipse(120, 70, 39, 51, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(104, 50, 10, 16, -.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1A2B4C'; g.beginPath(); g.roundRect ? g.roundRect(8, 142, 224, 64, 32) : g.rect(8, 142, 224, 64); g.fill(); g.strokeStyle = '#C9A66B'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#FFE7B0'; g.font = '900 40px WYRound,"Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Open it inside', 120, 175); g.fillStyle = '#1A2B4C'; g.strokeStyle = '#FFF8EC'; g.lineWidth = 6; g.beginPath(); g.moveTo(100, 222); g.lineTo(140, 222); g.lineTo(140, 280); g.lineTo(172, 280); g.lineTo(120, 350); g.lineTo(68, 280); g.lineTo(100, 280); g.closePath(); g.stroke(); g.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t };
  setInterval(() => { try { if (!ctx || !T || !ctx.scene) return; const G = window.__wyGame; const n = (S.eggs || []).length; const out = G && !(G.inside && G.inside()); const D = window.wyDoors && window.wyDoors.doors; if (!n || !out || !D) { if (mk) mk.forEach(m => m.visible = false); return }
    if (!mk) { tex = tex || mkTex(); mk = []; const P = [...Object.values(D).map(d => [d.center.x, d.center.y || 0, d.center.z]), [0, 0, -107.8]]; for (const q of P) { const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); sp.scale.set(3.0, 4.5, 1); sp.position.set(q[0], (q[1] || 0) + 7.4, q[2]); sp.userData.y0 = sp.position.y; sp.renderOrder = 20; ctx.scene.add(sp); mk.push(sp) } }
    const a = ctx.actor(); const ap = a ? a.getWorldPosition(new T.Vector3()) : null; const t = performance.now() / 1000; mk.forEach((m, i) => { m.visible = !focusM && !!ap && Math.hypot(ap.x - m.position.x, ap.z - m.position.z) < 26; m.position.y = m.userData.y0 + Math.sin(t * 3 + i) * .18 }) } catch (e) { } }, 60) }
let opening = false; window.__wyEggOpening = false;
/* v553 陳老闆：開蛋對話進行中，整個畫面先凍結：只有對話框和開蛋文件的按鈕能按，家具、選單都不會被誤點；開完自動解除 */
{ let blk = null; let t0 = 0; setInterval(() => { if (!opening) window.__wyEggGo = false; if (window.__wyEggGo && !t0) t0 = performance.now(); if (!window.__wyEggGo) t0 = 0; const on = opening && window.__wyEggGo && performance.now() - t0 < 90000; if (on && !blk) { blk = document.createElement('div'); blk.id = 'wyEggLock'; blk.style.cssText = 'position:fixed;inset:0;z-index:2147482400;background:transparent;touch-action:none'; const st = document.createElement('style'); st.id = 'wyEggLockCss'; st.textContent = 'body.wyEggLock #wyGacha,body.wyEggLock #wyTalk{z-index:2147482600!important}'; document.head.appendChild(st); document.body.appendChild(blk); document.body.classList.add('wyEggLock') } else if (!on && blk) { blk.remove(); blk = null; document.body.classList.remove('wyEggLock'); const st = document.getElementById('wyEggLockCss'); if (st) st.remove() } }, 120) }
const METHOD = { castle: ['Let me scan it with my tablet~', 'Beep, checking the records...'], lit: ['Let me scan it with my tablet~', 'Beep, checking the records...'], med: ['Let me run the numbers~', 'Booked!'], fam: ['Let me type a little code~', 'Drawn! Here it comes!'], know: ['I’ll draw it on my laptop~', 'Drawn! Here it comes!'], biz: ['Let me sign it with my fountain pen~', 'Golden embossed seal, stamped!'] };
let quickNext = false;
/* v545 同仁記得你（12-04 定稿）：第二次以後進館叫名字、記得上次開到什麼；超過七天沒來說「好久不見」；只存在訪客手機 */
const memGreeted = new Set();
let memBoot; /* 這次打開網站之前最後一次來的時間：同一次逛的第一次進館不算「回來」 */
/* 12-25 陳老闆（英文版同仁說「Still enjoying the 魔法書相框」）：扭蛋紀錄存在中英文共用的地方，中文版存的是中文品名 → 顯示前換成英文品名；對不到的中文就不提品名 */
const ZH2EN = {"法官袍":"Judge’s Robe","檢察官袍":"Prosecutor’s Robe","公設辯護人袍":"Public Defender’s Robe","律師袍":"Attorney’s Robe","書記官袍":"Court Clerk’s Robe","手術服":"Surgical Scrubs","醫師白袍":"Doctor’s White Coat","護理師服":"Nurse’s Uniform","新郎禮服":"Groom’s Tuxedo","新娘禮服":"Wedding Dress","連帽動物睡衣":"Animal Onesie","機長制服":"Pilot Uniform","董事長三件式西裝":"Chairman’s Three-Piece Suit","魔法學院袍":"Wizard Academy Robe","德威陽皇家披風":"Wei & Yang Royal Cape","揮手":"Wave","比讚":"Thumbs Up","鞠躬":"Bow","轉圈":"Spin","跳舞":"Dance","開心跳":"Happy Jump","拍手":"Clap","比愛心":"Heart Hands","魔法書相框":"Spellbook Frame","信封相框":"Envelope Frame","魔鏡相框":"Magic Mirror Frame","星光門相框":"Starlight Gate Frame","島嶼護照相框":"Island Passport Frame","天秤相框":"Scales of Justice Frame","獎狀相框":"Certificate Frame","六法金典相框":"Golden Law Book Frame","美術館相框":"Gallery Frame","雜誌封面相框":"Magazine Cover Frame","首映會相框":"Premiere Night Frame","有法度金盃相框":"YES, WE DO! Trophy Frame","閃亮金髮色":"Shining Gold Hair","湖水青髮色":"Lake Teal Hair","薄荷綠髮色":"Mint Green Hair","櫻花粉髮色":"Cherry Blossom Pink Hair","銀白髮色":"Silver White Hair","寶藍髮色":"Royal Blue Hair","紫藤髮色":"Wisteria Purple Hair","焦糖橘髮色":"Caramel Orange Hair","法槌":"Gavel","魔杖":"Magic Wand","聽診器":"Stethoscope","捧花":"Bouquet","魔藥瓶":"Potion Bottle","公事包":"Briefcase","小地球儀":"Mini Globe","小天秤":"Mini Scales","小花腳印":"Flower Footprints","小星星腳印":"Star Footprints","小愛心腳印":"Heart Footprints","小葉子腳印":"Leaf Footprints","毛絨耳罩斗篷":"Fluffy Earmuff Cape","熱可可":"Hot Cocoa","小雪花腳印":"Snowflake Footprints","東京櫻花羽織":"Tokyo Sakura Haori","彩色風車":"Rainbow Pinwheel","發光大櫻花":"Glowing Cherry Blossom","祭典浴衣":"Festival Yukata","彈珠汽水":"Ramune Soda","小海龜跟班":"Little Sea Turtle Buddy","紐約秋日風衣":"New York Autumn Trench","小南瓜燈籠":"Little Pumpkin Lantern","銀杏葉腳印":"Ginkgo Leaf Footprints","金色小獅子跟班":"Golden Lion Cub Buddy","珠寶向日葵":"Jeweled Sunflower","金色向日葵腳印":"Golden Sunflower Footprints","冰晶長大衣":"Ice Crystal Long Coat","水晶雪花權杖":"Crystal Snowflake Scepter","冰晶腳印":"Ice Crystal Footprints","金線刺繡花園外套":"Gold-Embroidered Garden Coat","珠寶音樂盒":"Jeweled Music Box","金色小蜂鳥跟班":"Golden Hummingbird Buddy","白色遊艇船長裝":"White Yacht Captain Outfit","金色望遠鏡":"Golden Telescope","金色浪花腳印":"Golden Wave Footprints","酒紅絲絨外套":"Burgundy Velvet Jacket","金色羽毛筆":"Golden Quill","金色小松鼠跟班":"Golden Squirrel Buddy","舞獅連帽裝":"Lion Dance Hoodie","財神裝":"God of Wealth Outfit","搖錢樹":"Money Tree","春聯捲軸":"Spring Couplet Scroll","湯圓連帽裝":"Tangyuan Hoodie","生肖燈籠":"Zodiac Lantern","邱比特小翅膀裝":"Cupid Wings Outfit","愛心氣球":"Heart Balloon","腰掛小龍舟裝":"Dragon Boat Belt Outfit","端午香包":"Dragon Boat Sachet","星空披風":"Starry Sky Cape","仙女棒":"Sparkler","玉兔連帽裝":"Jade Rabbit Hoodie","文旦柚子":"Wentan Pomelo","麋鹿連帽裝":"Reindeer Hoodie","拐杖糖":"Candy Cane","金色麥克風":"Golden Microphone","德威陽電視台相框":"Wei & Yang TV Frame"};
const enItem = t => { t = String(t || ''); if (!/[\u4e00-\u9fff]/.test(t)) return t; return ZH2EN[t] || '' };
function memInfo() { const m = S.mem || {}; const now = Date.now(); if (memBoot === undefined) memBoot = m.last || 0; const nm = (() => { try { const d = window.wyIdCard && window.wyIdCard.cardData && window.wyIdCard.cardData(); return (d && d.name) || '' } catch (e) { return '' } })(); return { seen: !!memBoot, long: !!memBoot && now - memBoot > 7 * 864e5, item: enItem(m.item), nm } }
function memTouch() { S.mem = Object.assign(S.mem || {}, { last: Date.now() }); save() }
function onEnter(island) { // island: 'castle'|'lit'|'med'|'fam'|'biz'|'know'
  if (opening) return; const i = IDX.indexOf(island);
  const egg = S.eggs[0]; // v542 任何島、任何人都能開
  const MI = memInfo();
  if (!egg) { memTouch(); if (MI.seen && MI.nm && !memGreeted.has(island) && window.wyCornerSay) { memGreeted.add(island); const hi = ['Attorney Pochun Lin', 'Professor Dream', 'Prince Hamlet', 'Captain Payday'].indexOf(STAFF[island] || 'Professor Dream');
      const line = MI.long ? `${MI.nm}, long time no see! Wei & Yang is always here.` : MI.item ? `${MI.nm}, welcome back! Still enjoying the ${MI.item} you got last time?` : `${MI.nm}, welcome back! Take your time today.`;
      const busy0 = () => ov || document.getElementById('wyTalk') || document.body.classList.contains('wyl-open'); const t1 = performance.now(); const w1 = () => { if (busy0() && performance.now() - t1 < 20000) return setTimeout(w1, 600); if (!busy0()) try { window.wyCornerSay(hi < 0 ? 1 : hi, line, 5200) } catch (e) { } }; setTimeout(w1, 3200) }
    return }
  memTouch(); opening = true; /* 12-11 一線（v588）：一次一件事——進館導覽卡先出現，按「開始探索」關掉後才開蛋對話（下面 wait 等導覽卡關掉）；開蛋旗標在 start() 才立起 */
  const busy = () => ov || document.getElementById('wyTalk') || [...document.querySelectorAll('aside')].some(a => a.isConnected && getComputedStyle(a).display !== 'none' && getComputedStyle(a).visibility !== 'hidden' && a.getBoundingClientRect().height > 120) /* 12-11 v588：導覽卡是 position:fixed，offsetParent 永遠是 null，原本偵測不到；改看 display／visibility／高度 */ || document.body.classList.contains('wyl-open');
  const t0 = performance.now(); const wait = () => { if (busy()) { if (performance.now() - t0 < 90000) return setTimeout(wait, 500); opening = false; window.__wyEggOpening = false; quickNext = false; return /* v588：等太久（導覽卡、遊戲一直開著）這次不開，絕不疊在上面；下次進館再開 */ } start() };
  const start = () => { if (nearIsle() !== island) { opening = false; window.__wyEggOpening = false; quickNext = false; return } /* 等導覽卡時已離開這座館：這次不開，下次進館再開 */ window.__wyEggOpening = true; window.__wyEggGo = true;
    const staff = STAFF[island] || 'Professor Dream';
    const go = () => openEgg(egg, island);
    if (quickNext) { go(); return }
    const n = S.eggs.length; const mt = METHOD[island] || METHOD.castle;
    const nb = n > 1 ? `You brought ${n} eggs! I’ll open them one by one!` : 'I’ll open the egg you’re holding!'; const first = !(MI.seen && MI.nm) ? nb : MI.long ? `${MI.nm}, long time no see! ${nb}` : MI.item ? `${MI.nm}, you’re back! Last time you got the ${MI.item}. ${n > 1 ? `This time you brought ${n} eggs. One at a time!` : 'I’ll open this one too!'}` : `${MI.nm}, you’re back! ${nb}`; memGreeted.add(island);
    /* 14:2x 陳老闆：開蛋不要只有文字 → 前兩句台詞後演約 2 秒（蛋跳到店員面前、金色掃描線掃兩次各嗶一聲、抖三下），再說第三句，接開蛋文件；台詞不改 */
    const scan = async () => { const G = window.__wyGame; const rv = G && G.roomView && G.roomView(); if (!rv) return false; const root = o => { let q = o; while (q && q.parent) q = q.parent; return q };
      const SM = (window.__wyStaffModels || []).filter(m => root(m) === rv.scene); if (!SM.length) return false; const ref = folEgg && root(folEgg) === rv.scene ? folEgg.getWorldPosition(new T.Vector3()) : rv.camera.position.clone(); let sm = SM[0], bd = 1e9; for (const m of SM) { const d = m.getWorldPosition(new T.Vector3()).distanceTo(ref); if (d < bd) { bd = d; sm = m } }
      const sp = sm.getWorldPosition(new T.Vector3()); const own = folEgg && root(folEgg) === rv.scene ? folEgg : null; const ap = own ? own.getWorldPosition(new T.Vector3()) : sp.clone().add(rv.camera.position.clone().sub(sp).setY(0).normalize().multiplyScalar(2));
      const M = await import('./wy-eggscan.js?v=906'); const e2 = await M.eggScan(T, { scene: rv.scene, camera: rv.camera, egg: own, staffPos: sp, actorPos: ap, colors: egg.c, sfx: null, pan: null, method: ({ castle: 'tablet', lit: 'tablet', med: 'calc', fam: 'laptop', know: 'laptop', biz: 'pen' })[island] || 'tablet' });
      return () => { try { if (!e2) return; if (e2.userData && e2.userData.scanOwn) { e2.parent && e2.parent.remove(e2); EF.disposeObj && EF.disposeObj(e2); return } const so = e2.userData && e2.userData.scanOrig; if (so && so.parent) { so.parent.attach(e2); if (so.scale) e2.scale.copy(so.scale); if (so.quaternion) e2.quaternion.copy(so.quaternion) } } catch (e) { } } };
    import('./wy-talk.en.js?v=892').then(m => m.openTalk({ name: staff, lines: { zh: [first, mt[0]] }, onEnd: async () => { let back = null; try { back = await Promise.race([scan(), new Promise(r => setTimeout(() => r(false), 4000))]) } catch (e) { } m.openTalk({ name: staff, lines: { zh: [mt[1]] }, onEnd: () => { try { back && back() } catch (e) { } go() } }) } })).catch(go);
  };
  setTimeout(wait, quickNext ? 300 : 2600);
}
/* v545 收集進度（12-04 定稿）：新收藏顯示「店名 幾 / 幾」，差一兩件提醒，收齊插小旗；數字從獎品清單自動算 */
function progLine(it, r) { if (r.dup || it.cat === 'cookie' || it.cat === 'goldcookie') return ''; try {
  const SH = { wear: 'Wardrobe', frame: 'Photo Studio', hold: 'Treasure Shop', move: 'Dance Stage', look: 'Sea Breeze Salon' };
  const c = domeData().find(x => x.k !== 'cookie' && ({ wear: ['outfit'], frame: ['frame'], hold: ['prop', 'follower'], move: ['emote'], look: ['hair', 'effect'] }[x.k] || []).includes(it.cat)); if (!c) return '';
  const all = c.items.length, got = c.items.filter(x => x[2]).length, left = all - got, nm = SH[c.k];
  return left <= 0 ? `${nm} complete! A flag now flies on your collection island` : left <= 2 ? `New! ${nm} ${got} / ${all}. ${left} more to complete it!` : `New! ${nm} ${got} / ${all}` } catch (e) { return '' } }
/* v545 開箱紀念照（12-04 定稿）：揭曉那一刻就是紀念照；連開多顆只出一張合照（最後一顆開完時）；收進存證寫真館，【Share this moment】合成紀念卡 */
let memoRun = [], memoP = null;
const ISLN = { castle: 'Wei & Yang Castle', lit: 'Resolution Island', med: 'Care Island', fam: 'Harmony Island', biz: 'Venture Island', know: 'Law Quest Island' };
function memoMake(island, rare) {
  if (memoP) return memoP; const run = memoRun.slice(); memoRun = [];
  const holdIt = [...run].reverse().find(x => x.it.cat === 'prop' || x.it.cat === 'follower');
  const standIt = [...run].reverse().find(x => x !== holdIt && ['frame', 'emote', 'cookie', 'goldcookie', 'hair', 'effect', 'outfit'].includes(x.it.cat));
  memoP = (async () => { const M = await import('./wy-memo.en.js?v=944e'); const A = await import('./wy-album2.en.js?v=944e');
    const c = await M.memoShot({ island, stand: standIt && !holdIt ? standIt.it.name : standIt && holdIt ? standIt.it.name : '', hold: holdIt ? async inner => { const m = await g3(); if (!m) return; const id = holdIt.it.id; if (MODEL[id]) m.placeOnChibi(inner, MODEL[id]); else if (m.placeObjOnChibi) m.placeObjOnChibi(inner, makeProp(id), id === 'mic' || id === 'gavel') } : null });
    const sq = await A.toSquare(c, .5); return { id: 'm' + Date.now().toString(36), t: Date.now(), kind: 'memo', isl: island, rare: !!rare, title: (rare ? 'Unboxing Memory · Castle 2F Store' : 'Unboxing Memory · ' + (ISLN[island] || 'Wei & Yang Islands')), items: run.map(x => x.it.name), img: sq } })();
  memoP.catch(e => console.error('memo', e)); return memoP }
/* 12-20 陳老闆（照原神、Pokémon GO、動森：照片由玩家決定要不要留）：開箱紀念照不再自動收進相簿，按〔存進相簿〕才存 */
function memoKeep(btn) { const P = memoP; if (!P) return; if (btn) { btn.disabled = true; btn.textContent = 'Saving to Album…' } P.then(async p => { const A = await import('./wy-album2.en.js?v=944e'); const L = (() => { try { return JSON.parse(localStorage.getItem('wyAlbum2') || '[]') } catch (e) { return [] } })(); if (L.some(x => x.id === p.id)) { if (btn) btn.textContent = 'Saved to Album'; return } const { img: im0, ...rest } = p; A.addPhoto(im0, Object.assign(rest, { focusY: .5 }), () => { if (!btn) return; let ok = false; try { ok = JSON.parse(localStorage.getItem('wyAlbum2') || '[]').some(x => x.id === p.id) } catch (e) { } btn.textContent = ok ? 'Saved to Album' : 'Save to Album'; btn.disabled = ok }) /* 相簿滿了選「新的不存」→ 按鈕回到可按 */ }).catch(() => { if (btn) { btn.disabled = false; btn.textContent = 'Save to Album' } }) }
function memoDrop() { memoP = null }
function memoSave() { const P = memoP; memoP = null; if (!P) return; P.then(async p => { const A = await import('./wy-album2.en.js?v=944e'); const L = (() => { try { return JSON.parse(localStorage.getItem('wyAlbum2') || '[]') } catch (e) { return [] } })(); if (L.some(x => x.id === p.id)) return; const { img: im0, ...rest } = p; A.addPhoto(im0, Object.assign(rest, { focusY: .5 })) }).catch(() => { }) }
function memoShare(btn) { const P = memoP; if (!P) return; if (btn) { btn.disabled = true; btn.textContent = 'Making your keepsake card...' } P.then(async p => { const A = await import('./wy-album2.en.js?v=944e'); await A.shareCard(p) }).catch(e => console.error('memo share', e)).finally(() => { if (btn) { btn.disabled = false; btn.textContent = 'Share this moment' } }) }
function openEgg(egg, island) {
  const it = egg.it || BY[egg.id] || { id: 'cookie', name: 'Wei & Yang Fortune Cookie', cat: 'cookie' };
  const col = ISL[island] ? ISL[island][1] : null;
  /* v542 開蛋文件（律師函外框）：蓋章生效 → 揭曉；第二顆以後快速 */
  if (folEgg && S.eggs.length <= 1) { EF.disposeObj(folEgg); folEgg = null }
  const quick = quickNext; quickNext = false; window.__wyEggSkip = (S.opened || 0) > 0;
  const who = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : 'Lawlander');
  EF.showDoc(island, who, it.name, quick).then(() => prizeCheer(it)).then(() => prizeSay(island, it)).then(() => { const c = panel(island, 'Egg Opening', `<div class="egg crack" style="--e1:${egg.c[0]};--e2:${egg.c[1]}"></div>`); if (!cheerC) sfx('shine'); reveal(c) }); /* 12-12 獎品舉過頭（定稿甲）→ 停 1.5 秒 →「你得到了○○！」→ 原面板 */
  const reveal = c => setTimeout(() => { S.opened = (S.opened || 0) + 1;
    S.eggs.splice(S.eggs.indexOf(egg), 1); const r = grant(it, col); memoRun.push({ it }); if (it.cat !== 'cookie' && it.cat !== 'goldcookie') S.mem = Object.assign(S.mem || {}, { item: it.name }); save(); refreshEgg(); applyEquip(); try { window.wyTrack && window.wyTrack('gacha_prize', { cat: it.cat, id: it.id }) } catch (e) { }
    c.querySelector('.egg').outerHTML = prizeHTML(it, r);
    { const ft = c.querySelector('.wyl-foot'); (ft ? h => ft.insertAdjacentHTML('beforebegin', h) : h => c.insertAdjacentHTML('beforeend', h))(`${progLine(it, r) ? `<p class="tx" style="text-align:center;font-weight:900;color:#1A2A66">${progLine(it, r)}</p>` : ''}<p class="tx" style="text-align:center">${STAFF[island] || 'Professor Dream'}: ${say(it, r)}</p><div class="row">${it.cat === 'frame' && !r.dup ? '<button type="button" class="bt f">Add my character</button>' : it.cat !== 'cookie' && it.cat !== 'goldcookie' ? '<button type="button" class="bt w">My Collection</button>' : ''}<button type="button" class="bt k">OK</button></div>`) }
    const w = c.querySelector('.bt.w'); if (w) w.onclick = () => { (opening = false, window.__wyEggOpening = false); try { closePanel() } catch (e) { } /* 12-14 陳老闆：按「我的收藏」開蛋卡一起關掉，直接看到收藏小島 */ try { (window.wyOpenDome || openWardrobe)() } catch (e) { openWardrobe() } }; { const f = c.querySelector('.bt.f'); if (f) f.onclick = () => { import('./wy-frame-me.en.js?v=944e').then(m => m.frameMe(it.id)) } }
    if (S.eggs.length) c.querySelector('.bt.k').textContent = `Open the next one (${S.eggs.length} left)`;
    if (!S.eggs.length) { memoMake(island, false); const kb = c.querySelector('.bt.k'); kb.insertAdjacentHTML('afterend', '<button type="button" class="bt sm" style="font-size:13px;padding:7px 14px">Share this moment</button><button type="button" class="bt sm keep" style="font-size:13px;padding:7px 14px">Save to Album</button>'); const sb = c.querySelector('.bt.sm:not(.keep)'); if (sb) sb.onclick = () => memoShare(sb); const kp = c.querySelector('.bt.sm.keep'); if (kp) kp.onclick = () => memoKeep(kp) }
    c.querySelector('.bt.k').onclick = () => { (opening = false, window.__wyEggOpening = false); closePanel(); if (S.eggs.length) { quickNext = true; window.__wyEggOpening = true /* 開下一顆之間不讓導覽卡、人物泡泡插進來 */ } setTimeout(() => onEnter(island), 400); setTimeout(() => { try { window.wyCloud && window.wyCloud.firstTip() } catch (e) { } }, 900) };  // v534 第一次扭到：提醒用 LINE 保存（只一次）
    onClose = () => { (opening = false, window.__wyEggOpening = false); if (!S.eggs.length) memoDrop(); if (it.cat === 'emote') setTimeout(() => emote(it.id, { reply: false }), 350) }; // 開蛋後馬上表演抽到的動作；最後一顆關掉時放掉紀念照（12-20 起不自動收進相簿）
    try { window.wyLetterDress && window.wyLetterDress(ov, island) } catch (e) { }
  }, cheerC ? 0 : 500); /* 12-12 已舉過頭看過獎品：面板直接顯示獎品，不再等蛋裂 */
}
/* 12-12 獎品舉過頭（陳老闆 18:28 定稿甲）：人物原地小跳＋雙手原長往上揮兩下，獎品從頭頂蹦出浮在頭上（動作在 chibi-avatar.en.js cheer()）。
   有 3D 模型用模型，沒有就用金框小卡；整套停 1.5 秒後才出「你得到了○○！」（播既有得獎音效 shine），面板關掉時收回。不新增模型、貼圖檔、音檔 */
let cheerC = null, cheerTex = null;
function cheerChibi() { try { const G = window.__wyGame; if (G && G.inside && G.inside()) { const cs = G.cams && G.cams(); const ia = cs && cs.roomRoot && indoorActor(cs.roomRoot); return ia ? ia.userData.chibi : null } const b = body(); return b ? b.userData.chibi : null } catch (e) { return null } }
function cheerOff() { if (cheerC) { try { cheerC.cheerEnd() } catch (e) { } cheerC = null } if (cheerTex) { cheerTex.dispose(); cheerTex = null } }
function prizeCard(it) {
  const col = it.fit ? (it.fit.robe || it.fit.gown || it.fit.qipao || it.fit.coat || it.fit.top || it.fit.yukata || it.fit.velvet || it.fit.iceCoat || it.fit.nurseDress || '#E8C072') : (it.look || '#F2C14E');
  const ch = { outfit: '👗', emote: '💃', frame: '🖼', hair: '💇', prop: '✋', effect: '👣', follower: '🐾', cookie: '🥠', goldcookie: '🥠' }[it.cat] || '🎁';
  const c = document.createElement('canvas'); c.width = 320; c.height = 400; const x = c.getContext('2d');
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() };
  const gg = x.createLinearGradient(0, 0, 320, 400); gg.addColorStop(0, '#F6DE9C'); gg.addColorStop(.5, '#C99A45'); gg.addColorStop(1, '#F2D488'); x.fillStyle = gg; rr(0, 0, 320, 400, 40); x.fill();
  x.fillStyle = '#FFF8EA'; rr(18, 18, 284, 364, 28); x.fill();
  x.fillStyle = '#E6C27A'; x.beginPath(); x.arc(160, 160, 100, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(160, 160, 90, 0, 7); x.fill();
  const m = /^#([0-9a-f]{6})$/i.exec(col); const lum = m ? (n => (n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114)(parseInt(m[1], 16)) : 120;
  const F = 'WYRound,"PingFang TC","Noto Sans TC","Noto Sans CJK TC",sans-serif';
  x.fillStyle = lum > 170 ? '#6B4A1C' : '#FFFFFF'; x.font = `900 96px ${F}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 160, 164);
  x.fillStyle = '#4A3420'; let fs = 46; do { x.font = `900 ${fs}px ${F}`; fs -= 2 } while (x.measureText(it.name).width > 270 && fs > 20); x.fillText(it.name, 160, 318);
  cheerTex = new T.CanvasTexture(c); cheerTex.colorSpace = T.SRGBColorSpace;
  const g = new T.Group(); const bk = new T.Mesh(new T.BoxGeometry(.8, 1, .05), mm('#D9AE5C', { metalness: .6, roughness: .3 })); g.add(bk);
  const fr = new T.Mesh(new T.PlaneGeometry(.8, 1), new T.MeshBasicMaterial({ map: cheerTex, transparent: true })); fr.position.z = .027; g.add(fr); return g }
async function prizeCheer(it) {
  cheerOff(); const c = cheerChibi(); if (!c || !c.cheer) return;
  let item = null; const key = MODEL[it.id] || FOLMODEL[it.id] || FXMODEL[it.id];
  if (key) { const m = await g3(); try { item = m ? m.buildItem(key) : null } catch (e) { item = null } }
  if (!item) item = prizeCard(it);
  cheerC = c; const cam = camNow(); c.cheer(item, cam ? cam.getWorldPosition(new T.Vector3()) : null); sfx('ding'); /* 12-12 23:11 陳老闆：獎品從頭上蹦出來那一刻「叮」（沿用扭蛋既有音效）；1.5 秒後對話框再 shine */
  await new Promise(r => setTimeout(r, 1500)); /* 12-12 21:55 陳老闆：cheer 開始後 1.5 秒出「你得到了○○！」（跳＋揮兩下約 1.4 秒內做完） */ }
function prizeSay(island, it) {
  if (!cheerC) return Promise.resolve(); sfx('shine');
  return import('./wy-talk.en.js?v=892').then(m => new Promise(r => m.openTalk({ name: STAFF[island] || 'Professor Dream', lines: { zh: [`You got the ${it.name}!`] }, onEnd: r }))).catch(() => { }) }
// ---------- 2F 本店 ----------
function openStore() {
  today(); const n = S.stamps.length; const ten = S.stamps.slice(0, 10);
  const six = ['#5277CC', '#EF9B6B', '#5CBF9B', '#D46F84', '#9A80D0', '#1E9AAE']; /* v596 含城堡章：六座島的章都有 */
  const all = six.every(c => ten.includes(c));
  const slots = Array.from({ length: 10 }, (_, i) => i < n ? `<i class="on" style="background:${S.stamps[i]}">有法度</i>` : '<i></i>').join('');
  let html = `<p class="tx">Collect YES, WE DO! stamps at the bridge capsule machines. Ten stamps = one store spin, always something new.</p><div class="stp">${slots}</div>`;
  html += `<p class="tx" style="font-size:12.5px;color:#8A6424">New this season: ${SEASON_STORE[season()].map(x => x.name).join(', ')}</p>`;
  html += n >= 10 ? `<div class="mc wyl-keep"><button type="button" class="knob" aria-label="Spin with 10 stamps"></button></div><p class="tx" style="text-align:center">${all ? 'Stamps from all six islands! This spin will be special' : 'Spin with 10 stamps'}</p>` : `<div class="note">Collect ${10 - n} more stamps to spin</div>`;
  const c = panel('castle', 'Wei & Yang Store', html);
  const k = c.querySelector('.knob'); if (!k) return;
  k.onclick = () => {
    if (k.dataset.on) return; k.dataset.on = 1; sfx('spin'); k.classList.add('go');
    setTimeout(() => {
      const it = storeRoll(all); S.stamps.splice(0, 10); const r = grant(it, null); S.store = (S.store || 0) + 1; save(); applyEquip();
      ov.style.visibility = 'hidden'; const who = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : 'Lawlander'); window.__wyEggSkip = (S.store || 0) > 1;
      EF.showDoc('castle', who, it.name, false).then(() => prizeCheer(it)).then(() => prizeSay('castle', it)).then(() => { if (!ov) { cheerOff(); return } ov.style.visibility = '';
      c.innerHTML = `<h2 class="h2">Wei & Yang Store</h2>${prizeHTML(it, r)}${progLine(it, r) ? `<p class="tx" style="text-align:center;font-weight:900;color:#1A2A66">${progLine(it, r)}</p>` : ''}<p class="tx" style="text-align:center">Professor Dream: ${say(it, r)}</p><div class="row">${it.cat === 'frame' && !r.dup ? '<button type="button" class="bt f">Add my character</button>' : ''}<button type="button" class="bt">OK</button><button type="button" class="bt sm" style="font-size:13px;padding:7px 14px">Share this moment</button><button type="button" class="bt sm keep" style="font-size:13px;padding:7px 14px">Save to Album</button></div><button type="button" class="gx" aria-label="Close">×</button>`;
      /* v545 本店開箱紀念照：整張金色＋「本店限定」斜帶 */ memoRun = [{ it }]; memoP = null; memoMake('castle', true);
      { const sb = c.querySelector('.bt.sm:not(.keep)'); if (sb) sb.onclick = e => { e.stopPropagation(); memoShare(sb) }; const kp = c.querySelector('.bt.sm.keep'); if (kp) kp.onclick = e => { e.stopPropagation(); memoKeep(kp) } }
      c.querySelectorAll('.bt:not(.sm),.gx').forEach(b => b.onclick = () => { closePanel(); setTimeout(memoDrop, 600); if (b.classList.contains('f')) import('./wy-frame-me.en.js?v=944e').then(m => m.frameMe(it.id)) });
      try { delete ov.querySelector('.gc').dataset.wyLetter; window.wyLetterDress && window.wyLetterDress(ov, 'castle') } catch (e) { }
      });
    }, 650);
  };
}
// ---------- My Wardrobe／我的收藏 ----------
const owned = id => !!S.own[id];
function grid(list, sel, onPick) { return `<div class="grid">${list.map(it => `<div class="it${owned(it.id) ? '' : ' off'}${sel && sel(it) ? ' on' : ''}" data-id="${it.id}"><i style="background:${it.fit ? (it.fit.robe || it.fit.gown || it.fit.qipao || it.fit.coat || it.fit.top || it.fit.yukata || it.fit.velvet || it.fit.iceCoat || it.fit.nurseDress || '#E8C072') : it.look}"></i>${owned(it.id) ? it.name : '?'}</div>`).join('')}</div>` }
function openWardrobe(tab = 'outfit') {
  const tabs = [['outfit', 'Outfits'], ['hair', 'Hair'], ['prop', 'Props'], ['effect', 'Steps'], ['follower', 'Buddies'], ['emote', 'Emotes']];
  const list = ALL.filter(x => x.cat === tab && owned(x.id));
  const eq = S.eq || {};
  let html = `<div class="tabs">${tabs.map(([k, n]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  html += list.length ? grid(list, it => tab === 'outfit' ? eq.outfit === it.id : tab === 'hair' ? eq.hair === it.id : tab === 'prop' ? eq.prop === it.id : tab === 'effect' ? eq.effect === it.id : tab === 'follower' ? eq.follower === it.id : false) : `<div class="note">Nothing yet. Try the capsule machines on the bridges!</div>`;
  if (tab === 'outfit' && eq.outfit && BY[eq.outfit] && BY[eq.outfit].fitB) { const P0 = window.wyAvatarProfile || {}; const isB = eq.ver ? eq.ver === 'b' : P0.gender === 'female'; html += `<div class="row"><button type="button" class="bt v">${isB ? 'Switch to men’s' : 'Switch to women’s'}</button></div>` }
  if (tab !== 'emote') html += `<div class="row"><button type="button" class="bt off">${tab === 'outfit' ? 'Back to my original outfit' : 'Don’t use'}</button></div>`;
  else if (list.length) html += `<p class="tx" style="font-size:12.5px;text-align:center">Tap to have your character do this move</p>`;
  const c = panel('castle', 'My Wardrobe', html);
  c.querySelectorAll('.tabs button').forEach(b => b.onclick = () => openWardrobe(b.dataset.t));
  c.querySelectorAll('.it').forEach(el => el.onclick = () => { const id = el.dataset.id; if (!owned(id)) return; if (tab === 'emote') { emote(id); closePanel(); return } S.eq = S.eq || {}; S.eq[tab] = S.eq[tab] === id ? null : id; save(); applyEquip(true); openWardrobe(tab) });
  const v = c.querySelector('.bt.v'); if (v) v.onclick = () => { const P0 = window.wyAvatarProfile || {}; const isB = S.eq.ver ? S.eq.ver === 'b' : P0.gender === 'female'; S.eq.ver = isB ? 'a' : 'b'; save(); applyEquip(true); openWardrobe(tab) };
  const o = c.querySelector('.bt.off'); if (o) o.onclick = () => { S.eq = S.eq || {}; S.eq[tab] = null; save(); applyEquip(true); openWardrobe(tab) };
}
function openCollection(tab = 'outfit') {
  const tabs = [['outfit', 'Outfits'], ['emote', 'Emotes'], ['frame', 'Frames'], ['hair', 'Hair'], ['prop', 'Props'], ['effect', 'Steps'], ['follower', 'Buddies'], ['cookie', 'Cookie Album'], ['save', 'Save']];
  let html = `<div class="tabs">${tabs.map(([k, n]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  if (tab === 'cookie') { const L = [...new Set(S.cookies)]; html += L.length ? L.map(i => `<div class="note" style="text-align:left">${typeof i === 'string' ? '<small style="color:#B8322A">' + ((FESTS.find(x => x.k === i.split(':')[1]) || {}).n || '') + '</small> ' : ''}${ckText(i)}</div>`).join('') : `<div class="note">No fortune cookies yet</div>` }
  else if (tab === 'save') html += (window.wyCloud ? window.wyCloud.panelHTML() : '<p class="tx">Your collection is saved in this browser.</p>');  // v534：存檔碼拿掉（陳老闆：不要打字），改用 LINE 保存
  else { const list = ALL.filter(x => x.cat === tab && !(tab === 'outfit' && x.where && x.where.includes('all') && FESTS.some(f => f.items.includes(x)) && !owned(x.id))); html += grid(list) }
  html += `<div class="stp">${Array.from({ length: 10 }, (_, i) => i < S.stamps.length ? `<i class="on" style="background:${S.stamps[i]}">有法度</i>` : '<i></i>').join('')}</div><p class="tx" style="font-size:12px;text-align:center;color:#8A6424">YES, WE DO! stamps (10 stamps = 1 spin at the Castle 2F store)</p>`;
  const c = panel('castle', 'My Collection', html);
  c.querySelectorAll('.tabs button').forEach(b => b.onclick = () => openCollection(b.dataset.t));
  const wl = c.querySelector('.wyline'); if (wl) wl.onclick = () => window.wyCloud && window.wyCloud.bindLine();
  const cp = c.querySelector('.cp'); if (cp) cp.onclick = () => { const t = c.querySelector('textarea'); t.select(); try { navigator.clipboard.writeText(t.value) } catch (e) { document.execCommand('copy') } cp.textContent = 'Copied' };
  const im = c.querySelector('.im'); if (im) im.onclick = () => { const ok = importCode(c.querySelector('.in').value); c.querySelector('.msg').innerHTML = `<div class="note">${ok ? 'Collection restored' : 'That save code isn’t right. Please check again'}</div>`; if (ok) refreshEgg() };
}

// ---------- 套用到角色 ----------
let T = null, ctx = null, propObj = null, eggObj = null, folObj = null, folEgg = null, steps = null, stepT = 0;
/* v535 扭蛋小物換成 12-01 定稿的精緻 3D 模型（wy-gacha-3d.js；用到才載入） */
const MODEL = { stetho: 'stetho3', wand: 'wand3', bouquet: 'bouquet3', potion: 'potion3', briefcase: 'briefcase3', globe: 'globe4', scale: 'scale3', cocoa: 'cocoa5', dandelion: 'pinwheel7', umbrella: 'sakuraBig', shaved: 'ramune5', potato: 'pumpkin6', goldcan: 'musicbox1', scope: 'telescope3', quill: 'quill3', moneytree: 'moneytree6', couplet: 'couplet6', skylantern: 'lantern6', heartballoon: 'heart4', egg: 'sachet6', sparkler: 'sparkler6', tongs: 'pomelo6', stocking: 'candycane6', jsun: 'jsun', icescepter: 'scepter' };
const FOLMODEL = { crab: 'turtle5', sunbuddy: 'lion4', bird: 'hummingbird3', squirrel: 'squirrel4' };
const FXMODEL = { 'fx-flower': 'flowerfx3', 'fx-leaf': 'leaffx3', 'fx-diamond': 'icefx3', 'fx-wave': 'wave6', 'fx-ginkgo': 'ginkgo', 'fx-sunflower': 'sunfx', 'fx-snow': 'snowfx' };
let G3 = null, G3p = null; const g3 = () => G3p || (G3p = import('./wy-gacha-3d.en.js?v=892').then(m => (G3 = m)).catch(e => { console.warn('gacha3d', e); return null }));
const isNYE = () => { const d = new Date(Date.now() + 8 * 36e5); return (d.getUTCMonth() === 11 && d.getUTCDate() === 31) || (d.getUTCMonth() === 0 && d.getUTCDate() === 1) };
let fxTpl = null, fxTplId = null;

function applyEquip(hop) {
  const P0 = window.wyAvatarProfile; if (!P0) return; const eq = S.eq || {};
  const o = eq.outfit && BY[eq.outfit]; const h = eq.hair && BY[eq.hair];
  const base = window.__wyGachaBase || (window.__wyGachaBase = { fit: P0.fit, hairHex: P0.hairHex });
  if (o && owned(o.id)) { const useB = eq.ver ? eq.ver === 'b' : P0.gender === 'female'; P0.fit = Object.assign({}, useB && o.fitB ? o.fitB : o.fit) } else P0.fit = base.fit;
  if (h && owned(h.id)) P0.hairHex = h.look; else P0.hairHex = base.hairHex;
  if (P0.fit === undefined) delete P0.fit; if (P0.hairHex === undefined) delete P0.hairHex;
  try { window.weiyangRefreshAvatar && window.weiyangRefreshAvatar(!!hop) } catch (e) { }
}
function body() { const a = ctx && ctx.actor && ctx.actor(); if (!a) return null; return a.children.find(c => c.userData && c.userData.chibi) || null }
const MAT = {}; const mm = (c, o = {}) => MAT[c + JSON.stringify(o)] || (MAT[c + JSON.stringify(o)] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .45 }, o)));
function makeProp(id) {
  const g = new T.Group(); const it = BY[id]; const c = it ? it.look : '#E8C072'; const gold = mm('#E8C072', { metalness: .5, roughness: .3 });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o };
  if (id === 'gavel') { add(new T.CylinderGeometry(.03, .03, .32, 10), mm('#8A5A2B'), 0, 0, 0); const h = add(new T.CylinderGeometry(.07, .07, .2, 16), mm('#6B4A2E'), 0, .17, 0); h.rotation.z = Math.PI / 2 }
  else if (id === 'wand' || id === 'icescepter' || id === 'quill' || id === 'sparkler') { add(new T.CylinderGeometry(.018, .022, .4, 8), id === 'quill' ? gold : mm('#5A3A22'), 0, .1, 0); add(new T.OctahedronGeometry(.06), mm(c, { emissive: c, emissiveIntensity: .6 }), 0, .32, 0) }
  else if (id === 'briefcase') { add(new T.BoxGeometry(.26, .18, .08), mm('#6B4A2E'), 0, -.05, 0); add(new T.TorusGeometry(.05, .012, 6, 16, Math.PI), gold, 0, .05, 0) }
  else if (id === 'bouquet' || id === 'jsun' || id === 'dandelion') { add(new T.ConeGeometry(.08, .22, 12), mm('#7FB58A'), 0, -.05, 0).rotation.x = Math.PI; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(new T.SphereGeometry(.055, 10, 8), mm(i % 2 ? c : '#FFFFFF'), Math.cos(a) * .06, .1, Math.sin(a) * .06) } }
  else if (id === 'umbrella') { add(new T.CylinderGeometry(.012, .012, .5, 6), mm('#5A3A22'), 0, .15, 0); add(new T.ConeGeometry(.3, .14, 16, 1, true), mm(c, { side: 2 }), 0, .42, 0) }
  else if (id === 'heartballoon' || id === 'skylantern') { add(new T.CylinderGeometry(.004, .004, .5, 4), mm('#FFFFFF'), 0, .2, 0); add(new T.SphereGeometry(.12, 16, 12), mm(c), 0, .5, 0) }
  else if (id === 'globe') { add(new T.SphereGeometry(.09, 16, 12), mm(c), 0, .08, 0); add(new T.TorusGeometry(.11, .01, 6, 24), gold, 0, .08, 0) }
  else if (id === 'mic') { /* Golden Microphone：深藍握把、金環、Logo 方塊、金色網頭＋紅色 ON AIR 小燈；右手握在胸前、網頭往外斜 */ add(new T.CylinderGeometry(.028, .022, .26, 12), mm('#1B2F6B'), 0, -.02, 0); add(new T.CylinderGeometry(.034, .034, .03, 14), gold, 0, .12, 0); add(new T.BoxGeometry(.11, .06, .05), mm('#1B2F6B'), 0, .16, 0); add(new T.SphereGeometry(.075, 18, 14), mm('#E8B44A', { metalness: .55, roughness: .3, emissive: '#6A4800', emissiveIntensity: .2 }), 0, .26, 0); add(new T.SphereGeometry(.014, 8, 6), mm('#D9263A', { emissive: '#D9263A', emissiveIntensity: .8 }), 0, .26, .072); g.rotation.z = -.35; g.scale.setScalar(1.5) }
  else if (id === 'scale') { add(new T.CylinderGeometry(.012, .012, .25, 6), gold, 0, .08, 0); const bar = add(new T.BoxGeometry(.26, .012, .012), gold, 0, .2, 0); for (const s of [-1, 1]) add(new T.CylinderGeometry(.05, .04, .015, 12), gold, s * .12, .12, 0) }
  else { add(new T.CylinderGeometry(.06, .05, .14, 14), mm(c), 0, 0, 0); add(new T.SphereGeometry(.055, 12, 10), mm('#FFFFFF'), 0, .09, 0) }
  g.traverse(o => { if (o.isMesh) o.castShadow = false }); return g;
}
function attach() {
  const b = body(); if (!b) return; const ch = b.children[0]; if (!ch) return;
  if (propObj && propObj.parent) propObj.parent.remove(propObj); propObj = null;
  if (eggObj && eggObj.parent) eggObj.parent.remove(eggObj); eggObj = null;
  const eq = S.eq || {};
  if (eq.prop && owned(eq.prop)) {
    const key = MODEL[eq.prop] ? (eq.prop === 'sparkler' && isNYE() ? 'sparkler6c' : MODEL[eq.prop]) : null;
    if (key) { const want = eq.prop; g3().then(m => { if (!m || (S.eq || {}).prop !== want || propObj) return; ch.updateMatrixWorld(true); propObj = m.placeOnChibi(ch, key) }) }
    else { /* v545 麥克風、法槌也照手拿小物統一規則 */ const want = eq.prop; g3().then(m => { if ((S.eq || {}).prop !== want || propObj) return; ch.updateMatrixWorld(true); const obj = makeProp(want); if (m && m.placeObjOnChibi) propObj = m.placeObjOnChibi(ch, obj, want === 'mic' || want === 'gavel'); else { propObj = obj; obj.position.set(-.38, .36, .16); ch.add(obj) } }) } }
  eggChip(); // v542 蛋不再拿在手上，改成長腳跟在身後
}
function refreshEgg() { attach(); eggChip() }
/* v542 蛋跟在身後（一步距離、一蹦一蹦、太遠直接出現在身後）；×N；越靠近那個人 Logo 越亮；金色腳印指向最近的人 */
let _mv = null; let knowCool = 0; const ISLE_IX = { castle: 0, lit: 1, med: 2, fam: 3, biz: 4, know: 5 };
function eggTick(a, p, dt) {
  const n = S.eggs.length;
  if (!n || showing) { if (!n && folEgg && !showing) { EF.disposeObj(folEgg); folEgg = null } if (steps) steps.count = 0; return }
  const G = window.__wyGame; const indoor = !!(G && G.inside && G.inside());
  if (!folEgg) { EF.eggInit(T); const e = S.eggs[0]; folEgg = EF.makeEgg(e.t || 'n', e.c[0], e.c[1]); folEgg.userData.legs.scale.setScalar(1); folEgg.scale.setScalar(1.6); folEgg.position.copy(p) }
  if (folEgg.parent !== a.parent) { a.parent.add(folEgg); folEgg.position.copy(p) }
  EF.setCount(folEgg, n);
  const ry = a.rotation.y; const fw = new T.Vector3(Math.sin(ry), 0, Math.cos(ry)); const rt = new T.Vector3(fw.z, 0, -fw.x);
  const tg = p.clone().addScaledVector(fw, -1.35).addScaledVector(rt, .45);
  if (folEgg.position.distanceTo(tg) > 4) folEgg.position.copy(tg); else folEgg.position.lerp(tg, 1 - Math.exp(-dt / .22));
  const now = performance.now() / 1000; const mv = Math.hypot(tg.x - folEgg.position.x, tg.z - folEgg.position.z);
  folEgg.position.y = tg.y + .74 + (mv > .05 ? Math.abs(Math.sin(now * 10)) * .16 : Math.abs(Math.sin(now * 3)) * .03);
  const k = indoor ? 0 : (() => { const q = ctx.xy[ISLE_IX[nearIsle()]]; return q ? Math.hypot(q[0] - p.x, q[1] - p.z) : 99 })();
  const ld = folEgg.userData.body.userData; if (ld.lm) { const b = indoor ? 1 : Math.max(0, Math.min(1, 1 - (k - 8) / 30)); ld.lm.color.copy(ld.lc).lerp(new T.Color('#FFFFFF'), b * .9) }
  const tgt = indoor ? null : ctx.xy[ISLE_IX[nearIsle()]]; const look = tgt ? Math.atan2(tgt[0] - folEgg.position.x, tgt[1] - folEgg.position.z) : ry; folEgg.rotation.y += (((look - folEgg.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, dt * 4);
  folEgg.userData.eyes.scale.y = (now % 3.2) < .12 ? .12 : 1;
  stepT -= dt; if (stepT <= 0) { stepT = .5; eggHint(false);
    if (!steps) { steps = EF.makeSteps(40); }
    if (indoor || !tgt) steps.count = 0; else { if (steps.parent !== a.parent) a.parent.add(steps); EF.placeSteps(steps, p, new T.Vector3(tgt[0], 0, tgt[1]), (x, z) => { try { return ctx.surfaceY(x, z) } catch (e) { return p.y } }) }
    // 知識島：哈姆太郎在建築物外面開
    if (!indoor && !opening && nearIsle() === 'know' && k < 12 && performance.now() > knowCool) { knowCool = performance.now() + 60000; onEnter('know') }
  }
}
function eggChip() {
  let d = document.getElementById('wyEggChip'); const n = S.eggs.length;
  if (!n) { if (d) d.remove(); return }
  if (!d) { d = document.createElement('div'); d.id = 'wyEggChip'; d.style.cssText = 'position:fixed;left:12px;top:calc(env(safe-area-inset-top) + 172px);z-index:9000;padding:5px 12px;border-radius:999px;background:#FFF9EC;border:2.5px solid #E6C27A;color:#4A3420;font:800 13.5px WYRound,"Noto Sans TC",sans-serif;box-shadow:0 3px 0 #C99A45;pointer-events:none'; document.body.appendChild(d) }
  d.textContent = n > 1 ? `${n} eggs waiting to open` : `1 egg waiting to open`;
}
/* 12-12 陳老闆：蛋數小卡碰到任何對話框（同仁提示、對話、雲朵、小提示）就先暫藏，對話框收掉才回來，絕不被壓住切字 */
/* 12-12 00:50 陳老闆：轉扭蛋按鈕比照辦理——對話框蓋到就暫藏（class wyTalkHide），對話框收掉再出現 */
const talkHit = a => { for (const e of document.querySelectorAll('#wyEggHint,#wyTalk,#wyBlimpHint,#wyEggToast,.wyGHCloud,.wyCHCloud')) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) continue; const b = e.getBoundingClientRect(); if (b.width < 4 || b.height < 4) continue; if (a.left - 6 < b.right && a.right + 6 > b.left && a.top - 6 < b.bottom && a.bottom + 6 > b.top) return true } return false };
setInterval(() => { const d = document.getElementById('wyEggChip'); if (d) { const v = talkHit(d.getBoundingClientRect()) ? 'hidden' : ''; if (d.style.visibility !== v) d.style.visibility = v }
  const q = document.getElementById('wyPrompt'); if (q) { const r = q.getBoundingClientRect(); q.classList.toggle('wyTalkHide', r.width > 2 && talkHit(r)) } }, 100);
/* v542 玻璃罩小島「扭蛋寄放處」：點扇貝 → 選要帶幾顆出去 */
function nestTap() {
  const N = S.stash.length; if (!N) return; let k = N;
  const c = panel('castle', 'Egg Locker', `<p class="tx" style="text-align:center">${N} eggs in the locker</p><div class="row" style="align-items:center;gap:14px"><button type="button" class="bt mn" style="min-width:52px">－</button><b class="cnt" style="font:900 28px WYRound;min-width:40px;text-align:center">${k}</b><button type="button" class="bt pl" style="min-width:52px">＋</button></div><div class="row"><button type="button" class="bt go">Take them out</button><button type="button" class="bt no">Not now</button></div>`);
  const upd = () => { c.querySelector('.cnt').textContent = k };
  c.querySelector('.mn').onclick = () => { k = Math.max(1, k - 1); upd() }; c.querySelector('.pl').onclick = () => { k = Math.min(N, k + 1); upd() };
  c.querySelector('.no').onclick = () => closePanel();
  c.querySelector('.go').onclick = () => { const out = S.stash.splice(0, k); S.eggs.push(...out); save(); closePanel(true); try { window.wyCloseDome && window.wyCloseDome() } catch (e) { } if (folEgg) { EF.disposeObj(folEgg); folEgg = null } refreshEgg(); setTimeout(() => eggHint(true), 900) };
}

/* 12-12 陳老闆：「今日主打」立牌與「轉扭蛋」按鈕，從鏡頭看一定一左一右、不重疊、不上下疊，不管從哪個方向走近。
   立牌（＋上方樣品、金光）不再固定在機台座標 +x，改沿「鏡頭右方向」擺：放在機台往畫面中間那一側（空間大、一定看得到），按鈕放機台另一側。
   哪一側：機台投影中心在畫面左半→立牌在右、按鈕在左；右半→相反；離中線不到 40px 維持原邊（預設立牌在右＝12-04 定稿）。
   距離：平常離機台中心 2.05；按鈕出現時若按鈕被畫面邊擋得靠近機台，立牌再往外推到「牌子內緣在按鈕外緣外 10px」（placePrompt 算 pr.needX）。
   換邊、推開都 0.3 秒滑過去。M.__sideT＝目標邊（+1 立牌在右、-1 在左），placePrompt 依它把按鈕放另一邊。 */
let _sq = null, _sv = null;
function signSide(M, dt) {
  const cam = camNow(); if (!cam || !M.sign) return; const g = M.g; _sq = _sq || new T.Quaternion(); _sv = _sv || new T.Vector3();
  if (M.__sideT === undefined) { M.__sideT = 1; M.__side = 1; M.__d = 2.05 }
  const ws = g.getWorldScale(_sv).x; const c = g.getWorldPosition(new T.Vector3()); c.y += 3.55 * ws; const q = c.clone().project(cam); if (!(q.z < 1 && q.z > -1)) return;
  /* 12-13 fix_gacha2（陳老闆 05:15）：「來轉我」出現那一刻依畫面空間決定左右一次，提示消失前不換邊 */ if (pr && pr.M === M) { if (!M.__sgLock) { try { const mb = machBoxes(cam, g, M.mi === 'store').mr; M.__sgLock = mb ? (innerWidth - mb[2] >= mb[0] ? 1 : -1) : (M.__sideT || 1) } catch (e) { M.__sgLock = M.__sideT || 1 } } } else M.__sgLock = 0;
  g.userData.__sgY = 2.6 / (ws || 1); /* 今日主打高度＝約人物頭高（離地 2.6 米） */
  const mc = (q.x + 1) / 2 * innerWidth; if (M.__sgLock) M.__sideT = M.__sgLock; else if (Math.abs(q.x) < 1.6) { M.__sideLock = 0; const ap0 = sgActorPos(), aq = ap0 && scr(cam, ap0); /* 12-13 陳老闆：今日主打一出現就放在最後那側＝人物的另一側（人物在機台右→立牌在左），不再先右後左滑過機台；人物在機台正前方 20px 內維持原邊 */ if (aq && Math.abs(aq[0] - mc) > 20) M.__sideT = aq[0] > mc ? -1 : 1; else if (!aq) { if (mc < innerWidth / 2 - 40) M.__sideT = 1; else if (mc > innerWidth / 2 + 40) M.__sideT = -1 } }
  const k = Math.min(1, (dt || .016) / .3 * 2.5);
  /* 鏡頭右方向（世界）→ 每 1 單位機台座標在螢幕上幾 px */
  const rw = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0); rw.y = 0; if (rw.lengthSq() < 1e-6) return; rw.normalize();
  const q2 = c.clone().addScaledVector(rw, ws).project(cam); const ppu = Math.abs((q2.x - q.x) / 2 * innerWidth) || 1;
  const hw0 = (M.sign.userData.hw || 1.2), sd = M.__sideT; let dT = 2.05, inner = mc + sd * (2.05 - hw0) * ppu;
  if (pr && pr.M === M && pr.needX !== undefined && pr.sideT === sd && sd * (pr.needX - inner) > 0) inner = pr.needX; /* 按鈕擋到→牌子內緣推到按鈕外緣外 */
  /* 牌子外緣超出畫面→牌子（連樣品）等比縮小到放得下，最小 0.7；內緣不動，所以絕不壓到按鈕 */
  const avail = sd > 0 ? innerWidth - 6 - inner : inner - 6;
  /* 12-13 fix_gacha2：字實高（牌高 × SG_TXT）不到 18px 就放大；這邊放不下 → 未鎖邊且另一邊放得下就換邊，否則原地收起 */
  const s0h = M.sign.userData.s0 ? M.sign.userData.s0[1] : M.sign.scale.y, fNeed = Math.max(1, 18 / Math.max(.01, s0h * ppu * SG_TXT)), roomOK = avail >= 2 * hw0 * fNeed * ppu;
  { const innerO = mc - sd * (2.05 - hw0) * ppu, availO = sd > 0 ? innerO - 6 : innerWidth - 6 - innerO; if (!roomOK && !M.__sgLock && availO >= 2 * hw0 * fNeed * ppu) M.__sideT = -sd }
  M.__noRoom = !roomOK; const fT = fNeed; const hw = hw0 * fT;
  dT = Math.max(1.2, sd * (inner - mc) / ppu + hw);
  M.__side += (M.__sideT - M.__side) * k; if (Math.abs(M.__side - M.__sideT) < .002) M.__side = M.__sideT; M.__d += (dT - M.__d) * k; M.__sf = (M.__sf || 1) + (fT - (M.__sf || 1)) * k;
  /* 鏡頭右方向換成機台本身座標（水平） */
  const r = rw.clone(); g.getWorldQuaternion(_sq); r.applyQuaternion(_sq.invert()); r.y = 0; if (r.lengthSq() < 1e-6) return; r.normalize();
  /* 由角度內插換邊（繞著機台滑過去，不從機身中間穿過） */
  const a0 = Math.atan2(r.z, r.x), a = a0 + (1 - M.__side) / 2 * Math.PI; const ox = Math.cos(a) * M.__d, oz = Math.sin(a) * M.__d;
  /* 12-12 陳老闆：立牌（連樣品）任何時候都不能壓到右側按鈕欄（選單／全景／介紹…）、不能超出畫面。
     平常照上面擺（機台旁）；這台正在用（按鈕出現）時平常位置會壓到按鈕或出畫面（12-12：按轉扭蛋後的正面鏡頭立牌整組收起，不再走這裡） → 改成「畫面空位」擺法：
     在畫面上找不壓按鈕欄、左上 Logo／天氣、搖桿、機台、人物、轉扭蛋按鈕、旋鈕按我的空位（離機台最近），0.3 秒滑過去；樣品放得下就跟著（上方或右邊），放不下先收起。 */
  const now = performance.now(), nS = sgNormal(cam, g, ws, ox, oz, M.__sf, hw0);
  /* 管到哪幾台：正在用的這台，或機台在畫面內、離人物 20 以內（遠處、畫面外的機台照一般場景） */
  const act = (pr && pr.M === M) || (Math.abs(q.x) < .95 && q.y < 1 && q.y > -1 && c.distanceTo(sgActorPos() || c) < 20);
  let hard = false;
  { const ui = sgUI(false), nr = nS && sgRect(nS, hw0); hard = act && (!nS || sgHit(nr, ui, 0)); const near = act && (!nS || sgHit(nr, ui, 18)), clear = !act || (nS && !sgHit(nr, ui, 40)); /* 還沒碰到、快碰到（18px 內）就先換，滑過去時不會壓到；離開 40px 以上 0.4 秒才換回來 */ if (near) { M.__cf = 1; M.__cfT = now } else if (M.__cf && (!clear ? (M.__cfT = now, 0) : now - M.__cfT > 400)) M.__cf = 0 }
  /* 不是正在用的機台（遠景）：牌子快碰到按鈕欄或畫面邊（18px 內）→ 原地 0.3 秒縮小收起，離開 40px 以上 0.3 秒後再長回來 */
  /* 12-13 一線 fix_gacha（陳老闆 04:52）：今日主打固定在機台旁；走開、離機台 14 米以上且沒在用、或牌子碰到畫面邊／按鈕欄 → 原地 0.3 秒縮小收起（不再改用畫面空位擺法跑位） */
  { const inUse = !!(pr && pr.M === M), dA = c.distanceTo(sgActorPos() || c), away = !inUse && (M.__lv === 1 || dA > 14); const ui = sgUI(false), nr = nS && sgRect(nS, hw0); if (away || M.__noRoom || !nS || sgHit(nr, ui, 18)) { M.__fo = 1; M.__foT = now } else if (M.__fo && (sgHit(nr, ui, 40) ? (M.__foT = now, 0) : now - M.__foT > 300)) M.__fo = 0 }
  M.__fv = (M.__fv ?? 1) + ((M.__fo ? 0 : 1) - (M.__fv ?? 1)) * k; if (Math.abs(M.__fv - (M.__fo ? 0 : 1)) < .01) M.__fv = M.__fo ? 0 : 1; const fv = M.__fv;
  const want = false; /* 12-13 fix_gacha：畫面空位擺法停用（原：M.__cf 或使用中就改畫面擺法，造成跑位、突然放大、白光暈、停在半路） */ void M.__cf; /* 12-12：正在用的這台（轉扭蛋按鈕出現）一律用畫面擺法：樣品＋字卡整組緊貼機台、在按鈕另一側（3D 平常擺法投影出來大小、位置不定，會離機台很遠或縮很小） */
  if (want && !M.__am && nS) { M.__am = 1; M.__ap = Object.assign({}, nS, { pc: nS.pc.slice(), sc: nS.sc.slice() }); M.__tg = null; if (hard) { const t0 = sgLayout(M, cam, hw0, null); if (t0) { M.__ap = Object.assign({}, t0, { pc: t0.pc.slice(), sc: t0.sc.slice() }); M.__tg = t0; M.__lt = now } } /* 一出現就已經壓到（瞬移、剛轉場）→ 直接放到空位，不從壓到的地方滑 */ }
  if (M.__am) {
    if (want) { const e = cam.matrixWorld.elements, ck = [12, 13, 14, 8, 9, 10].map(i => (e[i] * 20 | 0)).join() + '|' + innerWidth + 'x' + innerHeight; /* 鏡頭動了、畫面按鈕變了才重找（每 0.15 秒最多一次；鏡頭停著 1 秒一次） */ if (!M.__tg || !M.__lt || (now - M.__lt > 150 && ck !== M.__ck) || now - M.__lt > 1000) { M.__tg = sgLayout(M, cam, hw0, M.__tg); M.__lt = now; window.__wySgMs = Math.max(window.__wySgMs || 0, performance.now() - now); M.__ck = ck } }
    const tg = want ? M.__tg : nS, ap = M.__ap;
    if (tg) { ap.hide = 0; for (const key of ['pw', 'sp']) ap[key] += (tg[key] - ap[key]) * k; for (const key of ['pc', 'sc']) for (const i of [0, 1]) ap[key][i] += (tg[key][i] - ap[key][i]) * k }
    else if (want) ap.hide = 1; /* 畫面上完全沒有空位（極少）→ 先不畫，絕不壓按鈕 */
    if (!want && (!nS || Math.hypot(ap.pc[0] - nS.pc[0], ap.pc[1] - nS.pc[1]) < 2 && Math.abs(ap.pw - nS.pw) < 2 && Math.hypot(ap.sc[0] - nS.sc[0], ap.sc[1] - nS.sc[1]) < 2)) { M.__am = 0; M.__tg = null }
  }
  const s0 = M.sign.userData.s0;
  if (M.__am && sgApply(M, cam, g, ws, hw0, c)) { M.__srect = sgRect(M.__ap, hw0); if (fv < 1) { M.sign.scale.x *= fv; M.sign.scale.y *= fv; M.__ssf *= fv; if (fv < .03) M.__hid = 1 } return }
  M.__am = 0; M.__hid = fv < .03 ? 1 : 0; M.__ssf = M.__sf * fv; M.sign.position.y = (g.userData.__sgY ?? 3.55); M.__sy = (g.userData.__sgY ?? 3.55) + 1.3 + (M.__sf - 1) * ((M.sign.userData.s0 ? M.sign.userData.s0[1] : 1) / 2); /* fix_gacha2：牌子在頭高、樣品在牌子上方（放大時跟著上移） */ M.sign.material.depthTest = true; if (M.glow) M.glow.material.depthTest = true;
  if (s0) M.sign.scale.set(s0[0] * M.__sf * fv, s0[1] * M.__sf * fv, 1);
  M.sign.position.x = ox; M.sign.position.z = oz; M.sample.position.x = ox; M.sample.position.z = oz; if (M.glow) { M.glow.position.x = ox; M.glow.position.z = oz }
  M.__srect = nS ? sgRect(fv < 1 ? Object.assign({}, nS, { pw: nS.pw * fv, sp: nS.sp * fv, sc: [nS.pc[0] + (nS.sc[0] - nS.pc[0]) * fv, nS.pc[1] + (nS.sc[1] - nS.pc[1]) * fv] }) : nS, hw0) : null;
}
const SG_SAMP = 1.8, SG_PH = .49, SG_MINW = 140, SG_MPAD = 8, SG_TXT = .56; /* SG_TXT：標示貼圖字實高／牌高（12-13 實拍量 13/23） */ /* 12-12 23:30：名牌最小可讀寬 140px、與機台邊距 8px（sgLayout、placePrompt 共用） */ /* 樣品外框（機台座標，縮放 1 時）、牌子看得到那塊的高 */
function sgActorPos() { const a = ctx && ctx.actor && ctx.actor(); return a ? a.getWorldPosition(new T.Vector3()) : null }
/* 平常擺法在畫面上的樣子：牌子中心 pc、牌寬 pw、樣品中心 sc、樣品大小 sp（px） */
function sgNormal(cam, g, ws, ox, oz, sf, hw0) {
  const cw = g.localToWorld(new T.Vector3(ox, (g.userData.__sgY ?? 3.55), oz)), pc = scr(cam, cw); if (!pc) return null; const cr = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize();
  const a = scr(cam, cw.clone().addScaledVector(cr, hw0 * sf * ws)), b = scr(cam, cw.clone().addScaledVector(cr, -hw0 * sf * ws)), sc = scr(cam, g.localToWorld(new T.Vector3(ox, (g.userData.__sgY ?? 3.55) + 1.3, oz))); if (!a || !b || !sc) return null;
  const pw = Math.hypot(a[0] - b[0], a[1] - b[1]); return { pc, pw, sc, sp: pw * SG_SAMP / (2 * hw0) }
}
/* 牌子＋樣品（含輕跳）在畫面上的外框 */
function sgRect(s, hw0) { const ph = s.pw * SG_PH / (2 * hw0) / 2, r = [s.pc[0] - s.pw / 2, s.pc[1] - ph, s.pc[0] + s.pw / 2, s.pc[1] + ph]; if (s.sp > 2) { const h = s.sp / 2; r[0] = Math.min(r[0], s.sc[0] - h); r[2] = Math.max(r[2], s.sc[0] + h); r[1] = Math.min(r[1], s.sc[1] - h - s.sp * .25); r[3] = Math.max(r[3], s.sc[1] + h) } return r }
function sgHit(r, bad, m) { const W = innerWidth, H = innerHeight; if (r[0] < 6 - m * 0 || r[1] < 6 || r[2] > W - 6 || r[3] > H - 6) return true; return bad.some(b => r[0] - m < b[2] && r[2] + m > b[0] && r[1] - m < b[3] && r[3] + m > b[1]) }
/* 立牌不能碰的畫面區（px）：右側按鈕欄整條（含下方字卡）、左上 Logo／天氣、搖桿；withUI＝連轉扭蛋按鈕、旋鈕按我 */
function sgUI(withUI) {
  const W = innerWidth, H = innerHeight, out = [];
  const add = (e, p) => { if (!e) return null; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return null; const b = e.getBoundingClientRect(); if (b.width < 4 || b.height < 4 || b.right < 0 || b.left > W || b.bottom < 0 || b.top > H) return null; out.push([b.left - p, b.top - p, b.right + p, b.bottom + p]); return b };
  let colB = 275, colL = W - 92;
  for (const s of ['.gu.guTR', '#wyMenuBtn', '#wyIslePano', '#wyRoomPano', '#wyCastlePano', 'button[aria-label="Back to 3F office view"]', '.gu.guBack', '#wyLiftFab', '#interact']) for (const e of document.querySelectorAll(s)) { const b = add(e, 10); if (b && b.left > W * .6 && b.top < H * .5) { colB = Math.max(colB, b.bottom + 34); colL = Math.min(colL, b.left - 10) } }
  out.push([colL, 0, W, colB]); /* 按鈕下方「選單／全景／介紹」字卡畫在 ::after，量不到 → 整欄連下方 34px 一起避開 */
  for (const s of ['.guBadge', '#wyWxChip']) add(document.querySelector(s), 10);
  for (const s of ['#joy', '#wyJoyBase', '#controls']) { const e = document.querySelector(s); if (e && e.getBoundingClientRect().top > H * .5) add(e, 10) }
  if (withUI) for (const s of ['#wyPrompt .in', '#wyKnobTap']) add(document.querySelector(s), 10);
  return out;
}
/* 12-12 機台貼身外框：三段（底座、玻璃罩、頂上太陽 Logo）各用一圈 12 點量投影（不用方塊角，斜看時不會比真的寬 40%）；按鈕、立牌都用同一套 */
function machBoxes(cam, g, lux) { const R = lux ? 1.2 : 1.15, TOP = lux ? 4.3 : 4.0; const mrs = []; let mr = null;
  for (const [y0, y1, rr] of [[0, 1.55, R * 1.08], [1.45, 3.15, R * .95], [3.05, TOP, R * .58]]) { const mp = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, px = Math.cos(a) * rr, pz = Math.sin(a) * rr; for (const py of [y0, y1]) mp.push(g.localToWorld(new T.Vector3(px, py, pz))) } const b = sgBox(cam, mp); if (!b) continue; mrs.push(b); mr = mr ? [Math.min(mr[0], b[0]), Math.min(mr[1], b[1]), Math.max(mr[2], b[2]), Math.max(mr[3], b[3])] : b.slice() }
  return { mrs, mr } }
function sgBox(cam, pts) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; for (const w of pts) { const q = scr(cam, w); if (!q) continue; n++; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]) } return n ? [x0, y0, x1, y1] : null }
/* 畫面空位擺法：依序試「樣品在牌子上方」→「樣品在牌子右邊」→「只有牌子」，牌寬由大到小，位置選離機台最近（同時離上一個位置近，不跳來跳去） */
function sgLayout(M, cam, hw0, prev) {
  const W = innerWidth, H = innerHeight, g = M.g, lux = M.mi === 'store', R = lux ? 1.2 : 1.15, TOP = lux ? 4.3 : 4.0; const bad = sgUI(true);
  /* 機台外形分三段量（底座、玻璃罩、頂上太陽 Logo），比整個外框貼身，旁邊的天空才找得到空位 */
  const MB = machBoxes(cam, g, lux), mrs = MB.mrs.map(b => [b[0] - SG_MPAD, b[1] - SG_MPAD, b[2] + SG_MPAD, b[3] + SG_MPAD]), mr = MB.mr;
  const ap = sgActorPos(); if (ap) { const cr = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize(), cf = cam.getWorldDirection(new T.Vector3()); cf.y = 0; cf.normalize(); const pts = []; for (const sx of [-.8, .8]) for (const sz of [-.8, .8]) for (const sy of [0, 2.6]) pts.push(ap.clone().addScaledVector(cr, sx).addScaledVector(cf, sz).setY(ap.y + sy)); const ar = sgBox(cam, pts); if (ar) bad.push([ar[0] - 6, ar[1] - 6, ar[2] + 6, ar[3] + 6]) }
  const mcx = mr ? (mr[0] + mr[2]) / 2 : W / 2; window.__wySgDbg = { bad: bad.concat(mrs).map(b => b.map(Math.round)) };
  const gap = r => { if (!mr) return 0; const dx = Math.max(mr[0] - r[2], r[0] - mr[2], 0), dy = Math.max(mr[1] - r[3], r[1] - mr[3], 0); return Math.hypot(dx, dy) };
  const ova = r => { let a = 0; for (const b of mrs) a += Math.max(0, Math.min(r[2], b[2]) - Math.max(r[0], b[0])) * Math.max(0, Math.min(r[3], b[3]) - Math.max(r[1], b[1])); return a };
  /* 第一輪：完全不碰機台；機台大到滿版（鏡頭近、畫面沒空位）→ 第二輪：只有牌子、允許疊在機台上（疊最少的地方，牌子畫在機台前面），按鈕欄、人物、旋鈕按我照樣絕不碰 */
  /* 12-12 陳老闆：字卡一定緊貼在樣品下方、整組在機台側邊（和轉扭蛋按鈕一左一右）：樣品＋字卡（stack）先縮到 120 寬也要放在機台旁，真的放不下才只放字卡；
     計分：離機台近＋不在機台正上下方＋和按鈕不同側＋垂直位置在機台高度範圍內 */
  const pe = document.querySelector('#wyPrompt .in'), pb = pe && pe.getBoundingClientRect(), pq = pb && pb.width > 4 ? (pb.left + pb.right) / 2 : null;
  const sidePen = r => { if (!mr) return 0; const rc = (r[0] + r[2]) / 2, rcy = (r[1] + r[3]) / 2, mcy = (mr[1] + mr[3]) / 2; let v = 0; if (r[0] < mr[2] && r[2] > mr[0]) v += 80; if (pq !== null && (rc - mcx) * (pq - mcx) > 0) v += 300; v += .3 * Math.max(0, Math.abs(rcy - mcy) - (mr[3] - mr[1]) / 2); return v };
  /* 12-12 23:30 陳老闆：今日主打（樣品＋名牌）選定左右一側就鎖在該側（M.__sgSide；有轉扭蛋按鈕時＝按鈕另一側 M.__sideLock）。只有整組在該側會出畫面／壓到按鈕欄才換邊（M.__ap 依 k 約 0.3 秒滑過去）。
     名牌寬至少 SG_MINW（可讀），與機台留 SG_MPAD（placePrompt 的 SGMIN 用同一組常數）。該側不碰機台放不下 → 同側允許整組略疊機台邊（名牌中心仍在機台外側、畫在機台前面），不換邊、不縮到看不清 */
  if (mr) { const my0 = mr[1], my1 = mr[3], roomL = mr[0], roomR = W - mr[2];
    /* 12-12 23:50：轉扭蛋還沒出現時，用 placePrompt 同一套判斷先選邊（立牌側要 SGMIN、按鈕側要放得下只有字的按鈕），按鈕出現時不再換一次邊 */
    const preSide = () => { const bw = ((pr && pr.wS) || 104) + 12, rm = sd => (sd < 0 ? roomL : roomR) - 6, ok = sd => rm(-sd) >= bw; for (const sd of roomL >= roomR ? [-1, 1] : [1, -1]) if (rm(sd) >= SG_MINW + SG_MPAD && ok(sd)) return sd; const c = [-1, 1].filter(ok).sort((a, b) => rm(b) - rm(a)); return c.length ? c[0] : (roomL >= roomR ? -1 : 1) };
    const lockS = M.__sideLock || (pq !== null ? (pq > mcx ? -1 : 1) : (M.__sideT || M.__sgSide || preSide())), sides = [lockS, -lockS];
    const keepPrev = () => !!(prev && prev.pc && (prev.pc[0] - mcx) * lockS > 0 && !sgHit(sgRect(prev, hw0), bad, 0));
    for (const side of sides) for (const mode of (side !== lockS && keepPrev() ? [] : ['stack', 'row', 'pill'])) for (const ovOK of [0, 1]) for (let pw = 240; pw >= SG_MINW; pw -= 20) {
      const beside = r => { const rc = (r[0] + r[2]) / 2, rcy = (r[1] + r[3]) / 2; if (rcy < my0 || rcy > my1) return false; return ovOK ? (side === -1 ? rc < mr[0] : rc > mr[2]) : (side === -1 ? r[2] <= mr[0] - SG_MPAD : r[0] >= mr[2] + SG_MPAD) };
      const ph = pw * SG_PH / (2 * hw0), sp = mode === 'stack' ? pw * SG_SAMP / (2 * hw0) : mode === 'row' ? Math.min(1.9 * ph, 110) : 0;
      const so = mode === 'stack' ? [0, -1.3 * pw / (2 * hw0)] : mode === 'row' ? [pw / 2 + 10 + sp / 2, 0] : [0, 0];
      let best = null, bs = 1e9;
      for (let cy = 8; cy < H; cy += 8) for (let cx = 8; cx < W; cx += ovOK ? 4 : 8) { const s = { pc: [cx, cy], pw, sc: [cx + so[0], cy + so[1]], sp }; const r = sgRect(s, hw0); if (!beside(r) || sgHit(r, bad, 0)) continue; const oa = ova(r); if (!ovOK && oa > 0) continue;
        const rcy = (r[1] + r[3]) / 2, sc = gap(r) + oa / 40 + .15 * Math.abs(rcy - (my0 * .6 + my1 * .4)) + (prev ? .3 * Math.hypot(cx - prev.pc[0], cy - prev.pc[1]) : 0); if (sc < bs) { bs = sc; best = s } }
      if (best) { best.mode = mode; M.__sgSide = side; return best } }
    /* 鎖定側找不到新位置：上一個位置仍在鎖定側、沒出畫面、沒壓按鈕欄／按鈕／人物 → 留在原地，不換邊 */
    if (keepPrev()) return prev; }
  for (const pass of [0, 1]) for (const mode of pass ? ['pill'] : ['stack', 'row', 'pill']) for (let pw = 300; pw >= (pass ? 200 : Math.max(SG_MINW, mode === 'pill' ? 150 : 120)); pw -= (pw > 200 ? 40 : 20)) {
    const ph = pw * SG_PH / (2 * hw0), sp = mode === 'stack' ? pw * SG_SAMP / (2 * hw0) : mode === 'row' ? Math.min(1.9 * ph, 110) : 0;
    const so = mode === 'stack' ? [0, -1.3 * pw / (2 * hw0)] : mode === 'row' ? [pw / 2 + 10 + sp / 2, 0] : [0, 0];
    let best = null, bs = 1e9;
    for (let cy = 8; cy < H; cy += 14) for (let cx = 8; cx < W; cx += 14) {
      const s = { pc: [cx, cy], pw, sc: [cx + so[0], cy + so[1]], sp }; const r = sgRect(s, hw0); if (sgHit(r, bad, 0)) continue; const oa = ova(r); if (!pass && oa > 0) continue;
      const sc = (pass ? oa / 40 : gap(r) + sidePen(r)) + (prev ? .5 * Math.hypot(cx - prev.pc[0], cy - prev.pc[1]) : 0) + .02 * Math.abs(cx - mcx); if (sc < bs) { bs = sc; best = s }
    }
    if (best) { best.mode = mode; return best }
  }
  return null;
}
/* 把畫面上的位置換成 3D：放在鏡頭前、比機台近（不被機台、地板擋），大小換算成畫面上一樣大 */
function sgApply(M, cam, g, ws, hw0, c) {
  const ap = M.__ap; if (!ap || !cam.isPerspectiveCamera) return false;
  if (ap.hide) { M.__hid = 1; return true } M.__hid = 0;
  cam.updateMatrixWorld(); const cp = cam.getWorldPosition(new T.Vector3()), f = cam.getWorldDirection(new T.Vector3());
  const ray = (x, y) => new T.Vector3(x / innerWidth * 2 - 1, -(y / innerHeight * 2 - 1), .5).unproject(cam).sub(cp).normalize();
  let vd = .7 * c.clone().sub(cp).dot(f); const gy = g.getWorldPosition(new T.Vector3()).y;
  const r0 = sgRect(ap, hw0); for (const x of [r0[0], r0[2]]) { const d = ray(x, r0[3]); if (d.y < -1e-3) { const tf = (cp.y - (gy + .15)) / -d.y; vd = Math.min(vd, tf * d.dot(f) * .95) } }
  vd = Math.max(vd, cam.near * 4 + .3);
  const at = (x, y) => { const d = ray(x, y); return cp.clone().addScaledVector(d, vd / d.dot(f)) };
  const P = at(ap.pc[0], ap.pc[1]); const u = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).normalize(); const p1 = scr(cam, P), p2 = scr(cam, P.clone().add(u)); if (!p1 || !p2) return false; const ppw = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1;
  const L = g.worldToLocal(P.clone()), sf = ap.pw / (2 * hw0 * ws * ppw), s0 = M.sign.userData.s0;
  M.sign.position.copy(L); if (s0) M.sign.scale.set(s0[0] * sf, s0[1] * sf, 1); M.sign.material.depthTest = false; if (M.glow) M.glow.material.depthTest = false;
  const S = g.worldToLocal(at(ap.sc[0], ap.sc[1])); M.sample.position.x = S.x; M.sample.position.z = S.z; M.__sy = S.y; M.__ssf = ap.sp / (SG_SAMP * ws * ppw);
  /* 12-12 陳老闆：樣品＋名牌「一起」＝名牌緊貼在樣品正下方。樣品外形大小不一（平放的腳印、站著的衣服），用樣品自己的外框量：把樣品畫面上的底緣對齊名牌上緣（留 4px） */
  if ((ap.mode || (M.__tg && M.__tg.mode)) === 'stack' && ap.sp > 2) { try { const lb = sampleBox(M.sample); if (lb) { const ssc = 1.7 * M.__ssf, top = ap.pc[1] - ap.pw * SG_PH / (2 * hw0) / 2 - 4, tc = cp.clone().sub(g.localToWorld(S.clone())); tc.y = 0; tc.normalize();
    for (let it = 0; it < 2; it++) { const bw = g.localToWorld(new T.Vector3(S.x, S.y + lb.y0 * ssc, S.z)).addScaledVector(tc, lb.r * ssc * ws); const q = scr(cam, bw); if (!q) break; S.y += (q[1] - top) / ppw / ws } M.__sy = S.y } } catch (e) { } } if (M.glow) { M.glow.position.x = S.x; M.glow.position.z = S.z }
  return true;
}
// 走路特效、跟班、動作
let fxPool = [], last = null, emo = null;
/* 12-12 00:50 陳老闆 (c)：轉扭蛋出現時，畫面（鏡頭投影）往人物那側平移、必要時略拉遠，讓機台另一側空出今日主打（名牌 ≥ SG_MINW、離機台 SG_MPAD）的位置，
   同時按鈕那側留得下只有字的轉扭蛋；不疊機台、不疊太陽 Logo。0.3 秒滑入，按鈕消失／進專注時 0.3 秒滑回原狀。只動 cam.zoom 與 setViewOffset，自己設的才自己還原 */
let _cr = { s: 0, z: 1, on: false, dir: 0, M: null }; /* dir：讓位方向，按鈕出現時定一次、按鈕消失／換機台／進專注才重算（不來回換邊） */
function camRoom(dt) {
  const cam = camNow(); if (!cam || !cam.isPerspectiveCamera) return; const W = innerWidth, H = innerHeight, k = Math.min(1, (dt || .016) / .3 * 2.5);
  let tS = 0, tZ = 1; const ap1 = sgActorPos(); if (ap1) for (const m of machines) { if (!m.sign) continue; const d = m.g.getWorldPosition(new T.Vector3()).distanceTo(ap1); if (m.__dl !== undefined) { if (d > m.__dl + .01) m.__lv = 1; else if (d < m.__dl - .01) m.__lv = 0 } m.__dl = d } /* 12-13 04:19 陳老闆：走開（離機台越來越遠）時不讓位，0.3 秒滑回一般走路視角 */
  const M = null; /* 12-13 fix_gacha2（陳老闆 05:15）：拿掉鏡頭讓位平移；已有的平移 0.3 秒滑回 */ /* 12-13：立牌一改用畫面擺法（走近、按鈕還沒出現）就先讓位，立牌直接在最後那側、不疊機台 */ if (!M || focusM || _cr.M !== M) { _cr.dir = 0; _cr.M = M || null }
  if (M && M.sign && !focusM && (!pr || pr.M !== M || (pr.el && document.body.contains(pr.el)))) {
    /* 量「沒平移、沒拉遠」時機台在畫面上的位置 */
    const z0 = cam.zoom, v0 = cam.view && cam.view.enabled; cam.zoom = 1; cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    let mr = null, ap = null; try { M.g.updateMatrixWorld(true); mr = machBoxes(cam, M.g, M.mi === 'store').mr; const a = ctx.actor && ctx.actor(); ap = a && scr(cam, a.getWorldPosition(new T.Vector3())) } catch (e) { }
    cam.zoom = z0; if (v0) cam.setViewOffset(W, H, -_cr.s, 0, W, H); cam.updateProjectionMatrix();
    if (mr) { const bw = ((pr && pr.wS) || 104) + 12, need = 6 + SG_MINW + SG_MPAD + 6, mw = mr[2] - mr[0] + 2 * SG_MPAD, cx = (mr[0] + mr[2]) / 2;
      const dir = _cr.dir || (_cr.dir = ap ? (ap[0] >= cx ? 1 : -1) : (cx < W / 2 ? 1 : -1)); M.__sideLock = -dir; M.__sgSide = -dir; /* 人物在機台右邊 → 畫面往右移，左側空給今日主打 */
      tZ = Math.max(.8, Math.min(1, (W - need - bw) / mw));
      const x0 = W / 2 + (mr[0] - SG_MPAD - W / 2) * tZ, x1 = W / 2 + (mr[2] + SG_MPAD - W / 2) * tZ;
      if (dir > 0) tS = Math.max(0, Math.min(need - x0, W - bw - x1)); else tS = -Math.max(0, Math.min(x1 - (W - need), x0 - bw)) } }
  _cr.s += (tS - _cr.s) * k; _cr.z += (tZ - _cr.z) * k; if (Math.abs(_cr.s - tS) < .3) _cr.s = tS; if (Math.abs(_cr.z - tZ) < .001) _cr.z = tZ;
  if (_cr.s === 0 && _cr.z === 1) { if (_cr.on) { _cr.on = false; cam.zoom = 1; cam.clearViewOffset(); cam.updateProjectionMatrix() } return }
  _cr.on = true; cam.zoom = _cr.z; cam.setViewOffset(W, H, -_cr.s, 0, W, H); cam.updateProjectionMatrix();
}
/* 12-13 09:2x：把 3D 樣品放到提示框留的位置（pr.spt：畫面中心 x、y、邊長 px）——沿鏡頭射線、放在人物前方（離鏡頭約人物距離 6 成，不被機台擋），大小換算成剛好填滿那一格；
   依物品動：服裝、相框左右輕擺，其他慢慢轉；全部上下輕浮 4px；走近那一下輕跳 */
let _fp = null, _fpM = null;
/* 11:1x 主線（右側時樣品格子空的）：樣品離鏡頭只有 1.2 米，鏡頭在扭蛋更新之後才跟人物移動，同一格畫出來時樣品已偏離格子很遠（實測偏 100px 以上、甚至出畫面）。
   改成：每格照常算一次（轉動、輕跳在這裡算），真正畫畫面那一刻（樣品所在場景 onBeforeRender，用當下畫這一格的鏡頭）再依格子位置重放一次，不轉動 */
function featHook(M) { let sc = M.g; while (sc.parent) sc = sc.parent; if (!sc.isScene || sc.userData.__wyFeatHook) return; sc.userData.__wyFeatHook = 1; const prev = sc.onBeforeRender;
  sc.onBeforeRender = function (r, scn, cm) { try { if (prev) prev.apply(this, arguments) } catch (e) { } try { const N = _fpM; if (N && N.sample && N.sample.visible && pr && pr.M === N && pr.spt && cm && cm.isPerspectiveCamera) featCore(N, 0, cm) } catch (e) { window.__wySgErr = String(e && e.stack || e) } } }
function featPlace(M, dt) { if (!camNow() || !(pr && pr.spt)) { M.sample.visible = false; return } _fpM = M; featHook(M); featCore(M, dt, camNow()) }
function featCore(M, dt, cam) {
  const S0 = pr && pr.spt; if (!cam || !S0) return;
  _fp = _fp || { v: new T.Vector3(), f: new T.Vector3(), c: new T.Vector3(), q: new T.Vector3(), w: new T.Vector3() };
  const sm = M.sample, u = sm.userData, now = performance.now() / 1000;
  const key = sm.children.map(c => c.uuid).join(); if (u.__bk !== key) { sm.updateMatrixWorld(true); const inv = new T.Matrix4().copy(sm.matrixWorld).invert(), m = new T.Matrix4(), b = new T.Box3(); sm.traverse(o => { if (!(o.isMesh || o.isSprite) || !o.geometry) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); m.multiplyMatrices(inv, o.matrixWorld); b.union(o.geometry.boundingBox.clone().applyMatrix4(m)) }); if (b.isEmpty()) return; const sz = b.getSize(new T.Vector3()); u.__bk = key; u.__bm = Math.max(sz.x, sz.y, sz.z, .01); u.__bc = b.getCenter(new T.Vector3()) }
  const hk = M.__hop ? (performance.now() - M.__hop) / 700 : 2, j = hk < 1 ? Math.sin(hk * Math.PI) : 0;
  const sx = S0[0], sy = S0[1] + Math.sin(now * 2.2) * 4 - j * 10, px = S0[2] * (1 + j * .1);
  cam.updateMatrixWorld(); const cp = cam.getWorldPosition(_fp.c), fw = cam.getWorldDirection(_fp.f);
  const d = 1.2; /* 10:4x：放在鏡頭前 1.2 米（近平面 0.5 米），路燈、樹冠等前景都在它後面，不會被擋 */
  const dir = _fp.v.set(sx / innerWidth * 2 - 1, -(sy / innerHeight * 2 - 1), .5).unproject(cam).sub(cp).normalize(); const P = _fp.w.copy(cp).addScaledVector(dir, d / Math.max(.05, dir.dot(fw)));
  const wpp = 2 * d * Math.tan((cam.fov || 50) * Math.PI / 360) / (cam.zoom || 1) / innerHeight; const ws = M.g.getWorldScale(_fp.q).x || 1;
  const k = px * .92 * wpp / (u.__bm * ws); sm.scale.setScalar(k);
  if (pr.cat === 'outfit' || pr.cat === 'frame') sm.rotation.y = Math.sin(now * 1.3) * .5; else sm.rotation.y += dt * .9;
  M.g.updateMatrixWorld(true); const L = M.g.worldToLocal(P.clone()); const off = u.__bc.clone().multiplyScalar(k).applyEuler(sm.rotation); sm.position.copy(L).sub(off);
  sm.traverse(o => { if (o.isMesh) o.renderOrder = 20 }); sm.updateMatrixWorld(true);
}
function tick(dt) {
  const a = ctx && ctx.actor && ctx.actor(); if (!a || !a.parent || !T) return;
  const eq = S.eq || {};
  const p = a.getWorldPosition(new T.Vector3());
  const moved = last ? p.distanceTo(last) : 0; last = last ? last.copy(p) : p.clone();
  try { eggTick(a, p, dt) } catch (e) { }
  try { camRoom(dt) } catch (e) { window.__wyCrErr = String(e && e.stack || e) }
  /* 12-13 09:2x 陳老闆：今日主打不常駐——只在走近提示出現時跟提示整組一起出現（名牌改在提示框裡、3D 樣品放在提示框留的位置、鏤空不加金光），按下或走開一起消失；正面專注期間收起 */ for (const M of machines) { if (!M.sample || !M.sign) continue; M.sign.visible = false; if (M.glow) M.glow.visible = false; const on = !focusM && pr && pr.M === M && pr.spt && pr.el && pr.el.style.visibility !== 'hidden' && !pr.el.classList.contains('wyTalkHide') && !document.body.classList.contains('wyGachaFocus'); M.sample.visible = !!on; if (on) { try { featPlace(M, dt) } catch (e) { M.sample.visible = false; window.__wySgErr = String(e && e.stack || e) } } }
  if (eq.effect && owned(eq.effect) && moved > .02 && moved < 2 && Math.random() < .5) {
    if (FXMODEL[eq.effect]) { if (!G3) g3(); else { if (fxTplId !== eq.effect) { fxTpl = G3.printTemplates(FXMODEL[eq.effect]); fxTplId = eq.effect; fxPool.forEach(x => x.parent && x.parent.remove(x)); fxPool = [] } if (fxTpl && fxTpl.length) { let m = fxPool.find(x => !x.visible); if (!m) { m = fxTpl[fxPool.length % fxTpl.length].clone(); m.userData.k0 = m.scale.x; m.userData.tpl = 1; if (fxPool.length < 24) fxPool.push(m) } m.visible = true; m.userData.t = 0; m.scale.setScalar(m.userData.k0); m.position.set(p.x + (Math.random() - .5) * .4, p.y + .03, p.z + (Math.random() - .5) * .4); m.rotation.y = Math.random() * 6; if (m.parent !== a.parent) a.parent.add(m) } } }
    else {
    const c = BY[eq.effect].look; let m = fxPool.find(x => !x.visible);
    if (!m) { if (fxPool.length > 40) m = fxPool[0]; else { m = new T.Mesh(new T.CircleGeometry(.14, 5), new T.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; fxPool.push(m) } }
    m.material.color.set(c); m.material.opacity = .9; m.visible = true; m.userData.t = 0; m.position.set(p.x + (Math.random() - .5) * .4, p.y + .05, p.z + (Math.random() - .5) * .4); m.rotation.z = Math.random() * 6; if (m.parent !== a.parent) a.parent.add(m);
  } }
  for (const m of fxPool) { if (!m.visible) continue; m.userData.t += dt; if (m.userData.tpl) m.scale.setScalar(m.userData.k0 * Math.max(.01, 1 - Math.max(0, m.userData.t - .8) / .8)); else m.material.opacity = Math.max(0, .9 - m.userData.t / 1.6); if (m.userData.t > 1.6) m.visible = false }
  // 跟班
  const f = eq.follower && owned(eq.follower) ? eq.follower : null;
  if (f && FOLMODEL[f] && (!folObj || folObj.userData.id !== f)) { if (folObj && folObj.parent) folObj.parent.remove(folObj); folObj = null; if (G3) { const ab = new T.Box3().setFromObject(a); const ah = (ab.max.y - ab.min.y) || 1.6; folObj = G3.followerModel(FOLMODEL[f], ah * (f === 'bird' ? .32 : .5)); if (folObj) { folObj.userData.id = f; folObj.position.copy(p) } } else g3() }
  else if (f && !FOLMODEL[f] && (!folObj || folObj.userData.id !== f)) { if (folObj && folObj.parent) folObj.parent.remove(folObj); const g = new T.Group(); g.userData.id = f; const c = BY[f].look; const b = new T.Mesh(new T.SphereGeometry(.22, 16, 12), mm(c, f === 'sunbuddy' ? { emissive: c, emissiveIntensity: .5 } : {})); g.add(b); if (f === 'sunbuddy') for (let i = 0; i < 8; i++) { const r = new T.Mesh(new T.SphereGeometry(.07, 8, 6), mm('#FFB020')); const an = i / 8 * Math.PI * 2; r.position.set(Math.cos(an) * .32, Math.sin(an) * .32, 0); g.add(r) } else { for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(.035, 8, 6), mm('#2B2321')); e.position.set(s * .08, .06, .19); g.add(e) } } g.position.copy(p); folObj = g }
  if (!f && folObj) { if (folObj.parent) folObj.parent.remove(folObj); folObj = null }
  if (folObj) { if (folObj.parent !== a.parent) a.parent.add(folObj); const tgt = new T.Vector3(p.x - .9, p.y + (eq.follower === 'bird' ? 1.9 : (FOLMODEL[eq.follower] ? 0 : .3)), p.z + .6); folObj.position.lerp(tgt, 1 - Math.exp(-dt / .35)); folObj.position.y += Math.sin(performance.now() / 300) * .004; if (FOLMODEL[folObj.userData.id]) folObj.rotation.y = a.rotation.y }
  if (propObj && G3) G3.tickPlaced(propObj, performance.now() / 1000);
  if (emo) { emo.t += dt; const k = emo.t / emo.d; const b = body(); if (b) { if (emo.id === 'spin' || emo.id === 'dance') b.rotation.y = (emo.id === 'spin' ? k * Math.PI * 2 : Math.sin(k * Math.PI * 6) * .5); if (emo.id === 'bow') b.rotation.x = Math.sin(Math.min(1, k) * Math.PI) * .45; if (emo.id === 'clap' || emo.id === 'heart' || emo.id === 'thumb') b.position.y = (b.userData.y0 ?? b.position.y) + Math.abs(Math.sin(k * Math.PI * 4)) * .08 } if (k >= 1) { if (b) { b.rotation.y = 0; b.rotation.x = 0 } emo = null } }
}
/* v542 8 個動作（揮手、比讚、比愛心、拍手、跳舞用浮出大手版；鞠躬、轉圈、開心跳維持）＋互動 A／B（台詞 12-03 14:09 定稿） */
const LINE_A = { wave: 'Hello, welcome to my island!', thumb: 'YES, WE DO!', heart: 'Another smooth day!', clap: 'Give yourself a hand!', dance: 'Yes, we do!', bow: 'Thanks for playing!', spin: 'One spin, good luck in!', hop: 'I’m in a great mood today!' };
const LINE_B = {
  'Attorney Pochun Lin': { wave: 'Welcome to Wei & Yang. YES, WE DO!', thumb: 'I’ll take that thumbs up.', heart: 'Thank you. We put our hearts into it too.', clap: 'A round of applause. You did great.', dance: 'After court, a little dance never hurts.', bow: 'Legal questions? We’re here anytime.', spin: 'Taiwan and the US, we turn both ways.', hop: 'Let’s share today’s good mood.' },
  'Professor Dream': { wave: 'Welcome to Wei & Yang!', thumb: 'Your like: read!', heart: 'Got it! Here’s one back~', clap: 'Clap along!', dance: 'Yes, we do! I recorded that line!', bow: 'Questions? LINE @wylaw. I reply in seconds!', spin: 'One spin and more messages already!', hop: 'Your like made my whole day!' },
  'Captain Payday': { wave: 'Hi! I’m here until 2:59!', thumb: 'That like is on the books.', heart: 'Heart received, every bit accounted for.', clap: 'A clap of support. The numbers add up!', dance: 'Dance done. Pinball next!', bow: 'Thanks for coming. Visit often.', spin: 'One spin, and the books still balance.', hop: 'Today’s books balance. Happy!' },
  'Prince Hamlet': { wave: 'Hi! I built this island!', thumb: 'That like is going in my next comic.', heart: 'Heart received. I’ll draw you a bigger one!', clap: 'Clap! I’ll remember this moment.', dance: 'Dancing is hard to draw, but I can do it!', bow: 'Thanks for visiting the island I built!', spin: 'One spin and inspiration strikes!', hop: 'You found me. I’m so happy!' } };
const GEST = ['wave', 'thumb', 'heart', 'clap', 'dance'];
function camNow() { try { return (ctx.camNow && ctx.camNow()) || ctx.camera } catch (e) { return null } }
function gest(c, id, side) { if (c && c.gesture && GEST.includes(id)) { window.__wyCamRef = camNow(); c.gesture(id, { side }); return true } return false }
const visW = o => { let x = o; while (x) { if (!x.visible) return false; x = x.parent } return true };
function nearStaff(p) { let best = null, bd = 4.2; for (const m of (window.__wyStaffModels || [])) { if (!m.root || !m.chibi || !LINE_B[m.def && m.def.name] || !visW(m.root)) continue; const q = m.root.getWorldPosition(new T.Vector3()); const d = q.distanceTo(p); if (d < bd) { bd = d; best = m } } return best }
function bubble(obj, txt, ms = 2200) {
  if (!txt) return; const d = document.createElement('div'); d.className = 'wyEmoBub'; d.textContent = txt;
  d.style.cssText = 'position:fixed;z-index:9500;transform:translate(-50%,-100%);padding:7px 14px;border-radius:16px;background:#FFF9EC;border:3px solid #E6C27A;box-shadow:0 3px 0 #C99A45;color:#4A3420;font:800 15px/1.4 WYRound,"Noto Sans TC",sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .3s';
  d.setAttribute('data-wy3d', ''); document.body.appendChild(d); const st = performance.now(); const v = new T.Vector3();
  const f = () => { const cam = camNow(); if (!cam || !obj.parent) { d.remove(); return } obj.getWorldPosition(v); const bb = obj.userData.__h || (obj.userData.__h = (() => { const b = new T.Box3().setFromObject(obj); return b.max.y - b.min.y || 2 })()); v.y += bb * .62 + .3; v.project(cam); d.style.left = (v.x * .5 + .5) * innerWidth + 'px'; d.style.top = (-v.y * .5 + .5) * innerHeight + 'px'; d.style.display = v.z < 1 ? 'block' : 'none'; const t = performance.now() - st; if (t > ms) d.style.opacity = 0; if (t < ms + 350) requestAnimationFrame(f); else d.remove() }; f();
}

/* v542 Golden Microphone：按自己的角色 →「○○快訊」播一則生活法律小知識（15 則，12-03 14:06 定稿）；免責小字在卡片右下角 */
let micI = -1;
function micNews() {
  const L = EF.LAW_TIPS; micI = (micI + 1 + Math.floor(Math.random() * (L.length - 1))) % L.length; const [q, law] = L[micI].split('｜');
  const nm = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : 'Lawlander');
  let d = document.getElementById('wyMicNews'); if (d) d.remove(); d = document.createElement('div'); d.id = 'wyMicNews';
  d.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 150px);transform:translateX(-50%);z-index:9600;width:min(340px,88vw);box-sizing:border-box;padding:12px 14px 18px;border-radius:16px;background:linear-gradient(#16265E,#0E1A44);border:3px solid #E8C46A;box-shadow:0 10px 24px rgba(0,0,0,.35);color:#fff;font-family:WYRound,"Noto Sans TC",sans-serif;pointer-events:none;transition:opacity .4s';
  const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  d.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="background:#D9263A;padding:3px 10px;border-radius:8px;font:900 17px WYRound">${esc(nm)} News</b><i style="font-style:normal;font:800 12px WYRound;color:#F2D488;border:1.5px solid #F2D488;border-radius:6px;padding:1px 6px">ON AIR</i></div><div style="font:800 16px/1.6 WYRound">${esc(q)}</div><div style="margin-top:6px;font:700 13px WYRound;color:#F2D488">${esc(law)}</div>${Math.random() < .3 ? '<div style="margin-top:6px;font:700 13px WYRound;color:#BFD0F0">Wei & Yang TV, reporting for you</div>' : ''}<small style="position:absolute;right:10px;bottom:4px;font:500 9px WYRound;color:#C9A85A;opacity:.75">General legal information, not advice on your case. Based on Taiwan law as currently in force.</small>`;
  document.body.appendChild(d); try { window.wySfx && window.wySfx('ding') } catch (e) { } clearTimeout(micNews.t); micNews.t = setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 450) }, 7000);
}
function emote(id, opt = {}) {
  const b = body(); if (!b) return; const c = b.userData.chibi; const a = ctx && ctx.actor && ctx.actor(); const p = a ? a.getWorldPosition(new T.Vector3()) : null;
  const st = opt.reply === false || !p ? null : nearStaff(p);
  if (!gest(c, id, st ? -1 : 1)) { if (id === 'hop' && c) c.hop(); else emo = { id, t: 0, d: id === 'dance' ? 1.8 : 1.1 } }
  if (opt.say && a) bubble(a, LINE_A[id]);
  if (st) setTimeout(() => { try { const sc = st.chibi; if (!gest(sc, id, 1)) { if (id === 'hop' && sc.hop) sc.hop(); else if (sc.wave) sc.wave() } bubble(st.root, LINE_B[st.def.name][id], 2600) } catch (e) { } }, 900);
}


// 節日版（雙層蛋糕：下層＝底座島色、上層加深奶油黃、頂蓋＝另一端島色；只換外面裝飾），日期到了自動換、結束換回平日版
const FEST_GLOW = { cny: ['#FFD27A', 'coin'], lantern: ['#FFB070', 'none'], val: ['#FF9EC0', 'heart'], dragon: ['#9BE08A', 'drop'], qixi: ['#B9A6FF', 'star'], moon: ['#FFE7A0', 'flower'], xmas: ['#FFFFFF', 'snow'] };
const festKey = () => { if (window.__wyGachaFest) return window.__wyGachaFest; const f = festNow().sort((x, y) => y.from.localeCompare(x.from))[0]; return f ? f.k : null };

/* v543 今日主打（陳老闆 12-04 04:44 定）：照 12-03 21:58 預覽＝機器右邊橫式 Splash 小牌「今日主打」＋上方 3D 獎品樣品慢慢轉；牌子下方加一行獎品名稱。看得到才畫（40 以內） */
function sampleModel(fe) {
  const g = new T.Group(); const col = fe.fit ? (fe.fit.robe || fe.fit.gown || fe.fit.qipao || fe.fit.coat || fe.fit.top || fe.fit.yukata || fe.fit.velvet || fe.fit.iceCoat || fe.fit.nurseDress || '#E8C072') : (fe.look || '#F2C14E');
  const gold = mm('#E8C072', { metalness: .5, roughness: .3 }), cm = mm(col, { roughness: .45 });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o };
  const ext = (sh, d, m) => { const geo = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 2 }); geo.center(); return add(geo, m) };
  const star = (r1, r2) => { const sh = new T.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? r2 : r1, a = Math.PI / 2 + k * Math.PI / 5; k ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r) } return sh };
  const heart = r => { const sh = new T.Shape(); sh.moveTo(0, -r); sh.bezierCurveTo(r * 1.3, -r * .2, r * .9, r * 1.1, 0, r * .45); sh.bezierCurveTo(-r * .9, r * 1.1, -r * 1.3, -r * .2, 0, -r); return sh };
  if (fe.cat === 'prop') { const m = makeProp(fe.id); m.rotation.set(0, 0, 0); m.scale.multiplyScalar(2.6); g.add(m);
    g.userData.want3d = MODEL[fe.id] || null }
  else if (fe.cat === 'outfit') { const sh = new T.Shape(); sh.moveTo(-.28, .3); sh.lineTo(-.12, .36); sh.quadraticCurveTo(0, .28, .12, .36); sh.lineTo(.28, .3); sh.lineTo(.42, .12); sh.lineTo(.3, .04); sh.lineTo(.24, .12); sh.lineTo(.24, -.36); sh.lineTo(-.24, -.36); sh.lineTo(-.24, .12); sh.lineTo(-.3, .04); sh.lineTo(-.42, .12); sh.closePath(); ext(sh, .08, cm); add(new T.TorusGeometry(.06, .012, 6, 16, Math.PI * 1.4), gold, 0, .46, 0) }
  else if (fe.cat === 'frame') { for (const [w, h, x, y] of [[.62, .07, 0, .3], [.62, .07, 0, -.3], [.07, .6, -.3, 0], [.07, .6, .3, 0]]) add(new T.BoxGeometry(w, h, .07), gold, x, y, 0); add(new T.BoxGeometry(.54, .54, .02), cm, 0, 0, -.01) }
  else if (fe.cat === 'emote' && fe.id === 'heart' || fe.id === 'fx-heart') ext(heart(.3), .12, mm('#F06A8A', { roughness: .4 }));
  else if (fe.cat === 'hair') { for (const [x, y, r] of [[0, .05, .22], [-.18, -.05, .16], [.18, -.05, .16], [0, .22, .14]]) add(new T.SphereGeometry(r, 18, 12), cm, x, y, 0); add(new T.TorusGeometry(.06, .02, 6, 14), gold, .16, .2, .12) }
  else if (fe.cat === 'cookie') { const t = add(new T.TorusGeometry(.2, .1, 10, 20, Math.PI), mm('#E9B35F', { roughness: .6 })); t.rotation.x = -.3 }
  else if (fe.cat === 'follower') { add(new T.SphereGeometry(.24, 20, 14), cm, 0, 0, 0); add(new T.SphereGeometry(.04, 8, 6), mm('#2A1E18'), -.08, .05, .21); add(new T.SphereGeometry(.04, 8, 6), mm('#2A1E18'), .08, .05, .21) }
  else ext(star(.32, .14), .1, fe.cat === 'effect' ? cm : gold);
  /* v566 陳老闆 12-09：今日主打要放真的獎品（12-04 定稿），不用示意圖 → 走路特效、跟班用身上同一個 3D 模型；服裝用穿上這套的小人物 */
  if (fe.cat === 'effect' && FXMODEL[fe.id]) g.userData.want3d = FXMODEL[fe.id];
  if (fe.cat === 'follower' && FOLMODEL[fe.id]) g.userData.want3d = FOLMODEL[fe.id];
  const wantFit = fe.cat === 'outfit' && fe.fit ? fe : null;
  const want3d = g.userData.want3d; const out = mergeByMaterial(g);
  const swapIn = it => { const bb = new T.Box3().setFromObject(it); const sz = bb.getSize(new T.Vector3()), ct = bb.getCenter(new T.Vector3()); const k = (wantFit ? 1.45 : 1.05) / Math.max(sz.x, sz.y, sz.z, .01); it.scale.multiplyScalar(k); it.position.set(-ct.x * k, -ct.y * k, -ct.z * k); const tag = out.children[0] && out.children[0].userData; it.traverse(o => { o.castShadow = false; if (tag && tag.wyGacha !== undefined) o.userData.wyGacha = tag.wyGacha }); for (const c of [...out.children]) { out.remove(c); if (c.geometry) c.geometry.dispose() } out.add(it); try { window.wyBendObj && window.wyBendObj(it) } catch (e) { } };
  if (wantFit) import('./chibi-avatar.en.js?v=944e').then(({ buildChibi }) => { try { const P0 = window.wyAvatarProfile || {}; const fit = (wantFit.fitB && P0.gender === 'female') ? wantFit.fitB : wantFit.fit; const c = buildChibi(T, Object.assign({}, P0, { fit })); const grp = c && (c.group || c); if (!grp) return; const holder = new T.Group(); holder.add(grp); swapIn(holder) } catch (e) { console.warn('sampleFit', e) } }); // 合併時已放掉原本的形狀；材質是共用的，不放
  /* v566 陳老闆：今日主打聽診器只剩藍色圓柱＋白球（簡化備用造型）→ 有精緻 3D 模型的小物，主打樣品改用身上同一個精緻模型（完整耳管、Y 型管、聽頭），大小照原本樣品 */
  if (want3d) g3().then(M3 => { try { if (!M3) return; const it = M3.buildItem(want3d); if (!it) return; swapIn(it) } catch (e) { console.warn('sample3d', e) } });
  return out;
}
function featSign(M) {
  const fe = featured(M.mi); const key = fe.id + tp().key; if (M.sign && M.sign.userData.id === key) return;
  if (M.sign) EF.disposeObj(M.sign); if (M.sample) { M.sample.parent && M.sample.parent.remove(M.sample); M.sample.traverse(o => { if (o.geometry) o.geometry.dispose() }) }
  /* 12-12 陳老闆：今日主打放大——樣品放大到手機上一眼認得、底下淡金光；名稱一行「今日主打：XXX」字放大 */
  const W = 1024, H = 168, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.textBaseline = 'middle';
  const F = n => `900 ${n}px WYRound,"Noto Sans TC",sans-serif`; const head = 'Today’s pick: '; let fs = 76; const tw = () => { x.font = F(fs); return x.measureText(head + fe.name).width }; while (tw() > W - 120 && fs > 40) fs -= 2;
  const total = tw(), bw = Math.min(W - 16, total + 96), bx = (W - bw) / 2, by = 14, bh = 132;
  x.fillStyle = '#C99A45'; x.beginPath(); x.roundRect(bx, by + 8, bw, bh, 66); x.fill(); x.fillStyle = '#FFF9EC'; x.strokeStyle = '#E6C27A'; x.lineWidth = 8; x.beginPath(); x.roundRect(bx, by, bw, bh, 66); x.fill(); x.stroke();
  x.strokeStyle = '#3FB79A'; x.lineWidth = 3.5; x.beginPath(); x.roundRect(bx + 12, by + 12, bw - 24, bh - 24, 54); x.stroke();
  x.font = F(fs); x.textAlign = 'left'; const hx = (W - total) / 2; x.fillStyle = '#C8312A'; x.fillText(head, hx, by + bh / 2 + 3); x.fillStyle = '#1A2B4C'; x.fillText(fe.name, hx + x.measureText(head).width, by + bh / 2 + 3);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); const sw = 3.3 * bw / W + .3; sp.scale.set(3.6, 3.6 * H / W, 1); sp.center.set(.5, .5); sp.position.set(2.05, 3.55, .1); sp.userData.id = key; sp.userData.hw = 1.8 * bw / W; sp.userData.s0 = [3.6, 3.6 * H / W]; /* 畫出來那塊牌子的半寬（機台座標），左右避讓用 */ sp.userData.wyGacha = M.mi; M.g.add(sp); M.sign = sp; void sw;
  /* 底下淡金光（樣品後方一圈柔光） */
  if (!M.glow) { const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gx = gc.getContext('2d'); const gr = gx.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,236,160,.95)'); gr.addColorStop(.45, 'rgba(255,214,110,.45)'); gr.addColorStop(1, 'rgba(255,200,90,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128); const gt = new T.CanvasTexture(gc); gt.colorSpace = T.SRGBColorSpace;
    const gl = new T.Sprite(new T.SpriteMaterial({ map: gt, transparent: true, depthWrite: false, opacity: .55, blending: T.AdditiveBlending })); gl.scale.set(2.6, 2.6, 1); gl.position.set(2.05, 4.75, -.05); gl.userData.wyGacha = M.mi; M.g.add(gl); M.glow = gl }
  try { const sm = sampleModel(fe); sm.scale.setScalar(1.7); sm.position.set(2.05, 4.85, .1); sm.userData.y0 = 4.85; sm.traverse(o => { o.userData.wyGacha = M.mi; o.castShadow = false }); M.g.add(sm); M.sample = sm } catch (e) { console.error('sample', e) } try { window.wyBendObj && (window.wyBendObj(M.sign), M.sample && window.wyBendObj(M.sample)) } catch (e) { }
}
/* ---------- 12-12 走近才出現互動提示（陳老闆核可；參考 Roblox ProximityPrompt、動森走近才出現提示） ----------
   人物走近扭蛋機（橋上水平距離 5.5、2F 本店 3）→ 機台左邊、機身中段高度浮出「☀ 轉扭蛋」＋金邊白手套「按我」；離開就消失。
   按下 → 鏡頭 0.6 秒轉到機台正面 → 旋鈕位置發光圈＋手套「按我」→ 按旋鈕才開始轉；推搖桿走開或點別處＝取消、鏡頭回來。 */
const NEAR_OUT = 5.5, NEAR_IN = 3.0, NEAR_OFF = .7, GUARD_MS = 500;
/* 12-12 08:50 陳老闆定案：按鈕＝扭蛋膠囊（第 6 款）；手指＝E（Q 版白手套＋點擊波紋＋粉紅「按我」小愛心）；位置＝甲（機台斜上方、朝畫面中間那一側） */
const GLOVE = `<svg class="gl" viewBox="0 0 80 90" aria-hidden="true"><circle class="rp" cx="25.5" cy="6" r="9"/><circle class="rp r2" cx="25.5" cy="6" r="9"/><g stroke="#C99A45" stroke-width="3.2" stroke-linejoin="round" fill="#fff"><path d="M58 40c0-4 3-6.5 6.5-6.5S71 36 71 40v12"/><path d="M46 37c0-4 3-6.5 6.5-6.5S59 33 59 37v8"/><path d="M34 35c0-4 3-6.5 6.5-6.5S47 31 47 35v8"/><rect x="18" y="4" width="15" height="42" rx="7.5"/><path d="M14 46c0-5 3.5-8 8-8h42c5 0 8 4 8 9v8c0 12-8 20-20 20H32c-11 0-18-8-18-18z"/><path d="M14 52c-6-2-10 1-10 6 0 4 3 7 8 8l6 1"/></g><path d="M36 44v7M48 44v6M60 46v6" stroke="#E6C27A" stroke-width="2.2" stroke-linecap="round"/><circle cx="56" cy="60" r="4.2" fill="#FFB8C8"/><path d="M20 74h44l2 6c1 4-2 8-6 8H24c-4 0-7-4-6-8z" fill="#F7D27A" stroke="#C99A45" stroke-width="3"/><circle cx="30" cy="81" r="2" fill="#fff"/><circle cx="42" cy="81" r="2" fill="#fff"/><circle cx="54" cy="81" r="2" fill="#fff"/><path d="M68 4l2.4 5 5 2.4-5 2.4L68 19l-2.4-5.2-5-2.4 5-2.4z" fill="#FFD45A"/></svg>`;
const FRSVG = `<svg class="fr" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="wyFrT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2EEF0"/><stop offset=".55" stop-color="#F7F4EC"/><stop offset="1" stop-color="#FDEEDC"/></linearGradient><linearGradient id="wyFrB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9DEDB"/><stop offset=".5" stop-color="#A7C6C2"/><stop offset="1" stop-color="#C3DAD6"/></linearGradient><linearGradient id="wyFrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="#EEC56A"/><stop offset="1" stop-color="#B8893C"/></linearGradient><linearGradient id="wyFrE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EDE4D3"/></linearGradient></defs><g class="ob"><ellipse cx="100" cy="100" rx="99" ry="38" transform="rotate(-24 100 100)" fill="none" stroke="url(#wyFrG)" stroke-width="3.2"/></g><circle cx="100" cy="100" r="88" fill="url(#wyFrG)"/><circle cx="100" cy="100" r="86.5" fill="url(#wyFrB)"/><circle cx="100" cy="100" r="78.5" fill="url(#wyFrG)"/><circle cx="100" cy="100" r="77" fill="url(#wyFrT)"/><path d="M40 74a64 64 0 0 1 46-46" fill="none" stroke="#FFFFFF" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/><path d="M40 168l-14-4l6 9l-6 10l18-5zM160 168l14-4l-6 9l6 10l-18-5z" fill="url(#wyFrB)" stroke="url(#wyFrG)" stroke-width="1.4"/><path d="M42 166h116l-4 14h-108z" fill="url(#wyFrB)" stroke="url(#wyFrG)" stroke-width="1.4"/><g transform="translate(100 166)"><path d="M-8-27l3 5l5-7l5 7l3-5l-1 8h-14z" fill="url(#wyFrG)" stroke="#9A6E28" stroke-width=".8"/><circle cx="0" cy="-29" r="1.6" fill="#E0505E"/><path d="M-17 0a17 19 0 0 1 34 0z" fill="url(#wyFrG)" stroke="#9A6E28" stroke-width="1"/><path d="M-17 0a17 16 0 0 0 34 0z" fill="url(#wyFrE)" stroke="#C99A45" stroke-width="1"/><rect x="-18" y="-3" width="36" height="6" rx="3" fill="url(#wyFrG)" stroke="#9A6E28" stroke-width=".8"/><circle cx="-9" cy="0" r="2" fill="#5BB8E6"/><circle cx="0" cy="0" r="2.4" fill="#E0505E"/><circle cx="9" cy="0" r="2" fill="#5BB8E6"/><path d="M-10-12a10 9 0 0 1 8-5" fill="none" stroke="#FFFFFF" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/></g><g fill="#FFF8DC" stroke="#E2B04E" stroke-width=".6" class="tw"><path d="M130 150l1.6 4l4 1.6l-4 1.6l-1.6 4l-1.6-4l-4-1.6l4-1.6z"/><path d="M68 146l1.4 3.4l3.4 1.4l-3.4 1.4l-1.4 3.4l-1.4-3.4l-3.4-1.4l3.4-1.4z"/><path d="M152 46l1.5 4l4 1.5l-4 1.5l-1.5 4l-1.5-4l-4-1.5l4-1.5z"/><path d="M30 118l1.2 3.2l3.2 1.2l-3.2 1.2l-1.2 3.2l-1.2-3.2l-3.2-1.2l3.2-1.2z"/></g></svg>`; /* 12-14 陳老闆給的框圖簡化版：純向量（約 2KB，不用圖片），不加光暈 */
const TAPG = `<div class="hd only">${GLOVE}</div>`; /* 12-13 10:57 陳老闆：走近提示拿掉「按我」標籤，只留手套往上點「有法度」 */
const TAPME = `<div class="hd">${GLOVE}<b>Tap<img class="lg" src="office-logo-emb-64.png" alt=""></b></div>`; /* 12-12 09:50 陳老闆：小愛心改事務所 Logo 圖徽（不加圈、不加白底） */
const PCSS = `#wyPrompt,#wyKnobTap{position:fixed;left:0;top:0;z-index:9150;pointer-events:none;font-family:WYRound,'Noto Sans TC',sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#wyPrompt .in{position:relative;display:inline-block;padding:0 66px 34px 0;transform-origin:40% 50%;animation:wyPrIn .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes wyPrIn{0%{opacity:0;transform:scale(.45)}55%{opacity:1;transform:scale(1.12)}78%{transform:scale(.96)}100%{transform:none}}
#wyPrompt .pb{pointer-events:auto;position:relative;display:block;min-width:134px;height:48px;padding:0 24px;box-sizing:border-box;border-radius:24px;border:3px solid #C99A45;background:linear-gradient(rgba(0,0,0,0) 50%,#FFF9EC 50%),linear-gradient(90deg,var(--ca),var(--cb));box-shadow:0 4px 0 #A87C34,0 8px 14px rgba(10,20,50,.32);font:900 21px/42px WYRound,'Noto Sans TC',sans-serif;color:#1A2B4C;letter-spacing:.05em;white-space:nowrap;cursor:pointer;overflow:hidden}
#wyPrompt .pb:after{content:"";position:absolute;left:8px;right:8px;top:50%;height:2.5px;margin-top:-1.25px;background:#E6C27A;border-radius:2px}
#wyPrompt .pb:before{content:"";position:absolute;left:15px;top:5px;width:20px;height:8px;border-radius:50%;background:rgba(255,255,255,.8);z-index:1}
#wyPrompt .pb span{position:relative;z-index:2;text-shadow:-2px 0 #fff,2px 0 #fff,0 -2px #fff,0 2px #fff,-1.5px -1.5px #fff,1.5px -1.5px #fff,-1.5px 1.5px #fff,1.5px 1.5px #fff}
#wyPrompt .pb:active{transform:translateY(3px);box-shadow:0 1px 0 #A87C34}
#wyPrompt .hd{position:absolute;right:0;top:30px}
#wyPrompt.L .in{padding:0 0 34px 66px}#wyPrompt.L .hd{right:auto;left:0;flex-direction:row-reverse}
.wyTapHd,#wyPrompt .hd,#wyKnobTap .hd{pointer-events:auto;display:flex;align-items:flex-start;gap:1px;cursor:pointer}
#wyPrompt .gl,#wyKnobTap .gl{width:42px;height:47px;overflow:visible;filter:drop-shadow(0 3px 2px rgba(20,30,60,.3));animation:wyTapF 1s ease-in-out infinite}
@keyframes wyTapF{0%,100%{transform:translateY(4px)}40%,55%{transform:translateY(-2px) scale(.95)}}
#wyPrompt .rp,#wyKnobTap .rp{fill:none;stroke:#FFD45A;stroke-width:2.6;transform-box:fill-box;transform-origin:center;animation:wyRip 1.1s ease-out infinite}
#wyPrompt .rp.r2,#wyKnobTap .rp.r2{animation-delay:.55s}
@keyframes wyRip{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.9);opacity:0}}
#wyPrompt .hd b,#wyKnobTap .hd b{display:flex;align-items:center;gap:3px;margin-top:16px;padding:2px 8px 2px 10px;border-radius:999px;background:#FFECF2;border:2px solid #E87896;color:#D65078;font:900 15px/1.1 WYRound,'Noto Sans TC',sans-serif;white-space:nowrap;box-shadow:0 2px 0 rgba(200,80,120,.35)}
#wyPrompt .lg,#wyKnobTap .lg{height:22px;width:auto;display:block}
#wyKnobTap{width:0;height:0}
#wyKnobTap .ring{pointer-events:auto;position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:50%;border:4px solid #FFE08A;box-shadow:0 0 14px 6px rgba(255,215,90,.85),inset 0 0 14px 4px rgba(255,230,140,.8);background:radial-gradient(circle,rgba(255,240,170,.38),rgba(255,210,80,.08) 70%);cursor:pointer;animation:wyKnR 1.1s ease-in-out infinite}
@keyframes wyKnR{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.13);opacity:.82}}
#wyKnobTap .ring.go{animation:wyKnGo .65s cubic-bezier(.4,0,.3,1) forwards}
@keyframes wyKnGo{0%{transform:rotate(0) scale(1)}70%{transform:rotate(320deg) scale(1.2);opacity:1}100%{transform:rotate(360deg) scale(1.5);opacity:0}}
#wyKnobTap .ring:after{content:"";position:absolute;left:50%;top:-7px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#FFF6C8;box-shadow:0 0 8px 3px #FFD86A}
#wyKnobTap .hd{position:absolute;left:-14px;top:26px}
#wyKnobTap.go .hd{display:none}
#wyKnobTap.L .hd{left:auto;right:-14px;flex-direction:row-reverse}
#wyPrompt.sm .in,#wyPrompt.sm.L .in{padding:0}
#wyPrompt.sm .hd{display:none}
#wyPrompt.sm .pb{min-width:0;padding:0 16px}
body.wyGachaFocus #wyPrompt,body.wyGachaFocus #wyEggChip,body.wyGachaFocus #wyEggHint,body.wyGachaFocus #wyBlimpHint{visibility:hidden!important}
#wyPrompt.wyTalkHide{visibility:hidden!important;pointer-events:none!important}
/* 12-12 17:32 陳老闆：正面專注期間右側按鈕欄只留「✕ 離開」（樣式＝室外全景「✕ 關閉全景」），其他暫時收起 */
#wyKnobTap.go .hd{display:none}
/* 12-13 陳老闆 04:52：正面專注只留旋鈕「按我」與最下方「✕ Not now」，其他標示全部收起 */
body.wyGachaFocus .guBadge,body.wyGachaFocus #wyWxChip,body.wyGachaFocus #joy,body.wyGachaFocus #controls,body.wyGachaFocus #wyWalkUI,body.wyGachaFocus #hint,body.wyGachaFocus #wyOfficeHint,body.wyGachaFocus #wyFootLinks{visibility:hidden!important;pointer-events:none!important}
/* 12-13 09:2x 陳老闆核准（示意圖 今日主打_修正版示意.png）：走近扭蛋機＝今日主打（3D 樣品＋名牌）與「來轉我，有法度！」「按我」合成一組，放人物頭旁畫面較空那側的上方；樣品鏤空（無底框、無金光），名牌 18px、提示列 16px；樣品在上、名牌在正下方置中、提示列同一條中線，間距 8px */
#wyPrompt.grp .in{display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;transform-origin:50% 100%}
#wyPrompt.grp .ss{width:var(--ssz,84px);height:var(--ssz,84px);flex:none}
#wyPrompt.grp .tg{display:block;padding:2px 14px;border-radius:999px;background:#FFF9EC;border:2px solid #E6C27A;box-shadow:inset 0 0 0 2px #FFF9EC,inset 0 0 0 3.5px #3FB79A,0 3px 0 #C99A45,0 5px 10px rgba(10,20,50,.22);font:900 18px/1.35 WYRound,'Noto Sans TC',sans-serif;color:#1A2B4C;white-space:nowrap}
#wyPrompt.grp .tg i{font-style:normal;color:#C8312A}
#wyPrompt.grp .rw{display:flex;align-items:center;gap:8px}
#wyPrompt.grp .pb{min-width:0;height:32px;padding:0 14px;border-width:2px;font:900 16px/28px WYRound,'Noto Sans TC',sans-serif;box-shadow:0 3px 0 #A87C34,0 5px 10px rgba(10,20,50,.28)}
#wyPrompt.grp .pb:before{left:10px;top:4px;width:14px;height:6px}
#wyPrompt.grp .pb:after{left:6px;right:6px;height:2px;margin-top:-1px}
#wyPrompt.grp .pb span{text-shadow:-1.5px 0 #fff,1.5px 0 #fff,0 -1.5px #fff,0 1.5px #fff}
/* 09:31 陳老闆：「按我」照原本（白手套＋小 Logo），只依提示列 16px 等比縮小（原本按鈕字 21px → 16px，約 0.76 倍） */
#wyPrompt.grp .hd{position:relative;right:auto;top:auto;left:auto;align-self:center}
#wyPrompt.grp .gl{width:32px;height:36px}
#wyPrompt.grp .hd b{margin-top:12px;padding:1px 6px 1px 8px;gap:2px;border-width:1.5px;font:900 11.5px/1.1 WYRound,'Noto Sans TC',sans-serif;box-shadow:0 1.5px 0 rgba(200,80,120,.35)}
#wyPrompt.grp .lg{height:17px}
#wyPrompt .hd.only b{display:none}
#wyPrompt .pb{animation:wyPbPulse 1s ease-in-out infinite}
@keyframes wyPbPulse{0%,100%{transform:scale(1)}45%{transform:scale(1.08)}62%{transform:scale(.96)}}
/* 12-14 陳老闆定案（專案文件「扭蛋機圓圈徽章定案」）：今日主打、有法度、扭蛋機講話合成一個圓圈；框＝今日主打名牌同一套（米色、金邊、內圈綠線）；樣品一半疊在圓圈上緣；手套橫著指「有法度」 */
#wyPrompt.cir .in{display:flex;flex-direction:column;align-items:center;gap:0;padding:0;transform-origin:50% 60%}
#wyPrompt.cir .ss{width:var(--ssz,84px);height:var(--ssz,84px);flex:none;margin-bottom:calc(var(--ssz,84px) * -.42);position:relative;z-index:2}
#wyPrompt.cir .cc{position:relative;width:150px;height:150px;border-radius:50%;box-sizing:border-box;background:#FFF9EC;border:2px solid #E6C27A;box-shadow:inset 0 0 0 3px #FFF9EC,inset 0 0 0 4.5px #3FB79A,0 3px 0 #C99A45,0 6px 12px rgba(10,20,50,.22);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:26px 6px 8px;text-align:center}
#wyPrompt.cir .cc:before{content:"";position:absolute;left:-9px;top:-9px;right:-9px;bottom:-9px;border-radius:50%;border:2px dashed #E6C27A;animation:wyCcSpin 24s linear infinite;pointer-events:none}
@keyframes wyCcSpin{to{transform:rotate(360deg)}}
#wyPrompt.cir .cc.flip{animation:wyCcFlip .6s cubic-bezier(.3,1.3,.5,1)}
@keyframes wyCcFlip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
#wyPrompt.cir .k{font:900 13px/1.2 WYRound,'Noto Sans TC',sans-serif;color:#C8312A;white-space:nowrap}
#wyPrompt.cir .l1{font:900 15px/1.3 WYRound,'Noto Sans TC',sans-serif;color:#1A2B4C;white-space:nowrap}
#wyPrompt.cir .l1.s{font-size:14px}
#wyPrompt.cir .cc.big{width:172px;height:172px;padding-top:30px}
#wyPrompt.cir .sep{width:64px;height:1px;background:#E6C27A;margin:3px 0}
#wyPrompt.cir .l1 .k{font-size:14px}
#wyPrompt.cir .rw{position:relative;margin-top:5px}
#wyPrompt.cir .pb{min-width:0;height:30px;padding:0 14px;border-width:2px;font:900 15px/26px WYRound,'Noto Sans TC',sans-serif;box-shadow:0 3px 0 #A87C34,0 5px 10px rgba(10,20,50,.28)}
#wyPrompt.cir .pb:before{left:10px;top:4px;width:12px;height:5px}
#wyPrompt.cir .pb:after{left:6px;right:6px;height:2px;margin-top:-1px}
#wyPrompt.cir .pb span{text-shadow:-1.5px 0 #fff,1.5px 0 #fff,0 -1.5px #fff,0 1.5px #fff}
#wyPrompt.cir .rw .hd{position:absolute;left:100%;top:50%;right:auto;margin:-17px 0 0 2px;pointer-events:auto}
#wyPrompt.cir .rw .gl{width:30px;height:34px;transform:rotate(-90deg);animation:wyTapH .9s ease-in-out infinite}
@keyframes wyTapH{0%,100%{transform:rotate(-90deg) translateY(4px)}45%,60%{transform:rotate(-90deg) translateY(-3px) scale(.95)}}
#wyPrompt.cir .cc{width:164px;height:164px;background:none;border:0;box-shadow:none;padding:26px 12px 40px}
#wyPrompt.cir .cc.big{width:190px;height:190px;padding:28px 12px 56px}
#wyPrompt.cir .cc:before{display:none}
#wyPrompt.cir .cc .fr{position:absolute;left:-14%;top:-14%;width:128%;height:128%;z-index:0;pointer-events:none;overflow:visible}
#wyPrompt.cir .cc>*:not(.fr){position:relative;z-index:1}
#wyPrompt.cir .cc .ob{transform-origin:100px 100px;animation:wyCcSpin 30s linear infinite}
#wyPrompt.cir .cc .tw path{animation:wyTw 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#wyPrompt.cir .cc .tw path:nth-child(2){animation-delay:.45s}#wyPrompt.cir .cc .tw path:nth-child(3){animation-delay:.9s}#wyPrompt.cir .cc .tw path:nth-child(4){animation-delay:1.35s}
@keyframes wyTw{0%,100%{opacity:.25;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}
#wyPrompt.cir .l1{color:#123A5A}
#wyPrompt.cir .k,#wyPrompt.cir .l1 .k{color:#C8312A}
#wyPrompt.cir .sep{background:#D9A84E}
#wyPrompt.cir .l1{color:#1A2B4C}
#wyPrompt.cir .ss{z-index:3}
body.wyGachaFocus .gu.guTR,body.wyGachaFocus #wyMenuBtn,body.wyGachaFocus #wyIslePano,body.wyGachaFocus #wyRoomPano,body.wyGachaFocus #wyCastlePano,body.wyGachaFocus .gu.guBack,body.wyGachaFocus #wyLiftFab,body.wyGachaFocus #interact{visibility:hidden!important;pointer-events:none!important}`;
const lite = (h, k) => { const v = parseInt(h.slice(1), 16); const c = [v >> 16, v >> 8 & 255, v & 255].map(x => Math.round(x + (255 - x) * k)); return '#' + c.map(x => x.toString(16).padStart(2, '0')).join('') };
let pr = null, stage = null, inActor = null, _pv = null;
const pcss = () => { if (!document.getElementById('wyPromptCss')) { try { new Image().src = 'office-logo-emb-64.png' } catch (e) { } const st = document.createElement('style'); st.id = 'wyPromptCss'; st.textContent = PCSS; document.head.appendChild(st) } };
/* 2F 室內人物：roomRoot 底下、makeChibi 做的那一個（縮 .75）；找不到就不出本店按鈕 */
function indoorActor(root) { if (inActor && inActor.parent === root) return inActor; inActor = null; for (const c of root.children) if (c.userData && c.userData.chibi && c.scale.x < .95) { inActor = c; break } return inActor }
function guideOpen() { return [...document.querySelectorAll('aside')].some(a => a.isConnected && getComputedStyle(a).display !== 'none' && getComputedStyle(a).visibility !== 'hidden' && a.getBoundingClientRect().height > 120) }
function promptBlocked() { const b = document.body.classList; return !!(ov || showing || stage || b.contains('wyModal') || b.contains('wyMoving') || b.contains('wyl-open') || window.__wyEggOpening || window.__wyMagicOn || ['wyTalk', 'wyEggDoc', 'wyOneAsk', 'wyDomeFr', 'wyBlimpOv', 'wyTut'].some(id => document.getElementById(id)) || guideOpen()) }
/* 現在離哪一台最近（在範圍內才回傳） */
function nearMachine() {
  const G = window.__wyGame; if (!G || !ctx || !T) return null; _pv = _pv || new T.Vector3();
  const inside = G.inside && G.inside(); let p, list, R;
  if (!inside) { const a = ctx.actor && ctx.actor(); if (!a) return null; p = a.getWorldPosition(new T.Vector3()); list = machines.filter(M => M.cam === 'world' && M.g.visible); R = NEAR_OUT }
  else { if (!(G.floor && G.floor() === 2) || (G.room && G.room())) return null; const cs = G.cams && G.cams(); const ia = cs && cs.roomRoot && indoorActor(cs.roomRoot); if (!ia) return null; p = ia.getWorldPosition(new T.Vector3()); list = machines.filter(M => M.cam === 'office'); R = NEAR_IN }
  let best = null, bd = 1e9; for (const M of list) { M.g.getWorldPosition(_pv); const d = Math.hypot(_pv.x - p.x, _pv.z - p.z); const lim = R + (pr && pr.M === M ? NEAR_OFF : 0); if (d < lim && d < bd) { bd = d; best = M } } return best;
}
/* 樣品自己的外框（樣品本身座標、未縮放）：最低點 y0、水平半徑 r；每台樣品只量一次 */
function sampleBox(o) { const u = o.userData; if (u.__lb !== undefined) return u.__lb; o.updateMatrixWorld(true); const inv = new T.Matrix4().copy(o.matrixWorld).invert(), m = new T.Matrix4(), b = new T.Box3(); let n = 0;
  o.traverse(x => { if (!(x.isMesh || x.isSprite) || !x.geometry) return; if (!x.geometry.boundingBox) x.geometry.computeBoundingBox(); m.multiplyMatrices(inv, x.matrixWorld); b.union(x.geometry.boundingBox.clone().applyMatrix4(m)); n++ });
  u.__lb = n && isFinite(b.min.y) ? { y0: b.min.y, r: Math.max(Math.abs(b.min.x), Math.abs(b.max.x), Math.abs(b.min.z), Math.abs(b.max.z)) } : null; return u.__lb }
function scr(cam, w) { const c = w.clone().project(cam); if (c.z > 1 || c.z < -1) return null; return [(c.x + 1) / 2 * innerWidth, (1 - c.y) / 2 * innerHeight] }
/* 畫面上不能放的區：左上 Logo、天氣小卡、右上選單、右下介紹鈕、左下搖桿 */
function safeBox() { const r = id => { const e = document.querySelector(id); if (!e) return null; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return null; const b = e.getBoundingClientRect(); return b.width > 4 ? b : null };
  let top = 112, bot = innerHeight - 170; for (const s of ['.guBadge', '#wyWxChip', '.guTR', '#wyIslePano']) { const b = r(s); if (b && b.bottom < innerHeight * .3) top = Math.max(top, b.bottom + 10) } for (const s of ['#joy', '#controls', '#wyJoyBase']) { const b = r(s); if (b && b.top > innerHeight * .6) bot = Math.min(bot, b.top - 10) } return { top, bot, l: 10, r: innerWidth - 10 } }
/* 按鈕位置可切換（陳老闆另選樣式／位置中）：window.wyPromptPos 或 PROMPT_POS
   'left'＝機台左邊、機身中段（12-12 核可版）；'inward'＝機台朝畫面中間那一側的斜上角（依機台在畫面左右自動換邊）；
   'head'＝人物頭上；'bottom'＝畫面下方固定（搖桿、介紹鈕上方置中）。都限制在畫面安全區內 */
const PROMPT_POS = 'head'; /* 12-13 陳老闆 04:52：走近提示跟著人物的頭走 */
function promptActorTop() { const G = window.__wyGame; if (G && G.inside && G.inside()) { const cs = G.cams && G.cams(); const ia = cs && cs.roomRoot && indoorActor(cs.roomRoot); return ia ? ia.localToWorld(new T.Vector3(0, 2.3, 0)) : null } const a = ctx.actor && ctx.actor(); if (!a) return null; const w = a.getWorldPosition(new T.Vector3()); w.y += 2.4; return w }
function placePrompt() {
  if (!pr) return; const cam = camNow(); if (!cam) return; const M = pr.M; const g = M.g; g.updateMatrixWorld(true);
  const mode = window.wyPromptPos || PROMPT_POS; const lux = M.mi === 'store';
  let w = pr.el.offsetWidth || 150, h = pr.el.offsetHeight || 110; const B = safeBox(); let x, y;
  if (pr.el.classList.contains('grp')) { /* 12-13 09:2x 整組：人物頭旁、機台另一側（較空）的上方；出現時定一側、消失前不換邊；不擋機台、不碰右側按鈕欄、不出畫面 */
    const t = promptActorTop(), s = t && scr(cam, t); if (!s) { pr.el.style.visibility = 'hidden'; pr.spt = null; return }
    /* 11:0x 主線：整組放人物頭旁「右上」空處，絕不壓機台外框（貼身三段＋6px）、不碰右側按鈕欄（含字卡）、不出畫面；右上放不下才放左上（左上也不壓機台，可往上移）。
       每格在該側格點找離理想位置（頭頂旁）最近的空位，往上移優先；剛從左上換回右上要右上連續 0.6 秒都放得下才換（不來回跳） */
    let mrs = []; try { mrs = machBoxes(cam, g, lux).mrs.map(b => [b[0] - 6, b[1] - 6, b[2] + 6, b[3] + 6]) } catch (e) { }
    const col = sgUI(false)[0], gap = 12, yi = s[1] - h - 2, hit = (xx, yy) => { if (xx < B.l || yy < B.top || xx + w > B.r || yy + h > B.bot) return true; if (xx < col[2] && xx + w > col[0] && yy < col[3] && yy + h > col[1]) return true; for (const b of mrs) if (xx < b[2] && xx + w > b[0] && yy < b[3] && yy + h > b[1]) return true; return false };
    /* 11:1x：依序找 1 右上（整組在頭右邊、不低於頭頂旁）→ 2 頭正上方一帶（整組底在頭頂之上）→ 3 左上 → 4 都沒有才找最近的空位；每區取離理想點最近（往下移代價加倍），跟上一格近的優先（不跳） */
    const xR = s[0] + gap, xL = s[0] - gap - w, yMax = yi + h * .5;
    const Z = [[1, (xx, yy) => xx >= xR && yy <= yMax, xR, yi], [2, (xx, yy) => yy + h <= s[1] - 2 && xx + w > s[0] - gap && xx < s[0] + gap, s[0] - w / 2 + gap, yi], [3, (xx, yy) => xx + w <= s[0] - gap && yy <= yMax, xL, yi], [4, () => true, xR, yi]];
    const find = ([id, ok, ax, ay]) => { let best = null, bs = 1e9; for (let yy = B.top; yy <= B.bot - h; yy += 6) for (let xx = B.l; xx <= B.r - w; xx += 6) { if (!ok(xx, yy) || hit(xx, yy)) continue; const c = Math.abs(xx - ax) + (yy > ay ? 2 : 1) * Math.abs(yy - ay) + (pr.gp && pr.gz === id ? .3 * Math.hypot(xx - pr.gp[0], yy - pr.gp[1]) : 0); if (c < bs) { bs = c; best = [xx, yy] } } return best };
    const now = performance.now(); let pick = null, zid = 0; for (const z of Z) { const r = find(z); if (r) { pick = r; zid = z[0]; break } }
    /* 換到更前面的區（例如左上→右上）要連續 0.6 秒都放得下才換；舊的區放不下就立刻換 */
    if (pick && pr.gz && zid < pr.gz) { if (!pr.gzT) pr.gzT = now; if (now - pr.gzT < 600) { const r = find(Z[pr.gz - 1]); if (r) { pick = r; zid = pr.gz } } } else pr.gzT = 0;
    if (pick) { x = pick[0]; y = pick[1] } else { x = Math.max(B.l, Math.min(Math.min(B.r, col[0] - 6) - w, xR)); y = Math.max(B.top, Math.min(B.bot - h, yi)) }
    pr.gz = zid; pr.gs = zid === 3 ? -1 : 1; pr.gp = [x, y];
    pr.el.style.visibility = ''; pr.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    const ss = pr.el.querySelector('.ss'); if (ss) { const r = ss.getBoundingClientRect(); pr.spt = [r.left + r.width / 2, r.top + r.height / 2, r.width] }
    return }
  if (mode === 'bottom') { x = (innerWidth - w) / 2; y = B.bot - h }
  else if (mode === 'head') { const t = promptActorTop(); const s = t && scr(cam, t); if (!s) { pr.el.style.visibility = 'hidden'; return } x = s[0] - w / 2; y = s[1] - h - 4 }
  else if (mode === 'inward') { /* 甲：機台投影在畫面左半→放機台右上方；右半→放左上方。用機身外框投影，不蓋機身、不蓋人物 */
    /* 12-12 機台外框改用貼身三段（machBoxes，含頂上太陽），按鈕不壓機台任何一段 */
    const MB = machBoxes(cam, g, lux); if (!MB.mr) { pr.el.style.visibility = 'hidden'; return } let [x0, y0, x1, y1] = MB.mr;
    /* 12-12 陳老闆：按鈕與今日主打立牌從鏡頭看一左一右（立牌位置由 signSide 每格擺好）；立牌外框＝立牌目前中心、高 3.2～6.3（含樣品），左右半寬 1.8 沿鏡頭右方向量 */
    let sr = null; if (M.sign && M.sign.visible && M.__am && M.__srect) { const q = M.__srect; sr = [q[0] - 8, q[1] - 8, q[2] + 8, q[3] + 8] } else if (M.sign && M.sign.visible) { const ws = g.getWorldScale(new T.Vector3()).x, cr = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize(); let sx0 = 1e9, sx1 = -1e9, sy0 = 1e9, sy1 = -1e9, sn = 0;
      for (const py of [3.2, 6.3]) { const c = g.localToWorld(new T.Vector3(M.sign.position.x, py, M.sign.position.z)); for (const s of [-1, 1]) { const q = scr(cam, c.clone().addScaledVector(cr, (M.sign.userData.hw || 1.8) * (M.__sf || 1) * ws * s)); if (!q) continue; sn++; sx0 = Math.min(sx0, q[0]); sx1 = Math.max(sx1, q[0]); sy0 = Math.min(sy0, q[1]); sy1 = Math.max(sy1, q[1]) } } if (sn === 4 && sx1 > sx0) sr = [sx0 - 8, sy0 - 8, sx1 + 8, sy1 + 8] }
    const mc = (x0 + x1) / 2;
    /* 有立牌：按鈕一律放立牌目標邊的另一邊（signSide 決定）；沒有立牌（本店）→ 朝畫面中間那一側 */
    let right = (M.sign && M.sign.visible && M.__sideT !== undefined) ? M.__sideT < 0 : mc < innerWidth / 2;
    const ov2 = (xx, yy, r) => r && xx < r[2] && xx + w > r[0] && yy < r[3] && yy + h > r[1];
    const t = promptActorTop(); const at = t && scr(cam, t); let ar = null; if (at) { const ab = scr(cam, t.clone().setY(t.y - 2.3)); ar = [at[0] - 34, at[1], at[0] + 34, ab ? ab[1] : at[1] + 90] }
    const fits = (xx, yy) => xx >= B.l && xx + w <= B.r && yy >= B.top && yy + h <= B.bot && !ov2(xx, yy, sr) && !ov2(xx, yy, ar) && !ov2(xx, yy, sgUI(false)[0]);
    /* 12-12 陳老闆選 (b)：機台外側放不下完整按鈕（含手套按我）→ 按鈕縮小成只有字（拿掉手套），維持一左一右、不壓機台、不上下疊；回復要多 12px 空間（不來回閃） */
    if (!pr.wF) { pr.el.classList.remove('sm'); pr.wF = pr.el.offsetWidth || 200; pr.hF = pr.el.offsetHeight || 82; pr.el.classList.add('sm'); pr.wS = pr.el.offsetWidth || 140; pr.hS = pr.el.offsetHeight || 48; pr.el.classList.toggle('sm', !!pr.sm) }
    /* 12-12：哪一側放得下就放哪一側（先原定外側；完整按鈕放不下→另一側完整；都不行→縮成只有字，先外側再另一側）；選定後立牌鎖在另一側（M.__sideLock，signSide 照用） */
    const col = sgUI(false)[0], yG = y0 + (y1 - y0) * .22 - 24; /* 右側按鈕欄（含字卡）：按鈕碰得到欄→先試往下移到欄下方（仍在機台上半段），不行才以欄左緣為右界 */
    { const hys = pr.sm ? 12 : 0, yLow = col[3] + 8, yMax = y0 + (y1 - y0) * .62;
      const btn = (rt, sm) => { const ww = sm ? pr.wS : pr.wF + hys, hh = sm ? pr.hS : pr.hF; if (!rt) return x0 - ww - 6 >= B.l ? { y: yG } : null; if (x1 + 6 + ww <= B.r && (yG >= yLow || x1 + 6 + ww <= col[0])) return { y: yG }; if (x1 + 6 + ww <= B.r && yLow + hh <= yMax) return { y: yLow }; return null };
      /* 立牌（樣品＋字卡）那側至少要 SGMIN 寬，才算一左一右放得下 */
      const SGMIN = SG_MINW + SG_MPAD, sgRoom = rt => rt ? B.r - x1 - 6 : x0 - 6 - B.l; let pick = null;
      for (const [rt, sm] of [[right, 0], [!right, 0], [right, 1], [!right, 1]]) { const o = btn(rt, sm); if (o && sgRoom(!rt) >= SGMIN) { pick = [rt, sm, o.y]; break } }
      if (!pick) for (const [rt, sm] of [[right, 1], [!right, 1]].sort((u, v) => sgRoom(!v[0]) - sgRoom(!u[0]))) { const o = btn(rt, sm); if (o) { pick = [rt, sm, o.y]; break } } /* 立牌側不夠寬（立牌之後在機台旁另找） */
      if (!pick) pick = [x0 - B.l > B.r - x1 ? false : true, 1, yG]; /* 兩側都放不下（機台幾乎滿版）→ 空位大的那側、只有字 */
      if (_cr.dir && _cr.M === M) { const rt = _cr.dir > 0, f = btn(rt, 0), o = f || btn(rt, 1); pick = [rt, f ? 0 : 1, o ? o.y : yG] } /* 12-12 00:50：鏡頭讓位時按鈕固定在人物那側、今日主打在另一側 */
      else if (pr.side !== undefined && pick[0] !== pr.side && pr.sideHold && performance.now() - pr.sideHold < 600) { const o = btn(pr.side, 1); if (o) pick = [pr.side, 1, o.y] } else if (pr.side !== pick[0]) pr.sideHold = performance.now();
      right = pick[0]; pr.sm = pick[1]; pr.yP = pick[2]; pr.el.classList.toggle('sm', !!pr.sm); w = pr.sm ? pr.wS : pr.wF; h = pr.sm ? pr.hS : pr.hF; pr.side = right; if (M.sign) M.__sideLock = right ? -1 : 1 }
    y = pr.yP ?? (y0 + (y1 - y0) * .22 - 24); x = right ? x1 + 6 : x0 - w - 6; x = Math.max(B.l, Math.min(B.r - w, x)); let L = !right;
    /* 只在這一側上下找不壓人物、不壓立牌的位置；絕不跨到立牌那側、不放機台正上方 */
    if (M.sign && M.sign.visible) { pr.sideT = M.__sideT; pr.needX = right ? x - 10 : x + w + 10 } /* 立牌內緣要在這條線外（signSide 用） */
    if (!fits(x, y)) { let best = null; for (let k = 1; k <= 14 && best === null; k++) for (const dy of [-24 * k, 24 * k]) { const yy = y + dy; if (fits(x, yy)) { best = yy; break } } if (best !== null) y = best }
    /* 12-12 陳老闆：未按前「轉扭蛋」不可蓋到機台本體。這一側被畫面邊擠到壓上機身 → 改放機台另一側（有空位、不壓人物、不壓立牌才換）；立牌照 needX 推到按鈕外緣外（signSide 同一套） */
    { const mw8 = (x1 - x0) * .08; const hitM = (xx, yy) => xx < x1 + mw8 && xx + w > x0 - mw8 && yy < y1 - 4 && yy + h > y0 + 4; if (hitM(x, y) && !(_cr.dir && _cr.M === M)) { const xo = right ? x0 - w - 6 : x1 + 6; if (xo >= B.l && xo + w <= B.r) { let yo = null; for (let k = 0; k <= 14 && yo === null; k++) for (const dy of k ? [-24 * k, 24 * k] : [0]) { if (fits(xo, y + dy) && !hitM(xo, y + dy)) { yo = y + dy; break } } if (yo !== null) { x = xo; y = yo; right = !right; L = !right; pr.side = right; if (M.sign && M.sign.visible) pr.needX = M.__sideT > 0 ? x + w + 10 : x - 10 } } } }
    pr.el.classList.toggle('L', L); }
  else { const lx = lux ? -1.05 : -.95, my = lux ? 1.25 : 1.15; /* 機身左緣、中段高度（機台本身座標） */ const s = scr(cam, g.localToWorld(new T.Vector3(lx, my, 0))); if (!s) { pr.el.style.visibility = 'hidden'; return } x = s[0] - w - 6; y = s[1] - 26 }
  pr.el.style.visibility = ''; x = Math.max(B.l, Math.min(B.r - w, x)); y = Math.max(B.top, Math.min(B.bot - h, y));
  pr.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
}
function showPrompt(M, force) {
  pcss(); hidePrompt(); const el = document.createElement('div'); el.id = 'wyPrompt'; const lbl = M.mi === 'store' ? 'Gacha Store' : 'Spin'; /* 12-13 陳老闆 04:52 改名；10:46 陳老闆：太長，改「有法度」，下方手套＋按我指著它 */
  const [ca, cb] = M.mi === 'store' ? [ISL.castle[1], ISL.castle[1]] : MACH[M.mi].map(k => ISL[k][1]); el.style.setProperty('--ca', ca); el.style.setProperty('--cb', cb); /* 上半＝這座橋兩座島的代表色原色（左 A 島、右 B 島；本店城堡色），深藍字靠白描邊 */
  let fe = null; try { if (typeof M.mi === 'number' && M.sample) fe = featured(M.mi) } catch (e) { fe = null }
  /* 12-13 09:2x：有今日主打的機台＝整組（樣品位置留空給 3D 樣品、名牌、提示列）；本店照原本 */
  /* 12-14 陳老闆定案：島外機台一律用圓圈；四種狀態＝平常／第一次（一輩子一次）／這台今天扭過／三台都扭完 */
  let st = force || 'norm'; if (!force && typeof M.mi === 'number') { today(); if (!S.used.includes(M.mi) && S.used.length < 3) { let hi = false; try { hi = !!localStorage.getItem('wyGachaHi') } catch (e) { } if (!hi) st = 'hi' } }   /* 12-14 15:18 陳老闆：只留第一次那幾句；扭過的、三台扭完都照平常顯示 */
  if (typeof M.mi === 'number' && (fe || st !== 'norm')) { const esc = t => String(t).replace(/[<>&]/g, ''), btn = `<div class="rw"><button type="button" class="pb" aria-label="${lbl}"><span>${lbl}</span></button>${TAPG}</div>`;
    const body = st === 'hi' ? `<div class="l1">Jealous?</div><div class="l1">Only three shifts a day!</div>${fe ? `<div class="sep"></div><div class="l1 s"><span class="k">Today’s pick</span><br>${esc(fe.name)}</div>` : ''}${btn}` : st === 'off' ? `<div class="l1">We’re closed.</div><div class="l1">See you tomorrow</div>` : `<div class="k">Today’s Pick</div><div class="l1">${esc(fe.name)}</div>${btn}`;
    el.classList.add('grp', 'cir'); el.innerHTML = `<div class="in">${fe ? '<div class="ss"></div>' : ''}<div class="cc${st === 'norm' ? '' : ' flip'}${st === 'hi' && fe ? ' big' : ''}">${FRSVG}${body}</div></div>`;
    if (st === 'hi') { try { localStorage.setItem('wyGachaHi', '1') } catch (e) { } }
    if (st !== 'norm') { M.__mA = { k: st === 'hi' ? 'hop' : 'shake', t0: performance.now() + 250 }; try { window.wySfx && window.wySfx('ding') } catch (e) { } } }
  else if (fe) { el.classList.add('grp'); el.innerHTML = `<div class="in"><div class="ss"></div><div class="tg"><i>Today’s pick: </i>${String(fe.name).replace(/[<>&]/g, '')}</div><div class="rw"><button type="button" class="pb" aria-label="${lbl}"><span>${lbl}</span></button></div>${TAPG}</div>` } /* 10:37 陳老闆定案：整組直排同一中線——樣品→名牌→「來轉我」→最下列白手套往上指＋「按我」 */
  else el.innerHTML = `<div class="in"><button type="button" class="pb" aria-label="${lbl}"><span>${lbl}</span></button>${TAPG}</div>`;
  document.body.appendChild(el);
  pr = { M, el, t0: performance.now(), cat: fe ? fe.cat : null }; placePrompt();
  const tap = e => { e.preventDefault(); e.stopPropagation(); if (!pr || pr.el !== el || performance.now() - pr.t0 < GUARD_MS) return; try { window.wySfx && window.wySfx('tap') } catch (x) { } const m = pr.M; hidePrompt(); promptGo(m) };
  for (const q of el.querySelectorAll('.pb,.hd,.bm')) { q.addEventListener('click', tap); q.addEventListener('pointerdown', e => e.stopPropagation()) }
  if (typeof M.mi === 'number') M.__hop = performance.now(); /* 今日主打樣品輕跳一下、亮一下 */
}
function hidePrompt() { if (pr) { pr.el.remove(); pr = null } }
/* 10:4x 主線：走近室外扭蛋機（提示出現時）也套室外前景淡化（index.html wyLowOcc 用）：回傳機台位置當「要看的目標」 */
window.__wyGachaOccZ = () => { if (!pr || !pr.M || pr.M.cam !== 'world' || !T) return null; const c = pr.M.g.getWorldPosition(new T.Vector3()); return { c, n: new T.Vector3(0, 0, 1), W: 2.6, H: 4.3, gacha: pr.M.mi } };
function promptGo(M) {
  if (M.mi === 'store') { M.__said = true; const go = () => openStore(); /* 手機觸控按下後瀏覽器會補一個相容 click，面板若同一瞬間打開會被它點到外面而關掉；等 0.3 秒再開 */ setTimeout(() => { if (window.wyOneBusy && window.wyOneBusy('the gacha', go)) return; go() }, 300); return }
  today(); M.__said = true;
  if (S.used.includes(M.mi) || S.used.length >= 3) { showPrompt(M, 'off'); if (pr) pr.hold = performance.now() + 3000; return }   /* 12-14 15:26 陳老闆：扭過的那台、三台扭完再轉＝扭蛋機自己說「下班了，明天請早」（取代上方提示條） */
  const go = () => knobStage(M); if (window.wyOneBusy && window.wyOneBusy('the gacha', go)) return; go();
}
/* 鏡頭轉正面 → 旋鈕發光圈＋手套「按我」 */
function knobStage(M) {
  const a = ctx.actor && ctx.actor(); const o0 = a ? a.position.clone() : null, r0 = a ? a.rotation.y : 0; let cs = null; try { const c0 = camNow(); if (c0) { const cp = c0.position.clone(), dir = c0.getWorldDirection(new T.Vector3()); const ap = a ? a.getWorldPosition(new T.Vector3()) : M.g.getWorldPosition(new T.Vector3()); const dd = Math.max(2, ap.clone().sub(c0.getWorldPosition(new T.Vector3())).dot(dir)); const lk = cp.clone().addScaledVector(dir, dd); cs = { p: [cp.x, cp.y, cp.z], l: [lk.x, lk.y, lk.z] } } } catch (e) { } stepAside(M, true); const st0 = a && a.__wyStep; if (a) a.__wyStep = null; const a0 = a ? (st0 ? new T.Vector3(st0.x, a.position.y, st0.z) : a.position.clone()) : null;
  /* 人物讓到旋鈕另一側；萬一只能讓到旋鈕這側，鏡頭換到另一側看，旋鈕永遠不被人物擋住 */
  stage = { M, a0, el: null, t0: performance.now(), spin: false, o0, r0, cs }; focusM = M; document.body.classList.add('wyGachaFocus'); exitBtn(true); camFocus(M, 600); camWatchStart();
  const cancelOut = e => { if (!stage || stage.spin) return; if (stage.el && stage.el.contains(e.target)) return; if (e.target && e.target.closest && e.target.closest('#wyGachaExit')) return; if (e.type === 'keydown' && !/^(Arrow|Key[WASD]$)/.test(e.code || '')) return; window.__wyKnobEnd = e.type + ':' + ((e.target && (e.target.id || e.target.tagName)) || ''); endStage(true) }; /* 點別處、推搖桿、鍵盤走路＝取消 */
  stage.off = () => { document.removeEventListener('pointerdown', cancelOut, true); document.removeEventListener('keydown', cancelOut, true) }; document.addEventListener('pointerdown', cancelOut, true); document.addEventListener('keydown', cancelOut, true);
  stage.tm = setTimeout(() => { if (!stage || stage.M !== M) return; pcss(); const el = document.createElement('div'); el.id = 'wyKnobTap'; el.innerHTML = `<div class="ring" role="button" aria-label="Turn the knob"></div>${TAPME}`; document.body.appendChild(el); stage.el = el; placeKnob();
    const tap = e => { e.preventDefault(); e.stopPropagation(); if (!stage || stage.spin) return; stage.spin = true; exitBtn(false); el.classList.add('go'); el.querySelector('.ring').classList.add('go'); spinGo(M.mi, () => endStage(false)) };
    for (const q of el.querySelectorAll('.ring,.hd')) q.addEventListener('click', tap) }, 620);
}
function knobWorld(M) { return M.g.localToWorld(new T.Vector3(-.18, .66, .57).multiplyScalar(1.35)) }
function placeKnob() { if (!stage || !stage.el) return; const cam = camNow(); if (!cam) return; const s = scr(cam, knobWorld(stage.M)); if (!s) return; stage.el.style.transform = `translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px)`; /* 12-12：手套按我不碰右側按鈕欄（欄左緣往左 10px）→ 碰到就換到旋鈕左邊 */ const hd = stage.el.querySelector('.hd'); if (hd) { const ui = sgUI(false)[0]; const w = hd.offsetWidth || 110; stage.el.classList.toggle('L', s[0] - 14 + w > ui[0] && s[1] + 26 < ui[3] + 60 || s[0] - 14 + w > innerWidth - 8) } }
function endStage(back) { if (!stage) return; const st = stage; stage = null; clearTimeout(st.tm); st.off && st.off(); if (st.el) st.el.remove(); if (back) { st.M.__said = false; try { window.wyCamBack && window.wyCamBack() } catch (e) { } focusOff() } }
function promptTick() {
  if (!ctx || !T || !machines.length) return;
  if (stage) { if (!stage.spin && stage.el) { /* 讓一步的 0.45 秒動畫走完、旋鈕出現後才看有沒有推搖桿走開 */ const a = ctx.actor && ctx.actor(); const G = window.__wyGame; const mv = a && stage.a0 ? Math.hypot(a.position.x - stage.a0.x, a.position.z - stage.a0.z) : 0; const why = mv > .6 ? 'move' : (G && G.inside && G.inside()) ? 'inside' : document.body.classList.contains('wyModal') ? 'modal:' + (window.__wyModalBy || '') : ''; if (why) { window.__wyKnobEnd = why; endStage(true) } else placeKnob() } }
  /* 12-14：扭蛋機講話時整台動一下（輕跳／左右搖／伸懶腰），不變色 */
  for (const m of machines) { const A = m.__mA; if (!A) continue; const g = m.g; if (!A.b) A.b = [g.position.y, g.rotation.y, g.rotation.z]; const t = (performance.now() - A.t0) / 1000, D = A.k === 'hop' ? .6 : A.k === 'shake' ? .7 : 1.6; if (t < 0) continue;
    if (t >= D) { g.position.y = A.b[0]; g.rotation.y = A.b[1]; g.rotation.z = A.b[2]; m.__mA = null; continue }
    const f = 1 - t / D; if (A.k === 'hop') g.position.y = A.b[0] + Math.sin(Math.PI * t / D) * .35; else if (A.k === 'shake') g.rotation.y = A.b[1] + Math.sin(t * 38) * .12 * f; else g.rotation.z = A.b[2] + Math.sin(t / D * Math.PI * 2) * .06 * f }
  const M = nearMachine();
  for (const m of machines) if (m !== M && m.__said) m.__said = false; /* 走開再走近才再出現 */
  if (pr && pr.hold && performance.now() < pr.hold && pr.M === M) { placePrompt(); return }
  if (!M || promptBlocked() || M.__said) { hidePrompt(); return }
  if (!pr || pr.M !== M) showPrompt(M); else placePrompt();
}
function machParams(fk, c, c2) { return fk ? { k: 'b2', c, c2, u: '#F5AE2E', fk, g: '1', gc: FEST_GLOW[fk][0], pt: FEST_GLOW[fk][1] } : { k: 'b1', c, c2, g: '1' } }
/* v546 陳老闆：6 台扭蛋機共用同一份形狀（只畫一台、其他複製），用「實例化」6 台一次畫完；每台的雙色用 instance 顏色換。
   扭蛋表演（機器晃、出口門打開）時，只把那一台換成真的模型，演完收掉、還回記憶體。 */
const MK_A = '#fe01a1', MK_B = '#fe02b2'; let INST = null;
function instDispose() { if (!INST) return; for (const im of INST.list) { im.parent && im.parent.remove(im); im.dispose && im.dispose() } INST.tpl.traverse(x => { if (x.geometry) x.geometry.dispose() }); INST = null }
function instBuild() {
  const ms = machines.filter(M => typeof M.mi === 'number'); if (!ms.length || !ctx) return; const fk = festKey();
  instDispose(); const tpl = slimUp(buildMachine(machParams(fk, MK_A, MK_B)), false); tpl.updateMatrixWorld(true);
  const door = tpl.userData.door; const doorM = door ? door.matrixWorld.clone() : null; const list = []; const tmp = new T.Matrix4(); const white = new T.Color('#ffffff');
  const parts = []; tpl.traverse(o => { if (o.isMesh && o.visible !== false) parts.push(o) });
  for (const o of parts) { const mats = Array.isArray(o.material) ? o.material : [o.material]; if (mats.length !== 1 || !mats[0]) continue; let mat = mats[0]; const hx = mat.color ? mat.color.getHexString() : ''; const slot = hx === MK_A.slice(1) ? 0 : hx === MK_B.slice(1) ? 1 : -1; if (slot >= 0) { mat = mat.clone(); mat.color.set('#ffffff') }
    const im = new T.InstancedMesh(o.geometry, mat, ms.length); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = !!o.receiveShadow; im.renderOrder = o.renderOrder || 0; im.userData.wyGachaInst = 1;
    ms.forEach((M, i) => { M.g.updateMatrixWorld(true); tmp.multiplyMatrices(M.g.matrixWorld, o.matrixWorld); im.setMatrixAt(i, tmp); if (slot >= 0) { const [a, b] = MACH[M.mi]; im.setColorAt(i, new T.Color(ISL[slot ? b : a][1])) } else if (im.instanceColor || false) im.setColorAt(i, white) });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; ctx.scene.add(im); list.push(im) }
  /* 線條、光點、多材質零件：每台各放一份（共用形狀和材質，不多佔記憶體） */
  const extras = []; tpl.traverse(o => { if (o.visible === false) return; if ((o.isLine || o.isSprite || o.isPoints) || (o.isMesh && Array.isArray(o.material) && o.material.length !== 1)) extras.push(o) });
  ms.forEach(M => { if (M.extra) { M.g.remove(M.extra) } const eg = new T.Group(); for (const o of extras) { const c = o.clone(false); o.matrixWorld.decompose(c.position, c.quaternion, c.scale); eg.add(c) } M.g.add(eg); M.extra = eg });
  INST = { tpl, list, fk, ms };
  ms.forEach((M, i) => { M.ii = i; M.fk = fk; if (!M.doorObj) { M.doorObj = new T.Object3D(); M.g.add(M.doorObj) } if (doorM) { M.doorObj.position.setFromMatrixPosition(doorM) } M.door = M.doorObj; M.door.userData.rest = 0;
    if (!M.hit) { M.hit = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 3.2, 12), new T.MeshBasicMaterial({ visible: false })); M.hit.position.y = 1.6; M.hit.userData.wyGacha = M.mi; M.g.add(M.hit) } });
  try { window.wyBendObj && list.forEach(im => window.wyBendObj(im)) } catch (e) { } }
function instHide(M, hide) { if (!INST || M.ii == null) return; const tmp = new T.Matrix4(); for (const im of INST.list) { if (hide) tmp.makeScale(0, 0, 0); else { const o = INST.tpl; } } INST.list.forEach((im, k) => { if (hide) im.setMatrixAt(M.ii, tmp); im.instanceMatrix.needsUpdate = true }); if (!hide) instBuildOne(M) }
function instBuildOne(M) { if (!INST) return; const parts = []; INST.tpl.traverse(o => { if (o.isMesh && o.visible !== false) parts.push(o) }); const tmp = new T.Matrix4(); let k = 0; M.g.updateMatrixWorld(true);
  for (const o of parts) { const mats = Array.isArray(o.material) ? o.material : [o.material]; if (mats.length !== 1 || !mats[0]) continue; const im = INST.list[k++]; if (!im) break; tmp.multiplyMatrices(M.g.matrixWorld, o.matrixWorld); im.setMatrixAt(M.ii, tmp); im.instanceMatrix.needsUpdate = true } }
function realize(M) { if (M.real) return; const [a, b] = MACH[M.mi]; const m = slimUp(buildMachine(machParams(festKey(), ISL[a][1], ISL[b][1])), false); m.traverse(x => { if (x.isMesh) { x.userData.wyGacha = M.mi; x.castShadow = false } }); M.g.add(m); try { window.wyBendObj && window.wyBendObj(m) } catch (e) { } M.real = m; M.m = m; M.door = m.userData.door; if (M.extra) M.extra.visible = false; instHide(M, true) }
function unrealize(M) { if (!M.real) return; const m = M.real; M.g.remove(m); m.traverse(x => { if (x.geometry) x.geometry.dispose(); (Array.isArray(x.material) ? x.material : [x.material]).forEach(mm => { if (mm && mm.dispose) { if (mm.map && mm.map !== null && !mm.map.userData?.shared) { } mm.dispose() } }) }); M.real = null; M.m = null; M.door = M.doorObj; if (M.extra) M.extra.visible = true; instHide(M, false) }
function dressMachine(M, a, b) { /* v546：改由 instBuild() 一次建 6 台（見上） */ }

// ---------- 3D 擺放 ----------
const machines = [];
let early = false;
// v528 收藏展示（玻璃罩小島）用的資料與「使用」按鈕
const STORE_IDS = new Set([...STORE_ONLY, ...Object.values(SEASON_STORE).flat(), ...STORE_FRAMES].filter(Boolean).map(x => x.id));
function domeData() {
  const own = id => !!(S.own && S.own[id]); const st = id => STORE_IDS.has(id) ? 1 : 0;
  const pick = c => ALL.filter(x => c.includes(x.cat));
  const T = it => [it.name, it.cat === 'outfit' ? (it.fit || null) : (it.look || it.id), own(it.id) ? 1 : 0, st(it.id), it.id, it.cat];
  const ck = [...new Set(S.cookies || [])];
  const cookies = ck.map((i, n) => ['Slip ' + (n + 1), String(ckText(i)).replace(/^Attorney Pochun Lin says: /, '').split(' ').slice(0, 2).join(' '), 1, 0, 'ck' + i, 'cookie', ckText(i)]);
  if (ck.length < COOKIES.length) cookies.push(['Unopened slip', '?', 0, 0, 'ck-x', 'cookie', '']);
  return [
    { k: 'wear', n: 'Outfits', c: '#2EB8C8', act: 'Wear it', items: pick(['outfit']).map(T) },
    { k: 'frame', n: 'Frames', c: '#D8A63C', act: 'Add my character', items: pick(['frame']).map(T) },
    { k: 'cookie', n: 'Fortune Cookies', c: '#FF9A4A', act: 'Open the slip', items: cookies },
    { k: 'hold', n: 'Items & Buddies', c: '#8A6AD8', act: 'Hold it', items: pick(['prop', 'follower']).map(T) },
    { k: 'move', n: 'Emotes', c: '#3AAEE0', act: 'Try it', items: pick(['emote']).map(T) },
    { k: 'look', n: 'Style', c: '#F08AAE', act: 'Use this', items: pick(['hair', 'effect']).map(T) }];
}
function domeUse(id, cat) {
  if (cat === 'emote') { emote(id); return 'Done! Close the glass dome to see it' }
  if (cat === 'frame') { if (!S.own || !S.own[id]) return 'Not collected yet'; import('./wy-frame-me.en.js?v=944e').then(m => m.frameMe(id)); return 'Putting you in the frame...' }
  if (!S.own || !S.own[id]) return 'Not collected yet';
  S.eq = S.eq || {}; S.eq[cat] = id; save(); applyEquip(true); return 'Changed! Close the glass dome to see it';
}
export function initGacha(o) { // 很輕：先接上選單、開蛋、角色裝扮；3D 機器等落地後再蓋
  if (early) return; early = true; T = o.THREE; ctx = o; today();
  window.wyGachaOpen = k => k === 'wardrobe' ? openWardrobe() : k === 'collection' ? openCollection() : k === 'save' ? openCollection('save') : k === 'store' ? openStore() : null;
  window.wyGachaGift = ids => { let n = 0; for (const id of ids) if (BY[id] && !S.own[id]) { S.own[id] = 1; n++ } save(); return n };
  window.wyGachaEquip = id => { const it = BY[id]; if (!it) return; S.eq = S.eq || {}; S.eq[it.cat] = id; save(); applyEquip(true); attach() };
  window.wyGachaOwned = id => !!(S.own && S.own[id]); window.wyGachaCount = () => Object.keys(S.own || {}).length;
  window.wyFramePose = (id, pose) => import('./wy-frame-me.en.js?v=944e').then(m => m.frameMe(id, { pose: pose || null }));
  window.wyStoredEggs = () => S.stash.length; window.wyEggNestTap = nestTap;
  window.wyDomeData = domeData; window.wyDomeUse = domeUse; window.wyDomeBase = () => Object.assign({}, window.__wyGachaBase || {}, { gender: (window.wyAvatarProfile || {}).gender, skinHex: (window.wyAvatarProfile || {}).skinHex, hair: (window.wyAvatarProfile || {}).hair }); window.wyGachaEnter = i => onEnter(typeof i === 'number' ? IDX[i] : i);
  const R0 = window.weiyangRefreshAvatar; if (R0 && !R0.__wyG) { const R1 = function (...a) { const r = R0.apply(this, a); try { attach() } catch (e) { } return r }; R1.__wyG = 1; window.weiyangRefreshAvatar = R1 }
  let lt = performance.now(); (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - lt) / 1000); lt = t; try { tick(dt) } catch (e) { } try { promptTick() } catch (e) { } })(lt);
  if (S.eq && (S.eq.outfit || S.eq.hair)) applyEquip(); setTimeout(attach, 300);
}
export async function setupGacha(o) {
  initGacha(o); ctx = o;
  // 橋上 6 台（造型統一，只換雙色）
  const C = new T.Vector3(0, 0, -57);
  for (let mi = 0; mi < PAIR.length; mi++) { const [ia, ib] = PAIR[mi]; await new Promise(r => setTimeout(r, 120));
    try {
      const A = o.xy[ia], B = o.xy[ib]; const mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2; let nx = -(B[1] - A[1]), nz = B[0] - A[0]; const L = Math.hypot(nx, nz); nx /= L; nz /= L;
      if ((mx - C.x) * nx + (mz - C.z) * nz < 0) { nx = -nx; nz = -nz }
      let smin = null, smax = null; for (let s = -14; s <= 14; s += .5) if (o.walkAllowed(mx + nx * s, mz + nz * s)) { if (smin === null) smin = s; smax = s }
      if (smax === null) smax = 3; const cx = mx + nx * ((smin + smax) / 2), cz = mz + nz * ((smin + smax) / 2); const y = o.surfaceY(cx, cz);
      /* v546 陳老闆：扭蛋機放在每座橋正中間、貼著外側欄杆（站在橋面上，不再放海上圓盤）；加碰撞，人物會自然繞開，不擋走道 */
      let eb = null; if (o.onBridge) for (let s2 = 0; s2 <= 14; s2 += .25) { if (o.onBridge(mx + nx * s2, mz + nz * s2)) eb = s2; else if (eb !== null) break }
      const edge = eb !== null ? eb : smax; const GS = 1.85; /* 陳老闆：機台放大一點、誇張一點，但不擋路 */ const px = mx + nx * (edge - 2.4), pz = mz + nz * (edge - 2.4); const py = o.surfaceY(px, pz);
      const [a, b] = MACH[mi]; const g = new T.Group(); g.position.set(px, py, pz); g.rotation.y = Math.atan2(-nx, -nz); g.scale.setScalar(GS); o.scene.add(g);
      try { const AC = window.WEIYANG_addSolidCircle; if (AC) AC(px, pz, 1.15 * 1.08 * GS, 'gacha'); else o.addSolid && o.addSolid(px, pz, 1.7, 1.7) } catch (e) { } /* 11:1x 主線（人物站進玻璃罩）：原本 3.4 米見方（半寬 1.7）小於機台底座半徑（1.15×1.08×1.85≈2.30 米），人物從側面會走進罩內；改成圓形、半徑＝底座外緣（玻璃罩 2.02 米在內），人物中心離機台中心至少 2.72 米 */
      const M = { g, mi, cam: 'world', m: null, fk: null }; dressMachine(M, a, b); try { featSign(M) } catch (e) { } machines.push(M);
    } catch (e) { console.error('gacha place', e) }
  }
  try { instBuild() } catch (e) { console.error('gacha inst', e) }
  await new Promise(r => setTimeout(r, 120));
  // 城堡 2F 本店（Jeweled Sunflower）
  try { if (o.store) { const g = new T.Group(); g.position.set(...o.store.pos); g.rotation.y = o.store.ry || 0; o.store.parent.add(g); const m = slimUp(buildMachine({ k: 'lux', base: 'c', g: '1' }), true); g.add(m); g.traverse(x => { if (x.isMesh) { x.userData.wyGacha = 'store'; x.castShadow = false } }); machines.push({ g, mi: 'store', cam: 'office', m, door: m.userData.door }) } } catch (e) { console.error('gacha store', e) }
  // 點機器
  const ray = new T.Raycaster(), v = new T.Vector2(); let d0 = null;
  o.canvas.addEventListener('pointerdown', e => { d0 = [e.clientX, e.clientY, performance.now()] }, { passive: true });
  /* 互動 A：點自己的角色 → 從抽到的動作隨機做一個，頭上冒一句 */
  let aT = 0; o.canvas.addEventListener('pointerup', e => {
    if (!d0 || Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) > 10 || performance.now() - d0[2] > 600 || ov || showing || performance.now() < aT) return;
    const a = o.actor && o.actor(); const cam = o.camNow(); if (!a || !cam) return; const r = o.canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v, cam);
    if (!ray.intersectObject(a, true).length) return; if (S.eq && S.eq.prop === 'mic' && S.own.mic) { aT = performance.now() + 1500; micNews(); return } const mine = EMOTES.filter(x => S.own && S.own[x.id]); if (!mine.length) return; aT = performance.now() + 2400;
    emote(mine[Math.floor(Math.random() * mine.length)].id, { say: true, reply: false });
  });
  /* 12-12 陳老闆：點扭蛋機台本身完全沒反應（原本射線點機台開面板拿掉）；改成走近出現「☀ 轉扭蛋」按鈕（promptTick） */
  /* 14:1x 陳老闆：點到機台本身 → 人物走到機台正前方停住（原本走到手指點到的那一點，常在機台側面／後面，走過頭）；點機台旁邊的地面照常走過去 */
  o.canvas.addEventListener('pointerup', e => {
    try {
      if (!d0 || Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) > 10 || performance.now() - d0[2] > 600 || ov || showing) return;
      const G = window.__wyGame; if (!G || (G.inside && G.inside()) || !window.wyWalkTo) return;
      const a = o.actor && o.actor(); const cam = o.camNow(); if (!a || !cam) return;
      const r = o.canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v, cam);
      let hitM = null, hd = 1e9; for (const M of machines) { if (M.cam !== 'world' || !M.g.visible) continue; const h = ray.intersectObject(M.hit || M.g, true)[0]; if (h && h.distance < hd) { hd = h.distance; hitM = M } }
      if (!hitM) return;
      const c = hitM.g.getWorldPosition(new T.Vector3()); const ap = a.getWorldPosition(new T.Vector3());
      /* 14:5x 五線實測停在側邊 → 正面方向改用機台自己的正面（machFrame，跟扭蛋鏡頭對準用的同一個方向） */ let dx = ap.x - c.x, dz = ap.z - c.z; try { const { fr } = machFrame(hitM); if (fr && fr.lengthSq() > .5) { dx = fr.x; dz = fr.z } } catch (er2) { }
      const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; const wa = window.wyWalkAllowed;
      let best = null; for (const rr of [2.0, 2.4, 2.8, 3.2]) { for (let k = 0; k <= 12 && !best; k++) for (const s of k ? [1, -1] : [1]) { const ang = s * k * Math.PI / 24, cs = Math.cos(ang), sn = Math.sin(ang); const x = c.x + (dx * cs - dz * sn) * rr, z = c.z + (dx * sn + dz * cs) * rr; if (!wa || wa(x, z)) { best = [x, z]; break } } if (best) break }
      if (best) window.wyWalkTo(best[0], best[1]);
    } catch (er) { }
  });
  setTimeout(attach, 400);
  setInterval(() => { try { if (INST && INST.fk !== festKey() && !showing) instBuild(); for (const M of machines) if (typeof M.mi === 'number') featSign(M) } catch (e) { } }, 10 * 60 * 1000);
  return { openMachine, openStore, openWardrobe, openCollection, machines };
}

// v527 收藏櫃用：主服裝 15 套＋季節與節日服裝
export const cabinetItems = () => [...OUTFITS.map(x => Object.assign({ grp: 'main' }, x)), ...Object.values(SEASON_BRIDGE).flat().filter(x => x.cat === 'outfit').map(x => Object.assign({ grp: 'season' }, x)), ...FESTS.flatMap(f => f.items).filter(x => x.cat === 'outfit').map(x => Object.assign({ grp: 'fest' }, x))];
export const ownedSet = () => { try { return new Set(Object.keys(S.own || {}).filter(k => S.own[k])) } catch (e) { return new Set() } };
export const __test = { S: () => S, roll, storeRoll, COOKIES, ALL, festKey, MODEL, FOLMODEL, FXMODEL, makeProp: id => makeProp(id), prizeHTML: (a, b) => prizeHTML(a, b), panel: (a, b, c) => panel(a, b, c) };
