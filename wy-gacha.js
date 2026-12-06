// v524 德威陽扭蛋機（陳老闆 11-24 定稿：外型、配色、獎品與機制見專案文件「有法度-扭蛋獎品規劃（11-24）」「有法度-扭蛋機討論（11-24）」）
// 這是事務所，不是遊戲公司：不用保底、抽卡、稀有、大獎等字；不做新手禮；介面不顯示第幾次
// 外圈 6 座橋各一台（雙色、造型統一）＋城堡 2F 本店；每天最多扭 3 台（台北時間半夜重置）
// 橋上扭到的是未開的蛋，帶進兩端建築由同仁幫忙開；本店扭了直接開
import { buildMachine, mergeByMaterial, slimUp } from './wy-gacha3d.js?v=546';
import * as EF from './wy-eggfx.js?v=542';

const ISL = { castle: ['城堡', '#5277CC'], lit: ['訴訟島', '#EF9B6B'], med: ['醫療島', '#5CBF9B'], fam: ['家庭島', '#D46F84'], biz: ['企業島', '#9A80D0'], know: ['知識島', '#1E9AAE'] };
const IDX = ['castle', 'lit', 'med', 'fam', 'biz', 'know'];
// 6 台：底座＝一端島色；頂蓋與球座色圈＝另一端島色
const MACH = [['castle', 'lit'], ['lit', 'med'], ['med', 'know'], ['castle', 'fam'], ['fam', 'biz'], ['biz', 'know']];
const PAIR = [[0, 1], [1, 2], [2, 5], [0, 3], [3, 4], [4, 5]];
const STAFF = { castle: '夢奇奇飼養者', lit: '夢奇奇飼養者', med: '薪水掌門人', fam: '哈姆太郎', biz: '林律師', know: '哈姆太郎' }; // v542：企業＝林律師、知識島＝哈姆太郎（在建築物外面開）
const OPEN_SAY = { know: '我用筆電幫你把它畫出來！', castle: '在城堡開蛋，最有儀式感！', lit: '開蛋跟宣判一樣，揭曉前都很緊張！', med: '輕輕拿好，跟照顧病歷一樣小心。', fam: '一家人一起開蛋，最開心了！', biz: '開蛋前先看條款……開玩笑的，來吧！' };

// ---------- 獎品 ----------
// 服裝：fit＝角色造型資料（兩種版本 A 長褲／B 裙裝，誰都能穿）
const O = (id, name, fit, where) => ({ id, name, cat: 'outfit', fit, where });
// v527 定稿服裝（11-26）：fit＝男款，fitB＝女款（沒有 fitB 就是男女同款）
const FIT = {"judge": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#2F6FD0", "bigTrim": true, "scales": true}, "b": null}, "prosecutor": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#7B3FA6", "bigTrim": true, "magnifier": true}, "b": null}, "defender": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#2E9B5A", "bigTrim": true, "shield": "#2E9B5A"}, "b": null}, "lawyer": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#FFFFFF", "bigTrim": true, "lawBook": "#1F2E5C"}, "b": null}, "clerk": {"a": {"wyOutfit": true, "robe": "#1F1F26", "trim": "#3B3B46", "glossTrim": true, "bigTrim": true, "quill": "#3B3B46"}, "b": null}, "scrubs": {"a": {"wyOutfit": true, "top": "#3FA79A", "bottom": "#3FA79A", "shoes": "#FFFFFF", "hat": "scrubcap", "capColor": "#3FA79A", "bigStetho": true, "clipboard": true, "logo": "./logo-cup.png"}, "b": null}, "groom": {"a": {"wyOutfit": true, "top": "#1E2A4A", "shirt": "#FFFFFF", "bottom": "#1E2A4A", "shoes": "#111111", "hat": "tophat", "longTie": "#E8B8A8", "shoulderRose": "#F7B8C8", "ringBox": "#1F2E5C", "goldTrim": true, "vest": "#E8D8B0", "aura": ["#FFE08A", "#FFD0F0"]}, "b": null}, "bride": {"a": {"wyOutfit": true, "gown": "#FFFFFF", "shoes": "#FFFFFF", "sash": "#E8A8B8", "hat": "bridal", "bouquet": true, "sequins": "#FFFFFF", "aura": ["#FFE08A", "#FFD0F0", "#C8F0FF"], "bridalColors": true, "bridalApplique": true}, "b": null}, "onesie": {"a": {"wyOutfit": true, "top": "#C8884A", "bottom": "#C8884A", "shoes": "#F6E6C8", "hat": "bear", "bearColor": "#C8884A", "bearBelly": true, "honeyPot": true, "bearDeco": true}, "b": null}, "pilot": {"a": {"wyOutfit": true, "top": "#1F2E5C", "shirt": "#FFFFFF", "bottom": "#1F2E5C", "shoes": "#111111", "bigTie": "#E2B65A", "tieStripe2": "#1F2E5C", "hat": "captain", "epaulet": "#1F2E5C", "bigBag": "#2A2A33"}, "b": {"wyOutfit": true, "top": "#1F2E5C", "shirt": "#FFFFFF", "skirt": "#1F2E5C", "tights": "#F0D4C0", "shoes": "#111111", "bigScarf": "#4AA8D8", "bigScarf2": "#FFFFFF", "hat": "captain", "hatTilt": 0.22, "epaulet": "#1F2E5C", "bigBag": "#2A2A33"}}, "chairman": {"a": {"wyOutfit": true, "top": "#3A3F4A", "shirt": "#FFFFFF", "bottom": "#3A3F4A", "shoes": "#2A1E1A", "vest": "#2E323A", "bigTie": "#8E1F2E", "tieStripe2": "#E2B65A", "bigPen": "#1A1A22", "folio": "#6A4228", "goldTrim": true}, "b": {"wyOutfit": true, "top": "#8E1F2E", "shirt": "#FFFFFF", "skirt": "#8E1F2E", "tights": "#F0D4C0", "shoes": "#2A1E1A", "pearls": true, "bigPen": "#1A1A22", "folio": "#6A4228", "goldTrim": true, "goldHemY": 0.34}}, "wizard": {"a": {"wyOutfit": true, "robe": "#155F6C", "trim": "#E8C072", "hat": "wizard", "robeStars": true, "spellbook": "#7A2E5A", "wand": "#9AD8FF", "magicMist": true}, "b": null}, "cape": {"a": {"wyOutfit": true, "top": "#FBF6EC", "bottom": "#8E1F2E", "shoes": "#2A1E1A", "royalTex": "#8E1F2E", "royalCape": "#8E1F2E", "royalTrain": true, "frogging": true, "goldTrim": true, "scepter": true, "logo": "./logo-cup.png", "aura": ["#FFE08A", "#FFFFFF"]}, "b": {"wyOutfit": true, "top": "#8E1F2E", "skirt": "#8E1F2E", "tights": "#F0D4C0", "shoes": "#E2B65A", "royalTex": "#8E1F2E", "ballGown": "#8E1F2E", "royalCape": "#8E1F2E", "royalTrain": true, "laurel": true, "pearls": true, "scepter": true, "logo": "./logo-cup.png", "aura": ["#FFE08A", "#FFFFFF"]}}, "sakurahaori": {"a": {"top": "#2F4A7A", "hakama": "#5A5F6E", "shoes": "#F4EEE6", "bigSleeves": "#2F4A7A", "sleeveEdge": "#FFFFFF", "waveCuff": "#8FB4E0", "fujiBack": "#5E86C2", "sensu": "#2F4A7A", "wyOutfit": true, "sensuMotif": "wave", "petals": true}, "b": {"top": "#FFF0F4", "skirt": "#FFF0F4", "skirtLong": true, "shoes": "#F4EEE6", "bigSleeves": "#FFF0F4", "sleeveLen": 0.5, "sleeveEdge": "#F7A8C0", "sakuraPrint": "#F7A8C0", "obiWide": "#C8323E", "obiCord": "#F2C14E", "obiKnot": true, "kanzashi": "#F7A8C0", "sensu": "#F7A8C0", "wyOutfit": true, "petals": true}}, "yukata": {"a": {"yukata": "#2E3F7A", "yukataEdge": "#1A2550", "obi": "#C8A271", "obiCord": "#1A2550", "yStripe": "#E8EEF8", "shoes": "#C8A271", "hat": "kitsune", "wyOutfit": true, "fanFold": "#1A2550", "fireworks": true}, "b": {"yukata": "#F7FAFF", "yukataEdge": "#3E5BB8", "obi": "#F2B33D", "obiCord": "#D23A3A", "shoes": "#F4EEE6", "flowers": ["#5B6FD6", "#8E5BC9", "#E77FA6"], "hat": "kitsune", "fan": true, "wyOutfit": true, "fireworks": true}}, "nytrench": {"a": {"wyOutfit": true, "top": "#F2EEE6", "coat": "#C8A271", "trench": "#C8A271", "lapel": "#B08A58", "belt": "#7A5236", "bottom": "#3E4B5E", "shoes": "#5A3A24", "plaid": ["#9E3B32", "#E8C072", "#2A2030"], "hat": "fedora", "bigCup": "#1F2E5C", "cupLogo": "./logo-cup.png"}, "b": {"wyOutfit": true, "top": "#F2EEE6", "coat": "#C8A271", "trench": "#C8A271", "trenchFlare": true, "belt": "#7A5236", "skirt": "#C8A271", "tights": "#4A3A40", "shoes": "#5A3A24", "plaid": ["#E8C072", "#9E3B32", "#FFFFFF"], "hat": "beret2", "hatColor": "#9E3B32", "bigCup": "#7A2E3A", "cupLogo": "./logo-cup.png"}}, "earmuffcape": {"a": {"top": "#F4EEE6", "capelet": "#8E2B3A", "fur": "#D9C2A5", "bottom": "#3E4B5E", "snowBoots": "#7A4A32", "hat": "earmuff", "earmuffFur": "#D9C2A5", "earmuffBand": "#8E2B3A", "mittens": "#D9C2A5", "sled": "#8E2B3A", "sledRope": "#E2B65A", "wyOutfit": true, "plum": true, "sledEdge": "#D9C2A5", "snowfall": true}, "b": {"top": "#F4EEE6", "capelet": "#8E2B3A", "fur": "#D9C2A5", "capeSkirt": "#8E2B3A", "skirt": "#8E2B3A", "tights": "#F4EEE6", "snowBoots": "#F4EEE6", "hat": "earmuff", "earmuffFur": "#D9C2A5", "earmuffBand": "#8E2B3A", "snowman": "#8E2B3A", "wyOutfit": true, "plum": true, "snowfall": true}}, "icecoat": {"a": {"wyOutfit": true, "top": "#E6F6FC", "bottom": "#E6F6FC", "shoes": "#FFFFFF", "iceCoat": "#4A9AD0", "hat": "icecrys", "iceStaff": true, "aura": ["#FFFFFF", "#BFE7F5"]}, "b": {"wyOutfit": true, "top": "#E6F6FC", "skirt": "#E6F6FC", "tights": "#FFFFFF", "shoes": "#FFFFFF", "iceCoat": "#5AA8DA", "iceFlare": true, "hat": "icecrys", "iceOrb": true, "aura": ["#FFFFFF", "#BFE7F5"], "sequins": "#E8F8FF"}}, "gardencoat": {"a": {"wyOutfit": true, "top": "#4E8A62", "bottom": "#F4E7C8", "shoes": "#C8A060", "goldVine": true, "shoulderFlower": "#E86A8A", "hat": "boater", "hatBand": "#2E6A4A", "hatFlower": "#F2C14E", "wateringCan": true, "aura": ["#FFE08A", "#F7A8C0"], "brocade": {"base": "#3E7A54", "motif": "floral"}}, "b": {"wyOutfit": true, "top": "#6AA67A", "skirt": "#F6E6C0", "skirtLong": true, "shoes": "#E8C072", "goldVine": true, "shoulderFlower": "#F2C14E", "hat": "gardenHat", "flowerBasket": true, "aura": ["#FFE08A", "#F7A8C0"], "sequins": "#FFE08A", "brocade": {"base": "#5E9A6E", "motif": "floral"}}}, "yacht": {"a": {"wyOutfit": true, "top": "#FFFFFF", "bottom": "#1F2E5C", "shoes": "#FFFFFF", "goldTrim": true, "epaulet": "#1F2E5C", "hat": "yachtcap", "shipWheel": true, "aiguillette": true, "aura": ["#FFE08A", "#FFFFFF"], "brocade": {"base": "#FFFFFF", "motif": "anchor", "line": "#D8B060", "buttons": true}}, "b": {"wyOutfit": true, "top": "#FFFFFF", "skirt": "#1F2E5C", "tights": "#F0D4C0", "shoes": "#FFFFFF", "sailorCollar": true, "hat": "sailor", "lifebuoy": true, "goldTrim": true, "goldHemY": 0.34, "aura": ["#FFE08A", "#FFFFFF"], "brocade": {"base": "#FFFFFF", "motif": "anchor", "line": "#D8B060"}}}, "velvet": {"a": {"wyOutfit": true, "top": "#7A1F2E", "bottom": "#2B2B33", "shoes": "#2A1E1A", "velvet": "#7A1F2E", "hat": "velvetHat", "pocketWatch": true, "goldTrim": true, "aura": ["#FFE08A", "#E8556A"]}, "b": {"wyOutfit": true, "top": "#7A1F2E", "skirt": "#2B2B33", "skirtLong": true, "shoes": "#2A1E1A", "velvet": "#7A1F2E", "velvetCapelet": true, "hat": "velvetBand", "handMirror": true, "pearls": true, "aura": ["#FFE08A", "#E8556A"], "sequins": "#E8C46A"}}, "lion": {"a": {"wyOutfit": true, "top": "#D8323E", "bottom": "#F2C14E", "shoes": "#D8323E", "hat": "lionhead", "lionCape": "#D8323E", "silkBall": true, "lionTail": true}, "b": null}, "fortune": {"a": {"wyOutfit": true, "robe": "#C8282E", "trim": "#E2B65A", "hat": "wusha", "ingot": true, "cloudTrim": true, "coinRain": true, "bigCoin": true}, "b": {"wyOutfit": true, "qipao": "#D2393F", "trim": "#E2B65A", "shoes": "#2B2321", "bigSleeves": "#E8556A", "sleeveLen": 0.45, "sleeveEdge": "#E2B65A", "hat": "fortuneF", "ruyiTassel": "#F2C14E", "luckyBag": true, "cloudTrim": true, "coinRain": true, "fortuneScroll": true}}, "tangyuan": {"a": {"wyOutfit": true, "top": "#FFFDF8", "bottom": "#B89AE0", "shoes": "#F6CE6A", "hat": "tangyuan", "bowl": true, "tyRim": true, "soupSpoon": true}, "b": null}, "cupid": {"a": {"wyOutfit": true, "top": "#BFE3FF", "bottom": "#F6E6B8", "shoes": "#E2B65A", "toga": true, "wings": true, "halo": true, "bow": "#C8506A", "wingTip": "#F2C14E"}, "b": {"wyOutfit": true, "top": "#FFB8CF", "skirt": "#FFB8CF", "tutu": "#FF8AB0", "shoes": "#E2B65A", "wings": true, "halo": true, "bow": "#C8506A", "wingTip": "#F2C14E"}}, "dragonboat": {"a": {"wyOutfit": true, "top": "#1E9A8A", "bottom": "#F2B33D", "shoes": "#1E9A8A", "boat": {"hull": "#E8323E", "scale": "#F2C14E", "horn": "#1E9A8A"}, "headband": "#E8323E", "paddle": "#E8323E"}, "b": {"wyOutfit": true, "top": "#F27A8A", "skirt": "#F2B33D", "shoes": "#F27A8A", "boat": {"hull": "#1E9A8A", "scale": "#F2C14E", "horn": "#E8323E"}, "headband": "#F2B33D", "paddle": "#1E9A8A"}}, "starcape": {"a": {"wyOutfit": true, "top": "#2A2E6A", "skirt": "#3A2E7A", "tights": "#2A2E6A", "shoes": "#E2B65A", "starCape": "#1F2E5C", "hat": "crescent", "starLantern": true, "aura": ["#FFF2B0", "#C8F0FF", "#FFD0F0"]}, "b": null}, "rabbit": {"a": {"wyOutfit": true, "top": "#F0E4FF", "skirt": "#FFC8DA", "tights": "#FFFFFF", "shoes": "#F6CE6A", "hat": "bunny", "mooncake": true, "bunnyTail": true, "bunnyGarland": true, "tutu": "#FFD8A8", "mochiMill": true}, "b": null}, "reindeer": {"a": {"wyOutfit": true, "top": "#8B5A3C", "bottom": "#8B5A3C", "shoes": "#5A3A2A", "hat": "antlers", "bigScarf": "#C8323E", "bigScarf2": "#FFFFFF", "bellStaff": true, "deerBelly": true, "antlerDeco": true}, "b": null}, "doctor": {"a": {"wyOutfit": true, "top": "#BFD8EE", "shirt": "#FFFFFF", "bottom": "#3E4B5E", "shoes": "#2A1E1A", "longTie": "#1F2E5C", "whiteCoat": true, "bigStetho": true, "docBag": true, "coatDetail": true, "logo": "./logo-cup.png", "stethoColor": "#1F2E5C", "reelColor": "#2EA86A", "pipe": "#1F2E5C"}, "b": {"wyOutfit": true, "top": "#F6D8E0", "skirt": "#3E4B5E", "tights": "#F0D4C0", "shoes": "#2A1E1A", "whiteCoat": true, "coatFlare": true, "bigStetho": true, "medBottle": true, "pearls": true, "coatDetail": true, "logo": "./logo-cup.png", "stethoColor": "#C8506A", "reelColor": "#F7A8C0", "pipe": "#C8506A"}}, "nurse": {"a": {"wyOutfit": true, "top": "#7EC8E0", "bottom": "#7EC8E0", "shoes": "#FFFFFF", "tunicTrim": true, "aidKit": true}, "b": {"wyOutfit": true, "top": "#F7B8CC", "skirt": "#F7B8CC", "tights": "#FFFFFF", "shoes": "#FFFFFF", "nurseDress": "#F7B8CC", "hat": "nurseCap", "bigSyringe": true}}};
const FX = it => { const f = FIT[it.id]; if (f) { it.fit = f.a; if (f.b) it.fitB = f.b } return it };
const OUTFITS = [
  O('judge', '法官袍', { robe: '#1F1F26', trim: '#2F6FD0' }, ['castle-lit', 'lit-med']),
  O('prosecutor', '檢察官袍', { robe: '#1F1F26', trim: '#7B3FA6' }, ['castle-lit', 'lit-med']),
  O('defender', '公設辯護人袍', { robe: '#1F1F26', trim: '#2E9B5A' }, ['castle-lit', 'lit-med']),
  O('lawyer', '律師袍', { robe: '#1F1F26', trim: '#FFFFFF' }, ['castle-lit', 'lit-med']),
  O('clerk', '書記官袍', { robe: '#1F1F26', trim: '#3B3B46', glossTrim: true }, ['castle-lit', 'lit-med']),
  O('scrubs', '手術服', { top: '#3FA79A', bottom: '#3FA79A', shoes: '#FFFFFF', stetho: true }, ['lit-med', 'med-know']),
  O('doctor', '醫師白袍', {}, ['lit-med', 'med-know']),
  O('nurse', '護理師服', {}, ['lit-med', 'med-know']),
  O('groom', '新郎禮服', { top: '#1E1E26', shirt: '#FFFFFF', bottom: '#1E1E26', shoes: '#111111', bowtie: '#1E1E26', flower: '#FFFFFF' }, ['castle-fam', 'fam-biz']),
  O('bride', '新娘禮服', { gown: '#FFFFFF', shoes: '#FFFFFF', sash: '#E8C072' }, ['castle-fam', 'fam-biz']),
  O('onesie', '連帽動物睡衣', { top: '#F6D28A', bottom: '#F6D28A', shoes: '#FFF4DE', puffy: true, hat: 'beanie' }, ['castle-fam', 'fam-biz']),
  O('pilot', '機長制服', { top: '#1F2E5C', shirt: '#FFFFFF', bottom: '#1F2E5C', shoes: '#111111', tie: '#C6A25D', hat: 'detective' }, ['fam-biz', 'biz-know']),
  O('chairman', '董事長三件式西裝', { top: '#4A4F5A', shirt: '#FFFFFF', bottom: '#4A4F5A', shoes: '#3A2A24', tie: '#9A1F2E', vest: '#3A3F48' }, ['fam-biz', 'biz-know']),
  O('wizard', '魔法學院袍', { robe: '#155F6C', trim: '#E8C072' }, ['med-know', 'biz-know']),
  O('cape', '德威陽皇家披風', { robe: '#8E1F2E', trim: '#E8C072' }, ['store']),
];
const P = (id, name, cat, look) => ({ id, name, cat, look });
const EMOTES = [P('wave', '揮手', 'emote'), P('thumb', '比讚', 'emote'), P('bow', '鞠躬', 'emote'), P('spin', '轉圈', 'emote'), P('dance', '跳舞', 'emote'), P('hop', '開心跳', 'emote'), P('clap', '拍手', 'emote'), P('heart', '比愛心', 'emote')];
const FRAMES = [P('fr-book', '魔法書相框', 'frame', '#7A4E14'), P('fr-letter', '信封相框', 'frame', '#1A2750'), P('fr-mirror', '魔鏡相框', 'frame', '#E8C072'), P('fr-portal', '星光門相框', 'frame', '#1F2E5C'), P('fr-passport', '島嶼護照相框', 'frame', '#1E2F66'), P('fr-scale', '天秤相框', 'frame', '#E8C072'), P('fr-award', '獎狀相框', 'frame', '#B33A4A')];
/* v528 本店限定相框 5 款（只從本店扭蛋，機率 10%；畫面只寫「本店限定」） */
const STORE_FRAMES = [P('fr-codex', '六法金典相框', 'frame', '#C99A44'), P('fr-museum', '美術館相框', 'frame', '#1E4A3A'), P('fr-magazine', '雜誌封面相框', 'frame', '#C9463B'), P('fr-premiere', '首映會相框', 'frame', '#7A1F2E'), P('fr-cup', '有法度金盃相框', 'frame', '#E8C072')];
const HAIRS = [P('h-gold', '閃亮金髮色', 'hair', '#F2C14E'), P('h-teal', '湖水青髮色', 'hair', '#1E9AAE'), P('h-mint', '薄荷綠髮色', 'hair', '#7FD8B0'), P('h-pink', '櫻花粉髮色', 'hair', '#F6A6C1'), P('h-silver', '銀白髮色', 'hair', '#E2E4EC'), P('h-blue', '寶藍髮色', 'hair', '#3F63B5'), P('h-lilac', '紫藤髮色', 'hair', '#9A80D0'), P('h-caramel', '焦糖橘髮色', 'hair', '#E09A4E')];
const PROPS = [P('gavel', '法槌', 'prop', '#8A5A2B'), P('wand', '魔杖', 'prop', '#E8C072'), P('stetho', '聽診器', 'prop', '#5BB4E5'), P('bouquet', '捧花', 'prop', '#F6A6C1'), P('potion', '魔藥瓶', 'prop', '#1E9AAE'), P('briefcase', '公事包', 'prop', '#6B4A2E'), P('globe', '小地球儀', 'prop', '#3F63B5'), P('scale', '小天秤', 'prop', '#E8C072')];
const EFFECTS = [P('fx-flower', '小花腳印', 'effect', '#F6A6C1'), P('fx-star', '小星星腳印', 'effect', '#F2C14E'), P('fx-heart', '小愛心腳印', 'effect', '#E86A8A'), P('fx-leaf', '小葉子腳印', 'effect', '#7FC67A')];
// 橋上當季小物（親切款）
const SEASON_BRIDGE = {
  winter: [O('earmuffcape', '毛絨耳罩斗篷', { top: '#F4EEE6', capelet: '#A8323E', fur: '#FFF8EE', bottom: '#3E4B5E', shoes: '#7A4A32', hat: 'earmuff' }, ['all']), P('cocoa', '熱可可', 'prop', '#8A5A3C'), P('fx-snow', '小雪花腳印', 'effect', '#E6F4FF')],
  spring: [O('sakurahaori', '東京櫻花羽織', { top: '#FFF6F2', coat: '#F4A9BE', bottom: '#4B5B8A', shoes: '#E9D9C8', sash: '#C9463B', hat: 'sakura' }, ['all']), P('dandelion', '彩色風車', 'prop', '#FFFFFF'), P('umbrella', '發光大櫻花', 'prop', '#D2393F')],
  summer: [O('yukata', '祭典浴衣', { yukata: '#F7FAFF', yukataEdge: '#3E5BB8', obi: '#F2B33D', obiCord: '#D23A3A', shoes: '#F4EEE6', flowers: ['#5B6FD6', '#8E5BC9', '#E77FA6'], hat: 'kitsune', fan: true }, ['all']), P('shaved', '彈珠汽水', 'prop', '#F7B23B'), P('crab', '小海龜跟班', 'follower', '#E86A4A')],
  autumn: [O('nytrench', '紐約秋日風衣', { top: '#F2EEE6', coat: '#C8A271', bottom: '#3E4B5E', shoes: '#5A3A24', scarf: '#9E3B32', hat: 'fedora' }, ['all']), P('potato', '小南瓜燈籠', 'prop', '#B8562E'), P('fx-ginkgo', '銀杏葉腳印', 'effect', '#F2C14E')],
};
// 本店：限定 5 件＋每季豪華新品（每季 3 件，第 3 件為當季限定）
const STORE_ONLY = [OUTFITS.find(x => x.id === 'cape'), P('sunbuddy', '金色小獅子跟班', 'follower', '#FFC93C'), P('jsun', '珠寶向日葵', 'prop', '#FFCF4D'), P('fx-sunflower', '金色向日葵腳印', 'effect', '#FFCF4D')];
const SEASON_STORE = {
  winter: [O('icecoat', '冰晶長大衣', { top: '#E6F6FC', coat: '#BFE7F5', bottom: '#E6F6FC', shoes: '#FFFFFF' }, ['store']), P('icescepter', '水晶雪花權杖', 'prop', '#BFE7F5'), P('fx-diamond', '冰晶腳印', 'effect', '#DFF6FF')],
  spring: [O('gardencoat', '金線刺繡花園外套', { top: '#F4E7C8', coat: '#7FB58A', bottom: '#F4E7C8', shoes: '#E8C072' }, ['store']), P('goldcan', '珠寶音樂盒', 'prop', '#E8C072'), P('bird', '金色小蜂鳥跟班', 'follower', '#E8C072')],
  summer: [O('yacht', '白色遊艇船長裝', { top: '#FFFFFF', bottom: '#FFFFFF', shoes: '#FFFFFF', buttons: '#E8C072', hat: 'detective' }, ['store']), P('scope', '金色望遠鏡', 'prop', '#E8C072'), P('fx-wave', '金色浪花腳印', 'effect', '#7FD3F0')],
  autumn: [O('velvet', '酒紅絲絨外套', { top: '#7A1F2E', bottom: '#2B2B33', shoes: '#3A2A24', buttons: '#E8C072' }, ['store']), P('quill', '金色羽毛筆', 'prop', '#E8C072'), P('squirrel', '金色小松鼠跟班', 'follower', '#C98A54')],
};
const SEASON_LIMITED = new Set(['fx-diamond', 'bird', 'fx-wave', 'squirrel']);
// 節日（一般 1 週；春節、元宵約 1 個月）
const FESTS = [
  { k: 'cny', n: '春節', from: '01-25', to: '02-21', items: [O('lion', '舞獅連帽裝', { top: '#D2393F', bottom: '#E8C072', shoes: '#D2393F', puffy: true, hat: 'beanie' }, ['all']), O('fortune', '財神裝', { qipao: '#D2393F', trim: '#E8C072', shoes: '#2B2321' }, ['all']), P('moneytree', '搖錢樹', 'prop', '#3FA35A'), P('couplet', '春聯捲軸', 'prop', '#D2393F')] },
  { k: 'lantern', n: '元宵', from: '02-14', to: '03-10', items: [O('tangyuan', '湯圓連帽裝', { top: '#FFF6E8', bottom: '#FFF6E8', shoes: '#F6A6C1', puffy: true, hat: 'beanie' }, ['all']), P('skylantern', '生肖燈籠', 'prop', '#F2A33A')] },
  { k: 'val', n: '情人節', from: '02-10', to: '02-16', items: [O('cupid', '邱比特小翅膀裝', { top: '#FFD1DC', bottom: '#FFFFFF', shoes: '#F6A6C1' }, ['all']), P('heartballoon', '愛心氣球', 'prop', '#E86A8A')] },
  { k: 'dragon', n: '端午', from: '06-04', to: '06-11', items: [O('dragonboat', '腰掛小龍舟裝', { top: '#2E8B57', bottom: '#E8C072', shoes: '#2E8B57' }, ['all']), P('egg', '端午香包', 'prop', '#F7F0E0')] },
  { k: 'qixi', n: '七夕', from: '08-05', to: '08-11', items: [O('starcape', '星空披風', { robe: '#1F2E5C', trim: '#C9B8FF' }, ['all']), P('sparkler', '仙女棒', 'prop', '#FFE08A')] },
  { k: 'moon', n: '中秋', from: '09-12', to: '09-18', items: [O('rabbit', '玉兔連帽裝', { top: '#FFFFFF', bottom: '#FFD1DC', shoes: '#FFFFFF', puffy: true, hat: 'beanie' }, ['all']), P('tongs', '文旦柚子', 'prop', '#9AA3AE')] },
  { k: 'xmas', n: '聖誕', from: '12-20', to: '12-26', items: [O('reindeer', '麋鹿連帽裝', { top: '#8B5A3C', bottom: '#8B5A3C', shoes: '#5A3A2A', puffy: true, scarf: '#D24B4B', hat: 'beanie' }, ['all']), P('stocking', '拐杖糖', 'prop', '#D24B4B')] },
];
// 德威陽幸運餅乾（一句格言；不寫運勢、保證、一定、絕對、可以做到、法條）
// v528 幸運餅乾定稿（11-27）：一般 60 句、金色 8 句、節日 21 句
const COOKIES = ["白紙黑字，比一百句承諾更長久。", "合約裡最小的字，常常最要緊。", "林律師說：生意談得再開心，也要寫進合約。", "林律師說：跨國往來，中英日三語都能陪您談。", "收到存證信函的那天，正適合找德威陽聊聊。", "簽名之前多停三秒，是給自己最好的禮物。", "借據寫清楚，交情才走得長。", "德威陽為您把關，您專心把事業做大。", "證據不會說話，但會替您說話。", "先問清楚，比事後後悔省事得多。", "林律師說：附件和正文一樣重要。", "好的合約，讓好朋友一直是好朋友。", "法院的期限不等人，收到文件先看日期。", "林律師說：處分書上的救濟期限，請先圈起來。", "林律師說：口頭答應的事，記得補一封信。", "合約改過的地方，每一頁都要再看一次。", "對話截圖存一份，日後少一場爭吵。", "林律師說：越早問，選擇越多。", "林律師說：英文合約裡的一個逗號，也值得問一問。", "家人之間的約定，也值得好好寫下來。", "遺囑寫得早，家人才少煩惱。", "公司章程，是股東之間的第一份默契。", "林律師說：董事會開完，記得把紀錄看一遍。", "員工要好好留，規則先講清楚。", "法院來信別慌，德威陽陪您一頁一頁看懂。", "林律師說：病歷是醫療爭議裡最誠實的證人。", "營業秘密守得住，好點子才賺得到。", "商標早一步註冊，品牌少一場爭奪。", "林律師說：網路上說的話，也算數。", "有些事急不得，有些期限更急不得。", "林律師說：情緒先放一邊，事實先寫下來。", "好鄰居要珍惜，社區規約也要看仔細。", "林律師說：前上市公司法務長的經驗，就用在您的合約上。", "每一份文件，都值得被認真讀完。", "德威陽陪您把複雜的事，變成清楚的下一步。", "先保全，再談判，手上才有籌碼。", "林律師說：和解書寫得越清楚，事情才結束得越乾淨。", "買房之前，產權調查要先做。", "租屋前拍下屋況，退租時更有底氣。", "林律師說：台灣和美國的法律不同，跨境的事要兩邊一起看。", "好的開始，是把話說清楚。", "公司長大了，法務也要跟著長大。", "林律師說：投資條件書看似簡單，其實最難改。", "拖欠的貨款，越早處理越好收。", "德威陽相信，多數問題都找得到合法的出口。", "林律師說：先看合約，再生氣也不遲。", "公司大小章收好，誰能用、怎麼用要講清楚。", "保密協議，是合作前最好的握手。", "林律師說：雙語合約以哪一種文字為準，也要寫清楚。", "想讓步之前，先把底線寫下來。", "家事有法度，心裡才踏實。", "睡前想不通的法律煩惱，明天就來問問德威陽。", "林律師說：遇到詐騙別慌，先停、再查、找德威陽。", "轉帳之前，多打一通電話確認。", "有疑問就問，問了不丟臉，簽錯才麻煩。", "林律師說：讓更多人看得懂法律，是做這座島的初心。", "合夥之前，先談好怎麼分開。", "員工手冊寫得好，管理少一半煩惱。", "林律師說：每一個案件，都是一個家庭或一家公司的大事。", "YES, WE DO! 有法度，是德威陽的工作態度。"];
const GOLD_COOKIES = ["林律師說：謝謝您走遍整座群島，法律其實可以很親切。", "林律師說：最希望您永遠用不到律師，但需要時知道找誰。", "林律師說：好的律師，不只會打官司，更懂得讓官司不必發生。", "林律師說：每一份委託都是一份信任，我會好好珍惜。", "林律師說：法律是規則，也是安心生活的底氣。", "林律師說：在台北和紐約學到最重要的一件事，是先聽懂對方。", "林律師說：願您的合約都順利，願您的家人都平安。", "林律師說：YES, WE DO! 是我每天走進事務所的心情。"];
const FEST_COOKIES = {"cny": ["德威陽祝您新年平安，萬事都有法度。", "林律師說：新的一年，願您事事順心、樣樣如意。", "年年有餘，歲歲平安，德威陽陪您迎新春。"], "lantern": ["元宵團圓，願您的日子圓圓滿滿。", "林律師說：願每一盞燈，都照亮您想走的路。", "燈火通明，心裡踏實，德威陽祝您元宵快樂。"], "val": ["願您被好好愛著，也好好愛人。", "林律師說：最美的約定，是兩個人一起把日子過好。", "德威陽祝天下有情人，甜甜蜜蜜。"], "dragon": ["德威陽祝您端午安康，平安順心。", "林律師說：划龍舟靠的是默契，好團隊也是。", "粽香飄滿島，祝您全家健康平安。"], "qixi": ["願每一份想念，都有回應。", "林律師說：守住約定的人，最值得珍惜。", "星光燦爛，德威陽祝您七夕快樂。"], "moon": ["月圓人團圓，德威陽祝您中秋快樂。", "林律師說：願您所愛的人，都在身邊。", "今晚的月亮，祝您一家和樂、平安順遂。"], "xmas": ["德威陽祝您聖誕快樂，願溫暖一直都在。", "林律師說：謝謝這一年來的相遇。", "願今年的辛苦，都換來明年的好消息。"]};
const SIGN_IDX = new Set([3, 32, 39, 55, 58]);
const ckText = i => typeof i === 'string' ? ((FEST_COOKIES[i.split(':')[1]] || [])[+i.split(':')[2]] || '') : (COOKIES[i] || '');
const ckSign = (i, gold) => gold || (typeof i === 'string' ? /^林律師說/.test(ckText(i)) : SIGN_IDX.has(i));


/* v542 飛艇看完採訪送的兩樣（不放進扭蛋機） */
const GIFTS = [P('mic', '金色麥克風', 'prop', '#F2C14E'), P('fr-tv', '德威陽電視台相框', 'frame', '#D9263A')];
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
  if (tier === 'cookie') return { id: 'cookie', name: '德威陽幸運餅乾', cat: 'cookie' };
  if (tier === 'emote' || tier === 'frame' || tier === 'hair') return pick(tier === 'emote' ? EMOTES : tier === 'frame' ? FRAMES : HAIRS);
  const pool = poolFor(mi, tier); const fe = featured(mi); if (pool.includes(fe) && Math.random() < .25) return fe;
  return pick(pool);
}
function storeRoll(allColors) {
  /* v535 本店機率（12-01 13:48 定）：本店服裝 20%、本店小物 45%、本店相框 25%、金色幸運餅乾 10% */
  const se = SEASON_STORE[season()]; const bridgeOut = OUTFITS.filter(o => !o.where.includes('store'));
  const all = [...STORE_ONLY, ...se, ...bridgeOut].filter(x => !S.own[x.id]);
  const outs = all.filter(x => x.cat === 'outfit'), smalls = all.filter(x => x.cat !== 'outfit'), sf = STORE_FRAMES.filter(x => !S.own[x.id]);
  if (allColors) { const top = all.filter(x => x.cat === 'outfit' || SEASON_LIMITED.has(x.id)); if (top.length) return pick(top) }
  const r = Math.random(); const want = r < .20 ? outs : r < .65 ? smalls : r < .90 ? sf : null;
  if (want && want.length) return pick(want);
  const any = [...outs, ...smalls, ...sf]; if (r < .90 && any.length) return pick(any);
  return { id: 'goldcookie', name: '金色幸運餅乾', cat: 'goldcookie' };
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
#wyGacha .gc{position:relative;width:min(92vw,420px);max-height:90dvh;overflow:auto;padding:16px 16px 14px;font-family:'PingFang TC','Noto Sans TC',system-ui;color:#4A3420}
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
#wyGacha .stp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 10px}#wyGacha .stp i{width:30px;height:30px;border-radius:50%;border:2.5px dashed #E2C88C;display:flex;align-items:center;justify-content:center;font:900 9px/1 inherit;color:#fff}
#wyGacha .stp i.on{border:2.5px solid #fff;box-shadow:0 0 0 2px #E6C27A}
#wyGacha .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px}
#wyGacha .row button,#wyGacha .bt{min-width:120px;padding:10px 16px;font:900 15px inherit;border-radius:999px;cursor:pointer}
#wyGacha .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:4px 0 10px}
#wyGacha .it{position:relative;padding:6px 2px;border-radius:14px;background:#fff;border:2px solid #fff;box-shadow:0 0 0 2px #EBD9B0;text-align:center;font:800 11px/1.25 inherit;color:#4A3420;cursor:pointer;min-height:64px}
#wyGacha .it i{display:block;width:30px;height:30px;margin:0 auto 4px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #E6C27A}
#wyGacha .it.off{color:#B9AA8C;cursor:default}#wyGacha .it.off i{background:#E9E2D2!important;box-shadow:0 0 0 1.5px #D8CDB4}#wyGacha .it.off i:after{content:"？";display:block;font:900 15px/26px inherit;color:#fff}
#wyGacha .it.on{box-shadow:0 0 0 3px #5277CC}
#wyGacha .tabs{display:flex;gap:5px;flex-wrap:wrap;margin:2px 0 8px}#wyGacha .tabs button{flex:1;min-width:60px;padding:6px 4px;border-radius:999px;border:2px solid #fff;background:#FFF3D2;box-shadow:0 0 0 2px #E6C27A;font:900 12.5px inherit;color:#8A6424;cursor:pointer}#wyGacha .tabs button.on{background:#5277CC;color:#fff}
#wyGacha textarea,#wyGacha input{width:100%;box-sizing:border-box;border-radius:12px;border:2px solid #E6C27A;padding:8px;font:700 12px/1.4 monospace}
#wyGacha .x{position:absolute}`;
let ov = null, onClose = null;
function panel(isle, title, html, after) {
  if (!document.getElementById('wyGachaCss')) { const s = document.createElement('style'); s.id = 'wyGachaCss'; s.textContent = CSS; document.head.appendChild(s) }
  closePanel(true);
  ov = document.createElement('div'); ov.id = 'wyGacha'; ov.dataset.isle = isle || 'castle';
  const I = ISL[isle] || ISL.castle;
  ov.innerHTML = `<div class="gc" style="--m:${I[1]}"><h2 class="h2">${title}</h2>${html}<button type="button" class="gx" aria-label="關閉">×</button></div>`;
  ov.querySelector('.gx').onclick = () => closePanel(); ov.addEventListener('click', e => { if (e.target === ov) closePanel() });
  document.body.appendChild(ov);
  try { const L = window.wyLetterDress; if (L) L(ov, isle || 'castle') } catch (e) { }
  if (after) after(ov.querySelector('.gc'));
  return ov.querySelector('.gc');
}
function closePanel(silent) { if (!ov) return; const f = onClose; ov.remove(); ov = null; onClose = null; if (!silent && f) f() }
const sfx = k => { try { window.wySfx && window.wySfx(k) } catch (e) { } };
const catName = { outfit: '服裝', emote: '動作', frame: '合照相框', hair: '特殊髮色', prop: '手持小物', effect: '走路特效', follower: '小跟班', cookie: '幸運餅乾', goldcookie: '金色幸運餅乾' };
const icon = it => { const c = it.fit ? (it.fit.robe || it.fit.gown || it.fit.qipao || it.fit.coat || it.fit.top || it.fit.yukata || it.fit.velvet || it.fit.iceCoat || it.fit.nurseDress || '#E8C072') : (it.look || '#F2C14E'); const ch = { outfit: '衣', emote: '動', frame: '框', hair: '髮', prop: '手', effect: '步', follower: '伴', cookie: '餅', goldcookie: '餅' }[it.cat] || '禮'; return `<div class="ic" style="background:${c};${(()=>{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return /^#(FFF|F[0-9A-F]F)/i.test(c);const v=parseInt(m[1],16);return .299*(v>>16)+.587*(v>>8&255)+.114*(v&255)>190})() ? 'color:#6B4A1C' : ''}">${ch}</div>` };
const say = (it, r) => r.dup ? (r.stamp ? '這件已經有了，蓋章存證！' : '這個你已經有了，收好留念喔。') : it.cat === 'frame' ? '這個相框可以把您放進去，要試試看嗎？' : it.cat === 'outfit' ? '這件很難得喔，到「我的收藏」換上看看！' : it.cat === 'cookie' || it.cat === 'goldcookie' ? '來，掰開看看裡面寫什麼。' : (it.cat === 'prop' || it.cat === 'effect' || it.cat === 'follower') ? '這個好可愛，在「我的收藏」隨時換。' : '收進你的收藏了！';
function slipHTML(it) {
  const g = it.cat === 'goldcookie'; const t = it.text || ''; const k = t.indexOf('：');
  const lines = t.length > 16 && k > 0 ? [t.slice(0, k + 1), t.slice(k + 1)] : [t];
  return `<div class="ckslip${g ? ' gold' : ''}">${it.fest ? `<i class="fest">${it.fest}</i>` : ''}<p class="wy-hand">${lines.map(l => `<span>${l}</span>`).join('')}</p>${it.sign ? '<em class="wy-hand sig">林柏均</em>' : ''}<u class="wy-hand seal">有法度</u><s class="wy-hand firm">德威陽國際法律事務所</s></div>`;
}
function prizeHTML(it, r) {
  if (it.cat === 'cookie' || it.cat === 'goldcookie') return `<div class="prize ckwrap"><img src="${it.cat === 'goldcookie' ? 'ck-shell.jpg' : 'ck-petal.jpg'}" alt="">${slipHTML(it)}<b class="ckname">${it.name}</b></div>`;
  return `<div class="prize">${icon(it)}<b>${it.name}</b><small>${catName[it.cat] || ''}${r.dup ? '・已經收藏過' : ''}</small></div>`;
}

// ---------- 橋上扭蛋 ----------
function openMachine(mi) {
  today(); const [a, b] = MACH[mi]; const A = ISL[a], B = ISL[b];
  const used = S.used.includes(mi), full = S.used.length >= 3;
  const fe = featured(mi);
  /* v542 今日主打（取代精選）：主打的圖＋一句說明 */
  let html = `<div class="feat">${icon(fe)}<p class="tx" style="text-align:center;margin:6px 0 2px">今日主打：<b>${fe.name}</b></p><p class="tx" style="text-align:center;font-size:12.5px;color:#8A6424;margin:0">今天扭到它的機會比較高，明天換別的</p></div>`;
  if (used) html += `<div class="note">這台今天扭過了，明天再來，或到別座橋看看。</div>`;
  else if (full) html += `<div class="note">今天的三台都扭過了，明天見！</div>`;
  else html += `<div class="mc wyl-keep"><button type="button" class="knob" aria-label="轉一下"></button></div><p class="tx" style="text-align:center">轉一下旋鈕</p>`;
  if (!S.tip) html += `<p class="tx" style="font-size:12px;color:#8A6424">${window.wyCloud && window.wyCloud.on ? '扭到的東西會自動保存；用 LINE 保存後，換手機也找得回來。' : '收藏存在這支手機的瀏覽器裡。'}</p>`;
  const c = panel(a === 'castle' ? b : a, '扭蛋有法度', html);
  const k = c.querySelector('.knob'); if (!k) return;
  k.onclick = () => {
    if (k.dataset.on) return; k.dataset.on = 1; sfx('spin'); k.classList.add('go');
    setTimeout(() => {
      today(); if (S.used.includes(mi) || S.used.length >= 3) return;
      S.used.push(mi); const first = S.used.length === 1; let stamp = false; if (first) stamp = stampAdd(A[1]);
      const it = roll(mi); const tier = it.cat === 'outfit' || SEASON_LIMITED.has(it.id) || festNow().some(f => f.items.includes(it)) ? 'r' : 'n';
      const egg = { m: mi, id: it.id, it: it.cat === 'cookie' ? it : null, c: [A[1], B[1]], t: tier }; S.tip = 1; save(); try { window.wyTrack && window.wyTrack('gacha_spin', { machine: mi }) } catch (e) { }
      closePanel(true);
      const M = machines.find(x => x.mi === mi);
      spinShow(M, egg, obj => askEgg(egg, obj, a === 'castle' ? b : a, stamp));
    }, 650);
  };
}
/* v550 陳老闆：從哪個方向靠近扭蛋機都一樣，鏡頭自己滑到扭蛋機正前方（動森、寶可夢互動的做法） */
function machFrame(M) { const g = M.g; g.updateMatrixWorld(true); const q = g.getWorldQuaternion(new T.Quaternion()); const fr = new T.Vector3(0, 0, 1).applyQuaternion(q); fr.y = 0; fr.normalize(); const rx = new T.Vector3(1, 0, 0).applyQuaternion(q); rx.y = 0; rx.normalize(); const gp = g.getWorldPosition(new T.Vector3()); let H = M.__H; if (!H) { try { const bb = new T.Box3().setFromObject(g); H = Math.max(3, Math.min(9, bb.max.y - bb.min.y)) } catch (e) { H = 6 } M.__H = H } return { fr, rx, gp, H } }
function camFront(M, ms) { try { const { fr, rx, gp, H } = machFrame(M); const D = Math.max(8.5, H * 1.45); const c = gp.clone().addScaledVector(fr, D).addScaledVector(rx, -D * .22); c.y = gp.y + H * .62; const L = gp.clone().addScaledVector(fr, .6); L.y = gp.y + H * .42; window.wyCamTo && window.wyCamTo([c.x, c.y, c.z], [L.x, L.y, L.z], ms || 600) } catch (e) { } }
let camWatch = 0; function camWatchStart() { clearInterval(camWatch); let n = 0; camWatch = setInterval(() => { if (!ov && !showing) { if (++n >= 2) { clearInterval(camWatch); try { window.wyCamBack && window.wyCamBack() } catch (e) { } } } else n = 0 }, 300) }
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
  let camSide = 1; try { const F0 = machFrame(M); const ac = ctx.actor(); const tryAt = sgn => gp.clone().addScaledVector(F0.fr, 2.5).addScaledVector(F0.rx, 1.7 * sgn); let tgt = tryAt(1); const ok = q => { try { return !ctx.walkAllowed || ctx.walkAllowed(q.x, q.z) } catch (e) { return true } }; if (!ok(tgt)) { tgt = tryAt(-1); camSide = -1; if (!ok(tgt)) tgt = null }
    if (ac && tgt) { const a0 = ac.position.clone(); const lp = ac.parent ? ac.parent.worldToLocal(tgt.clone()) : tgt; const st0 = performance.now(); const face = Math.atan2(gp.x - tgt.x, gp.z - tgt.z); const mv = () => { const k = Math.min(1, (performance.now() - st0) / 450); const e = 1 - Math.pow(1 - k, 3); ac.position.x = a0.x + (lp.x - a0.x) * e; ac.position.z = a0.z + (lp.z - a0.z) * e; if (k >= 1) ac.rotation.y = face; if (k < 1) requestAnimationFrame(mv) }; ac.position.x = a0.x; mv(); ac.position.x = lp.x; ac.position.z = lp.z; ac.updateMatrixWorld(true); ac.position.x = a0.x; ac.position.z = a0.z; ac.__wyStep = { x: lp.x, z: lp.z } } } catch (e) { }
  try { const ac = ctx.actor(); const ap = ac.getWorldPosition(new T.Vector3()); if (ac.__wyStep && ac.parent) { const w = ac.parent.localToWorld(new T.Vector3(ac.__wyStep.x, ac.position.y, ac.__wyStep.z)); ap.x = w.x; ap.z = w.z; ac.__wyStep = null } const v = new T.Vector3(dp.x - ap.x, 0, dp.z - ap.z); const L = v.length(); const inFront = (ap.x - gp.x) * fr.x + (ap.z - gp.z) * fr.z > 1.2; if (inFront && L > 1.6 && L < 7) { v.normalize(); land = ap.clone().addScaledVector(v, Math.min(1.1, L * .45)) } } catch (e) { }
  land.y = (() => { try { return ctx.surfaceY(land.x, land.z) } catch (e) { return gp.y } })() + .05;
  const mid = new T.Vector3((dp.x + land.x) / 2, 0, (dp.z + land.z) / 2); const ax = new T.Vector3(land.x - dp.x, 0, land.z - dp.z).normalize(); let sv = new T.Vector3(-ax.z, 0, ax.x); const rx = new T.Vector3(1, 0, 0).applyQuaternion(q); if (sv.dot(rx) > 0) sv.negate(); // 鏡頭在主打小牌的另一側，不會被擋
  const sg = M.sign ? M.sign.getWorldPosition(new T.Vector3()) : null; if (sg && sv.dot(new T.Vector3(sg.x - mid.x, 0, sg.z - mid.z)) > 0) sv.negate();
  /* v550：鏡頭在扭蛋機正前方稍微偏一邊（主打小牌的另一側），整台機器、出口和蛋都看得到 */
  try { const F = machFrame(M); const D = Math.max(6, F.H * 1.12); const side = F.rx.clone().multiplyScalar(-camSide); const c = mid.clone().addScaledVector(F.fr, D * .9).addScaledVector(side, D * .32); c.y = land.y + F.H * .45; window.wyCamTo && window.wyCamTo([c.x, c.y, c.z], [(dp.x + mid.x) / 2, land.y + F.H * .26, (dp.z + mid.z) / 2], 700) } catch (e) { }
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
  const who = STAFF[nearIsle()] || '夢奇奇飼養者'; const kind = egg.t === 'r' ? '一顆金蛋' : egg.t === 's' ? '一顆珍珠蛋' : '一顆蛋';
  const c = panel(isle, '扭到蛋了！', `<p class="tx" style="text-align:center">扭到${kind}！${who}就在附近，要現在帶去給${who === '林律師' ? '他' : '她'}開，還是先收起來？</p><p class="tx" style="text-align:center;font-size:12.5px;color:#8A6424">每座島的大家都能幫你開喔。</p>${stamp ? `<div class="note">今天第一次扭蛋，蓋一個有法度章</div>` : ''}<div class="row"><button type="button" class="bt go">現在去開</button><button type="button" class="bt keep">收起來</button></div>`);
  let decided = false;
  const fin = how => { if (decided) return; decided = true; closePanel(true); try { window.wyCamBack && window.wyCamBack() } catch (e) { }
    if (how === 'go') { S.eggs.push(egg); save(); if (obj) { folEgg = obj; folEgg.userData.tier = egg.t } eggHint(true); }
    else { S.stash.push(egg); save(); if (obj) shrinkAway(obj); toast('放進玻璃罩小島的「扭蛋寄放處」了') }
    refreshEgg() };
  c.querySelector('.bt.go').onclick = () => fin('go'); c.querySelector('.bt.keep').onclick = () => fin('keep');
  onClose = () => fin('keep'); // 按 × 或點外面＝先收起來，蛋不會不見
}
function shrinkAway(o) { const s0 = o.scale.x, st = performance.now(); const f = () => { const k = Math.min(1, (performance.now() - st) / 450); o.scale.setScalar(s0 * (1 - k)); o.position.y += .02; if (k < 1) requestAnimationFrame(f); else EF.disposeObj(o) }; f() }
function toast(t) { let d = document.getElementById('wyEggToast'); if (!d) { d = document.createElement('div'); d.id = 'wyEggToast'; d.style.cssText = 'position:fixed;left:50%;top:128px;transform:translateX(-50%);z-index:2147483001;padding:8px 16px;border-radius:999px;background:#1A2B4Ce6;color:#FFE7B0;border:2px solid #E6C27A;font:800 15px WYRound,"Noto Sans TC",sans-serif;pointer-events:none;white-space:nowrap'; document.body.appendChild(d) } d.textContent = t; clearTimeout(d._t); d._t = setTimeout(() => d.remove(), 2400) }
/* v542 附近的人提示：每次帶出去／換島都由那位同仁自己說（統一同仁對話框），寫蛋的顆數 */
let hintIsle = null;
function eggHint(force) {
  const n = S.eggs.length; if (!n) { hintIsle = null; return } const k = nearIsle(); if (!force && k === hintIsle) return; hintIsle = k;
  const who = STAFF[k] || '夢奇奇飼養者'; let d = document.getElementById('wyEggHint'); if (d) d.remove();
  d = document.createElement('div'); d.id = 'wyEggHint'; d.style.cssText = 'position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:99980;padding:28px 20px 14px;min-width:230px;max-width:84vw;box-sizing:border-box;text-align:center;color:#4A3420;font:800 16px/1.6 WYRound,"Noto Sans TC",sans-serif;pointer-events:none;transition:opacity .4s;background:radial-gradient(circle at 12px 12px,#F3E2BC 1.4px,transparent 1.6px) 0 0/18px 18px,#FFF9EC;border:4px solid #E6C27A;border-radius:28px;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 4px #F3DDA6,0 6px 0 #C99A45,0 12px 22px rgba(0,0,0,.28)';
  d.innerHTML = `<b style="position:absolute;left:50%;top:-18px;transform:translateX(-50%);padding:5px 28px;background:linear-gradient(var(--wyRibA,#6C8FDB),var(--wyRibB,#4F72C4) 55%,var(--wyRibC,#3A5AA8));color:#FFF8EA;font:900 15px/1.2 WYRound,sans-serif;letter-spacing:1px;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);white-space:nowrap">${who}</b>${(() => { try { return window.__wyGame && window.__wyGame.inside && window.__wyGame.inside() } catch (e) { return false } })() ? `你帶了 ${n} 顆蛋，拿來給我開吧！` : `你帶了 ${n} 顆蛋！我在裡面等你，進來我幫你開！`}`; document.body.appendChild(d); try { window.wySfx && window.wySfx('ding') } catch (e) { }
  setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 450) }, 4200);
}
// ---------- 進建築開蛋 ----------
/* v553 陳老闆：手上有蛋時，附近島嶼大門上方出現一顆小蛋＋「開蛋」，提醒進去開（只在走近 26 公尺內顯示） */
{ let mk = null, tex = null; const mkTex = () => { const c = document.createElement('canvas'); c.width = 128; c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#FFF8EC'; g.strokeStyle = '#C99A45'; g.lineWidth = 6; g.beginPath(); g.ellipse(64, 66, 40, 50, 0, 0, Math.PI * 2); g.fill(); g.stroke(); const gr = g.createLinearGradient(0, 30, 0, 110); gr.addColorStop(0, '#FFE7A8'); gr.addColorStop(1, '#F4B860'); g.fillStyle = gr; g.beginPath(); g.ellipse(64, 66, 34, 44, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(50, 48, 9, 14, -.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1A2B4C'; g.beginPath(); g.roundRect ? g.roundRect(14, 120, 100, 36, 18) : g.rect(14, 120, 100, 36); g.fill(); g.fillStyle = '#FFE7B0'; g.font = '900 24px WYRound,"Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('開蛋', 64, 139); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t };
  setInterval(() => { try { if (!ctx || !T || !ctx.scene) return; const G = window.__wyGame; const n = (S.eggs || []).length; const out = G && !(G.inside && G.inside()); const D = window.wyDoors && window.wyDoors.doors; if (!n || !out || !D) { if (mk) mk.forEach(m => m.visible = false); return }
    if (!mk) { tex = tex || mkTex(); mk = []; const P = [...Object.values(D).map(d => [d.center.x, d.center.y || 0, d.center.z]), [0, 0, -107.8]]; for (const q of P) { const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); sp.scale.set(1.6, 2, 1); sp.position.set(q[0], (q[1] || 0) + 6.4, q[2]); sp.userData.y0 = sp.position.y; sp.renderOrder = 20; ctx.scene.add(sp); mk.push(sp) } }
    const a = ctx.actor(); const ap = a ? a.getWorldPosition(new T.Vector3()) : null; const t = performance.now() / 1000; mk.forEach((m, i) => { m.visible = !!ap && Math.hypot(ap.x - m.position.x, ap.z - m.position.z) < 26; m.position.y = m.userData.y0 + Math.sin(t * 3 + i) * .18 }) } catch (e) { } }, 60) }
let opening = false;
/* v553 陳老闆：開蛋對話進行中，整個畫面先凍結：只有對話框和開蛋文件的按鈕能按，家具、選單都不會被誤點；開完自動解除 */
{ let blk = null; let t0 = 0; setInterval(() => { if (!opening) window.__wyEggGo = false; if (window.__wyEggGo && !t0) t0 = performance.now(); if (!window.__wyEggGo) t0 = 0; const on = opening && window.__wyEggGo && performance.now() - t0 < 90000; if (on && !blk) { blk = document.createElement('div'); blk.id = 'wyEggLock'; blk.style.cssText = 'position:fixed;inset:0;z-index:2147482400;background:transparent;touch-action:none'; const st = document.createElement('style'); st.id = 'wyEggLockCss'; st.textContent = 'body.wyEggLock #wyGacha,body.wyEggLock #wyTalk{z-index:2147482600!important}'; document.head.appendChild(st); document.body.appendChild(blk); document.body.classList.add('wyEggLock') } else if (!on && blk) { blk.remove(); blk = null; document.body.classList.remove('wyEggLock'); const st = document.getElementById('wyEggLockCss'); if (st) st.remove() } }, 120) }
const METHOD = { castle: ['我用平板掃描一下～', '嗶，資料比對中…'], lit: ['我用平板掃描一下～', '嗶，資料比對中…'], med: ['我用計算機算一算～', '入帳！'], fam: ['我用筆電敲一下程式碼～', '畫好了，跳出來囉！'], know: ['我用筆電把它畫出來～', '畫好了，跳出來囉！'], biz: ['我用鋼筆簽一下～', '金色鋼印，蓋上！'] };
let quickNext = false;
/* v545 同仁記得你（12-04 定稿）：第二次以後進館叫名字、記得上次開到什麼；超過七天沒來說「好久不見」；只存在訪客手機 */
const memGreeted = new Set();
let memBoot; /* 這次打開網站之前最後一次來的時間：同一次逛的第一次進館不算「回來」 */
function memInfo() { const m = S.mem || {}; const now = Date.now(); if (memBoot === undefined) memBoot = m.last || 0; const nm = (() => { try { const d = window.wyIdCard && window.wyIdCard.cardData && window.wyIdCard.cardData(); return (d && d.name) || '' } catch (e) { return '' } })(); return { seen: !!memBoot, long: !!memBoot && now - memBoot > 7 * 864e5, item: m.item || '', nm } }
function memTouch() { S.mem = Object.assign(S.mem || {}, { last: Date.now() }); save() }
function onEnter(island) { // island: 'castle'|'lit'|'med'|'fam'|'biz'|'know'
  if (opening) return; const i = IDX.indexOf(island);
  const egg = S.eggs[0]; // v542 任何島、任何人都能開
  const MI = memInfo();
  if (!egg) { memTouch(); if (MI.seen && MI.nm && !memGreeted.has(island) && window.wyCornerSay) { memGreeted.add(island); const hi = ['林律師', '夢奇奇飼養者', '哈姆太郎', '薪水掌門人'].indexOf(STAFF[island] || '夢奇奇飼養者');
      const line = MI.long ? `${MI.nm}，好久不見！不管什麼時候，德威陽都在這裡。` : MI.item ? `${MI.nm}，歡迎回來！上次開到的「${MI.item}」還喜歡嗎？` : `${MI.nm}，歡迎回來！今天也慢慢逛。`;
      const busy0 = () => ov || document.getElementById('wyTalk') || document.body.classList.contains('wyl-open'); const t1 = performance.now(); const w1 = () => { if (busy0() && performance.now() - t1 < 20000) return setTimeout(w1, 600); if (!busy0()) try { window.wyCornerSay(hi < 0 ? 1 : hi, line, 5200) } catch (e) { } }; setTimeout(w1, 3200) }
    return }
  memTouch(); opening = true;
  const busy = () => ov || document.getElementById('wyTalk') || [...document.querySelectorAll('aside')].some(a => a.offsetParent && getComputedStyle(a).display !== 'none' && a.getBoundingClientRect().height > 120) || document.body.classList.contains('wyl-open');
  const t0 = performance.now(); const wait = () => { if (busy() && performance.now() - t0 < 90000) return setTimeout(wait, 500); start() };
  const start = () => { window.__wyEggGo = true;
    const staff = STAFF[island] || '夢奇奇飼養者';
    const go = () => openEgg(egg, island);
    if (quickNext) { go(); return }
    const n = S.eggs.length; const mt = METHOD[island] || METHOD.castle;
    const nb = n > 1 ? `你帶了 ${n} 顆蛋！我幫你一顆一顆開！` : '你手上那顆蛋，我幫你開！'; const first = !(MI.seen && MI.nm) ? nb : MI.long ? `${MI.nm}，好久不見！${nb}` : MI.item ? `${MI.nm}，又來啦！上次開到「${MI.item}」，${n > 1 ? `這次帶了 ${n} 顆蛋，一顆一顆來！` : '這顆我也幫你開！'}` : `${MI.nm}，又來啦！${nb}`; memGreeted.add(island);
    import('./wy-talk.js?v=553').then(m => m.openTalk({ name: staff, lines: { zh: [first, mt[0], mt[1]] }, onEnd: go })).catch(go);
  };
  setTimeout(wait, quickNext ? 300 : 2600);
}
/* v545 收集進度（12-04 定稿）：新收藏顯示「店名 幾 / 幾」，差一兩件提醒，收齊插小旗；數字從獎品清單自動算 */
function progLine(it, r) { if (r.dup || it.cat === 'cookie' || it.cat === 'goldcookie') return ''; try {
  const SH = { wear: '衣法度', frame: '存證寫真館', hold: '隨身法寶屋', move: '律動舞台', look: '海風髮院' };
  const c = domeData().find(x => x.k !== 'cookie' && ({ wear: ['outfit'], frame: ['frame'], hold: ['prop', 'follower'], move: ['emote'], look: ['hair', 'effect'] }[x.k] || []).includes(it.cat)); if (!c) return '';
  const all = c.items.length, got = c.items.filter(x => x[2]).length, left = all - got, nm = SH[c.k];
  return left <= 0 ? `${nm}全部收齊！收藏小島插上收齊小旗` : left <= 2 ? `新收藏！${nm} ${got} / ${all}，再 ${left} 件就收齊！` : `新收藏！${nm} ${got} / ${all}` } catch (e) { return '' } }
/* v545 開箱紀念照（12-04 定稿）：揭曉那一刻就是紀念照；連開多顆只出一張合照（最後一顆開完時）；收進存證寫真館，【分享這一刻】合成紀念卡 */
let memoRun = [], memoP = null;
const ISLN = { castle: '德威陽城堡', lit: '訴訟法律島', med: '醫療法律島', fam: '家庭生活島', biz: '企業商務島', know: '法律知識島' };
function memoMake(island, rare) {
  if (memoP) return memoP; const run = memoRun.slice(); memoRun = [];
  const holdIt = [...run].reverse().find(x => x.it.cat === 'prop' || x.it.cat === 'follower');
  const standIt = [...run].reverse().find(x => x !== holdIt && ['frame', 'emote', 'cookie', 'goldcookie', 'hair', 'effect', 'outfit'].includes(x.it.cat));
  memoP = (async () => { const M = await import('./wy-memo.js?v=545'); const A = await import('./wy-album2.js?v=545');
    const c = await M.memoShot({ island, stand: standIt && !holdIt ? standIt.it.name : standIt && holdIt ? standIt.it.name : '', hold: holdIt ? async inner => { const m = await g3(); if (!m) return; const id = holdIt.it.id; if (MODEL[id]) m.placeOnChibi(inner, MODEL[id]); else if (m.placeObjOnChibi) m.placeObjOnChibi(inner, makeProp(id), id === 'mic' || id === 'gavel') } : null });
    const sq = await A.toSquare(c, .5); return { id: 'm' + Date.now().toString(36), t: Date.now(), kind: 'memo', isl: island, rare: !!rare, title: (rare ? '開箱紀念・城堡 2F 本店' : '開箱紀念・' + (ISLN[island] || '德威陽群島')), items: run.map(x => x.it.name), img: sq } })();
  memoP.catch(e => console.error('memo', e)); return memoP }
function memoSave() { const P = memoP; memoP = null; if (!P) return; P.then(async p => { const A = await import('./wy-album2.js?v=545'); const L = (() => { try { return JSON.parse(localStorage.getItem('wyAlbum2') || '[]') } catch (e) { return [] } })(); if (L.some(x => x.id === p.id)) return; const { img: im0, ...rest } = p; A.addPhoto(im0, Object.assign(rest, { focusY: .5 })) }).catch(() => { }) }
function memoShare(btn) { const P = memoP; if (!P) return; if (btn) { btn.disabled = true; btn.textContent = '紀念卡製作中…' } P.then(async p => { const A = await import('./wy-album2.js?v=545'); await A.shareCard(p) }).catch(e => console.error('memo share', e)).finally(() => { if (btn) { btn.disabled = false; btn.textContent = '分享這一刻' } }) }
function openEgg(egg, island) {
  const it = egg.it || BY[egg.id] || { id: 'cookie', name: '德威陽幸運餅乾', cat: 'cookie' };
  const col = ISL[island] ? ISL[island][1] : null;
  /* v542 開蛋文件（律師函外框）：蓋章生效 → 揭曉；第二顆以後快速 */
  if (folEgg && S.eggs.length <= 1) { EF.disposeObj(folEgg); folEgg = null }
  const quick = quickNext; quickNext = false; window.__wyEggSkip = (S.opened || 0) > 0;
  const who = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : '島民');
  EF.showDoc(island, who, it.name, quick).then(() => { const c = panel(island, '開蛋有法度', `<div class="egg crack" style="--e1:${egg.c[0]};--e2:${egg.c[1]}"></div>`); sfx('shine'); reveal(c) });
  const reveal = c => setTimeout(() => { S.opened = (S.opened || 0) + 1;
    S.eggs.splice(S.eggs.indexOf(egg), 1); const r = grant(it, col); memoRun.push({ it }); if (it.cat !== 'cookie' && it.cat !== 'goldcookie') S.mem = Object.assign(S.mem || {}, { item: it.name }); save(); refreshEgg(); applyEquip(); try { window.wyTrack && window.wyTrack('gacha_prize', { cat: it.cat, id: it.id }) } catch (e) { }
    c.querySelector('.egg').outerHTML = prizeHTML(it, r);
    { const ft = c.querySelector('.wyl-foot'); (ft ? h => ft.insertAdjacentHTML('beforebegin', h) : h => c.insertAdjacentHTML('beforeend', h))(`${progLine(it, r) ? `<p class="tx" style="text-align:center;font-weight:900;color:#1A2A66">${progLine(it, r)}</p>` : ''}<p class="tx" style="text-align:center">${STAFF[island] || '夢奇奇飼養者'}：${say(it, r)}</p><div class="row">${it.cat === 'frame' && !r.dup ? '<button type="button" class="bt f">放上我的角色</button>' : it.cat !== 'cookie' && it.cat !== 'goldcookie' ? '<button type="button" class="bt w">我的收藏</button>' : ''}<button type="button" class="bt k">好</button></div>`) }
    const w = c.querySelector('.bt.w'); if (w) w.onclick = () => { opening = false; try { (window.wyOpenDome || openWardrobe)() } catch (e) { openWardrobe() } }; { const f = c.querySelector('.bt.f'); if (f) f.onclick = () => { import('./wy-frame-me.js?v=545').then(m => m.frameMe(it.id)) } }
    if (S.eggs.length) c.querySelector('.bt.k').textContent = `開下一顆（還有 ${S.eggs.length} 顆）`;
    if (!S.eggs.length) { memoMake(island, false); const kb = c.querySelector('.bt.k'); kb.insertAdjacentHTML('afterend', '<button type="button" class="bt sm" style="font-size:13px;padding:7px 14px">分享這一刻</button>'); const sb = c.querySelector('.bt.sm'); if (sb) sb.onclick = () => memoShare(sb) }
    c.querySelector('.bt.k').onclick = () => { opening = false; closePanel(); if (S.eggs.length) quickNext = true; setTimeout(() => onEnter(island), 400); setTimeout(() => { try { window.wyCloud && window.wyCloud.firstTip() } catch (e) { } }, 900) };  // v534 第一次扭到：提醒用 LINE 保存（只一次）
    onClose = () => { opening = false; if (!S.eggs.length) setTimeout(memoSave, 600); if (it.cat === 'emote') setTimeout(() => emote(it.id, { reply: false }), 350) }; // 開蛋後馬上表演抽到的動作；最後一顆關掉時把紀念照收進相簿
    try { window.wyLetterDress && window.wyLetterDress(ov, island) } catch (e) { }
  }, 500);
}
// ---------- 2F 本店 ----------
function openStore() {
  today(); const n = S.stamps.length; const ten = S.stamps.slice(0, 10);
  const five = ['#EF9B6B', '#5CBF9B', '#D46F84', '#9A80D0', '#1E9AAE'];
  const all = five.every(c => ten.includes(c));
  const slots = Array.from({ length: 10 }, (_, i) => i < n ? `<i class="on" style="background:${S.stamps[i]}">有法度</i>` : '<i></i>').join('');
  let html = `<p class="tx">在橋上扭蛋收集「有法度」章，10 個章就能在本店扭一次。本店每次都有東西，不會出現已經收藏的。</p><div class="stp">${slots}</div>`;
  html += `<p class="tx" style="font-size:12.5px;color:#8A6424">這一季的本店新品：${SEASON_STORE[season()].map(x => x.name).join('、')}</p>`;
  html += n >= 10 ? `<div class="mc wyl-keep"><button type="button" class="knob" aria-label="用 10 個章扭一次"></button></div><p class="tx" style="text-align:center">${all ? '五座島的章都有了，這次會特別好' : '用 10 個章扭一次'}</p>` : `<div class="note">再收集 ${10 - n} 個章就能扭了</div>`;
  const c = panel('castle', '德威陽本店', html);
  const k = c.querySelector('.knob'); if (!k) return;
  k.onclick = () => {
    if (k.dataset.on) return; k.dataset.on = 1; sfx('spin'); k.classList.add('go');
    setTimeout(() => {
      const it = storeRoll(all); S.stamps.splice(0, 10); const r = grant(it, null); S.store = (S.store || 0) + 1; save(); applyEquip();
      ov.style.visibility = 'hidden'; const who = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : '島民'); window.__wyEggSkip = (S.store || 0) > 1;
      EF.showDoc('castle', who, it.name, false).then(() => { if (!ov) return; ov.style.visibility = '';
      c.innerHTML = `<h2 class="h2">德威陽本店</h2>${prizeHTML(it, r)}${progLine(it, r) ? `<p class="tx" style="text-align:center;font-weight:900;color:#1A2A66">${progLine(it, r)}</p>` : ''}<p class="tx" style="text-align:center">夢奇奇飼養者：${say(it, r)}</p><div class="row">${it.cat === 'frame' && !r.dup ? '<button type="button" class="bt f">放上我的角色</button>' : ''}<button type="button" class="bt">好</button><button type="button" class="bt sm" style="font-size:13px;padding:7px 14px">分享這一刻</button></div><button type="button" class="gx" aria-label="關閉">×</button>`;
      /* v545 本店開箱紀念照：整張金色＋「本店限定」斜帶 */ memoRun = [{ it }]; memoP = null; memoMake('castle', true);
      { const sb = c.querySelector('.bt.sm'); if (sb) sb.onclick = e => { e.stopPropagation(); memoShare(sb) } }
      c.querySelectorAll('.bt:not(.sm),.gx').forEach(b => b.onclick = () => { closePanel(); setTimeout(memoSave, 600); if (b.classList.contains('f')) import('./wy-frame-me.js?v=545').then(m => m.frameMe(it.id)) });
      try { delete ov.querySelector('.gc').dataset.wyLetter; window.wyLetterDress && window.wyLetterDress(ov, 'castle') } catch (e) { }
      });
    }, 650);
  };
}
// ---------- 我的衣櫃／我的收藏 ----------
const owned = id => !!S.own[id];
function grid(list, sel, onPick) { return `<div class="grid">${list.map(it => `<div class="it${owned(it.id) ? '' : ' off'}${sel && sel(it) ? ' on' : ''}" data-id="${it.id}"><i style="background:${it.fit ? (it.fit.robe || it.fit.gown || it.fit.qipao || it.fit.coat || it.fit.top || it.fit.yukata || it.fit.velvet || it.fit.iceCoat || it.fit.nurseDress || '#E8C072') : it.look}"></i>${owned(it.id) ? it.name : '？'}</div>`).join('')}</div>` }
function openWardrobe(tab = 'outfit') {
  const tabs = [['outfit', '服裝'], ['hair', '髮色'], ['prop', '手持'], ['effect', '腳印'], ['follower', '跟班'], ['emote', '動作']];
  const list = ALL.filter(x => x.cat === tab && owned(x.id));
  const eq = S.eq || {};
  let html = `<div class="tabs">${tabs.map(([k, n]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  html += list.length ? grid(list, it => tab === 'outfit' ? eq.outfit === it.id : tab === 'hair' ? eq.hair === it.id : tab === 'prop' ? eq.prop === it.id : tab === 'effect' ? eq.effect === it.id : tab === 'follower' ? eq.follower === it.id : false) : `<div class="note">還沒有收藏，去橋上的扭蛋機看看！</div>`;
  if (tab === 'outfit' && eq.outfit && BY[eq.outfit] && BY[eq.outfit].fitB) { const P0 = window.wyAvatarProfile || {}; const isB = eq.ver ? eq.ver === 'b' : P0.gender === 'female'; html += `<div class="row"><button type="button" class="bt v">${isB ? '換成男款' : '換成女款'}</button></div>` }
  if (tab !== 'emote') html += `<div class="row"><button type="button" class="bt off">${tab === 'outfit' ? '換回原本的衣服' : '不要使用'}</button></div>`;
  else if (list.length) html += `<p class="tx" style="font-size:12.5px;text-align:center">點一下，角色就會做這個動作</p>`;
  const c = panel('castle', '我的衣櫃', html);
  c.querySelectorAll('.tabs button').forEach(b => b.onclick = () => openWardrobe(b.dataset.t));
  c.querySelectorAll('.it').forEach(el => el.onclick = () => { const id = el.dataset.id; if (!owned(id)) return; if (tab === 'emote') { emote(id); closePanel(); return } S.eq = S.eq || {}; S.eq[tab] = S.eq[tab] === id ? null : id; save(); applyEquip(true); openWardrobe(tab) });
  const v = c.querySelector('.bt.v'); if (v) v.onclick = () => { const P0 = window.wyAvatarProfile || {}; const isB = S.eq.ver ? S.eq.ver === 'b' : P0.gender === 'female'; S.eq.ver = isB ? 'a' : 'b'; save(); applyEquip(true); openWardrobe(tab) };
  const o = c.querySelector('.bt.off'); if (o) o.onclick = () => { S.eq = S.eq || {}; S.eq[tab] = null; save(); applyEquip(true); openWardrobe(tab) };
}
function openCollection(tab = 'outfit') {
  const tabs = [['outfit', '服裝'], ['emote', '動作'], ['frame', '相框'], ['hair', '髮色'], ['prop', '手持'], ['effect', '腳印'], ['follower', '跟班'], ['cookie', '餅乾冊'], ['save', '保存']];
  let html = `<div class="tabs">${tabs.map(([k, n]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  if (tab === 'cookie') { const L = [...new Set(S.cookies)]; html += L.length ? L.map(i => `<div class="note" style="text-align:left">${typeof i === 'string' ? '<small style="color:#B8322A">' + ((FESTS.find(x => x.k === i.split(':')[1]) || {}).n || '') + '</small> ' : ''}${ckText(i)}</div>`).join('') : `<div class="note">還沒有幸運餅乾</div>` }
  else if (tab === 'save') html += (window.wyCloud ? window.wyCloud.panelHTML() : '<p class="tx">收藏存在這支手機的瀏覽器裡。</p>');  // v534：存檔碼拿掉（陳老闆：不要打字），改用 LINE 保存
  else { const list = ALL.filter(x => x.cat === tab && !(tab === 'outfit' && x.where && x.where.includes('all') && FESTS.some(f => f.items.includes(x)) && !owned(x.id))); html += grid(list) }
  html += `<div class="stp">${Array.from({ length: 10 }, (_, i) => i < S.stamps.length ? `<i class="on" style="background:${S.stamps[i]}">有法度</i>` : '<i></i>').join('')}</div><p class="tx" style="font-size:12px;text-align:center;color:#8A6424">有法度章（10 個章到城堡 2F 本店扭一次）</p>`;
  const c = panel('castle', '我的收藏', html);
  c.querySelectorAll('.tabs button').forEach(b => b.onclick = () => openCollection(b.dataset.t));
  const wl = c.querySelector('.wyline'); if (wl) wl.onclick = () => window.wyCloud && window.wyCloud.bindLine();
  const cp = c.querySelector('.cp'); if (cp) cp.onclick = () => { const t = c.querySelector('textarea'); t.select(); try { navigator.clipboard.writeText(t.value) } catch (e) { document.execCommand('copy') } cp.textContent = '已複製' };
  const im = c.querySelector('.im'); if (im) im.onclick = () => { const ok = importCode(c.querySelector('.in').value); c.querySelector('.msg').innerHTML = `<div class="note">${ok ? '收藏已還原' : '存檔碼不正確，請再確認一次'}</div>`; if (ok) refreshEgg() };
}

// ---------- 套用到角色 ----------
let T = null, ctx = null, propObj = null, eggObj = null, folObj = null, folEgg = null, steps = null, stepT = 0;
/* v535 扭蛋小物換成 12-01 定稿的精緻 3D 模型（wy-gacha-3d.js；用到才載入） */
const MODEL = { stetho: 'stetho3', wand: 'wand3', bouquet: 'bouquet3', potion: 'potion3', briefcase: 'briefcase3', globe: 'globe4', scale: 'scale3', cocoa: 'cocoa5', dandelion: 'pinwheel7', umbrella: 'sakuraBig', shaved: 'ramune5', potato: 'pumpkin6', goldcan: 'musicbox1', scope: 'telescope3', quill: 'quill3', moneytree: 'moneytree6', couplet: 'couplet6', skylantern: 'lantern6', heartballoon: 'heart4', egg: 'sachet6', sparkler: 'sparkler6', tongs: 'pomelo6', stocking: 'candycane6', jsun: 'jsun', icescepter: 'scepter' };
const FOLMODEL = { crab: 'turtle5', sunbuddy: 'lion4', bird: 'hummingbird3', squirrel: 'squirrel4' };
const FXMODEL = { 'fx-flower': 'flowerfx3', 'fx-leaf': 'leaffx3', 'fx-diamond': 'icefx3', 'fx-wave': 'wave6', 'fx-ginkgo': 'ginkgo', 'fx-sunflower': 'sunfx', 'fx-snow': 'snowfx' };
let G3 = null, G3p = null; const g3 = () => G3p || (G3p = import('./wy-gacha-3d.js?v=545').then(m => (G3 = m)).catch(e => { console.warn('gacha3d', e); return null }));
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
  else if (id === 'mic') { /* 金色麥克風：深藍握把、金環、Logo 方塊、金色網頭＋紅色 ON AIR 小燈；右手握在胸前、網頭往外斜 */ add(new T.CylinderGeometry(.028, .022, .26, 12), mm('#1B2F6B'), 0, -.02, 0); add(new T.CylinderGeometry(.034, .034, .03, 14), gold, 0, .12, 0); add(new T.BoxGeometry(.11, .06, .05), mm('#1B2F6B'), 0, .16, 0); add(new T.SphereGeometry(.075, 18, 14), mm('#E8B44A', { metalness: .55, roughness: .3, emissive: '#6A4800', emissiveIntensity: .2 }), 0, .26, 0); add(new T.SphereGeometry(.014, 8, 6), mm('#D9263A', { emissive: '#D9263A', emissiveIntensity: .8 }), 0, .26, .072); g.rotation.z = -.35; g.scale.setScalar(1.5) }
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
    if (!steps) { steps = EF.makeSteps(10); }
    if (indoor || !tgt) steps.count = 0; else { if (steps.parent !== a.parent) a.parent.add(steps); EF.placeSteps(steps, p, new T.Vector3(tgt[0], 0, tgt[1]), (x, z) => { try { return ctx.surfaceY(x, z) } catch (e) { return p.y } }) }
    // 知識島：哈姆太郎在建築物外面開
    if (!indoor && !opening && nearIsle() === 'know' && k < 12 && performance.now() > knowCool) { knowCool = performance.now() + 60000; onEnter('know') }
  }
}
function eggChip() {
  let d = document.getElementById('wyEggChip'); const n = S.eggs.length;
  if (!n) { if (d) d.remove(); return }
  if (!d) { d = document.createElement('div'); d.id = 'wyEggChip'; d.style.cssText = 'position:fixed;left:12px;top:calc(env(safe-area-inset-top) + 118px);z-index:9000;padding:5px 12px;border-radius:999px;background:#FFF9EC;border:2.5px solid #E6C27A;color:#4A3420;font:800 13.5px WYRound,"Noto Sans TC",sans-serif;box-shadow:0 3px 0 #C99A45;pointer-events:none'; document.body.appendChild(d) }
  d.textContent = `有 ${n} 顆蛋等著開`;
}
/* v542 玻璃罩小島「扭蛋寄放處」：點扇貝 → 選要帶幾顆出去 */
function nestTap() {
  const N = S.stash.length; if (!N) return; let k = N;
  const c = panel('castle', '扭蛋寄放處', `<p class="tx" style="text-align:center">寄放處有 ${N} 顆蛋</p><div class="row" style="align-items:center;gap:14px"><button type="button" class="bt mn" style="min-width:52px">－</button><b class="cnt" style="font:900 28px WYRound;min-width:40px;text-align:center">${k}</b><button type="button" class="bt pl" style="min-width:52px">＋</button></div><div class="row"><button type="button" class="bt go">帶出去</button><button type="button" class="bt no">先不要</button></div>`);
  const upd = () => { c.querySelector('.cnt').textContent = k };
  c.querySelector('.mn').onclick = () => { k = Math.max(1, k - 1); upd() }; c.querySelector('.pl').onclick = () => { k = Math.min(N, k + 1); upd() };
  c.querySelector('.no').onclick = () => closePanel();
  c.querySelector('.go').onclick = () => { const out = S.stash.splice(0, k); S.eggs.push(...out); save(); closePanel(true); try { window.wyCloseDome && window.wyCloseDome() } catch (e) { } if (folEgg) { EF.disposeObj(folEgg); folEgg = null } refreshEgg(); setTimeout(() => eggHint(true), 900) };
}

// 走路特效、跟班、動作
let fxPool = [], last = null, emo = null;
function tick(dt) {
  const a = ctx && ctx.actor && ctx.actor(); if (!a || !a.parent || !T) return;
  const eq = S.eq || {};
  const p = a.getWorldPosition(new T.Vector3());
  const moved = last ? p.distanceTo(last) : 0; last = last ? last.copy(p) : p.clone();
  try { eggTick(a, p, dt) } catch (e) { }
  /* 今日主打樣品慢慢轉；離太遠就不畫 */ _mv = _mv || new T.Vector3(); for (const M of machines) { if (!M.sample || !M.sign) continue; const far = M.g.getWorldPosition(_mv).distanceTo(p) > 40; M.sign.visible = M.sample.visible = !far; if (!far) M.sample.rotation.y += (dt || .016) * .8 }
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
const LINE_A = { wave: '哈囉，歡迎來我的島！', thumb: '有法度！', heart: '今天也很順利！', clap: '給自己拍拍手！', dance: 'Yes, we do!', bow: '謝謝您來玩！', spin: '轉一圈，好運到！', hop: '今天心情超好！' };
const LINE_B = {
  '林律師': { wave: '歡迎來到德威陽，有法度！', thumb: '這個讚，我收下了。', heart: '謝謝您，我們也很用心。', clap: '為您拍手，您做得很好。', dance: '開完庭，偶爾也要跳一下。', bow: '有法律問題，隨時找我們。', spin: '台灣、美國，兩邊都轉得過來。', hop: '今天的好心情，我們一起過。' },
  '夢奇奇飼養者': { wave: '歡迎來德威陽！', thumb: '您的讚，我已讀了！', heart: '收到！我也回一個～', clap: '一起拍手！', dance: 'Yes, we do! 這句是我錄的喔！', bow: '有問題 LINE @wylaw，我秒回！', spin: '轉完一圈，訊息又來了！', hop: '被您按讚，我開心一整天！' },
  '薪水掌門人': { wave: '嗨！兩點五十九分前都在喔！', thumb: '這個讚，我記上帳了。', heart: '愛心收到，一筆都不會少。', clap: '拍手鼓勵，數字剛剛好！', dance: '跳完舞，再去玩彈珠台！', bow: '謝謝光臨，歡迎常來。', spin: '轉一圈，帳目還是對的。', hop: '今天的帳都對，開心！' },
  '哈姆太郎': { wave: '嗨！這座島是我做的！', thumb: '這個讚，我要畫進下一篇漫畫。', heart: '愛心收到，我畫一顆更大的給您！', clap: '拍手！這一幕我記住了。', dance: '跳舞好難畫，但我跳得出來！', bow: '謝謝您來逛我做的島！', spin: '轉一圈，靈感就來了！', hop: '被您發現，我好開心！' } };
const GEST = ['wave', 'thumb', 'heart', 'clap', 'dance'];
function camNow() { try { return (ctx.camNow && ctx.camNow()) || ctx.camera } catch (e) { return null } }
function gest(c, id, side) { if (c && c.gesture && GEST.includes(id)) { window.__wyCamRef = camNow(); c.gesture(id, { side }); return true } return false }
const visW = o => { let x = o; while (x) { if (!x.visible) return false; x = x.parent } return true };
function nearStaff(p) { let best = null, bd = 4.2; for (const m of (window.__wyStaffModels || [])) { if (!m.root || !m.chibi || !LINE_B[m.def && m.def.name] || !visW(m.root)) continue; const q = m.root.getWorldPosition(new T.Vector3()); const d = q.distanceTo(p); if (d < bd) { bd = d; best = m } } return best }
function bubble(obj, txt, ms = 2200) {
  if (!txt) return; const d = document.createElement('div'); d.className = 'wyEmoBub'; d.textContent = txt;
  d.style.cssText = 'position:fixed;z-index:9500;transform:translate(-50%,-100%);padding:7px 14px;border-radius:16px;background:#FFF9EC;border:3px solid #E6C27A;box-shadow:0 3px 0 #C99A45;color:#4A3420;font:800 15px/1.4 WYRound,"Noto Sans TC",sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .3s';
  document.body.appendChild(d); const st = performance.now(); const v = new T.Vector3();
  const f = () => { const cam = camNow(); if (!cam || !obj.parent) { d.remove(); return } obj.getWorldPosition(v); const bb = obj.userData.__h || (obj.userData.__h = (() => { const b = new T.Box3().setFromObject(obj); return b.max.y - b.min.y || 2 })()); v.y += bb * .62 + .3; v.project(cam); d.style.left = (v.x * .5 + .5) * innerWidth + 'px'; d.style.top = (-v.y * .5 + .5) * innerHeight + 'px'; d.style.display = v.z < 1 ? 'block' : 'none'; const t = performance.now() - st; if (t > ms) d.style.opacity = 0; if (t < ms + 350) requestAnimationFrame(f); else d.remove() }; f();
}

/* v542 金色麥克風：按自己的角色 →「○○快訊」播一則生活法律小知識（15 則，12-03 14:06 定稿）；免責小字在卡片右下角 */
let micI = -1;
function micNews() {
  const L = EF.LAW_TIPS; micI = (micI + 1 + Math.floor(Math.random() * (L.length - 1))) % L.length; const [q, law] = L[micI].split('｜');
  const nm = (window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData().name : '島民');
  let d = document.getElementById('wyMicNews'); if (d) d.remove(); d = document.createElement('div'); d.id = 'wyMicNews';
  d.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 150px);transform:translateX(-50%);z-index:9600;width:min(340px,88vw);box-sizing:border-box;padding:12px 14px 18px;border-radius:16px;background:linear-gradient(#16265E,#0E1A44);border:3px solid #E8C46A;box-shadow:0 10px 24px rgba(0,0,0,.35);color:#fff;font-family:WYRound,"Noto Sans TC",sans-serif;pointer-events:none;transition:opacity .4s';
  const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  d.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="background:#D9263A;padding:3px 10px;border-radius:8px;font:900 17px WYRound">${esc(nm)}快訊</b><i style="font-style:normal;font:800 12px WYRound;color:#F2D488;border:1.5px solid #F2D488;border-radius:6px;padding:1px 6px">ON AIR</i></div><div style="font:800 16px/1.6 WYRound">${esc(q)}</div><div style="margin-top:6px;font:700 13px WYRound;color:#F2D488">${esc(law)}</div>${Math.random() < .3 ? '<div style="margin-top:6px;font:700 13px WYRound;color:#BFD0F0">德威陽電視台，為您報導</div>' : ''}<small style="position:absolute;right:10px;bottom:4px;font:500 9px WYRound;color:#C9A85A;opacity:.75">一般法律資訊，非個案法律意見；法規以最新公告為準。</small>`;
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
  if (fe.cat === 'prop') { const m = makeProp(fe.id); m.rotation.set(0, 0, 0); m.scale.multiplyScalar(2.6); g.add(m) }
  else if (fe.cat === 'outfit') { const sh = new T.Shape(); sh.moveTo(-.28, .3); sh.lineTo(-.12, .36); sh.quadraticCurveTo(0, .28, .12, .36); sh.lineTo(.28, .3); sh.lineTo(.42, .12); sh.lineTo(.3, .04); sh.lineTo(.24, .12); sh.lineTo(.24, -.36); sh.lineTo(-.24, -.36); sh.lineTo(-.24, .12); sh.lineTo(-.3, .04); sh.lineTo(-.42, .12); sh.closePath(); ext(sh, .08, cm); add(new T.TorusGeometry(.06, .012, 6, 16, Math.PI * 1.4), gold, 0, .46, 0) }
  else if (fe.cat === 'frame') { for (const [w, h, x, y] of [[.62, .07, 0, .3], [.62, .07, 0, -.3], [.07, .6, -.3, 0], [.07, .6, .3, 0]]) add(new T.BoxGeometry(w, h, .07), gold, x, y, 0); add(new T.BoxGeometry(.54, .54, .02), cm, 0, 0, -.01) }
  else if (fe.cat === 'emote' && fe.id === 'heart' || fe.id === 'fx-heart') ext(heart(.3), .12, mm('#F06A8A', { roughness: .4 }));
  else if (fe.cat === 'hair') { for (const [x, y, r] of [[0, .05, .22], [-.18, -.05, .16], [.18, -.05, .16], [0, .22, .14]]) add(new T.SphereGeometry(r, 18, 12), cm, x, y, 0); add(new T.TorusGeometry(.06, .02, 6, 14), gold, .16, .2, .12) }
  else if (fe.cat === 'cookie') { const t = add(new T.TorusGeometry(.2, .1, 10, 20, Math.PI), mm('#E9B35F', { roughness: .6 })); t.rotation.x = -.3 }
  else if (fe.cat === 'follower') { add(new T.SphereGeometry(.24, 20, 14), cm, 0, 0, 0); add(new T.SphereGeometry(.04, 8, 6), mm('#2A1E18'), -.08, .05, .21); add(new T.SphereGeometry(.04, 8, 6), mm('#2A1E18'), .08, .05, .21) }
  else ext(star(.32, .14), .1, fe.cat === 'effect' ? cm : gold);
  return mergeByMaterial(g); // 合併時已放掉原本的形狀；材質是共用的，不放
}
function featSign(M) {
  const fe = featured(M.mi); const key = fe.id + tp().key; if (M.sign && M.sign.userData.id === key) return;
  if (M.sign) EF.disposeObj(M.sign); if (M.sample) { M.sample.parent && M.sample.parent.remove(M.sample); M.sample.traverse(o => { if (o.geometry) o.geometry.dispose() }) }
  const W = 320, H = 176, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
  const bx = 14, by = 10, bw = 292, bh = 98;
  x.fillStyle = '#C99A45'; x.beginPath(); x.roundRect(bx, by + 5, bw, bh, 49); x.fill(); x.fillStyle = '#FFF9EC'; x.strokeStyle = '#E6C27A'; x.lineWidth = 6; x.beginPath(); x.roundRect(bx, by, bw, bh, 49); x.fill(); x.stroke();
  x.strokeStyle = '#3FB79A'; x.lineWidth = 2.5; x.beginPath(); x.roundRect(bx + 9, by + 9, bw - 18, bh - 18, 40); x.stroke();
  x.fillStyle = '#FFF6EA'; x.strokeStyle = '#E6C27A'; x.lineWidth = 1.5; for (let i = 0; i < 11; i++) for (const yy of [by, by + bh]) { x.beginPath(); x.arc(bx + 46 + i * 20, yy, 4.5, 0, 7); x.fill(); x.stroke() }
  /* 左扇貝、右海星 */ x.save(); x.translate(bx + 38, by + bh / 2 + 4); x.fillStyle = '#F7B79A'; x.beginPath(); x.moveTo(0, 14); for (let k = 0; k <= 8; k++) { const a = Math.PI + k / 8 * Math.PI; x.lineTo(Math.cos(a) * 20, 14 + Math.sin(a) * 26) } x.closePath(); x.fill(); x.strokeStyle = '#E08A6A'; x.lineWidth = 1.5; for (let k = 1; k < 8; k++) { const a = Math.PI + k / 8 * Math.PI; x.beginPath(); x.moveTo(0, 14); x.lineTo(Math.cos(a) * 18, 14 + Math.sin(a) * 24); x.stroke() } x.restore();
  x.save(); x.translate(bx + bw - 38, by + bh / 2); x.rotate(.3); x.fillStyle = '#FF8E5C'; x.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 7 : 18, a = -Math.PI / 2 + k * Math.PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r) } x.closePath(); x.fill(); x.restore();
  x.fillStyle = '#C8312A'; x.font = '900 40px WYRound,"Noto Sans TC",sans-serif'; x.fillText('今日主打', W / 2, by + bh / 2 + 2);
  /* 下方一行獎品名稱 */ let nm = fe.name, fs = 26; x.font = `900 ${fs}px WYRound,"Noto Sans TC",sans-serif`; while (x.measureText(nm).width > 250 && fs > 16) { fs--; x.font = `900 ${fs}px WYRound,"Noto Sans TC",sans-serif` }
  const tw = x.measureText(nm).width + 34; x.fillStyle = '#1A2B4C'; x.beginPath(); x.roundRect(W / 2 - tw / 2, 124, tw, 42, 21); x.fill(); x.strokeStyle = '#E6C27A'; x.lineWidth = 2.5; x.stroke(); x.fillStyle = '#FFE7B0'; x.fillText(nm, W / 2, 146);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); sp.scale.set(2.0, 1.1, 1); sp.position.set(2.05, 3.75, .1); /* v546 陳老闆：今日主打牌子放側邊上方、飄著，不碰任何東西 */ sp.userData.id = key; sp.userData.wyGacha = M.mi; M.g.add(sp); M.sign = sp;
  try { const sm = sampleModel(fe); sm.position.set(2.05, 4.85, .1); sm.traverse(o => { o.userData.wyGacha = M.mi; o.castShadow = false }); M.g.add(sm); M.sample = sm } catch (e) { console.error('sample', e) } try { window.wyBendObj && (window.wyBendObj(M.sign), M.sample && window.wyBendObj(M.sample)) } catch (e) { }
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
  const cookies = ck.map((i, n) => ['紙條 ' + (n + 1), String(ckText(i)).replace(/^林律師說：/, '').slice(0, 6), 1, 0, 'ck' + i, 'cookie', ckText(i)]);
  if (ck.length < COOKIES.length) cookies.push(['還沒打開的紙條', '？', 0, 0, 'ck-x', 'cookie', '']);
  return [
    { k: 'wear', n: '服裝', c: '#2EB8C8', act: '穿上它', items: pick(['outfit']).map(T) },
    { k: 'frame', n: '相框', c: '#D8A63C', act: '放上我的角色', items: pick(['frame']).map(T) },
    { k: 'cookie', n: '幸運餅乾', c: '#FF9A4A', act: '打開紙條', items: cookies },
    { k: 'hold', n: '手持與跟班', c: '#8A6AD8', act: '拿在手上', items: pick(['prop', 'follower']).map(T) },
    { k: 'move', n: '動作', c: '#3AAEE0', act: '做一次看看', items: pick(['emote']).map(T) },
    { k: 'look', n: '造型', c: '#F08AAE', act: '換上這個', items: pick(['hair', 'effect']).map(T) }];
}
function domeUse(id, cat) {
  if (cat === 'emote') { emote(id); return '已經做了一次，關上玻璃罩就看得到' }
  if (cat === 'frame') { if (!S.own || !S.own[id]) return '還沒收藏到喔'; import('./wy-frame-me.js?v=545').then(m => m.frameMe(id)); return '正在把您放進相框…' }
  if (!S.own || !S.own[id]) return '還沒收藏到喔';
  S.eq = S.eq || {}; S.eq[cat] = id; save(); applyEquip(true); return '換好了，關上玻璃罩就看得到';
}
export function initGacha(o) { // 很輕：先接上選單、開蛋、角色裝扮；3D 機器等落地後再蓋
  if (early) return; early = true; T = o.THREE; ctx = o; today();
  window.wyGachaOpen = k => k === 'wardrobe' ? openWardrobe() : k === 'collection' ? openCollection() : k === 'save' ? openCollection('save') : k === 'store' ? openStore() : null;
  window.wyGachaGift = ids => { let n = 0; for (const id of ids) if (BY[id] && !S.own[id]) { S.own[id] = 1; n++ } save(); return n };
  window.wyGachaEquip = id => { const it = BY[id]; if (!it) return; S.eq = S.eq || {}; S.eq[it.cat] = id; save(); applyEquip(true); attach() };
  window.wyGachaOwned = id => !!(S.own && S.own[id]); window.wyGachaCount = () => Object.keys(S.own || {}).length;
  window.wyFramePose = (id, pose) => import('./wy-frame-me.js?v=545').then(m => m.frameMe(id, { pose: pose || null }));
  window.wyStoredEggs = () => S.stash.length; window.wyEggNestTap = nestTap;
  window.wyDomeData = domeData; window.wyDomeUse = domeUse; window.wyDomeBase = () => Object.assign({}, window.__wyGachaBase || {}, { gender: (window.wyAvatarProfile || {}).gender, skinHex: (window.wyAvatarProfile || {}).skinHex, hair: (window.wyAvatarProfile || {}).hair }); window.wyGachaEnter = i => onEnter(typeof i === 'number' ? IDX[i] : i);
  const R0 = window.weiyangRefreshAvatar; if (R0 && !R0.__wyG) { const R1 = function (...a) { const r = R0.apply(this, a); try { attach() } catch (e) { } return r }; R1.__wyG = 1; window.weiyangRefreshAvatar = R1 }
  let lt = performance.now(); (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - lt) / 1000); lt = t; try { tick(dt) } catch (e) { } })(lt);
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
      try { o.addSolid && o.addSolid(px, pz, 1.7, 1.7) } catch (e) { }
      const M = { g, mi, cam: 'world', m: null, fk: null }; dressMachine(M, a, b); try { featSign(M) } catch (e) { } machines.push(M);
    } catch (e) { console.error('gacha place', e) }
  }
  try { instBuild() } catch (e) { console.error('gacha inst', e) }
  await new Promise(r => setTimeout(r, 120));
  // 城堡 2F 本店（珠寶向日葵）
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
  o.canvas.addEventListener('pointerup', e => {
    if (!d0 || Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) > 10 || performance.now() - d0[2] > 600) return; if (ov) return;
    const cam = o.camNow(); if (!cam) return; const r = o.canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v, cam);
    const list = []; for (const M of machines) if (M.g.visible && (M.cam === cam.userData.wyKind || (M.cam === 'world' && cam === o.camera) || (M.cam === 'office' && cam === o.officeCam))) list.push(M.g);
    const hit = ray.intersectObjects(list, true)[0]; if (!hit) return; const k = hit.object.userData.wyGacha; e.stopPropagation();
    const go = () => { if (k === 'store') openStore(); else { const M = machines.find(x => x.mi === k); if (M && M.cam === 'world') { camFront(M, 600); camWatchStart() } openMachine(k) } }; if (window.wyOneBusy && window.wyOneBusy('扭蛋', go)) return; go();
  });
  setTimeout(attach, 400);
  setInterval(() => { try { if (INST && INST.fk !== festKey() && !showing) instBuild(); for (const M of machines) if (typeof M.mi === 'number') featSign(M) } catch (e) { } }, 10 * 60 * 1000);
  return { openMachine, openStore, openWardrobe, openCollection, machines };
}

// v527 收藏櫃用：主服裝 15 套＋季節與節日服裝
export const cabinetItems = () => [...OUTFITS.map(x => Object.assign({ grp: 'main' }, x)), ...Object.values(SEASON_BRIDGE).flat().filter(x => x.cat === 'outfit').map(x => Object.assign({ grp: 'season' }, x)), ...FESTS.flatMap(f => f.items).filter(x => x.cat === 'outfit').map(x => Object.assign({ grp: 'fest' }, x))];
export const ownedSet = () => { try { return new Set(Object.keys(S.own || {}).filter(k => S.own[k])) } catch (e) { return new Set() } };
export const __test = { S: () => S, roll, storeRoll, COOKIES, ALL, festKey };
