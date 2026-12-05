const heroes = [
  {name:'Joan',image:'joan',type:'balanced',typeName:'BALANCED · SUPPORT',tier:'T0',score:'100',role:'ซัพพอร์ตบัฟดาเมจให้แม่ทัพชาย เหมาะเป็นรองแม่ทัพ',color:'#d8bd75',symbol:'✦'},
  {name:'Odysseus',image:'odysseus',type:'axe',typeName:'AXE THROWER · HUNTER',tier:'T0',score:'100',role:'แม่ทัพขว้างขวาน เจาะ DEF ศัตรูเมื่อใช้ทหารขว้างขวานล้วน',color:'#f18b56',symbol:'⚔'},
  {name:'Kalthas',image:'kalthas',type:'axe',typeName:'AXE THROWER · ATTACK',tier:'T0',score:'89',role:'ตัวทำดาเมจที่ลด DEF ศัตรู เหมาะกับศึกที่ยืดเยื้อ',color:'#a899ef',symbol:'◈'},
  {name:'Aska',image:'aska',type:'cavalry',typeName:'CAVALRY',tier:'T0',score:'88',role:'ฮีโร่ทหารม้า เหมาะกับการบุกสนามรบและ PvE',color:'#83c9e8',symbol:'♞'},
  {name:'Wukong',image:'wukong',type:'cavalry',typeName:'CAVALRY',tier:'T1',score:'87',role:'ตัวเลือกทหารม้าคะแนนสูง ใช้ได้ทั้ง Open field และ PvE',color:'#e6c76c',symbol:'✹'},
  {name:'Sylvan',image:'sylvan',type:'balanced',typeName:'BALANCED',tier:'T1',score:'85',role:'ฮีโร่ Balanced สำหรับจับคู่ตามแผนและฮีโร่ที่มี',color:'#90bd75',symbol:'❋'},
];
const grid=document.querySelector('#character-grid');let activeRole='all';
function renderCards(){
  const query=document.querySelector('#search').value.trim().toLowerCase();
  const filtered=heroes.filter(h=>(activeRole==='all'||h.type===activeRole)&&(h.name.toLowerCase().includes(query)||h.typeName.toLowerCase().includes(query)||h.role.toLowerCase().includes(query)));
  const tiers=[['T0','สูงสุด · TOP TIER'],['T1','แข็งแกร่ง · STRONG']];
  grid.innerHTML=tiers.map(([tier,label])=>{const group=filtered.filter(h=>h.tier===tier);if(!group.length)return '';return `<section class="tier-row" data-tier="${tier}"><div class="tier-nameplate"><b>${tier}</b><small>${label}</small></div><div class="tier-hero-list">${group.map(h=>`<article class="tier-hero" title="${h.name} · ${h.typeName}"><img src="https://fatewar-guide.com/img/heroes/${h.image}.webp" alt="${h.name}" loading="lazy" onerror="this.dataset.failed='true';this.removeAttribute('src');this.alt='${h.symbol}'"><span class="hero-tier-tag">${h.tier}</span><span class="hero-tile-score">${h.score}</span><span class="hero-tile-name">${h.name}</span></article>`).join('')}</div></section>`}).join('');
  document.querySelector('#empty-state').hidden=filtered.length>0;
}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');button.classList.add('active');activeRole=button.dataset.role;renderCards()}));document.querySelector('#search').addEventListener('input',renderCards);renderCards();

