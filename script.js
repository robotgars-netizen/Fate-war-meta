const heroes = [
  {name:'Joan',image:'joan',title:'The Blessed Maiden',type:'balanced',typeName:'BALANCED · SUPPORT',tier:'T0',score:100,rarity:'S',role:'ซัพพอร์ตที่เพิ่มพลัง Burst ให้แม่ทัพชายได้สูงสุด 35% เหมาะเป็นรองแม่ทัพ',bestUse:'จับคู่เป็นรองแม่ทัพให้ Odysseus หรือแม่ทัพชายสาย Burst เมื่อมีดาวเพียงพอ',strength:'บัฟ Burst และ ATK ให้กองทัพ ใช้ร่วมกับกองทหารได้ทุกประเภท',weakness:'บัฟหลักมีผลกับแม่ทัพชาย และต้องใช้ดาวปลดล็อกสกิลสำคัญ',pairing:'Odysseus + Joan',pairReason:'คู่คะแนนสูงสุดในโมเดล Open field / PvP',skills:['Saint’s Resolve','Leader’s Presence','Banner of Justice','Fearless Charge'],modes:{'Open field':5,'Rally':4,'Garrison':3.5,'PvE':4.5},color:'#d8bd75',symbol:'✦',guide:'https://fatewar-guide.com/heroes/joan/'},
  {name:'Odysseus',image:'odysseus',title:'The Voyager',type:'axe',typeName:'AXE THROWER · HUNTER',tier:'T0',score:100,rarity:'S',role:'แม่ทัพขว้างขวานที่ทำให้กอง Axe Thrower ล้วนเมิน DEF ศัตรูได้สูงสุด 50%',bestUse:'นำทัพ Axe Thrower ล้วนเพื่อใช้ Armor Piercer ให้เต็มประสิทธิภาพ',strength:'ดาเมจเป้าหมายเดี่ยวสูงมาก และเจาะเกราะศัตรูได้หนัก',weakness:'ทุกครั้งที่ใช้ Burst จะเสีย HP ตัวเอง 5% และสกิลเจาะ DEF ใช้ได้เมื่อเป็นแม่ทัพพร้อมกอง Axe ล้วน',pairing:'Odysseus + Joan',pairReason:'คู่คะแนนสูงสุด Open field / PvP; ใช้ Kalthas เป็นรองแม่ทัพใน Blackforged / PvE',skills:['Armor Piercer','Searing Flame Arrow','Scorching Resolve','Bloodflame Recovery'],modes:{'Open field':5,'Rally':4.5,'Garrison':3,'PvE':5},color:'#f18b56',symbol:'⚔',guide:'https://fatewar-guide.com/heroes/odysseus/'},
  {name:'Kalthas',image:'kalthas',title:'Scalesplitter',type:'axe',typeName:'AXE THROWER · ATTACK',tier:'T0',score:89,rarity:'S',role:'ตัวทำดาเมจที่สะสม Vulnerability เพื่อลด DEF ศัตรูได้สูงสุด 48%',bestUse:'จับคู่กับ Odysseus ใน Blackforged / PvE หรือใช้กับกอง Axe Thrower ในศึกยืดเยื้อ',strength:'ลด DEF ได้แรงและฟื้นฟูทหารตามดาเมจที่ทำได้',weakness:'ช่วง 5 วินาทีแรกโจมตีปกติเบาลง จึงไม่เด่นในไฟต์สั้น',pairing:'Odysseus + Kalthas',pairReason:'ลด DEF ซ้อนกับ Armor Piercer เหมาะกับ Blackforged / PvE',skills:['Breaker’s Mark','Scalesplitting Strike','Shadow Scale Ward','Blackscale Revival'],modes:{'Open field':5,'Rally':4,'Garrison':3,'PvE':4.5},color:'#a899ef',symbol:'◈',guide:'https://fatewar-guide.com/heroes/kalthas/'},
  {name:'Aska',image:'aska',title:'Blade of Judgment',type:'cavalry',typeName:'CAVALRY · VERSATILE',tier:'T0',score:88,rarity:'S',role:'ฮีโร่ Cavalry ที่เพิ่ม ATK ให้ทหารม้าได้สูงสุด 35% พร้อม Guard กันการโจมตีหนัก',bestUse:'รองแม่ทัพให้ Wukong เพื่อจัดทัพ Cavalry สำหรับ Open field และ PvP',strength:'เพิ่ม ATK Cavalry สูง พร้อม Guard และฮีลจากบัฟที่หมดอายุ',weakness:'บัฟหลักมีผลกับ Cavalry เท่านั้น',pairing:'Wukong + Aska',pairReason:'คู่ Cavalry เด่น เพิ่ม ATK, HP, Guard และความทนทาน',skills:['Graceful Blade Dance','Tempestuous Charge','Strength Through Valor','Calm Under Pressure'],modes:{'Open field':5,'Rally':3.5,'Garrison':2.5,'PvE':4.5},color:'#83c9e8',symbol:'♞',guide:'https://fatewar-guide.com/heroes/aska/'},
  {name:'Wukong',image:'wukong',title:'Monkey King',type:'cavalry',typeName:'CAVALRY · VERSATILE',tier:'T1',score:87,rarity:'S',role:'แม่ทัพ Cavalry ที่เรียกร่างโคลน เพิ่ม HP ทหารม้า และมีโอกาสต้านดีบัฟ',bestUse:'นำทัพ Cavalry คู่กับ Aska สำหรับ Open field; ร่างโคลนไม่ร่วมรบใน Rally / Garrison',strength:'ทั้งอึดและแรง เพิ่ม HP Cavalry สูงสุด 35% และมีโอกาสต้านดีบัฟ',weakness:'ร่างโคลนไม่เข้าร่วม Rally หรือ Garrison และใช้ได้กับ Cavalry',pairing:'Wukong + Aska',pairReason:'คู่ Cavalry เด่นสำหรับ Open field / PvP',skills:['Cloud Somersault','Golden Cudgel','Fiery Eyes','Monkey Minions'],modes:{'Open field':5,'Rally':3.5,'Garrison':3,'PvE':5},color:'#e6c76c',symbol:'✹',guide:'https://fatewar-guide.com/heroes/wukong/'},
  {name:'Sylvan',image:'sylvan',title:'Forest Guardian',type:'balanced',typeName:'BALANCED · VERSATILE',tier:'T1',score:85,rarity:'S',role:'ฮีโร่ Balanced ที่เรียกหมาป่าช่วยโจมตีและลดเกราะศัตรู',bestUse:'ใช้ใน Open field หลังปลดดาวเพื่อให้หมาป่าและสกิลสนับสนุนทำงานได้เต็มที่',strength:'หมาป่าช่วยลด DEF และสร้างความเสียหายต่อเนื่อง',weakness:'ต้องใช้ดาวก่อนจะคุ้มค่า และอัญเชิญไม่เข้าร่วม Rally / Garrison',pairing:'Wukong + Sylvan',pairReason:'รองแม่ทัพในโมเดลจัดคู่; เหมาะกับ Open field เมื่ออัปดาวแล้ว',skills:['Primal Awakening','Fang Rend','Nature’s Pact','Life Resonance'],modes:{'Open field':3,'Rally':1.5,'Garrison':1.5,'PvE':3},color:'#90bd75',symbol:'❋',guide:'https://fatewar-guide.com/heroes/sylvan/'},
];

const grid=document.querySelector('#character-grid');
const search=document.querySelector('#search');
const dialog=document.querySelector('#hero-dialog');
const detail=document.querySelector('#hero-detail');
let activeRole='all';

function renderCards(){
  const query=search.value.trim().toLowerCase();
  const filtered=heroes.filter(h=>(activeRole==='all'||h.type===activeRole)&&(h.name.toLowerCase().includes(query)||h.typeName.toLowerCase().includes(query)||h.role.toLowerCase().includes(query)));
  const tiers=[['T0','สูงสุด · TOP TIER'],['T1','แข็งแกร่ง · STRONG']];
  grid.innerHTML=tiers.map(([tier,label])=>{
    const group=filtered.filter(h=>h.tier===tier);
    if(!group.length)return '';
    return `<section class="tier-row" data-tier="${tier}"><div class="tier-nameplate"><b>${tier}</b><small>${label}</small></div><div class="tier-hero-list">${group.map(h=>`<button type="button" class="tier-hero" data-hero="${h.name}" aria-label="เปิดรายละเอียด ${h.name}" title="${h.name} · ${h.typeName}"><img src="https://fatewar-guide.com/img/heroes/${h.image}.webp" alt="${h.name}" loading="lazy" onerror="this.dataset.failed='true';this.removeAttribute('src');this.alt='${h.symbol}'"><span class="hero-tier-tag">${h.tier}</span><span class="hero-tile-score">${h.score}</span><span class="hero-tile-name">${h.name}</span></button>`).join('')}</div></section>`;
  }).join('');
  document.querySelector('#empty-state').hidden=filtered.length>0;
}

function showHero(name){
  const h=heroes.find(hero=>hero.name===name);
  if(!h)return;
  const modeRows=Object.entries(h.modes).map(([mode,score])=>`<div class="detail-mode"><span>${mode}</span><div><i style="width:${score*20}%"></i></div><b>${score}/5</b></div>`).join('');
  detail.innerHTML=`<div class="detail-layout"><div class="detail-portrait"><img src="https://fatewar-guide.com/img/heroes/${h.image}.webp" alt="${h.name}"><span class="detail-tier">${h.tier} · META SCORE ${h.score}</span></div><div class="detail-content"><div class="detail-kicker">FATE WAR HERO PROFILE · ${h.rarity} RARITY</div><h2 id="detail-name">${h.name}</h2><div class="detail-title">${h.title} <span>·</span> ${h.typeName}</div><p class="detail-summary">${h.role}</p><div class="detail-badges"><span>RARITY <b>${h.rarity}</b></span><span>META TIER <b>${h.tier}</b></span><span>VERSION <b>1.2.80</b></span></div><section class="detail-block"><h3>บทบาทและวิธีใช้</h3><p>${h.bestUse}</p></section><div class="detail-two-col"><section class="detail-block"><h3>จุดเด่น</h3><p class="detail-positive">${h.strength}</p></section><section class="detail-block"><h3>ข้อควรระวัง</h3><p>${h.weakness}</p></section></div><section class="detail-block"><h3>คู่ฮีโร่แนะนำ</h3><b class="detail-pair">${h.pairing}</b><p>${h.pairReason}</p></section><section class="detail-block"><h3>ลำดับอัปสกิล</h3><ol class="skill-order">${h.skills.map(skill=>`<li>${skill}</li>`).join('')}</ol></section><section class="detail-block"><h3>คะแนนแยกตามโหมด <small>(ระดับ 0–5)</small></h3><div class="detail-modes">${modeRows}</div></section><a class="detail-source" href="${h.guide}" target="_blank" rel="noreferrer">อ่านข้อมูลและหมายเหตุจาก Fate War Guide ↗</a></div></div>`;
  dialog.showModal();
}

grid.addEventListener('click',event=>{const tile=event.target.closest('.tier-hero');if(tile)showHero(tile.dataset.hero)});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');button.classList.add('active');activeRole=button.dataset.role;renderCards()}));
search.addEventListener('input',renderCards);
renderCards();

