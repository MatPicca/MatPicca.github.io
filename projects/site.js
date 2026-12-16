{
const bars=b=>{const d=JSON.parse(b.dataset.bars),m=+b.dataset.max||Math.max(...d.map(x=>x[1]));
b.innerHTML=d.map(([l,v,t,h])=>`<div class="r${h?' h':''}"><div><span>${l}</span><span>${t}</span></div><i style="width:${v/m*100}%"></i></div>`).join('')};
document.querySelectorAll('[data-bars]').forEach(bars);window.drawBars=bars;
document.querySelectorAll('.cmp').forEach(c=>c.querySelector('input').oninput=e=>c.style.setProperty('--x',e.target.value+'%'));
window.pick=(sel,fn)=>{const bs=[...document.querySelectorAll(sel+' button')];bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v)})};
}
