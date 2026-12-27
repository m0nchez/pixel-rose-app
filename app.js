const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();tg?.setHeaderColor?.('#09070b');tg?.setBackgroundColor?.('#09070b');
const ids=['love','proposal','happy','sorry','anyway'];let moving=true;
function show(id,n){ids.forEach(x=>document.getElementById(x).classList.toggle('active',x===id));document.getElementById('counter').textContent=n}
function closeLater(){setTimeout(()=>{if(tg?.close)tg.close()},2600)}
document.getElementById('loveYes').onclick=()=>show('proposal','02 / 03');
document.getElementById('loveNo').onclick=()=>{show('anyway','03 / 03');closeLater()};
document.getElementById('proposalYes').onclick=()=>show('happy','03 / 03');
document.getElementById('proposalNo').onclick=()=>{show('sorry','03 / 03');moving=false;closeLater()};
const c=document.getElementById('particles'),ctx=c.getContext('2d');let w,h,snow=[],flowers=[];
function resize(){let d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0);
snow=Array.from({length:Math.max(35,w/8|0)},()=>({x:Math.random()*w,y:Math.random()*h,s:1+Math.random()*2,v:.35+Math.random()*.9,dx:(Math.random()-.5)*.35}));
flowers=Array.from({length:Math.max(5,w/75|0)},()=>({x:Math.random()*w,y:Math.random()*h,s:5+Math.random()*4,v:.22+Math.random()*.35,dx:(Math.random()-.5)*.25,r:Math.random()*6}))}
function frame(){ctx.clearRect(0,0,w,h);snow.forEach(p=>{ctx.fillStyle='#fff5fccc';ctx.fillRect(p.x,p.y,p.s,p.s);if(moving){p.y+=p.v;p.x+=p.dx}if(p.y>h){p.y=-4;p.x=Math.random()*w}});
flowers.forEach(p=>{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle='#f18abc';ctx.fillRect(-p.s,-p.s/2,p.s,p.s);ctx.fillRect(0,-p.s,p.s,p.s);ctx.fillRect(-p.s/2,0,p.s,p.s);ctx.fillStyle='#ffd8eb';ctx.fillRect(-1,-2,3,3);ctx.restore();if(moving){p.y+=p.v;p.x+=p.dx;p.r+=.002}if(p.y>h+12){p.y=-12;p.x=Math.random()*w}});requestAnimationFrame(frame)}
addEventListener('resize',resize);resize();frame();\n