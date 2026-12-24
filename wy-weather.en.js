// v507 Wei & Yang Legal Weather（遊戲內版本）：以事務所所在地台北的「目前實況」為準（Open-Meteo 免費服務，連不到就照月份季節）。
// 句子規則：先看日子（節日／連假）再看台北天氣，兩個都對上才出那一格；同一格多句依日期輪流，不隨機。
// 習俗：繼承、遺產類只放平日且措辭放軟；過年與喜慶節日不出；清明寫掃墓交通停車。農曆日期依官方行事曆，每年年底跟陳老闆確認隔年。
const LINE = 'LINE: @wylaw　|　Web: weiandyang.com';
const CITIES = [['Taipei', 25.05, 121.53], ['New Taipei', 25.01, 121.46], ['Keelung', 25.13, 121.74], ['Taoyuan', 24.99, 121.30], ['Hsinchu', 24.80, 120.97], ['Miaoli', 24.56, 120.82], ['Taichung', 24.15, 120.67], ['Changhua', 24.08, 120.54], ['Nantou', 23.91, 120.68], ['Yunlin', 23.71, 120.43], ['Chiayi', 23.48, 120.45], ['Tainan', 22.99, 120.21], ['Kaohsiung', 22.63, 120.30], ['Pingtung', 22.67, 120.49], ['Yilan', 24.75, 121.75], ['Hualien', 23.98, 121.60], ['Taitung', 22.76, 121.14], ['Penghu', 23.57, 119.58], ['Kinmen', 24.43, 118.32], ['Matsu', 26.16, 119.95], ['New York', 40.71, -74.01], ['Tokyo', 35.68, 139.69]];
const STAFF = { rain: ['wx-staff1.png', 'Professor Dream'], typhoon: ['wx-staff1.png', 'Professor Dream'], cold: ['wx-staff3.png', 'Captain Payday'], cloud: ['wx-staff3.png', 'Captain Payday'], sun: ['wx-staff2.png', 'Prince Hamlet'], hot: ['wx-staff2.png', 'Prince Hamlet'] };
// 平日（依天氣）：[今日法律提醒, 德威陽怎麼幫您, 繼承類?]
const DAY = {
  rain: [
    ['Wet roads are slippery. If there’s an accident, take photos, call the police and keep the evidence.', 'We reconstruct the accident, organize evidence and plan the insurance claim.'],
    ['Rainy days mean more deliveries and rides. Screenshot your chats in case of a dispute.', 'We organize your purchase records and assess refunds or claims.'],
    ['Leaky apartment? Don’t just tell the landlord. Photograph, film and notify in writing.', 'We review the repair terms in your lease and how to handle the leak.'],
    ['Water leaking from upstairs? Photograph the stains and damage, then contact building management.', 'We document the damage and plan negotiation and claims.'],
    ['Slipped in a store on a rainy day? Keep photos of the scene and your medical records.', 'We assess the premises owner’s liability and organize your medical records.'],
    ['Rainy season delaying construction? Confirm any extension with the owner in writing.', 'We review schedule and extension clauses and draft your written notice.'],
    ['Asked to work outdoors in the rain? Ask about safety arrangements first.', 'We assess workplace safety and both sides’ rights and duties.'],
    ['Car hit by falling objects? Take photos, then find out who manages the site.', 'We determine who is liable and how to claim.'],
    ['Rain gear nothing like the ad? Screenshot the product page.', 'We compare the ad with the product and assess your claim.'],
    ['Scooter collision in the rain? Don’t rush to settle on the spot.', 'We assess fault and draft settlement terms.'],
    ['Shipments delayed by days of rain? Check the delivery clause in your contract.', 'We review delivery and delay terms and plan negotiations.'],
    ['Rental going moldy in the rain? Your move-in photos matter now.', 'We organize evidence and assess deposit and repair responsibilities.']
  ],
  cold: [
    ['Cooler weather, year-end bonuses and leave are coming. Check your contract and company rules.', 'We review employment terms and assess bonus and leave disputes.'],
    ['Too cold to go out? Check the return policy before you order online.', 'We assess return disputes and organize your records.'],
    ['Using a heater in a rental with old wiring? Tell the landlord first.', 'We review repair duties in your lease and plan written notice.'],
    ['Cold snap: check on elderly relatives living alone, and talk about where key documents are.', 'We help inventory key documents and plan family arrangements.', 1],
    ['Scalded by hot soup at a restaurant? Keep your medical receipts.', 'We assess the venue’s liability and organize medical records.'],
    ['Year-end accounts: time to think about getting back that loan to a friend.', 'We review evidence of the debt and plan demand and recovery.'],
    ['Catching colds? Check sick leave rules and documentation.', 'We assess leave disputes against company rules and labor terms.'],
    ['Group-buy organizer took the money but didn’t deliver? Save the chats.', 'We organize the records and assess a claim.'],
    ['Ski trip abroad? Read the travel agency’s standard contract first.', 'We review travel terms and assess cancellation and refund disputes.'],
    ['Cozy family time is a good moment to talk about future plans.', 'We plan family assets and guardianship arrangements around your family’s needs.', 1]
  ],
  hot: [
    ['Strong sun! Working outdoors? Drink water, take breaks and stop if you feel unwell.', 'We review workplace safety and assess labor disputes.'],
    ['Rental AC broken in the heat? Check your lease for who pays.', 'We review repair clauses and how costs are shared.'],
    ['Summer water activities? Check insurance and liability terms before signing up.', 'We review sign-up terms and organizer and participant liability.'],
    ['Delivery riders in the heat: know what your platform contract covers.', 'We review platform contracts and your protections.'],
    ['Peak travel season: check refund terms before booking.', 'We assess travel and lodging refund disputes.'],
    ['Buying a used car? Confirm the condition report at handover.', 'We review the sale contract and assess warranty claims.'],
    ['Summer jobs: students have basic labor rights too.', 'We assess pay and hours disputes for part-time work.'],
    ['Hot and irritable? Take a breath before you post online.', 'We assess online speech risks and plan a response.'],
    ['Power outage delaying delivery? Check the force majeure clause.', 'We review force majeure terms and the scope of liability.'],
    ['Want to cancel your gym membership? Check transfer and refund rules.', 'We review membership terms and how to cancel and get refunds.']
  ],
  sun: [
    ['Great day for a trip! Check refund terms before booking.', 'We assess travel and consumer disputes and organize the facts.'],
    ['Nice day to view homes. Check title and condition before signing.', 'We review property contracts and transaction risks.'],
    ['Sunny moving day? Agree on the quote and damage cover first.', 'We review service terms and how to claim for damage.'],
    ['Good weather for deals. Put what you agreed in a contract.', 'We draft agreements covering rights, duties and payment terms.'],
    ['Opening a shop with a friend? Write down roles and profit sharing first.', 'We structure partnerships, profit sharing and exit terms.'],
    ['Sharing sunny photos? Don’t capture other people’s personal data.', 'We assess image and privacy risks and how to handle them.']
  ],
  cloud: [
    ['Gray day? A good time to sort the contracts in your drawer.', 'We review existing contracts for expiry and renewal points.'],
    ['Cool and cloudy: a good time to read through company policies.', 'We review company rules and labor management risks.'],
    ['Home on a cloudy day? Check your auto-renewal subscriptions.', 'We review standard terms and how to cancel and get refunds.'],
    ['Ordinary weather, but a certified demand letter isn’t ordinary. Read what they want.', 'We interpret demand letters and draft your response.'],
    ['Cloudy days suit bookkeeping. Don’t let client debts sit too long.', 'We review receivables and plan collection.'],
    ['Thinking of a brand name? Search first, then file a trademark.', 'We plan trademark strategy and brand risks.']
  ],
  typhoon: [
    ['Typhoon canceled your trip? Check refund rules for bookings.', 'We assess typhoon refund disputes and organize records.'],
    ['Typhoon day off declared but asked to work? Ask about the arrangements.', 'We assess typhoon attendance and pay disputes.'],
    ['Typhoon damage? Photograph it and organize your insurance documents.', 'We organize damage evidence and plan insurance claims.'],
    ['Sign blown onto your car? Photograph it, then find who manages it.', 'We assess liability for fallen signs and plan claims.'],
    ['Typhoon delaying shipping? Check delivery clauses.', 'We review delivery and risk terms in international sales and plan talks.'],
    ['Stay in during typhoons, and back up key documents.', 'We help inventory documents and data and plan safekeeping.']
  ]
};
// 節日與連假：每個節日依晴／雨／颱風／冷熱
const FEST = {
  cny: { sun: [['Lunar New Year travel crowds: check refund rules first.', 'We assess travel and lodging disputes.'], ['Back to work after New Year: review contracts expiring this year.', 'We review annual contracts and renewal points.']], rain: [['Driving home for New Year in the rain? Slow down, and photograph any accident.', 'We reconstruct accidents and plan claims.'], ['Shopping online for the holidays? Keep orders and receipts.', 'We organize records and assess returns.']], cold: [['Red envelopes handed out? Now check the new year’s contracts.', 'We review new contracts and flag points to negotiate.'], ['Holiday gift box group-buy never arrived? Save the chats.', 'We organize the evidence and assess a claim.']] },
  lantern: { sun: [['Lantern Festival crowds: watch your belongings.', 'We assess event and consumer disputes and plan claims.']], rain: [['Rainy Lantern Festival? Watch your step.', 'We reconstruct accidents and organize evidence.']], cold: [['Cooking for the Lantern Festival? Mind fire safety.', 'We assess liability for home accidents.']] },
  qingming: { sun: [['Parking for Tomb Sweeping? Watch the road markings.', 'We assess traffic penalties and plan appeals.'], ['Busy roads over Tomb Sweeping weekend. Keep your distance, and photograph any accident.', 'We reconstruct accidents and plan settlement and claims.']], rain: [['Rainy mountain roads at Tomb Sweeping. Drive slowly.', 'We assess fault and organize scene and medical records.'], ['Tomb Sweeping rain: bring an umbrella and stay safe.', 'We reconstruct accidents and plan next steps.']] },
  dragon: { sun: [['Dragon Boat holiday trip? Check refund terms first.', 'We assess travel disputes and organize records.'], ['Dragon boat or water fun? Check insurance and sign-up terms.', 'We review event terms and organizer and participant liability.']], rain: [['Rainy Dragon Boat holiday drive? Slow down, and photograph any accident.', 'We reconstruct accidents and plan claims.']], hot: [['Hot Dragon Boat Festival: drink water and pace yourself.', 'We review event safety duties and accident handling.']], typhoon: [['Typhoon over Dragon Boat holiday? Check refund rules.', 'We assess typhoon cancellation refunds.']] },
  midautumn: { sun: [['Mid-Autumn barbecue? Mind fire safety and the neighbors.', 'We assess neighbor disputes and plan how to resolve them.'], ['Mid-Autumn trip? Check refund terms first.', 'We assess travel disputes and organize records.']], rain: [['Rainy Mid-Autumn at home? Keep your mooncake orders.', 'We organize records and assess returns.']], typhoon: [['Typhoon postponed your barbecue? Check the venue deposit terms.', 'We review venue terms and deposit refunds.']], hot: [['Still hot at Mid-Autumn: drink water and mind the grill.', 'We assess home and event accident liability.']] },
  double10: { sun: [['National Day trip? Check parking fees and liability terms.', 'We assess parking lot liability and organize evidence.']], rain: [['Rainy National Day holiday? Drive carefully and photograph any accident.', 'We reconstruct accidents and plan claims.']], typhoon: [['Typhoon over National Day? Check refund rules.', 'We assess typhoon cancellation refunds.']], hot: [['Hot National Day holiday: stay hydrated.', 'We review event safety duties and accident handling.']] },
  mother: { sun: [['Booking for Mother’s Day? Check cancellation and deposit rules.', 'We review booking terms and refunds.']], rain: [['Rainy Mother’s Day? Keep gift orders and tracking records.', 'We organize records and assess delay and return options.']], hot: [['Taking Mom out in the heat? Keep plans easy.', 'We assess travel disputes and organize records.']] },
  father: { sun: [['Buying Father’s Day gifts online? Keep orders and receipts.', 'We organize records and assess consumer disputes.']], rain: [['Father’s Day gift late in the rain? Screenshot the tracking.', 'We assess late delivery disputes.']], typhoon: [['Typhoon moved your Father’s Day dinner? Check deposit rules.', 'We review booking terms and deposit refunds.']], hot: [['Hot Father’s Day: keep Dad hydrated and rested.', 'We assess travel disputes and organize records.']] },
  school: { sun: [['Renting before the semester? Confirm term, deposit and repairs first.', 'We review leases, deposits and repair terms.']], rain: [['Viewing rentals in the rain? Check for leaks.', 'We assess rental defect disputes and organize evidence.']], hot: [['Signing up for cram school? Read the refund rules.', 'We review cram school contracts and refunds.']], typhoon: [['Typhoon delayed your move? Check the mover’s deposit terms.', 'We review service terms and deposit refunds.']] },
  yearend: { sun: [['Year-end: review expiring contracts and receivables.', 'We review contracts and receivables and plan year-end tasks.']], cold: [['Year-end parties and bonuses are coming. Check your employment terms.', 'We review employment and bonus terms and assess disputes.']], rain: [['Rainy year-end? Sort this year’s important documents.', 'We help inventory documents and plan safekeeping.']], cloud: [['Cloudy year-end: plan next year’s company legal matters.', 'We plan annual legal matters and open items.']] },
  tax: { sun: [['Tax season: organize income and deduction receipts.', 'We review tax documents and filing risks.']], rain: [['Filing taxes online on a rainy day? Back up your data.', 'We organize filings and assess tax disputes.']], hot: [['Hot tax season: don’t leave it to the last day.', 'We track deadlines and prepare tax documents.']], cloud: [['Questions about a tax bill? Check the deadline first.', 'We interpret tax notices and plan remedies and timing.']] }
};
const FEST_NAME = { cny: 'Lunar New Year', lantern: 'Lantern Festival', qingming: 'Tomb Sweeping', dragon: 'Dragon Boat', midautumn: 'Mid-Autumn', double10: 'National Day', mother: 'Mother’s Day', father: 'Father’s Day', school: 'Back to school', yearend: 'Year-end', tax: 'Tax season' };
const FEST_DAYS = {
  2027: { cny: ['02-05', '02-11'], lantern: ['02-20', '02-20'], qingming: ['04-02', '04-05'], dragon: ['06-09', '06-11'], midautumn: ['09-15', '09-17'], double10: ['10-09', '10-11'] },
  2028: { cny: ['01-25', '01-31'], lantern: ['02-09', '02-09'], qingming: ['04-01', '04-04'], dragon: ['05-27', '05-29'], midautumn: ['10-03', '10-05'], double10: ['10-07', '10-10'] }
};
const NO_INH = ['cny', 'lantern', 'midautumn', 'mother', 'father', 'qingming', 'dragon', 'double10'];
function md(d) { return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
function fest(d) {
  const y = d.getFullYear(), m = md(d), T = FEST_DAYS[y] || {};
  for (const k in T) if (m >= T[k][0] && m <= T[k][1]) return k;
  if (d.getMonth() === 4 && d.getDay() === 0 && d.getDate() >= 8 && d.getDate() <= 14) return 'mother';
  if (m === '08-08') return 'father';
  if (m >= '08-20' && m <= '08-31' || m >= '02-10' && m <= '02-16' && !T.cny) return 'school';
  if (m >= '05-01' && m <= '05-31') return 'tax';
  if (m >= '12-20' && m <= '12-31') return 'yearend';
  return null;
}
function kindOf(code, temp, wind) {
  if (wind >= 50 && code >= 51) return 'typhoon';
  if (code >= 51) return 'rain';
  if (temp != null && temp >= 32) return 'hot';
  if (temp != null && temp <= 15) return 'cold';
  if (code <= 1) return 'sun';
  return 'cloud';
}
const DESC = c => c === 0 ? 'Sunny' : c <= 2 ? 'Partly cloudy' : c === 3 ? 'Cloudy' : c <= 48 ? 'Fog' : c <= 57 ? 'Drizzle' : c <= 67 ? 'Rain' : c <= 77 ? 'Snow' : c <= 82 ? 'Showers' : 'Thunderstorms';
const ICON = c => c >= 51 ? 'rain' : c === 3 || c >= 45 ? 'cloud' : c >= 1 ? 'part' : 'sun';
function fallback(now) { const m = now.getMonth() + 1; const k = m >= 6 && m <= 9 ? [33, 2] : m === 5 || m === 10 ? [27, 2] : m >= 11 || m <= 2 ? [15, 61] : [22, 3]; return { t: k[0], code: k[1], hi: k[0] + 3, lo: k[0] - 4, wind: 10, est: true } }
let data = null, loading = null;
function fetchAll() {
  if (loading) return loading;
  const lat = CITIES.map(c => c[1]).join(','), lon = CITIES.map(c => c[2]).join(',');
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`;
  loading = fetch(url).then(r => r.json()).then(j => { const arr = Array.isArray(j) ? j : [j]; data = {}; arr.forEach((x, i) => { const c = CITIES[i]; if (!c || !x.current) return; data[c[0]] = { t: Math.round(x.current.temperature_2m), code: x.current.weather_code, wind: x.current.wind_speed_10m, hi: Math.round(x.daily.temperature_2m_max[0]), lo: Math.round(x.daily.temperature_2m_min[0]) } }); return data })
    .catch(() => { data = null; return null });
  return loading;
}
function wx(name) { return (data && data[name]) || fallback(new Date()) }
function pickLine(now) {
  const T = wx('Taipei'), k = kindOf(T.code, T.t, T.wind), f = fest(now);
  const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
  if (f && FEST[f]) { const F = FEST[f]; const cell = F[k] || F[k === 'typhoon' ? 'rain' : k === 'hot' || k === 'cold' ? 'sun' : 'sun'] || Object.values(F)[0]; return { k, f, line: cell[doy % cell.length] } }
  let cell = DAY[k];
  return { k, f: null, line: cell[doy % cell.length] };
}
function iconSVG(kind, s = 64) {
  const sun = `<circle cx="32" cy="30" r="13" fill="#FFC940"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<line x1="${32 + Math.cos(a) * 18}" y1="${30 + Math.sin(a) * 18}" x2="${32 + Math.cos(a) * 24}" y2="${30 + Math.sin(a) * 24}" stroke="#FFB320" stroke-width="4" stroke-linecap="round"/>` }).join('');
  const cloud = (x, y, c) => `<g fill="${c}"><circle cx="${x - 10}" cy="${y}" r="9"/><circle cx="${x + 1}" cy="${y - 6}" r="12"/><circle cx="${x + 12}" cy="${y}" r="9"/><rect x="${x - 19}" y="${y}" width="40" height="9" rx="4.5"/></g>`;
  const inner = kind === 'sun' ? sun : kind === 'part' ? `<g transform="translate(-8 -4) scale(.85)">${sun}</g>` + cloud(38, 40, '#fff') : kind === 'cloud' ? cloud(30, 30, '#C9D4E2') + cloud(38, 40, '#EEF3F8') : cloud(32, 24, '#AFC0D6') + [[20, 42], [32, 46], [44, 42]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 8}" stroke="#3F80DA" stroke-width="4" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="0 0 64 64" width="${s}" height="${s}">${inner}</svg>`;
}
const css = `
#wyWX{position:fixed;inset:0;z-index:135;display:none;align-items:center;justify-content:center;padding:10px;background:#0e1a3aa0;font-family:WYRound,system-ui,'Noto Sans TC',sans-serif}
#wyWX .c{width:min(95vw,430px);max-height:94dvh;overflow:auto;background:#fff;border:2px solid #d3aa67;border-radius:18px;box-shadow:0 18px 55px #0008}
#wyWX .br{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid #ecd3a8;position:sticky;top:0;background:#fff;z-index:2}
#wyWX .br img{width:34px;height:34px;object-fit:contain;border:2px solid #d3aa67;border-radius:9px}
#wyWX .br div{flex:1}#wyWX .br b{display:block;font-size:15px;color:#1f3b2f}#wyWX .br small{font-size:10.5px;color:#a07d45}
#wyWX .x{border:0;background:#e9f3ee;color:#1f5a43;font-size:20px;width:36px;height:36px;border-radius:10px;font-weight:700}
#wyWX .bd{padding:10px 12px 12px}
#wyWX h3{margin:0 0 8px;font:900 21px WYRound,'Noto Serif TC',serif;color:#1F2E5C;text-align:center}
#wyWX .rtabs{display:flex;gap:5px;margin:0 0 7px}.rtab{flex:1;border:2px solid #E6C27A;background:#FFF8EA;border-radius:11px;padding:5px 0;font:800 13px WYRound,system-ui;color:#1F2E5C;white-space:nowrap}.rtab.on{background:#1F2E5C;color:#F6DC9A;border-color:#1F2E5C}.chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 2px 8px}
#wyWX .chip{flex:0 0 auto;border:2px solid #E6C27A;background:#FFF8EA;border-radius:13px;padding:5px 8px;display:flex;align-items:center;gap:3px;font:800 13px WYRound,system-ui;color:#1F2E5C}
#wyWX .chip.on{background:#1F2E5C;color:#F6DC9A}
#wyWX .studio{border-radius:16px;overflow:hidden;border:3px solid #E6C27A;background:linear-gradient(#24376B,#1A2852)}
#wyWX .bar{display:flex;align-items:center;justify-content:space-between;padding:7px 12px;background:#E6C27A;font:900 17px WYRound,'Noto Serif TC',serif;color:#1F2E5C}
#wyWX .bar small{font:800 12px WYRound,system-ui;color:#5a4314}
#wyWX .stage{display:flex;align-items:flex-end;gap:6px;padding:8px 8px 0}
#wyWX .anchor{width:104px;flex:none;display:block}
#wyWX .screen{flex:1;margin-bottom:10px;background:#FFF8EA;border:3px solid #E6C27A;border-radius:14px;padding:8px;display:flex;align-items:center;gap:6px}
#wyWX .big{font:900 32px WYRound,Georgia,serif;color:#1F2E5C;line-height:1}
#wyWX .cond{font:900 16px WYRound,system-ui;color:#1F2E5C;margin-top:3px}
#wyWX .hl{font:800 12px WYRound,system-ui;color:#46507A;margin-top:2px}
#wyWX .tip{margin:0 8px 10px;background:#fff;border-radius:13px;padding:9px 11px;font:800 15.5px/1.5 WYRound,system-ui;color:#1F2E5C;border:3px solid #E6C27A}
#wyWX .tip b{display:block;color:#A8476F;font-size:12.5px}
#wyWX .wy{margin-top:10px;background:#FDE3C8;border:1px solid #E9B98A;border-left:5px solid #C6A25D;border-radius:10px;padding:9px 10px;color:#5A3216;font-weight:600;font-size:13px;line-height:1.5}
#wyWX .wy>b{display:block;font-size:16px;font-weight:800;margin-bottom:3px;color:#8A3D10}
#wyWX .wy:after{content:"${LINE}";display:block;margin-top:5px;padding-top:4px;border-top:1px dashed currentColor;font-size:13px;font-weight:700;color:#8A3D10}
#wyWX .note{font-size:11px;color:#7a7f8c;text-align:center;margin-top:6px}
#wyWXr{position:fixed;left:10px;top:calc(76px + env(safe-area-inset-top,0px));z-index:96;transform:translateX(-120%);transition:transform .45s cubic-bezier(.2,.9,.3,1.15);display:flex;align-items:center;gap:8px;background:#1F2E5C;border:3px solid #E6C27A;border-radius:18px;padding:6px 12px 6px 6px;max-width:300px;font-family:WYRound,system-ui,'Noto Sans TC',sans-serif}
#wyWXr.on{transform:none}#wyWXr img{width:44px;height:44px;border-radius:50%;background:#FFF8EA;object-fit:cover;object-position:top}
#wyWXr b{display:block;color:#F6DC9A;font:900 14px WYRound,'Noto Serif TC',serif}#wyWXr span{color:#fff;font:800 13px WYRound,system-ui}
#wyWxLine{margin-top:3px;font:800 12px WYRound,system-ui;color:#1F5A43;cursor:pointer}
`;
let box, city = 'Taipei', rib;
try { city = localStorage.getItem('wy-wx-city') || 'Taipei' } catch (e) { }
/* v510 陳老闆定案乙：同一張卡片上先點區域、再點城市（兩下到任何城市），不另開視窗；記住上次城市 */
const REG = [['North', ['Taipei', 'New Taipei', 'Keelung', 'Taoyuan', 'Hsinchu']], ['Central', ['Miaoli', 'Taichung', 'Changhua', 'Nantou', 'Yunlin']], ['South', ['Chiayi', 'Tainan', 'Kaohsiung', 'Pingtung']], ['East & Islands', ['Yilan', 'Hualien', 'Taitung', 'Penghu', 'Kinmen', 'Matsu']], ['Overseas', ['New York', 'Tokyo']]];
let reg = (REG.find(x => x[1].includes(city)) || REG[0])[0];
function ensure() {
  if (box) return; const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  box = document.createElement('div'); box.id = 'wyWX'; document.body.append(box);
  box.addEventListener('click', e => { const b = e.target.closest('[data-c],[data-r],button'); if (!b) return; if (b.dataset.a === 'close') { box.style.display = 'none'; return } if (b.dataset.r) { reg = b.dataset.r; render(); return } if (b.dataset.c) { city = b.dataset.c; try { localStorage.setItem('wy-wx-city', city) } catch (e) { } render(); } });
}
function render() {
  const now = new Date(), P = pickLine(now), W = wx(city), st = STAFF[P.k] || STAFF.sun;
  const ttl = P.f ? FEST_NAME[P.f] + ' | ' : '';
  box.innerHTML = `<div class="c"><div class="br"><img alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei & Yang International Law Firm</b><small>YES, WE DO!</small></div><button class="x" data-a="close" aria-label="Close">×</button></div>
  <div class="bd"><h3>Wei & Yang Legal Weather</h3>
  <div class="rtabs">${REG.map(([r]) => `<button class="rtab${r === reg ? ' on' : ''}" data-r="${r}">${r}</button>`).join('')}</div>
  <div class="chips">${(REG.find(x => x[0] === reg) || REG[0])[1].map(n => { const w = wx(n); return `<button class="chip${n === city ? ' on' : ''}" data-c="${n}">${iconSVG(ICON(w.code), 22)}${n} ${w.t}°</button>` }).join('')}</div>
  <div class="studio"><div class="bar">${city}<small>${now.getMonth() + 1}/${now.getDate()} ${ttl}${W.est ? 'Seasonal estimate' : 'Live'}</small></div>
   <div class="stage"><img class="anchor" src="./${st[0]}" alt="${st[1]}"><div class="screen">${iconSVG(ICON(W.code), 64)}<div><div class="big">${W.t}°C</div><div class="cond">${DESC(W.code)}</div><div class="hl">High ${W.hi}° / Low ${W.lo}°</div></div></div></div>
   <div class="tip"><b>${st[1]} | Today’s legal tip</b>${P.line[0]}</div></div>
  <div class="wy"><b>How Wei & Yang Can Help</b>${P.line[1]}</div>
  <p class="note">Tips update daily with Taipei’s weather and calendar (where our office is). Based on Taiwan law.</p></div></div>`;
  box.style.display = 'flex';
}
export function openWeather() { ensure(); render(); fetchAll().then(() => { if (box.style.display === 'flex') render() }) }
export function setupWeather(O) {
  ensure();
  // v508：原本把天氣放在 #hud 裡，但新版左上名牌是 game-ui 的 .guBadge，#hud 被藏起來所以看不到；改成名牌正下方一顆可點的天氣小膠囊
  const st = document.createElement('button'); st.id = 'wyWxChip'; st.type = 'button'; st.textContent = 'Legal Weather loading…';
  st.style.cssText = 'position:fixed;z-index:61;left:14px;top:calc(env(safe-area-inset-top,0px) + 84px);display:none;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:2px solid #E0B64E;background:#FFFDF3F2;color:#1A2B4C;font:800 13px WYRound,"Huninn","PingFang TC","Noto Sans TC",system-ui;box-shadow:0 3px 10px #0003;cursor:pointer';
  document.body.append(st); st.addEventListener('click', () => openWeather());
  const place = () => { const b = document.querySelector('.guBadge'); if (b) { const r = b.getBoundingClientRect(); if (r.height) st.style.top = (r.bottom + 6) + 'px' } };
  (function vis() { let ok = true; try { ok = !O.ready || O.ready() } catch (e) { } const b = document.querySelector('.guBadge'); const bv = !b || getComputedStyle(b).opacity !== '0'; st.style.display = ok && bv ? 'flex' : 'none'; if (ok) place(); setTimeout(vis, 600) })();
  const line = () => { const W = wx('Taipei'); st.textContent = 'Taipei ' + DESC(W.code) + ' ' + W.t + '°C | Legal Weather' };
  fetchAll().then(line); line();
  rib = document.createElement('div'); rib.id = 'wyWXr'; document.body.append(rib); rib.addEventListener('click', () => { rib.classList.remove('on'); openWeather() });
  // 每天第一次進城堡廣場：左上角滑出小橫幅 3 秒
  const key = 'wy-wx-day', today = new Date().toDateString();
  let shown = false; try { shown = localStorage.getItem(key) === today } catch (e) { }
  if (!shown) { const tryShow = () => { if (O.ready && !O.ready()) { setTimeout(tryShow, 1500); return } fetchAll().then(() => { const W = wx('Taipei'), P = pickLine(new Date()), s = STAFF[P.k] || STAFF.sun; rib.innerHTML = `<img src="./${s[0]}" alt=""><div><b>Wei & Yang Legal Weather</b><span>Taipei ${DESC(W.code)} ${W.t}°C | Tap for today’s tip</span></div>`; rib.classList.add('on'); try { localStorage.setItem(key, today) } catch (e) { } setTimeout(() => rib.classList.remove('on'), 4000) }) }; setTimeout(tryShow, 2500) }
  return { openWeather };
}
export const _test = { pickLine, fest, kindOf, DAY, FEST };
