(()=>{function ip(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t=t+Math.imul(t^t>>>7,t|61)^t,((t^t>>>14)>>>0)/4294967296}}var Xa=[[1,0],[-1,0],[0,1],[0,-1]],Ii=[{name:"\uBAA8\uB798 \uAD00\uBB38",kind:"\uC678\uAE38",cols:6,rows:10,len:[18,24],rocks:1},{name:"\uBD89\uC740 \uD611\uACE1",kind:"\uAC08\uB9BC\uAE38",cols:6,rows:10,len:[15,21],fork:!0,rocks:1},{name:"\uC774\uB07C \uBD84\uC9C0",kind:"\uC785\uAD6C \uB458",cols:7,rows:11,len:[18,25],twin:!0,rocks:3},{name:"\uD669\uD63C \uB2A5\uC120",kind:"\uAE34 \uAD7D\uC787\uAE38",cols:7,rows:11,len:[27,34],rocks:4},{name:"\uB3C5\uC548\uAC1C \uB2AA",kind:"\uC785\uAD6C \uB458",cols:8,rows:12,len:[24,32],twin:!0,rocks:5},{name:"\uAD70\uB77D \uC2EC\uC7A5\uBD80",kind:"\uC785\uAD6C \uB458\uACFC \uAC08\uB9BC\uAE38",cols:8,rows:12,len:[22,30],twin:!0,fork:!0,rocks:4}];function sp(n,e,t,[i,s]){for(let r=0;r<4e3;r++){let a=1+Math.floor(n()*(e-2)),o=1+Math.floor(n()*(e-2)),l=[[a,0],[a,1]],c=new Set([a,a+e]);for(;l.length<=s;){let[h,d]=l[l.length-1];if(d===t-2&&h===o&&l.length+1>=i)return l.push([o,t-1]),l;let u=[];for(let[y,m]of Xa){let p=h+y,_=d+m;p<0||p>=e||_<1||_>t-2||c.has(p+_*e)||Xa.some(([A,w])=>(p+A!==h||_+w!==d)&&p+A>=0&&p+A<e&&c.has(p+A+(_+w)*e))||u.push([p,_,m===1?1:m===-1?.5:1.7])}if(!u.length)break;let f=n()*u.reduce((y,m)=>y+m[2],0),g=0;for(;g<u.length-1&&(f-=u[g][2])>0;)g++;l.push([u[g][0],u[g][1]]),c.add(u[g][0]+u[g][1]*e)}}return null}function fu(n,e,t,i,s,r){let a=(u,f)=>u+f*e,o=a(...r),l=a(...s),c=new Map([[l,-1]]),h=(u,f)=>(u===0||u===e-1)&&(f===0||f===t-1),d=[s];for(;d.length;){let u=[];for(let[f,g]of d)for(let[y,m]of Xa.map(p=>[n(),p]).sort((p,_)=>p[0]-_[0]).map(p=>p[1])){let p=f+y,_=g+m,A=a(p,_);if(!(p<0||p>=e)){if(A===o&&a(f,g)!==l){let w=[r];for(let E=a(f,g);E!==-1;E=c.get(E))w.push([E%e,Math.floor(E/e)]);return w.reverse()}_<1||_>t-2||h(p,_)||i.has(A)||c.has(A)||Xa.some(([w,E])=>{let S=a(p+w,_+E);return p+w>=0&&p+w<e&&i.has(S)&&S!==l&&S!==o})||(c.set(A,a(f,g)),u.push([p,_]))}}d=u}return null}function pu({cols:n,rows:e,paths:t,rocks:i=[],...s}){let r=(f,g)=>f+g*n,a=t.map(f=>{let g=f.map(([m,p])=>({x:m+.5,y:p+.5})),y=[0];for(let m=1;m<g.length;m++)y.push(y[m-1]+Math.hypot(g[m].x-g[m-1].x,g[m].y-g[m-1].y));return{cells:f,pts:g,cum:y,total:y[y.length-1]}}),o=[...new Set(t.map(f=>f[0][0]))],l=t[0][t[0].length-1][0];a.forEach(f=>{f.gate=o.indexOf(f.cells[0][0])});let c=new Set(t.flat().map(([f,g])=>r(f,g))),h=new Set([r(0,0),r(n-1,0),r(0,e-1),r(n-1,e-1),...i]),d={cols:n,rows:e,routes:a,gates:o,exit:l,road:c,blocked:h,...s},u=[];for(let f=0;f<e;f++)for(let g=0;g<n;g++)if(!c.has(r(g,f))&&!h.has(r(g,f))){let y=0;for(let m of c)y+=Math.hypot(m%n-g,Math.floor(m/n)-f)<1.9?1:0;u.push([y+(e-f)*.01,g,f])}return u.sort((f,g)=>g[0]-f[0]),d.hints=[u[0],u.find(f=>Math.hypot(f[1]-u[0][1],f[2]-u[0][2])>1.5)||u[1]].map(f=>[f[1],f[2]]),d}function dc(n,e){let t=ip(Math.imul(n^2654435769,2654435761)+Math.imul(e+1,40503)),i=e<Ii.length?e:1+Math.floor(t()*(Ii.length-1)),s=Ii[i],{cols:r,rows:a}=s,o=(l,c)=>l+c*r;for(let l=0;l<400;l++){let c=sp(t,r,a,s.len);if(!c)continue;let h=[c],d=new Set(c.map(([y,m])=>o(y,m))),u=!0;if(s.twin){let y=null;for(let m=1;m<r-1;m++)if(!(Math.abs(m-c[0][0])<3||d.has(o(m,1))))for(let p=0;p<6;p++){let _=3+Math.floor(t()*(c.length-9)),A=fu(t,r,a,d,[m,0],c[_]);if(!A)continue;let w=[...A,...c.slice(_+1)];if(w.length<a+5||A[1][1]!==1)continue;let E=-Math.abs(w.length-c.length)+t();(!y||E>y.score)&&(y={score:E,path:w})}if(y){h.push(y.path);for(let[m,p]of y.path)d.add(o(m,p))}else u=!1}if(u&&s.fork){let y=null;for(let m=0;m<50;m++){let p=2+Math.floor(t()*(c.length-9)),_=p+4+Math.floor(t()*(c.length-p-6));if(_>c.length-3)continue;let A=fu(t,r,a,d,c[p],c[_]);if(!A||A.length<5)continue;let w=[...c.slice(0,p),...A,...c.slice(_+1)];if(w.length<a+3)continue;let E=A.length+(_-p)*.5+t();(!y||E>y.score)&&(y={score:E,path:w})}if(y){h.push(y.path);for(let[m,p]of y.path)d.add(o(m,p))}else u=!1}if(!u)continue;let f=[];for(let y=1;y<a-1;y++)for(let m=0;m<r;m++)d.has(o(m,y))||f.push(o(m,y));if(f.length<24)continue;let g=[];for(let y=0;y<s.rocks&&f.length>24;y++)g.push(f.splice(Math.floor(t()*f.length),1)[0]);return pu({cols:r,rows:a,paths:h,rocks:g,name:s.name,kind:s.kind,theme:i,seed:n,stage:e})}throw new Error("map generation failed: "+n+"/"+e)}var mu=pu({cols:6,rows:10,name:"\uC6D0\uC791 \uC804\uC120",kind:"\uC678\uAE38",theme:0,seed:0,stage:0,paths:[[[1,0],[1,1],[1,2],[2,2],[3,2],[4,2],[4,3],[4,4],[3,4],[2,4],[1,4],[1,5],[1,6],[2,6],[3,6],[4,6],[4,7],[4,8],[3,8],[2,8],[2,9]]]});var rp=145,ap=20,op=.6,lp=25,cp=10,hp=75,up=3,dp=1.42,fp=.8,pp=[50,90,140,210],mp=[45,80,125,185],gp=.1;function xp(n){return Math.min(hp,lp+cp*n)}function _s(n,e){return Math.max(1,Math.round(n*(1+gp*e)))}var _p=2,yp=1.3,vp=.02,Ya={easy:1,normal:1.25,hard:1.6,endless:1},Mp={easy:1,normal:1.2,hard:1.6,endless:1};function pi(n){return n.difficulty==="endless"}function pc(n){return pi(n)?4:up}function Pr(n){return pi(n)?n.phase==="defeat":n.phase==="victory"}var mc=(n,e,t)=>n.road.has(e+t*n.cols),Za=(n,e,t)=>n.blocked.has(e+t*n.cols),gc={claw:{name:"\uAC08\uD034\uCDA9",hp:30,speed:1.18,gold:6,armor:0,flying:!1,leak:1,scale:1.35},spit:{name:"\uCE68\uCDA9",hp:82,speed:.72,gold:12,armor:0,flying:!1,leak:1,scale:1.5},shell:{name:"\uAC11\uAC01\uCDA9",hp:175,speed:.48,gold:18,armor:.6,flying:!1,leak:2,scale:1.58},wing:{name:"\uC775\uCDA9",hp:52,speed:1,gold:15,armor:0,flying:!0,leak:1,scale:1.42},titan:{name:"\uAC70\uB300\uCDA9",hp:1280,speed:.36,gold:120,armor:.45,flying:!1,leak:5,scale:2.15}},Pi={rifle:{name:"\uC18C\uCD1D \uC694\uC0C8",short:"\uC18C\uCD1D",cost:50,range:1.65,damage:11,interval:.36,shot:"bullet",shotSpeed:9,splash:0,vsFly:1,armorPen:0,blurb:"\uC5F0\uC0AC",special:"\uC120\uB450\uB97C \uBE60\uB974\uAC8C \uAE4E\uC2B5\uB2C8\uB2E4."},flame:{name:"\uD654\uC5FC \uD3EC\uB300",short:"\uD654\uC5FC",cost:80,range:1.2,damage:7,interval:.16,shot:"flame",shotSpeed:7.2,splash:.5,vsFly:.45,armorPen:.3,blurb:"\uAD11\uC5ED",special:"\uAC00\uAE4C\uC6B4 \uBB34\uB9AC\uB97C \uD0DC\uC6C1\uB2C8\uB2E4. \uC7A5\uAC11\uC744 \uC870\uAE08 \uB6AB\uC9C0\uB9CC \uC775\uCDA9\uC5D0\uAC8C \uC57D\uD569\uB2C8\uB2E4."},missile:{name:"\uCD94\uC801 \uD3EC\uD0D1",short:"\uCD94\uC801",cost:95,range:2.5,damage:28,interval:1.05,shot:"missile",shotSpeed:4.6,splash:.15,vsFly:1.75,armorPen:0,blurb:"\uB300\uACF5",special:"\uC720\uB3C4\uD0C4. \uC775\uCDA9\uC5D0\uAC8C \uAC15\uD569\uB2C8\uB2E4."},siege:{name:"\uACE1\uC0AC \uC804\uCC28",short:"\uACE1\uC0AC",cost:140,range:3.05,damage:52,interval:1.9,shot:"shell",shotSpeed:3.5,splash:.82,vsFly:1,armorPen:.8,blurb:"\uD3EC\uACA9",special:"\uB113\uC740 \uD3ED\uBC1C. \uC7A5\uAC11\uC744 \uB300\uBD80\uBD84 \uBB34\uC2DC\uD569\uB2C8\uB2E4."}},Li=["rifle","flame","missile","siege"],xu={first:"\uC120\uB450",close:"\uADFC\uC811",strong:"\uAC15\uC801"},ms=[[{type:"claw",count:8,every:.75}],[{type:"claw",count:12,every:.42}],[{type:"claw",count:6,every:.5},{type:"spit",count:4,every:1.05,delay:1.4}],[{type:"spit",count:7,every:.82},{type:"claw",count:8,every:.36,delay:.3}],[{type:"shell",count:5,every:1.15},{type:"claw",count:8,every:.4,delay:.6}],[{type:"wing",count:6,every:.78},{type:"spit",count:5,every:.7,delay:1.1}],[{type:"shell",count:6,every:.95},{type:"wing",count:5,every:.72,delay:.8}],[{type:"claw",count:14,every:.28},{type:"spit",count:6,every:.58,delay:.8},{type:"wing",count:5,every:.7,delay:1.6}],[{type:"shell",count:7,every:.78},{type:"wing",count:7,every:.52,delay:.5},{type:"spit",count:6,every:.48,delay:1.2}],[{type:"titan",count:1,every:.4,delay:2.4},{type:"claw",count:10,every:.3},{type:"shell",count:4,every:1.05,delay:1.2},{type:"wing",count:4,every:.66,delay:2.8}],[{type:"claw",count:16,every:.26},{type:"spit",count:8,every:.55,delay:.8}],[{type:"shell",count:8,every:.85},{type:"wing",count:10,every:.48,delay:.6}],[{type:"wing",count:12,every:.42},{type:"spit",count:8,every:.5,delay:.4},{type:"claw",count:10,every:.3,delay:1.2}],[{type:"titan",count:1,every:.4,delay:1.6},{type:"shell",count:6,every:.9},{type:"wing",count:8,every:.5,delay:.7}],[{type:"shell",count:10,every:.7},{type:"spit",count:10,every:.42,delay:.5}],[{type:"claw",count:20,every:.22},{type:"shell",count:6,every:.85,delay:1.1}],[{type:"wing",count:14,every:.38},{type:"shell",count:6,every:.8,delay:.5},{type:"spit",count:8,every:.46,delay:1.4}],[{type:"titan",count:2,every:3.2,delay:1.8},{type:"claw",count:12,every:.28},{type:"wing",count:6,every:.55,delay:1}],[{type:"shell",count:8,every:.72},{type:"wing",count:12,every:.4,delay:.4},{type:"titan",count:1,every:.4,delay:2.2}],[{type:"titan",count:2,every:2.8,delay:1.2},{type:"shell",count:8,every:.7},{type:"wing",count:10,every:.42,delay:.6},{type:"claw",count:14,every:.24,delay:.3}]].map(n=>n.map(e=>({...e,count:e.count*_p}))),qn=5,Sp=.8,gu=[[1,2,3,4,5],[4,6,7,8,10],[6,8,9,11,14],[9,11,12,13,18],[12,13,15,16,19],[15,16,17,18,20]],ys=Ii.length*qn,qa=n=>pi(n)?1/0:n.classic?ms.length:ys;function bp(n){let e=Math.max(0,n.activeWave);if(n.classic)return{hp:e<9?1:1+(e-9)*.11,speed:1+vp*e,gold:1+Math.max(0,e-8)*.07};let t=Math.max(0,e-ys+1);return{hp:(1+Math.max(0,e-4)*gs.hp)*gs.late**t,speed:1+Math.min(e,60)*gs.speed,gold:1+Math.max(0,e-8)*gs.gold}}var gs={hp:.14,late:1.05,speed:.012,gold:.03,start:200,siegeFly:.2,diffGold:{easy:1,normal:1.2,hard:1.45,endless:1}};function xs({pts:n,cum:e,total:t},i){if(i<=0){let h=n[0],d=n[1],u=Math.hypot(d.x-h.x,d.y-h.y)||1;return{x:h.x+(d.x-h.x)/u*i,y:h.y+(d.y-h.y)/u*i}}let s=Math.min(i,t),r=0;for(;r<e.length-2&&e[r+1]<s;)r++;let a=n[r],o=n[r+1],l=e[r+1]-e[r]||1,c=(s-e[r])/l;return{x:a.x+(o.x-a.x)*c,y:a.y+(o.y-a.y)*c}}function Ja(n="easy",{classic:e=!1,seed:t=Math.floor(Math.random()*4294967296)}={}){return{phase:"menu",difficulty:n,classic:e,seed:t,stage:0,map:e?mu:dc(t,0),nextMap:null,refund:0,spawned:0,streak:0,time:0,gold:e?rp:gs.start,lives:ap,waveCursor:0,activeWave:-1,kills:0,leaksThisWave:0,boostNext:!1,boardAt:0,rankState:"",rankMessage:"",speed:1,towers:[],enemies:[],shots:[],jobs:[],selected:null,armed:null,nextId:1,events:[]}}var ln=(n,e,t)=>{n.events.push({type:e,...t})};function Lr(n){let e=Pi[n.kind];return{...e,damage:e.damage*dp**n.dmgRank,interval:e.interval*fp**n.rateRank}}var xc=n=>Math.floor(n.invested*op),_u=(n,e,t)=>n.towers.find(i=>i.gx===e&&i.gy===t)||null;function Bs(n,e,t){return e>=0&&t>=0&&e<n.map.cols&&t<n.map.rows&&!mc(n.map,e,t)&&!Za(n.map,e,t)&&!_u(n,e,t)}function wp(n,e,t,i,s){e.alive&&(e.hp-=t*(e.flying?s:1)*(1-e.armor*(1-i)),e.flash=.1,e.hp<=0&&(e.alive=!1,n.gold+=e.gold,n.kills+=1,ln(n,"kill",{enemy:e})))}function Ep(n,e){e.alive=!1,n.phase!=="defeat"&&(n.lives-=e.leak,n.leaksThisWave+=1,ln(n,"leak",{enemy:e}),n.lives<=0&&(n.lives=0,n.phase="defeat",ln(n,"defeat")))}function _c(n,e,t){let i=e.gx+.5,s=e.gy+.5,r=t*t,a=null,o=-1/0;for(let l of n.enemies){if(!l.alive||l.pathDist<0)continue;let c=(l.x-i)**2+(l.y-s)**2;if(c>r)continue;let h=e.target==="first"?l.pathDist-l.route.total:e.target==="close"?-c:l.hp;h>o&&(a=l,o=h)}return a}function Tp(n,e,t,i){let s=Math.max(0,n.pathDist),r=xs(n.route,s);for(let a=0;a<2;a++)s=n.pathDist+n.speed*(Math.hypot(r.x-e,r.y-t)/i),r=xs(n.route,s);return r}function Ap(n,e){let t=gc[e],i=n.map.routes[n.spawned++%n.map.routes.length],s=bp(n),r=0;for(let d of n.enemies)d.alive&&d.pathDist<.45&&d.route.gate===i.gate&&r++;let a=-r*.42,o=xs(i,a),l=Math.max(1,Math.round(t.hp*yp*(Ya[n.difficulty]||1)*s.hp)),c=Math.max(1,Math.round(t.gold*s.gold)),h=Math.round(c*((n.classic?Mp:gs.diffGold)[n.difficulty]||1));n.enemies.push({id:n.nextId++,kind:e,route:i,hp:l,maxHp:l,speed:t.speed*s.speed,gold:h,armor:t.armor,flying:t.flying,leak:t.leak,pathDist:a,x:o.x,y:o.y,alive:!0,flash:0}),e==="titan"&&ln(n,"titan")}function Rp(n,e){let t=Lr(e),i=_c(n,e,t.range);if(!i)return;let s=e.gx+.5,r=e.gy+.5,a=t.shot==="missile"?{x:i.x,y:i.y}:Tp(i,s,r,t.shotSpeed),o=a.x-s,l=a.y-r,c=Math.hypot(o,l)||.001;n.shots.length>90&&n.shots.shift();let h={id:n.nextId++,kind:t.shot,x:s,y:r,vx:o/c*t.shotSpeed,vy:l/c*t.shotSpeed,tx:a.x,ty:a.y,speed:t.shotSpeed,damage:t.damage,splash:t.splash,armorPen:t.armorPen,vsFly:e.kind==="siege"&&!n.classic?gs.siegeFly:t.vsFly,targetId:i.id,toFly:i.flying,life:3.2,traveled:0};n.shots.push(h),e.cooldown+=t.interval,ln(n,"fire",{tower:e,shot:h})}function Cp(n,e){let t=e.splash>0?e.splash:.3;for(let i of n.enemies){if(!i.alive)continue;let s=Math.hypot(i.x-e.x,i.y-e.y);s>t||wp(n,i,e.damage*(e.splash>0?1-s/t*.5:1),e.armorPen,e.vsFly)}e.life=-1,ln(n,"hit",{shot:e})}function Ip(n,e,t){if(e.life-=t,e.kind==="missile"){let o=n.enemies.find(l=>l.id===e.targetId&&l.alive);o&&(e.tx=o.x,e.ty=o.y)}let i=e.tx-e.x,s=e.ty-e.y,r=Math.hypot(i,s),a=e.speed*t;if(r<=a+.04){e.x=e.tx,e.y=e.ty,Cp(n,e);return}if(e.life<=0){e.life=-1;return}e.vx=i/r*e.speed,e.vy=s/r*e.speed,e.x+=e.vx*t,e.y+=e.vy*t,e.traveled+=a}function fc(n,e){let t=0;for(let i of n)e(i)||(n[t++]=i);n.length=t}function yu(n,e){n.time+=e;for(let t of n.enemies)t.flash>0&&(t.flash-=e);if(n.phase==="combat"){for(let t of n.jobs)if(!(t.left<=0)){if(t.delay>0){t.delay-=e;continue}for(t.acc+=e;t.left>0&&t.acc>=t.every;)t.acc-=t.every,t.left--,Ap(n,t.type)}for(let t of n.enemies){if(!t.alive)continue;if(t.pathDist+=t.speed*e,t.pathDist>=t.route.total){Ep(n,t);continue}let i=xs(t.route,t.pathDist);t.x=i.x,t.y=i.y}if(n.phase!=="combat"){fc(n.enemies,t=>!t.alive);return}for(let t of n.towers)if(t.cooldown-=e,t.cooldown<=0){let i=t.cooldown;Rp(n,t),t.cooldown===i&&(t.cooldown=0)}for(let t of n.shots)t.life>0&&Ip(n,t,e);if(fc(n.shots,t=>t.life<=0),fc(n.enemies,t=>!t.alive),!(n.jobs.some(t=>t.left>0)||n.enemies.length)){if(n.leaksThisWave===0){let t=xp(n.streak++);n.gold+=t,n.boostNext=n.waveCursor<qa(n),ln(n,"perfect",{boost:n.boostNext,bonus:t,streak:n.streak})}else n.boostNext=!1,n.streak=0;n.shots.length=0,n.waveCursor>=qa(n)?(n.phase="victory",ln(n,"victory")):!n.classic&&n.waveCursor%qn===0?(n.phase="stage",n.leaksThisWave=0,n.armed=n.selected=null,n.refund=Math.floor(n.towers.reduce((t,i)=>t+i.invested,0)*Sp),n.nextMap=dc(n.seed,n.stage+1),ln(n,"stageclear",{n:n.stage+1})):(n.phase="prep",n.leaksThisWave=0,ln(n,"prep"))}}}function vu(n){n.phase==="stage"&&(n.gold+=n.refund,n.stage++,n.map=n.nextMap,n.nextMap=null,n.refund=0,n.towers.length=n.enemies.length=n.shots.length=n.jobs.length=0,n.phase="prep",ln(n,"stage",{n:n.stage+1}))}var Yn=n=>n.phase==="prep"||n.phase==="combat";function $a(n,e,t){if(!Yn(n))return;let i=_u(n,e,t);if(i){n.selected=n.selected===i.id&&!n.armed?null:i.id,n.armed=null;return}if(n.armed){let s=Pi[n.armed],r=_s(s.cost,n.towers.length);if(!Bs(n,e,t)||n.gold<r){ln(n,"error",{gx:e,gy:t});return}n.gold-=r;let a={id:n.nextId++,kind:n.armed,gx:e,gy:t,dmgRank:0,rateRank:0,target:"first",cooldown:Math.random()*s.interval,invested:r};n.towers.push(a),ln(n,"place",{tower:a});return}n.selected=null}var mi=n=>n.selected==null?null:n.towers.find(e=>e.id===n.selected)||null;function yc(n,e,t){let i=t==="dmg"?e.dmgRank:e.rateRank;return i>=pc(n)?null:_s((t==="dmg"?pp:mp)[i],n.towers.length)}function vc(n,e){let t=mi(n);if(!t)return;let i=yc(n,t,e);if(i==null||n.gold<i){ln(n,"error",{});return}n.gold-=i,t.invested+=i,e==="dmg"?t.dmgRank++:t.rateRank++,ln(n,"upgrade",{tower:t,stat:e})}function Mu(n){let e=mi(n);e&&(n.gold+=xc(e),n.towers.splice(n.towers.indexOf(e),1),n.selected=null,ln(n,"sell",{tower:e}))}function Pp(n){let e=n.map(a=>a.count),t=e.reduce((a,o)=>a+o,0),i=Math.round(t*1.05)-t;if(i<=0)return n.map(a=>({...a}));let s=e.map((a,o)=>o).sort((a,o)=>e[o]-e[a]||a-o),r=e.slice();for(let a=0;i>0;a++,i--)r[s[a%s.length]]++;return n.map((a,o)=>({...a,count:r[o]}))}function Lp(n){if(!n.classic){if(n.waveCursor>=qa(n))return null;if(n.waveCursor<ys)return ms[gu[n.stage][n.waveCursor%qn]-1];let i=1+(n.stage-Ii.length+1)*.1,s=gu[3+n.stage%3];return ms[s[n.waveCursor%qn]-1].map(r=>({...r,count:Math.min(60,Math.round(r.count*i))}))}if(n.waveCursor<ms.length)return ms[n.waveCursor];if(!pi(n))return null;let e=n.waveCursor-ms.length,t=Math.floor(e/10)+1;return ms[10+e%10].map(i=>({...i,count:Math.round(i.count*(1+t*.2))}))}function Mc(n){let e=Lp(n);return e&&n.boostNext?Pp(e):e}function Dr(n){if(n.phase!=="prep"||n.waveCursor>=qa(n))return;let e=!!n.boostNext,t=Mc(n);n.boostNext=!1,n.activeWave=n.waveCursor++,n.phase="combat",n.leaksThisWave=0,n.jobs=t.map(i=>({type:i.type,left:i.count,every:i.every,acc:0,delay:i.delay||0})),ln(n,"wave",{n:n.activeWave+1,boosted:e,titan:t.some(i=>i.type==="titan")})}var Su="cheolgap-3d-v1",bu=5,Sc=10,Dp="../data/rankings-3d-config.json",wu={easy:"\uC26C\uC6C0",normal:"\uBCF4\uD1B5",hard:"\uC5B4\uB824\uC6C0",endless:"\uBB34\uC81C\uD55C"},ja=n=>Math.ceil(n/qn)+"-"+((n-1)%qn+1),Nr=(n,e)=>e.wave-n.wave||e.gold-n.gold||n.at-e.at,Eu=n=>n&&Number.isFinite(n.gold)&&Number.isFinite(n.wave),bc=()=>({easy:[],normal:[],hard:[],endless:[]});function Np(){let n=bc();try{let e=JSON.parse(localStorage.getItem(Su)||"null");for(let t in n)Array.isArray(e?.[t])&&(n[t]=e[t].filter(Eu).sort(Nr).slice(0,bu))}catch{}return n}var Ka=Np(),wc=n=>({wave:pi(n)?n.activeWave+1:ys,gold:n.gold,lives:n.lives,kills:n.kills,at:Date.now()});function Tu(n){if(!Pr(n))return 0;let e=Ka[n.difficulty],t=wc(n);e.push(t),e.sort(Nr),e.length=Math.min(e.length,bu);try{localStorage.setItem(Su,JSON.stringify(Ka))}catch{}return e.indexOf(t)+1}var Cn={state:"idle",rows:bc(),endpoint:""};function Au(n){if(!Array.isArray(n))throw new Error("invalid rankings");let e=bc();for(let t of n)Eu(t)&&e[t.difficulty]&&e[t.difficulty].push({name:String(t.name||"\uC9C0\uD718\uAD00").slice(0,10),wave:t.wave,gold:t.gold,lives:t.lives|0,kills:t.kills|0,at:Number(t.at)||0});for(let t in e)e[t]=e[t].sort(Nr).slice(0,Sc);Cn.rows=e,Cn.state="ready"}async function Ec(){Cn.state="loading";try{if(!Cn.endpoint){let e=await fetch(Dp,{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!e.ok)throw new Error("config");Cn.endpoint=(await e.json()).endpoint}let n=await fetch(Cn.endpoint,{cache:"no-store",signal:AbortSignal.timeout(12e3)});if(!n.ok)throw new Error("rankings");Au((await n.json()).rows)}catch{Cn.state="error"}}async function Ru(n,e){if(!Pr(n))return;n.boardAt=Date.now(),n.rankState="checking",n.rankMessage="\uC628\uB77C\uC778 \uC21C\uC704\uB97C \uD655\uC778\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",e(),await Ec();let t=Cn.rows[n.difficulty],i=t[Sc-1],s=wc(n);Cn.state!=="ready"?(n.rankState="error",n.rankMessage="\uC628\uB77C\uC778 \uC21C\uC704\uD45C\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uAE30\uB85D\uC740 \uC774 \uAE30\uAE30\uC5D0 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."):i&&Nr(s,i)>=0?(n.rankState="outside",n.rankMessage="\uC628\uB77C\uC778 "+Sc+"\uC704 \uC548\uC5D0\uB294 \uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."):(n.rankState="qualified",n.rankMessage="\uC628\uB77C\uC778 "+(t.filter(r=>Nr(r,s)<0).length+1)+"\uC704 \uAE30\uB85D\uC785\uB2C8\uB2E4. \uC774\uB984\uC744 \uB0A8\uACA8 \uC8FC\uC138\uC694."),e()}async function Cu(n,e,t){if(n.rankState==="qualified"){if(!e){n.rankMessage="\uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.",t();return}n.rankState="saving",n.rankMessage="\uC774\uB984\uC744 \uB0A8\uAE30\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",t();try{let{wave:i,gold:s,lives:r,kills:a}=wc(n),o=await fetch(Cn.endpoint,{method:"POST",signal:AbortSignal.timeout(2e4),headers:{"Content-Type":"application/json"},body:JSON.stringify({version:1,runId:String(n.boardAt),name:e,difficulty:n.difficulty,wave:i,gold:s,lives:r,kills:a})});if(!o.ok)throw new Error("save");let l=await o.json();Au(l.rows),n.rankState=l.accepted?"saved":"outside",n.rankMessage=l.accepted?"\uC628\uB77C\uC778 \uC21C\uC704\uD45C\uC5D0 \uC774\uB984\uC744 \uB0A8\uACBC\uC2B5\uB2C8\uB2E4.":"\uADF8\uC0AC\uC774 \uB2E4\uB978 \uAE30\uB85D\uC774 \uC62C\uB77C\uC640 \uC21C\uC704\uAD8C\uC5D0\uC11C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4."}catch{n.rankState="qualified",n.rankMessage="\uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694."}t()}}var Tc=[-.42,-.62,.66],Ur=[2,2,0],Ac=[28,13.5,0],Rc=[16.2,16.2,1.5],Cc=[13.5,28,0],ri=[11.6,11.6,6.5],Iu=([n,e,t])=>{let i=e.map((o,l)=>o-n[l]),s=t.map((o,l)=>o-n[l]),r=[i[1]*s[2]-i[2]*s[1],i[2]*s[0]-i[0]*s[2],i[0]*s[1]-i[1]*s[0]],a=Math.hypot(...r)*(r[2]<0?-1:1);return r=r.map(o=>o/a),Math.max(0,r[0]*Tc[0]+r[1]*Tc[1]+r[2]*Tc[2])},Ic=(n,e,t)=>n.map((i,s)=>Math.round(i+(e[s]-i)*t));function Pu(n,e,t){let i=document.createElement("canvas");i.width=i.height=34*n;let s=i.getContext("2d");s.scale(n,n),s.lineJoin="round";let r=(d,u,f,g=.5)=>{s.beginPath(),d.forEach((y,m)=>s[m?"lineTo":"moveTo"](y[0],y[1])),s.closePath(),s.fillStyle=u,s.fill(),f&&(s.strokeStyle=f,s.lineWidth=g,s.stroke())},a=[Ur,Ac,Rc,Cc],o=d=>`rgb(${d.join()})`;s.shadowColor="rgba(0,0,0,.55)",s.shadowBlur=2.5*n,s.shadowOffsetX=n,s.shadowOffsetY=2*n,r(a.map(([d,u])=>[d+1.1,u+2.2]),o(Ic(e,[0,0,0],.72)),"#05090d",1.6),s.shadowColor="transparent",r(a,"#05090d","#05090d",1.8);let l=[[Ur,Ac,ri],[Ac,Rc,ri],[Rc,Cc,ri],[Cc,Ur,ri]],c=(d,u)=>o(u<.62?Ic([8,14,20],d,u/.62):Ic(d,[255,255,255],(u-.62)*1.7));for(let d of l){let u=c(e,Iu(d));r(d,u,u,.4)}let h=(d,u=.56)=>[ri[0]+(d[0]-ri[0])*u,ri[1]+(d[1]-ri[1])*u,d[2]+3];r(a.map(d=>h(d,.64)),"#071018"),s.shadowColor=o(t),s.shadowBlur=3*n;for(let d of l){let u=d.map(g=>g===ri?g:h(g)),f=c(t,.38+Iu(d)*.52);r(u,f,f,.3)}return s.shadowColor="transparent",s.strokeStyle="rgba(255,255,255,.75)",s.lineWidth=.7,s.beginPath(),s.moveTo(Ur[0]+1,Ur[1]+1),s.lineTo(ri[0],ri[1]),s.stroke(),i.toDataURL("image/png")}function Lu(){if(!matchMedia("(pointer: fine)").matches)return;let n=[["body, #board, button:disabled",[150,176,200],[40,170,255],"default"],["button:not(:disabled), a, #board[data-aim=pick]",[150,196,160],[60,240,90],"pointer"],["#board[data-aim=bad]",[205,140,140],[255,48,60],"not-allowed"]].map(([t,i,s,r])=>{let a=Pu(1,i,s),o=Pu(2,i,s);return`${t}{cursor:url(${a}) 2 2,${r};cursor:image-set(url(${a}) 1x,url(${o}) 2x) 2 2,${r}}`}).join(`
`),e=document.createElement("style");e.textContent=n+`
input{cursor:text}`,document.head.append(e)}var dd=0,ch=1,fd=2;var Rs=1,pd=2,gr=3,as=0,en=1,Ln=2,Cs=0,os=1,pa=2,hh=3,uh=4,md=5;var Is=100,gd=101,xd=102,_d=103,yd=104,vd=200,Md=201,Sd=202,bd=203,dh=204,fh=205,wd=206,Ed=207,Td=208,Ad=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,Io=0,Po=1,Lo=2,er=3,Do=4,No=5,Uo=6,Fo=7,al=0,Dd=1,Nd=2,Ei=0,ph=1,mh=2,gh=3,ma=4,xh=5,_h=6,yh=7;var vh=300,Hi=301,ls=302,ga=303,xa=304,tr=1e3,_i=1001,Oo=1002,kt=1003,ol=1004;var Mh=1005;var wn=1006,Ud=1007;var Ps=1008;var Dn=1009,Sh=1010,bh=1011,xr=1012,ll=1013,hi=1014,En=1015,ui=1016,cl=1017,hl=1018,Ls=1020,wh=35902,Eh=35899,Th=1021,Ah=1022,di=1023,vi=1026,Ti=1027,ul=1028,dl=1029,cs=1030,fl=1031;var pl=1033,_a=33776,ya=33777,va=33778,Ma=33779,ml=35840,gl=35841,xl=35842,_l=35843,yl=36196,vl=37492,Ml=37496,Sl=37488,bl=37489,Sa=37490,wl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Gl=36495,Hl=36283,Vl=36284,ba=36285,Wl=36286;var Wr=2300,Bo=2301,Ro=2302,Qc=2303,eh=2400,th=2401,nh=2402;var Fd=3200;var wa=0,Od=1,Vi="",rn="srgb",Xr="srgb-linear",qr="linear",bt="srgb";var Co=7680;var Bd=519,zd=512,kd=513,Gd=514,Rh=515,Hd=516,Vd=517,Ch=518,Ih=519,Wd=35044,_r=35048;var Ph="300 es",Jn=2e3,nr=2001;function Up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Op(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){let n=Yr("canvas");return n.style.display="block",n}var Du={},ir=null;function Lh(...n){let e="THREE."+n.shift();ir?ir("log",e,...n):console.log(e,...n)}function qd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=qd(n);let e="THREE."+n.shift();if(ir)ir("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=qd(n);let e="THREE."+n.shift();if(ir)ir("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yi(...n){let e=n.join(" ");e in Du||(Du[e]=!0,Ye(...n))}function Yd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zd={[Io]:Io,[Lo]:Uo,[Do]:Do,[er]:No,[Po]:Po,[Uo]:Lo,[Fo]:Fo,[No]:er},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,Hr=Math.PI/180,sr=180/Math.PI;function yr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Dh(n,e){return(n%e+e)%e}function Bp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zp(n,e,t){return n!==e?(t-n)/(e-n):0}function Vr(n,e,t){return(1-t)*n+t*e}function kp(n,e,t,i){return Vr(n,e,1-Math.exp(-t*i))}function Gp(n,e=1){return e-Math.abs(Dh(n,e*2)-e)}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xp(n,e){return n+Math.random()*(e-n)}function qp(n){return n*(.5-Math.random())}function Yp(n){n!==void 0&&(Nu=n);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(n){return n*Hr}function Jp(n){return n*sr}function $p(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ea(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $d(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ds={DEG2RAD:Hr,RAD2DEG:sr,generateUUID:yr,clamp:ct,euclideanModulo:Dh,mapLinear:Bp,inverseLerp:zp,lerp:Vr,damp:kp,pingpong:Gp,smoothstep:Hp,smootherstep:Vp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:$p,ceilPowerOfTwo:Kp,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:jp,normalize:$d,denormalize:Jd},Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);p=Math.sin(p*_)/A,o=Math.sin(o*_)/A,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new F,Uu=new $n,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],A=s[4],w=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*m+o*A+l*S,r[6]=a*p+o*w+l*x,r[1]=c*y+h*_+d*E,r[4]=c*m+h*A+d*S,r[7]=c*p+h*w+d*x,r[2]=u*y+f*_+g*E,r[5]=u*m+f*A+g*S,r[8]=u*p+f*w+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new $e,Fu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let n={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xr]:{primaries:e,whitePoint:i,transfer:qr,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var ut=Qp();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=Yr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var tm=0,Nc=new F,cn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=wn,a=Ps,o=di,l=Dn,c=n.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=yr(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=vh;cn.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,w=(f+1)/2,E=(p+1)/2,S=(h+u)/4,x=(d+y)/4,b=(g+m)/4;return A>w&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=x/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=b/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ko{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zr=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ki.crossVectors(i,zn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ki.crossVectors(i,zn)),Ki.normalize(),Qa.crossVectors(zn,Ki),s[0]=Ki.x,s[4]=Qa.x,s[8]=zn.x,s[1]=Ki.y,s[5]=Qa.y,s[9]=zn.y,s[2]=Ki.z,s[6]=Qa.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],A=i[7],w=i[11],E=i[15],S=s[0],x=s[4],b=s[8],I=s[12],C=s[1],U=s[5],k=s[9],D=s[13],L=s[2],H=s[6],q=s[10],V=s[14],se=s[3],J=s[7],ae=s[11],ce=s[15];return r[0]=a*S+o*C+l*L+c*se,r[4]=a*x+o*U+l*H+c*J,r[8]=a*b+o*k+l*q+c*ae,r[12]=a*I+o*D+l*V+c*ce,r[1]=h*S+d*C+u*L+f*se,r[5]=h*x+d*U+u*H+f*J,r[9]=h*b+d*k+u*q+f*ae,r[13]=h*I+d*D+u*V+f*ce,r[2]=g*S+y*C+m*L+p*se,r[6]=g*x+y*U+m*H+p*J,r[10]=g*b+y*k+m*q+p*ae,r[14]=g*I+y*D+m*V+p*ce,r[3]=_*S+A*C+w*L+E*se,r[7]=_*x+A*U+w*H+E*J,r[11]=_*b+A*k+w*q+E*ae,r[15]=_*I+A*D+w*V+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=l*f-c*u,A=o*f-c*d,w=o*u-l*d,E=a*f-c*h,S=a*u-l*h,x=a*d-o*h;return t*(y*_-m*A+p*w)-i*(g*_-m*E+p*S)+s*(g*A-y*E+p*x)-r*(g*w-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*o-i*a,A=t*l-s*a,w=t*c-r*a,E=i*l-s*o,S=i*c-r*o,x=s*c-r*l,b=h*y-d*g,I=h*m-u*g,C=h*p-f*g,U=d*m-u*y,k=d*p-f*y,D=u*p-f*m,L=_*D-A*k+w*U+E*C-S*I+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return e[0]=(o*D-l*k+c*U)*H,e[1]=(s*k-i*D-r*U)*H,e[2]=(y*x-m*S+p*E)*H,e[3]=(u*S-d*x-f*E)*H,e[4]=(l*C-a*D-c*I)*H,e[5]=(t*D-s*C+r*I)*H,e[6]=(m*w-g*x-p*A)*H,e[7]=(h*x-u*w+f*A)*H,e[8]=(a*k-o*C+c*b)*H,e[9]=(i*C-t*k-r*b)*H,e[10]=(g*S-y*w+p*_)*H,e[11]=(d*w-h*S-f*_)*H,e[12]=(o*I-a*U-l*b)*H,e[13]=(t*U-i*I+s*b)*H,e[14]=(y*A-g*E-m*_)*H,e[15]=(h*E-d*A+u*_)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,_=l*c,A=l*h,w=l*d,E=i.x,S=i.y,x=i.z;return s[0]=(1-(y+p))*E,s[1]=(f+w)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(u+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+A)*x,s[9]=(m-_)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,d=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Jn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ks=new F,ai=new pt,nm=new F(0,0,0),im=new F(1,1,1),Ki=new F,Qa=new F,zn=new F,Bu=new pt,zu=new $n,Si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sm=0,ku=new F,Gs=new $n,Di=new pt,eo=new F,Fr=new F,rm=new F,am=new $n,Gu=new F(1,0,0),Hu=new F(0,1,0),Vu=new F(0,0,1),Wu={type:"added"},om={type:"removed"},Hs={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,Nt=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Si,i=new $n,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?eo.copy(e):eo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Fr,eo,this.up):Di.lookAt(eo,Fr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Di),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=e}};Nt.DEFAULT_UP=new F(0,1,0);var yn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Dh(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Bc(a,r,e+1/3),this.g=Bc(a,r,e),this.b=Bc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ut.workingToColorSpace(_n.copy(this),e),Math.round(ct(_n.r*255,0,255))*65536+Math.round(ct(_n.g*255,0,255))*256+Math.round(ct(_n.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=rn){ut.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(vs),oi.s===0&&(oi.h=vs.h),vs.s===0&&(vs.h=oi.h);let i=Vr(oi.h,vs.h,t),s=Vr(oi.s,vs.s,t),r=Vr(oi.l,vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ze;ze.NAMES=Kd;var Jr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ts=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new F,Ni=new F,zc=new F,Ui=new F,Vs=new F,Ws=new F,Xu=new F,kc=new F,Gc=new F,Hc=new F,Vc=new Ct,Wc=new Ct,Xc=new Ct,$r=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),Ni.subVectors(i,t),zc.subVectors(e,t);let a=li.dot(li),o=li.dot(Ni),l=li.dot(zc),c=Ni.dot(Ni),h=Ni.dot(zc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),Xc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),Ni.subVectors(e,t),li.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Ws.subVectors(r,i),kc.subVectors(e,i);let l=Vs.dot(kc),c=Ws.dot(kc);if(l<=0&&c<=0)return t.copy(i);Gc.subVectors(e,s);let h=Vs.dot(Gc),d=Ws.dot(Gc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Vs,a);Hc.subVectors(e,r);let f=Vs.dot(Hc),g=Ws.dot(Hc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ws,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Xu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Xu,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Or),no.subVectors(this.max,Or),Xs.subVectors(e.a,Or),qs.subVectors(e.b,Or),Ys.subVectors(e.c,Or),!qc(cm,Xs,qs,Ys,no)))return!1;ji.subVectors(qs,Xs),Qi.subVectors(Ys,qs),Ms.subVectors(Xs,Ys);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return qc(t,Xs,qs,Ys,no)?(io.crossVectors(ji,Qi),t=[io.x,io.y,io.z],qc(t,Xs,qs,Ys,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,to=new Kn,Xs=new F,qs=new F,Ys=new F,ji=new F,Qi=new F,Ms=new F,Or=new F,no=new F,io=new F,Ss=new F,cm=[1,0,0,0,1,0,0,0,1];function qc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new F,so=new Ge,hm=0,Zt=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$d(e,this.array)}};var lr=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cr=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},um=new Kn,Br=new F,Yc=new F,zi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):um.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Yc)),this.expandByPoint(Br.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dm=0,Zn=new pt,Zc=new Nt,Zs=new F,kn=new Kn,zr=new Kn,gi=new F,ro=new F,ao=new F,Wt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,kn.min),ao.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(kn.min,zr.min),ao.addVectors(kn.max,zr.max),kn.expandByPoint(ro),kn.expandByPoint(ao)):(kn.expandByPoint(zr.min),kn.expandByPoint(zr.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gi.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),gi.add(Zs)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;let h=new F,d=new F,u=new F,f=new Ge,g=new Ge,y=new Ge,m=new F,p=new F;function _(I,C,U){c[I]=c[C]=c[U]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let k=1/(g.x*y.y-y.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(k),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(k),o[I].add(m),o[C].add(m),o[U].add(m),l[I].add(p),l[C].add(p),l[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,C=A.length;I<C;++I){let U=A[I],k=U.start,D=U.count;for(let L=k,H=Math.min(e.count,k+D);L<H;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new F,E=new F,S=new F,x=new F;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let C=o[I];w.copy(C),w.sub(S.multiplyScalar(S.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),E.crossVectors(x,C);let k=E.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,k)}for(let I=0,C=i.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Zt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new F,fm=new F,pm=new $e,Gn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jc.subVectors(i,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pm.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mm=0,bi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=os,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new F,$c=new F,oo=new F,lo=new F,hr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$c.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($c).addScaledVector(oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=i.x-a.x,_=i.y-a.y,A=i.z-a.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,b,I,C,U,k,D,L,H,q,V,se;if(w>=E&&w>=S?(I=l,k=d,H=g,se=p,l>=0?(x=c,b=h,C=u,U=f,D=y,L=m,q=_,V=A):(x=h,b=c,C=f,U=u,D=m,L=y,q=A,V=_)):E>=S?(I=c,k=u,H=y,se=_,c>=0?(x=h,b=l,C=f,U=d,D=m,L=g,q=A,V=p):(x=l,b=h,C=d,U=f,D=g,L=m,q=p,V=A)):(I=h,k=f,H=m,se=A,h>=0?(x=l,b=c,C=d,U=u,D=g,L=y,q=p,V=_):(x=c,b=l,C=u,U=d,D=y,L=g,q=_,V=p)),I===0)return null;let J=x/I,ae=b/I,ce=1/I,Ee=C-J*k,He=U-ae*k,ne=D-J*H,be=L-ae*H,Ie=q-J*se,ke=V-ae*se,Re=Ie*be-ke*ne,je=Ee*ke-He*Ie,Ft=ne*He-be*Ee;if(s){if(Re<0||je<0||Ft<0)return null}else if((Re<0||je<0||Ft<0)&&(Re>0||je>0||Ft>0))return null;let Ve=Re+je+Ft;if(Ve===0)return null;let gt=ce*(Re*k+je*H+Ft*se);return(Ve>0?gt<0:gt>0)?null:this.at(gt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qu=new pt,bs=new hr,co=new zi,Yu=new F,ho=new F,uo=new F,fo=new F,Zu=new F,Ju=new F,$u=new F,po=new Ge,mo=new Ge,go=new Ge,Kc=new Ct,xo=new Ct,Ku=new F,_o=new F,dt=class extends Nt{constructor(e=new Wt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Kc.fromBufferAttribute(a[c],t),o?xo.addScaledVector(Kc,d):xo.addScaledVector(Kc.sub(i),d))}i.add(xo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(co.containsPoint(bs.origin)===!1&&(bs.intersectSphere(co,Yu)===null||bs.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(qu.copy(r).invert(),bs.copy(e.ray).applyMatrix4(qu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,E=A;w<E;w+=3){let S=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);s=yo(this,p,e,i,c,h,d,S,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),A=o.getX(m+1),w=o.getX(m+2);s=yo(this,a,e,i,c,h,d,_,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,E=A;w<E;w+=3){let S=w,x=w+1,b=w+2;s=yo(this,p,e,i,c,h,d,S,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,A=m+1,w=m+2;s=yo(this,a,e,i,c,h,d,_,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gm(n,e,t,i,s,r,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===as,o),l===null)return null;_o.copy(o),_o.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_o);return c<t.near||c>t.far?null:{distance:c,point:_o.clone(),object:n}}function yo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ho),n.getVertexAttribute("position",l,uo),n.getVertexAttribute("position",c,fo);let h=gm(n,e,t,i,ho,uo,fo,Ku);if(h){let d=new F;$r.getBarycoord(Ku,ho,uo,fo,d),s&&(n.getVertexAttribute("uv",o,po),n.getVertexAttribute("uv",l,mo),n.getVertexAttribute("uv",c,go),h.uv=new Ge().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z)),r&&(n.getVertexAttribute("uv1",o,po),n.getVertexAttribute("uv1",l,mo),n.getVertexAttribute("uv1",c,go),h.uv1=new Ge().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z)),a&&(n.getVertexAttribute("normal",o,Zu),n.getVertexAttribute("normal",l,Ju),n.getVertexAttribute("normal",c,$u),h.normal=new F().addScaledVector(Zu,d.x).addScaledVector(Ju,d.y).addScaledVector($u,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};$r.getNormal(ho,uo,fo,u.normal),h.face=u,h.barycoord=d}return h}var Kr=class extends cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=kt,h=kt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new pt,ju=new pt,vo=[],Qu=new Kn,xm=new pt,kr=new dt,Gr=new zi,wi=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Qu.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Gr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),ju.multiplyMatrices(i,Js),kr.matrixWorld=ju,kr.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,ul,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new zi,_m=new Ge(.5,.5),Mo=new F,ns=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],A=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-g,E-_).normalize(),s[1].setComponents(c+a,f+h,p+g,E+_).normalize(),s[2].setComponents(c+o,f+d,p+y,E+A).normalize(),s[3].setComponents(c-o,f-d,p-y,E-A).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,f-u,p-m,E-w).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-w).normalize(),t===Jn)s[5].setComponents(c+l,f+u,p+m,E+w).normalize();else if(t===nr)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=_m.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new pt,Ho=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ns),i[s].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Vo=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new pt,ih=new hr,So=new zi,bo=new F,jr=class extends Nt{constructor(e=new Wt,t=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;td.copy(s).invert(),ih.copy(e.ray).applyMatrix4(td);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);bo.fromBufferAttribute(d,m),nd(bo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)bo.fromBufferAttribute(d,g),nd(bo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nd(n,e,t,i,s,r,a){let o=ih.distanceSqToPoint(n);if(o<t){let l=new F;ih.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends cn{constructor(e=[],t=Hi,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends cn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends cn{constructor(e,t,i=hi,s,r,a,o=kt,l=kt,c,h=vi,d=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Gi{constructor(e,t=hi,i=Hi,s,r,a=kt,o=kt,l,c=vi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function g(y,m,p,_,A,w,E,S,x,b,I){let C=w/x,U=E/b,k=w/2,D=E/2,L=S/2,H=x+1,q=b+1,V=0,se=0,J=new F;for(let ae=0;ae<q;ae++){let ce=ae*U-D;for(let Ee=0;Ee<H;Ee++){let He=Ee*C-k;J[y]=He*_,J[m]=ce*A,J[p]=L,c.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[p]=S>0?1:-1,h.push(J.x,J.y,J.z),d.push(Ee/x),d.push(1-ae/b),V+=1}}for(let ae=0;ae<b;ae++)for(let ce=0;ce<x;ce++){let Ee=u+ce+H*ae,He=u+ce+H*(ae+1),ne=u+(ce+1)+H*(ae+1),be=u+(ce+1)+H*ae;l.push(Ee,He,be),l.push(He,ne,be),se+=6}o.addGroup(f,se,I),f+=se,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},na=class n extends Wt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=i*2+r,y=s+1,m=new F,p=new F;for(let _=0;_<=g;_++){let A=0,w=0,E=0,S=0;if(_<=i){let I=_/i,C=I*Math.PI/2;w=-h-e*Math.cos(C),E=e*Math.sin(C),S=-e*Math.cos(C),A=I*d}else if(_<=i+r){let I=(_-i)/r;w=-h+I*t,E=e,S=0,A=d+I*u}else{let I=(_-i-r)/i,C=I*Math.PI/2;w=h+e*Math.sin(C),E=e*Math.cos(C),S=e*Math.sin(C),A=d+u+I*d}let x=Math.max(0,Math.min(1,A/f)),b=0;_===0?b=-.5/s:_===g&&(b=.5/s);for(let I=0;I<=s;I++){let C=I/s,U=C*Math.PI*2,k=Math.sin(U),D=Math.cos(U);p.x=-E*D,p.y=w,p.z=E*k,o.push(p.x,p.y,p.z),m.set(-E*D,S,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,x)}if(_>0){let I=(_-1)*y;for(let C=0;C<s;C++){let U=I+C,k=I+C+1,D=_*y+C,L=_*y+C+1;a.push(U,k,D),a.push(k,L,D)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ia=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new Ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wo=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=i/2,p=0;_(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function _(){let w=new F,E=new F,S=0,x=(t-e)/i;for(let b=0;b<=r;b++){let I=[],C=b/r,U=C*(t-e)+e;for(let k=0;k<=s;k++){let D=k/s,L=D*l+o,H=Math.sin(L),q=Math.cos(L);E.x=U*H,E.y=-C*i+m,E.z=U*q,d.push(E.x,E.y,E.z),w.set(H,x,q).normalize(),u.push(w.x,w.y,w.z),f.push(D,1-C),I.push(g++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=y[I][b],U=y[I+1][b],k=y[I+1][b+1],D=y[I][b+1];(e>0||I!==0)&&(h.push(C,U,D),S+=3),(t>0||I!==r-1)&&(h.push(U,k,D),S+=3)}c.addGroup(p,S,0),p+=S}function A(w){let E=g,S=new Ge,x=new F,b=0,I=w===!0?e:t,C=w===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let k=0;k<=s;k++){let L=k/s*l+o,H=Math.cos(L),q=Math.sin(L);x.x=I*q,x.y=m*C,x.z=I*H,d.push(x.x,x.y,x.z),u.push(0,C,0),S.x=H*.5+.5,S.y=q*.5*C+.5,f.push(S.x,S.y),g++}for(let k=0;k<s;k++){let D=E+k,L=U+k;w===!0?h.push(L,L+1,D):h.push(L+1,L,D),b+=3}c.addGroup(p,b,w===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class n extends Wo{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class n extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new F,w=new F,E=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],A),f(t[S+1],w),f(t[S+2],E),l(A,w,E,_)}function l(_,A,w,E){let S=E+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let I=_.clone().lerp(w,b/S),C=A.clone().lerp(w,b/S),U=S-b;for(let k=0;k<=U;k++)k===0&&b===S?x[b][k]=I:x[b][k]=I.clone().lerp(C,k/U)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(x[b][C+1]),u(x[b+1][C]),u(x[b][C])):(u(x[b][C+1]),u(x[b+1][C+1]),u(x[b+1][C]))}}function c(_){let A=new F;for(let w=0;w<r.length;w+=3)A.x=r[w+0],A.y=r[w+1],A.z=r[w+2],A.normalize().multiplyScalar(_),r[w+0]=A.x,r[w+1]=A.y,r[w+2]=A.z}function h(){let _=new F;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let w=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(w,1-E)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let A=a[_+0],w=a[_+2],E=a[_+4],S=Math.max(A,w,E),x=Math.min(A,w,E);S>.9&&x<.1&&(A<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,A){let w=_*3;A.x=e[w+0],A.y=e[w+1],A.z=e[w+2]}function g(){let _=new F,A=new F,w=new F,E=new F,S=new Ge,x=new Ge,b=new Ge;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),A.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),S.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),E.copy(_).add(A).add(w).divideScalar(3);let U=m(E);y(S,C+0,_,U),y(x,C+2,A,U),y(b,C+4,w,U)}}function y(_,A,w,E){E<0&&_.x===1&&(a[A]=_.x-1),w.x===0&&w.z===0&&(a[A]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ra=class n extends Xo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},aa=class n extends Wt{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new F,u=new Ge,f=new F,g=new F,y=new F,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let _=0;_<=t;_++){let A=i+_*h*s,w=Math.sin(A),E=Math.cos(A);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*w,d.y=e[S].y,d.z=e[S].x*E,a.push(d.x,d.y,d.z),u.x=_/t,u.y=S/(e.length-1),o.push(u.x,u.y);let x=l[3*S+0]*w,b=l[3*S+1],I=l[3*S+0]*E;c.push(x,b,I)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let w=A+_*e.length,E=w,S=w+e.length,x=w+e.length+1,b=w+1;r.push(E,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let A=0;A<c;A++){let w=A*d-r;g.push(w,-_,0),y.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let A=_+c*p,w=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;f.push(A,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class n extends Wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new F,g=new Ge;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,A=_,w=_+i+1,E=_+i+2,S=_+1;o.push(A,w,S),o.push(w,E,S)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qn=class n extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],A=p/i,w=a+A*o,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*r;d.x=-S*Math.cos(C),d.y=E,d.z=S*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(I+x,1-A),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let A=h[p][_+1],w=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&f.push(A,w,S),(p!==i-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oa=class n extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,g=new F;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,w=(s+1)*y+m;l.push(p,_,w),l.push(_,A,w)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(id(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function id(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ym(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var jd={clone:Ns,merge:vn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qo=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var la=class extends bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=e,o=2*t-i;break;case nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=e,l=2*i-t;break;case nh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,_=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,A=(-1-f)*m+(1.5+f)*y+.5*g,w=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+_*a[c+E]+A*a[l+E]+w*a[d+E];return r}},$o=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ko=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends is{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*u+g*2,_=d[p],A=d[p+1],w=e*u+g*2,E=h[w],S=h[w+1],x=bm(i,t,_,E,s);r[g]=Qd(x,y,A,S,m)}return r}};function Qd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Sm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function bm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Qd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Sm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wo(e.settings)&&(i.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case Qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wo(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Op(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function rd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Bo;var ss=class extends Vn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Qo.prototype.ValueTypeName="color";var el=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="number";var tl=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Vn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Wr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new il,sl=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jc=new pt,ad=new F,od=new F,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new F,To=new $n,xi=new F,ua=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,To,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Eo,To,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new F,ld=new Ge,cd=new Ge,an=class extends ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sh=class extends ha{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},da=class extends ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends ha{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ks=-90,js=1,mr=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ks,js,e,t);s.layers=this.layers,this.add(s);let r=new an(Ks,js,e,t);r.layers=this.layers,this.add(r);let a=new an(Ks,js,e,t);a.layers=this.layers,this.add(a);let o=new an(Ks,js,e,t);o.layers=this.layers,this.add(o);let l=new an(Ks,js,e,t);l.layers=this.layers,this.add(l);let c=new an(Ks,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",wm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",Em="[^"+Fh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Am=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Im=new RegExp("^"+Tm+Am+Rm+Cm+"$"),Pm=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],ah=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(i)||Ao.includes(t.objectIndex)||Ao.includes(s)||Ao.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=ah;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var hd=new pt,fa=class{constructor(e,t,i=0,s=1/0){this.ray=new hr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(ud),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,i,t);return i.sort(ud),i}};function ud(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)oh(r[a],e,t,!0)}}var lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Bh(n,e,t,i){let s=Lm(i);switch(t){case Th:return n*e;case ul:return n*e/s.components*s.byteLength;case dl:return n*e/s.components*s.byteLength;case cs:return n*e*2/s.components*s.byteLength;case fl:return n*e*2/s.components*s.byteLength;case Ah:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case pl:return n*e*4/s.components*s.byteLength;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case va:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:case _l:return Math.max(n,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(e,8)/2;case yl:case vl:case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Sa:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zl:case kl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ba:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(n){switch(n){case Dn:case Sh:return{byteLength:1,components:1};case xr:case bh:case ui:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case hi:case ll:case En:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zm(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let y=u[f],m=u[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let g=0,y=u.length;g<y;g++){let m=u[g];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,B0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ax=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:y0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:P0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:E0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:I0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Vg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},Ra=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Cs});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===Ps&&(t.minFilter=wn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new dt(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(n,e,t){return new Ra(n,{minFilter:Ps,generateMipmaps:e,type:ui,colorSpace:Xr,depthBuffer:t})}function Sr(n,e,t){return new Pn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:en,blending:Cs,depthTest:!1,depthWrite:!1})}function tf(n){return Sr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nf(n){return Sr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yx=256,sf=256,vx=512,Gh=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),yx),o=Math.min(2*a,sf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zl(a,!1,!1),i.texture.minFilter=wn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ea(s),sf),vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mx(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ce={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ri={basic:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:vn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:vn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:vn([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:vn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:vn([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:vn([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:vn([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:vn([Ce.lights,Ce.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ri.physical={uniforms:vn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Xl={r:0,b:0,g:0},Sx=new pt,wf=new $e;wf.set(-1,0,0,0,1,0,0,0,1);function bx(n,e,t,i,s,r){let a=new ze(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Hi||x===ls||x===ga||x===xa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Gh(n)),x.renderTarget=g.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(E){let S=!1,x=y(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new dt(new jn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ns(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wf),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new dt(new In(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ns(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,S){E.getRGB(Xl,Uh(n)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:p,addToRenderList:_,dispose:w}}function wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,k,D,L,H){let q=!1,V=d(U,L,D,k);r!==V&&(r=V,c(r.object)),q=f(U,L,D,H),q&&g(U,L,D,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,w(U,k,D,L),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,k,D,L){let H=L.wireframe===!0,q=i[k.id];q===void 0&&(q={},i[k.id]=q);let V=U.isInstancedMesh===!0?U.id:0,se=q[V];se===void 0&&(se={},q[V]=se);let J=se[D.id];J===void 0&&(J={},se[D.id]=J);let ae=J[H];return ae===void 0&&(ae=u(l()),J[H]=ae),ae}function u(U){let k=[],D=[],L=[];for(let H=0;H<t;H++)k[H]=0,D[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:L,object:U,attributes:{},index:null}}function f(U,k,D,L){let H=r.attributes,q=k.attributes,V=0,se=D.getAttributes();for(let J in se)if(se[J].location>=0){let ce=H[J],Ee=q[J];if(Ee===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),ce===void 0||ce.attribute!==Ee||Ee&&ce.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(U,k,D,L){let H={},q=k.attributes,V=0,se=D.getAttributes();for(let J in se)if(se[J].location>=0){let ce=q[J];ce===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));let Ee={};Ee.attribute=ce,ce&&ce.data&&(Ee.data=ce.data),H[J]=Ee,V++}r.attributes=H,r.attributesNum=V,r.index=L}function y(){let U=r.newAttributes;for(let k=0,D=U.length;k<D;k++)U[k]=0}function m(U){p(U,0)}function p(U,k){let D=r.newAttributes,L=r.enabledAttributes,H=r.attributeDivisors;D[U]=1,L[U]===0&&(n.enableVertexAttribArray(U),L[U]=1),H[U]!==k&&(n.vertexAttribDivisor(U,k),H[U]=k)}function _(){let U=r.newAttributes,k=r.enabledAttributes;for(let D=0,L=k.length;D<L;D++)k[D]!==U[D]&&(n.disableVertexAttribArray(D),k[D]=0)}function A(U,k,D,L,H,q,V){V===!0?n.vertexAttribIPointer(U,k,D,H,q):n.vertexAttribPointer(U,k,D,L,H,q)}function w(U,k,D,L){y();let H=L.attributes,q=D.getAttributes(),V=k.defaultAttributeValues;for(let se in q){let J=q[se];if(J.location>=0){let ae=H[se];if(ae===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor)),ae!==void 0){let ce=ae.normalized,Ee=ae.itemSize,He=e.get(ae);if(He===void 0)continue;let ne=He.buffer,be=He.type,Ie=He.bytesPerElement,ke=be===n.INT||be===n.UNSIGNED_INT||ae.gpuType===ll;if(ae.isInterleavedBufferAttribute){let Re=ae.data,je=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Ft=ae.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ve=0;Ve<J.locationSize;Ve++)p(J.location+Ve,Re.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ve=0;Ve<J.locationSize;Ve++)m(J.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ve=0;Ve<J.locationSize;Ve++)A(J.location+Ve,Ee/J.locationSize,be,ce,je*Ie,(Ft+Ee/J.locationSize*Ve)*Ie,ke)}else{if(ae.isInstancedBufferAttribute){for(let Re=0;Re<J.locationSize;Re++)p(J.location+Re,ae.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<J.locationSize;Re++)m(J.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Re=0;Re<J.locationSize;Re++)A(J.location+Re,Ee/J.locationSize,be,ce,Ee*Ie,Ee/J.locationSize*Re*Ie,ke)}}else if(V!==void 0){let ce=V[se];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(J.location,ce);break;case 3:n.vertexAttrib3fv(J.location,ce);break;case 4:n.vertexAttrib4fv(J.location,ce);break;default:n.vertexAttrib1fv(J.location,ce)}}}}_()}function E(){I();for(let U in i){let k=i[U];for(let D in k){let L=k[D];for(let H in L){let q=L[H];for(let V in q)h(q[V].object),delete q[V];delete L[H]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let D in k){let L=k[D];for(let H in L){let q=L[H];for(let V in q)h(q[V].object),delete q[V];delete L[H]}}delete i[U.id]}function x(U){for(let k in i){let D=i[k];for(let L in D){let H=D[L];if(H[U.id]===void 0)continue;let q=H[U.id];for(let V in q)h(q[V].object),delete q[V];delete H[U.id]}}}function b(U){for(let k in i){let D=i[k],L=U.isInstancedMesh===!0?U.id:0,H=D[L];if(H!==void 0){for(let q in H){let V=H[q];for(let se in V)h(V[se].object),delete V[se];delete H[q]}delete D[L],Object.keys(D).length===0&&delete i[k]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Ex(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==En&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:w,maxSamples:E,samples:S}}function Ax(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,A=_*4,w=p.clippingState||null;l.value=w,w=h(g,u,A,f);for(let E=0;E!==A;++E)w[E]=t[E];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,w=f;A!==y;++A,w+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var rf=256,Rx=3,Cx=20,Ef=256,Tf=16,Ix=3,Px=new F,Lx=new ze,Mr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Px}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Lx));let m=new mr(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rf,Ea(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===ls?this._setSize(e.image.length===0?rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),i=Math.log2(e)-Rx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Nx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ix)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ux());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Dx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nx(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ux(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ga||f===xa)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Ra(g.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ga||f===xa,y=f===Hi||f===ls;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Mr(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Mr(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ga?u.mapping=Hi:f===xa&&(u.mapping=ls),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ox(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yi("WebGLRenderer: "+i+" extension not supported."),s}}}function Bx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,A=m.count>=65535?cr:lr,w=new A(Math.ceil(_/3)*6,1),E=w.array;if(y!==null){let x=y.array;p=y.version;for(let b=0,I=0;b<_;b+=3){let C=x[b+0],U=x[b+1],k=x[b+2];E[I++]=C,E[I++]=U,E[I++]=U,E[I++]=k,E[I++]=k,E[I++]=C}}else{p=m.version;for(let x=0,b=0;x<_;x+=3){let I=x+0,C=x+1,U=x+2;E[b++]=I,E[b++]=C,E[b++]=C,E[b++]=U,E[b++]=U,E[b++]=I}}w.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,w)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function zx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Gx(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let w=o.attributes.position.count*A,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*d),x=new Zr(S,w,E,d);x.type=En,x.needsUpdate=!0;let b=A*4;for(let C=0;C<d;C++){let U=m[C],k=p[C],D=_[C],L=w*E*4*C;for(let H=0;H<U.count;H++){let q=H*b;f===!0&&(s.fromBufferAttribute(U,H),S[L+q+0]=s.x,S[L+q+1]=s.y,S[L+q+2]=s.z,S[L+q+3]=0),g===!0&&(s.fromBufferAttribute(k,H),S[L+q+4]=s.x,S[L+q+5]=s.y,S[L+q+6]=s.z,S[L+q+7]=0),y===!0&&(s.fromBufferAttribute(D,H),S[L+q+8]=s.x,S[L+q+9]=s.y,S[L+q+10]=s.z,S[L+q+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Ge(w,E)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Hx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Vx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Wx(n,e,t,i,s,r){let a=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let d=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,d),f=new da(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,A=[],w=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<A.length;b++){let I=A[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){A=S,w=A.length>0&&A[0].isRenderPass===!0;let x=a.width,b=a.height;A.length>0&&o===null&&(o=new Hn(x,b,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(x,b,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Gi(x,b),r===!0&&(c.format=Ti,c.type=Ls)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<A.length;C++){let U=A[C];U.setSize&&U.setSize(x,b),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ei&&A.length===0)return!1;if(_=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return w===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let I=a,C=o;for(let U=0;U<A.length;U++){let k=A[U];k.enabled!==!1&&(k.render(S,C,I,b),k.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,d.defines={},ut.getTransfer(g)===bt&&(d.defines.SRGB_TRANSFER="");let U=Vx[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Af=new cn,Rf=new Gi(1,1),Cf=new ea(1),If=new Zr,Pf=new Go,Lf=new Qr,af=[],of=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $l(n,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;hf.set(i),n.uniformMatrix2fv(this.addr,!1,hf),nn(t,i)}}function $x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;cf.set(i),n.uniformMatrix3fv(this.addr,!1,cf),nn(t,i)}}function Kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;lf.set(i),n.uniformMatrix4fv(this.addr,!1,lf),nn(t,i)}}function jx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Kl(n){return n.version===0&&(n.compareFunction=Ih,n.needsUpdate=!0),n}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kl(Rf):r=Af,t.setTexture2D(e||r,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pf,s)}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kl(Cf):r=Lf,t.setTextureCube(e||r,s)}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||If,s)}function h_(n){switch(n){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function f_(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function p_(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function m_(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g_(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x_(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function __(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function v_(n,e){n.uniform3iv(this.addr,e)}function M_(n,e){n.uniform4iv(this.addr,e)}function S_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function w_(n,e){n.uniform3uiv(this.addr,e)}function E_(n,e){n.uniform4uiv(this.addr,e)}function T_(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kl(Rf):a=Af;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pf,r[a])}function R_(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kl(Cf):a=Lf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C_(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||If,r[a])}function I_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}},Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},zh=/(\w+)(\])?(\[|\.)?/g;function uf(n,e){n.seq.push(e),n.map[e.id]=e}function P_(n,e,t){let i=n.name,s=i.length;for(zh.lastIndex=0;;){let r=zh.exec(i),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uf(t,c===void 0?new Hh(o,n,e):new Vh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wh(o),uf(t,d)),t=d}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);P_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function df(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L_=37297,D_=0;function N_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ff=new $e;function U_(n){ut._getMatrix(ff,ut.workingColorSpace,n);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case qr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(e),o)}else return r}function F_(n,e){let t=U_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[ma]:"ACESFilmic",[_h]:"AgX",[yh]:"Neutral",[xh]:"Custom"};function B_(n,e){let t=O_[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new F;function z_(){ut.getLuminanceCoefficients(ql);let n=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function G_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Aa(n){return n!==""}function mf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(n){return n.replace(V_,W_)}function W_(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(n){return n.replace(X_,q_)}function q_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Y_={[Rs]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Z_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[ls]:"ENVMAP_MODE_REFRACTION"};function $_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[al]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function j_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K_[n.combine]||"ENVMAP_BLENDING_NONE"}function Q_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$_(t),d=j_(t),u=k_(t),f=G_(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(y=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?at.tonemapping_pars_fragment:"",t.toneMapping!==Ei?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Xh(a),a=mf(a,t),a=gf(a,t),o=Xh(o),o=mf(o,t),o=gf(o,t),a=xf(a),o=xf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,A=p+m+o,w=df(s,s.VERTEX_SHADER,_),E=df(s,s.FRAGMENT_SHADER,A);s.attachShader(g,w),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(E)||"",L=U.trim(),H=k.trim(),q=D.trim(),V=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,E);else{let J=pf(s,w,"vertex"),ae=pf(s,E,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+J+`
`+ae)}else L!==""?Ye("WebGLProgram: Program Info Log:",L):(H===""||q==="")&&(se=!1);se&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),x=new vr(s,g),b=H_(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,L_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}var ey=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yh(e),t.set(e,i)),i}},Yh=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(n){return n===cs||n===Sa||n===ba}function ny(n,e,t,i,s,r){let a=new ar,o=new qh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,C,U,k){let D=C.fog,L=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,q),se=u[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ce=ae!==void 0?ae.length:0,Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let He,ne,be,Ie;if(se){let Ae=Ri[se];He=Ae.vertexShader,ne=Ae.fragmentShader}else{He=x.vertexShader,ne=x.fragmentShader;let Ae=o.getVertexShaderStage(x),Qe=o.getFragmentShaderStage(x);o.update(x,Ae,Qe),be=Ae.id,Ie=Qe.id}let ke=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),je=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Ve=!!x.map,gt=!!x.matcap,It=!!V,st=It&&V.isPMREMTexture===!0,Vt=!!x.aoMap,xt=!!x.lightMap,Rn=!!x.bumpMap&&x.wireframe===!1,Pt=!!x.normalMap,On=!!x.displacementMap,Kt=!!x.emissiveMap,jt=!!x.metalnessMap,Mn=!!x.roughnessMap,fn=x.anisotropy>0,N=x.clearcoat>0,Sn=x.diffuseRoughness>0,ot=x.dispersion>0,Tt=x.retroreflectivity>0,ge=x.iridescence>0,At=x.sheen>0,Be=x.transmission>0,Je=fn&&!!x.anisotropyMap,T=N&&!!x.clearcoatMap,M=N&&!!x.clearcoatNormalMap,X=N&&!!x.clearcoatRoughnessMap,de=Sn&&!!x.diffuseRoughnessMap,re=ge&&!!x.iridescenceMap,ve=ge&&!!x.iridescenceThicknessMap,we=At&&!!x.sheenColorMap,Q=At&&!!x.sheenRoughnessMap,K=!!x.specularMap,Me=!!x.specularColorMap,xe=!!x.specularIntensityMap,R=Be&&!!x.transmissionMap,Y=Be&&!!x.thicknessMap,oe=!!x.gradientMap,me=!!x.alphaMap,Se=x.alphaTest>0,Te=!!x.alphaHash,Xe=!!x.extensions,ue=Ei;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ue=n.toneMapping);let et=st?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Oe={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:ne,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:je,instancingColor:je&&U.instanceColor!==null,instancingMorph:je&&U.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:gt,envMap:It,envMapMode:It&&V.mapping,envMapPMREM:st,envMapMaxLod:st?et.length-1:null,envMapSize:st?et[0].width:null,aoMap:Vt,lightMap:xt,bumpMap:Rn,normalMap:Pt,displacementMap:On,emissiveMap:Kt,normalMapObjectSpace:Pt&&x.normalMapType===Od,normalMapTangentSpace:Pt&&x.normalMapType===wa,packedNormalMap:Pt&&x.normalMapType===wa&&ty(x.normalMap.format),metalnessMap:jt,roughnessMap:Mn,anisotropy:fn,anisotropyMap:Je,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:Sn,diffuseRoughnessMap:de,dispersion:ot,retroreflection:Tt,iridescence:ge,iridescenceMap:re,iridescenceThicknessMap:ve,sheen:At,sheenColorMap:we,sheenRoughnessMap:Q,specularMap:K,specularColorMap:Me,specularIntensityMap:xe,transmission:Be,transmissionMap:R,thicknessMap:Y,gradientMap:oe,opaque:x.transparent===!1&&x.blending===os&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:Te,combine:x.combine,mapUv:Ve&&f(x.map.channel),aoMapUv:Vt&&f(x.aoMap.channel),lightMapUv:xt&&f(x.lightMap.channel),bumpMapUv:Rn&&f(x.bumpMap.channel),normalMapUv:Pt&&f(x.normalMap.channel),displacementMapUv:On&&f(x.displacementMap.channel),emissiveMapUv:Kt&&f(x.emissiveMap.channel),metalnessMapUv:jt&&f(x.metalnessMap.channel),roughnessMapUv:Mn&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:Me&&f(x.specularColorMap.channel),specularIntensityMapUv:xe&&f(x.specularIntensityMap.channel),transmissionMapUv:R&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pt||fn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Ve||me),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ln,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],I;if(b){let C=Ri[b];I=jd.clone(C.uniforms)}else I=x.uniforms;return I}function A(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Q_(n,b,x,s),c.push(I),h.set(b,I)),I}function w(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function iy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},n[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function l(u,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let A=o(u,f,g,y,m,p);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(u,f,g,y,m,p){let _=o(u,f,g,y,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||sy),i.length>1&&i.sort(f||yf),s.length>1&&s.sort(f||yf)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ry(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new vf,n.set(i,[a])):s>=r.length?(a=new vf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ly=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hy(n){let e=new ay,t=oy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new pt,a=new pt;function o(c){let h=0,d=0,u=0,f=0,g=0,y=0,m=0,p=0,_=0,A=0,w=0,E=0,S=0,x=0,b=0,I=0;c.sort(cy);for(let U=0,k=c.length;U<k;U++){let D=c[U],L=D.color,H=D.intensity,q=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===cs?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*H,d+=L.g*H,u+=L.b*H;else if(D.isSunLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,ae=t.get(D);ae.shadowIntensity=J.intensity,ae.shadowBias=J.bias,ae.shadowNormalBias=J.normalBias,ae.shadowRadius=J.radius,ae.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=ae,i.sunShadowMap[g]=V;let ce=J.getViewportCount();for(let Ee=0;Ee<ce;Ee++)i.sunShadowMatrix[y+Ee]=J.getMatrix(Ee),i.sunShadowCascade[y+Ee]=J._cascadeData[Ee];y+=ce,g++}i.sun[f]=se,f++}else if(D.isDirectionalLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,ae=t.get(D);ae.shadowIntensity=J.intensity,ae.shadowBias=J.bias,ae.shadowNormalBias=J.normalBias,ae.shadowRadius=J.radius,ae.shadowMapSize=J.mapSize,i.directionalShadow[m]=ae,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=se,m++}else if(D.isSpotLight){let se=e.get(D);se.position.setFromMatrixPosition(D.matrixWorld),se.color.copy(L).multiplyScalar(H),se.distance=q,se.coneCos=Math.cos(D.angle),se.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),se.decay=D.decay,i.spot[_]=se;let J=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,J.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[_]=J.matrix,D.castShadow){let ae=t.get(D);ae.shadowIntensity=J.intensity,ae.shadowBias=J.bias,ae.shadowNormalBias=J.normalBias,ae.shadowRadius=J.radius,ae.shadowMapSize=J.mapSize,i.spotShadow[_]=ae,i.spotShadowMap[_]=V,x++}_++}else if(D.isRectAreaLight){let se=e.get(D);se.color.copy(L).multiplyScalar(H),se.halfWidth.set(D.width*.5,0,0),se.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=se,A++}else if(D.isPointLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),se.distance=D.distance,se.decay=D.decay,D.castShadow){let J=D.shadow,ae=t.get(D);ae.shadowIntensity=J.intensity,ae.shadowBias=J.bias,ae.shadowNormalBias=J.normalBias,ae.shadowRadius=J.radius,ae.shadowMapSize=J.mapSize,ae.shadowCameraNear=J.camera.near,ae.shadowCameraFar=J.camera.far,i.pointShadow[p]=ae,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=se,p++}else if(D.isHemisphereLight){let se=e.get(D);se.skyColor.copy(D.color).multiplyScalar(H),se.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[w]=se,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==A||C.hemiLength!==w||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=A,i.point.length=p,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=_,C.rectAreaLength=A,C.hemiLength=w,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=b,i.version=ly++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let w=c[_];if(w.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(w.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Mf(n){let e=new hy(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function uy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mf(n),e.set(s,[o])):r>=a.length?(o=new Mf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,py=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],my=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sf=new pt,Ta=new F,kh=new F;function gy(n,e,t){let i=new ns,s=new Ge,r=new Ge,a=new Ct,o=new Yo,l=new Zo,c={},h=t.maxTextureSize,d={[as]:en,[en]:as,[Ln]:Ln},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let p=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===pd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=S.length;L<H;L++){let q=S[L],V=q.shadow;if(V===void 0){Ye("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===gr){if(q.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Hn(s.x,s.y,{format:cs,type:ui,minFilter:wn,magFilter:wn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Gi(s.x,s.y,En),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=vi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt}else q.isPointLight?(V.map=new Ra(s.x),V.map.depthTexture=new ea(s.x,hi)):(V.map=new Hn(s.x,s.y),V.map.depthTexture=new Gi(s.x,s.y,hi)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=vi,this.type===Rs?(V.map.depthTexture.compareFunction=J?Ch:Rh,V.map.depthTexture.minFilter=wn,V.map.depthTexture.magFilter=wn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ae=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let ce=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Ee=0;Ee<ae;Ee++){let He=V.getCamera(Ee);if(q.isPointLight){let ne=V.camera,be=V.matrix,Ie=q.distance||ne.far;Ie!==ne.far&&(ne.far=Ie,ne.updateProjectionMatrix()),Ta.setFromMatrixPosition(q.matrixWorld),ne.position.copy(Ta),kh.copy(ne.position),kh.add(py[Ee]),ne.up.copy(my[Ee]),ne.lookAt(kh),ne.updateMatrixWorld(),be.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Sf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sf,ne.coordinateSystem,ne.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(V.map),n.clear());let ne=V.getViewport(Ee);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(a)}i=V.getFrustum(Ee),w(x,b,He,q,ce,this.type)}V.isPointLightShadow!==!0&&this.type===gr&&_(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,U)};function _(S,x){let b=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hn(s.x,s.y,{format:cs,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,b,f,y,null)}function A(S,x,b,I){let C=null,U=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,D=x.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let H=L[D];H===void 0&&(H=C.clone(),L[D]=H,x.addEventListener("dispose",E)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,I===gr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=b}return C}function w(S,x,b,I,C,U){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===gr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=e.update(S),H=S.material;if(Array.isArray(H)){let q=L.groups;for(let V=0,se=q.length;V<se;V++){let J=q[V],ae=H[J.materialIndex];if(ae&&ae.visible){let ce=A(S,ae,I,U);S.onBeforeShadow(n,S,x,b,L,ce,J),n.renderBufferDirect(b,null,L,ce,S,J),S.onAfterShadow(n,S,x,b,L,ce,J)}}}else if(H.visible){let q=A(S,H,I,U);S.onBeforeShadow(n,S,x,b,L,q,null),n.renderBufferDirect(b,null,L,q,S,null),S.onAfterShadow(n,S,x,b,L,q,null)}}let D=S.children;for(let L=0,H=D.length;L<H;L++)w(D[L],x,b,I,C,U)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function xy(n,e){function t(){let R=!1,Y=new Ct,oe=null,me=new Ct(0,0,0,0);return{setMask:function(Se){oe!==Se&&!R&&(n.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){R=Se},setClear:function(Se,Te,Xe,ue,et){et===!0&&(Se*=ue,Te*=ue,Xe*=ue),Y.set(Se,Te,Xe,ue),me.equals(Y)===!1&&(n.clearColor(Se,Te,Xe,ue),me.copy(Y))},reset:function(){R=!1,oe=null,me.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,oe=null,me=null,Se=null;return{setReversed:function(Te){if(Y!==Te){let Xe=e.get("EXT_clip_control");Te?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Y=Te;let ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return Y},setTest:function(Te){Te?Re(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!R&&(n.depthMask(Te),oe=Te)},setFunc:function(Te){if(Y&&(Te=Zd[Te]),me!==Te){switch(Te){case Io:n.depthFunc(n.NEVER);break;case Po:n.depthFunc(n.ALWAYS);break;case Lo:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case Do:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case Fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Te}},setLocked:function(Te){R=Te},setClear:function(Te){Se!==Te&&(Se=Te,Y&&(Te=1-Te),n.clearDepth(Te))},reset:function(){R=!1,oe=null,me=null,Se=null,Y=!1}}}function s(){let R=!1,Y=null,oe=null,me=null,Se=null,Te=null,Xe=null,ue=null,et=null;return{setTest:function(Oe){R||(Oe?Re(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(Oe){Y!==Oe&&!R&&(n.stencilMask(Oe),Y=Oe)},setFunc:function(Oe,Ae,Qe){(oe!==Oe||me!==Ae||Se!==Qe)&&(n.stencilFunc(Oe,Ae,Qe),oe=Oe,me=Ae,Se=Qe)},setOp:function(Oe,Ae,Qe){(Te!==Oe||Xe!==Ae||ue!==Qe)&&(n.stencilOp(Oe,Ae,Qe),Te=Oe,Xe=Ae,ue=Qe)},setLocked:function(Oe){R=Oe},setClear:function(Oe){et!==Oe&&(n.clearStencil(Oe),et=Oe)},reset:function(){R=!1,Y=null,oe=null,me=null,Se=null,Te=null,Xe=null,ue=null,et=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,A=null,w=null,E=null,S=null,x=null,b=new ze(0,0,0),I=0,C=!1,U=null,k=null,D=null,L=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=se>=2);let ae=null,ce={},Ee=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),ne=new Ct().fromArray(Ee),be=new Ct().fromArray(He);function Ie(R,Y,oe,me){let Se=new Uint8Array(4),Te=n.createTexture();n.bindTexture(R,Te),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<oe;Xe++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(Y+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Te}let ke={};ke[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(n.DEPTH_TEST),a.setFunc(er),Pt(!1),On(ch),Re(n.CULL_FACE),xt(Cs);function Re(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function je(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Ft(R,Y){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[R]===Y?!1:(n.bindFramebuffer(R,Y),u[R]=Y,!0)}function Ve(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function gt(R,Y){let oe=g,me=!1;if(R){oe=f.get(Y),oe===void 0&&(oe=[],f.set(Y,oe));let Se=R.textures;if(oe.length!==Se.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Xe=Se.length;Te<Xe;Te++)oe[Te]=n.COLOR_ATTACHMENT0+Te;oe.length=Se.length,me=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,me=!0);me&&n.drawBuffers(oe)}function It(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let st={[Is]:n.FUNC_ADD,[gd]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};st[_d]=n.MIN,st[yd]=n.MAX;let Vt={[vd]:n.ZERO,[Md]:n.ONE,[Sd]:n.SRC_COLOR,[dh]:n.SRC_ALPHA,[Rd]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[wd]:n.DST_ALPHA,[bd]:n.ONE_MINUS_SRC_COLOR,[fh]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[Ed]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(R,Y,oe,me,Se,Te,Xe,ue,et,Oe){if(R===Cs){m===!0&&(je(n.BLEND),m=!1);return}if(m===!1&&(Re(n.BLEND),m=!0),R!==md){if(R!==p||Oe!==C){if((_!==Is||E!==Is)&&(n.blendEquation(n.FUNC_ADD),_=Is,E=Is),Oe)switch(R){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",R);break}else switch(R){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",R);break}A=null,w=null,S=null,x=null,b.set(0,0,0),I=0,p=R,C=Oe}return}Se=Se||Y,Te=Te||oe,Xe=Xe||me,(Y!==_||Se!==E)&&(n.blendEquationSeparate(st[Y],st[Se]),_=Y,E=Se),(oe!==A||me!==w||Te!==S||Xe!==x)&&(n.blendFuncSeparate(Vt[oe],Vt[me],Vt[Te],Vt[Xe]),A=oe,w=me,S=Te,x=Xe),(ue.equals(b)===!1||et!==I)&&(n.blendColor(ue.r,ue.g,ue.b,et),b.copy(ue),I=et),p=R,C=!1}function Rn(R,Y){R.side===Ln?je(n.CULL_FACE):Re(n.CULL_FACE);let oe=R.side===en;Y&&(oe=!oe),Pt(oe),R.blending===os&&R.transparent===!1?xt(Cs):xt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let me=R.stencilWrite;o.setTest(me),me&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),jt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function On(R){R!==dd?(Re(n.CULL_FACE),R!==k&&(R===ch?n.cullFace(n.BACK):R===fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),k=R}function Kt(R){R!==D&&(V&&n.lineWidth(R),D=R)}function jt(R,Y,oe){R?(Re(n.POLYGON_OFFSET_FILL),(L!==Y||H!==oe)&&(L=Y,H=oe,a.getReversed()&&(Y=-Y,oe=-oe),n.polygonOffset(Y,oe))):je(n.POLYGON_OFFSET_FILL)}function Mn(R){R?Re(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function fn(R){R===void 0&&(R=n.TEXTURE0+q-1),ae!==R&&(n.activeTexture(R),ae=R)}function N(R,Y,oe){oe===void 0&&(ae===null?oe=n.TEXTURE0+q-1:oe=ae);let me=ce[oe];me===void 0&&(me={type:void 0,texture:void 0},ce[oe]=me),(me.type!==R||me.texture!==Y)&&(ae!==oe&&(n.activeTexture(oe),ae=oe),n.bindTexture(R,Y||ke[R]),me.type=R,me.texture=Y)}function Sn(){let R=ce[ae];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ot(){try{n.compressedTexImage2D(...arguments)}catch(R){qe("WebGLState:",R)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(R){qe("WebGLState:",R)}}function ge(){try{n.texSubImage2D(...arguments)}catch(R){qe("WebGLState:",R)}}function At(){try{n.texSubImage3D(...arguments)}catch(R){qe("WebGLState:",R)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(R){qe("WebGLState:",R)}}function Je(){try{n.compressedTexSubImage3D(...arguments)}catch(R){qe("WebGLState:",R)}}function T(){try{n.texStorage2D(...arguments)}catch(R){qe("WebGLState:",R)}}function M(){try{n.texStorage3D(...arguments)}catch(R){qe("WebGLState:",R)}}function X(){try{n.texImage2D(...arguments)}catch(R){qe("WebGLState:",R)}}function de(){try{n.texImage3D(...arguments)}catch(R){qe("WebGLState:",R)}}function re(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function ve(R,Y){d[R]!==Y&&(n.pixelStorei(R,Y),d[R]=Y)}function we(R){ne.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),ne.copy(R))}function Q(R){be.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),be.copy(R))}function K(R,Y){let oe=c.get(Y);oe===void 0&&(oe=new WeakMap,c.set(Y,oe));let me=oe.get(R);me===void 0&&(me=n.getUniformBlockIndex(Y,R.name),n.uniformBlockBinding(Y,me,me),oe.set(R,me))}function Me(R,Y,oe){let Se=c.get(Y).get(R);l[Se]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,oe),l[Se]=oe)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,ce={},u={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,A=null,w=null,E=null,S=null,x=null,b=new ze(0,0,0),I=0,C=!1,U=null,k=null,D=null,L=null,H=null,ne.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:je,bindFramebuffer:Ft,getBoundFramebuffer:Ve,drawBuffers:gt,useProgram:It,setBlending:xt,setMaterial:Rn,setFlipSided:Pt,setCullFace:On,setLineWidth:Kt,setPolygonOffset:jt,setScissorTest:Mn,activeTexture:fn,bindTexture:N,unbindTexture:Sn,compressedTexImage2D:ot,compressedTexImage3D:Tt,texImage2D:X,texImage3D:de,pixelStorei:ve,getParameter:re,updateUBOMapping:K,uniformBlockBinding:Me,texStorage2D:T,texStorage3D:M,texSubImage2D:ge,texSubImage3D:At,compressedTexSubImage2D:Be,compressedTexSubImage3D:Je,scissor:we,viewport:Q,reset:xe}}function _y(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,M){return m?new OffscreenCanvas(T,M):Yr("canvas")}function _(T,M,X){let de=1,re=Je(T);if((re.width>X||re.height>X)&&(de=X/Math.max(re.width,re.height)),de<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ve=Math.floor(de*re.width),we=Math.floor(de*re.height);u===void 0&&(u=p(ve,we));let Q=M?p(ve,we):u;return Q.width=ve,Q.height=we,Q.getContext("2d").drawImage(T,0,0,ve,we),Ye("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ve+"x"+we+")."),Q}else return"data"in T&&Ye("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function A(T){return T.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,M,X,de,re,ve=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let we;de&&(we=e.get("EXT_texture_norm16"),we||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8),X===n.UNSIGNED_SHORT&&we&&(Q=we.R16_EXT),X===n.SHORT&&we&&(Q=we.R16_SNORM_EXT)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),M===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8),X===n.UNSIGNED_SHORT&&we&&(Q=we.RG16_EXT),X===n.SHORT&&we&&(Q=we.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(X===n.UNSIGNED_SHORT&&we&&(Q=we.RGB16_EXT),X===n.SHORT&&we&&(Q=we.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let K=ve?qr:ut.getTransfer(re);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=K===bt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&we&&(Q=we.RGBA16_EXT),X===n.SHORT&&we&&(Q=we.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(T,M){let X;return T?M===null||M===hi||M===Ls?X=n.DEPTH24_STENCIL8:M===En?X=n.DEPTH32F_STENCIL8:M===xr&&(X=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hi||M===Ls?X=n.DEPTH_COMPONENT24:M===En?X=n.DEPTH_COMPONENT32F:M===xr&&(X=n.DEPTH_COMPONENT16),X}function b(T,M){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==kt&&T.minFilter!==wn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function I(T){let M=new WeakRef(T);i.get(T).__ref=M,g.add(M),y.register(T,M,M)}function C(T){let M=i.get(T).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function U(T){D(T.target)}function k(T){L(T.target)}function D(T){T.removeEventListener("dispose",U),C(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function L(T){T.removeEventListener("dispose",k),C(T),se(T)}function H(){for(let T of g){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):D(M))}g.clear(),d.clear()}function q(T){let M=i.get(T);if(M.__webglInit===void 0)return;let X=T.source,de=f.get(X);if(de){let re=de[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&V(T),Object.keys(de).length===0&&f.delete(X)}i.remove(T)}function V(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let X=T.source,de=f.get(X);delete de[M.__cacheKey],a.memory.textures--}function se(T){let M=i.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&D(X),T.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let ve=0;ve<M.__webglFramebuffer[re].length;ve++)n.deleteFramebuffer(M.__webglFramebuffer[re][ve]);else n.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)n.deleteFramebuffer(M.__webglFramebuffer[re]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let de=T.textures;for(let re=0,ve=de.length;re<ve;re++){let we=i.get(de[re]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(de[re])}i.remove(T)}let J=0;function ae(){J=0}function ce(){return J}function Ee(T){J=T}function He(){let T=J;return T>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function ne(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function be(T,M){let X=i.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&X.__version!==T.version){let de=T.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(X,T,M);return}}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function Ie(T,M){let X=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){xt(X,T,M);return}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function ke(T,M){let X=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){xt(X,T,M);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function Re(T,M){let X=i.get(T);if(T.version>0&&X.__version!==T.version){Rn(X,T,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let je={[tr]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},Ft={[kt]:n.NEAREST,[ol]:n.NEAREST_MIPMAP_NEAREST,[Mh]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Ud]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},Ve={[zd]:n.NEVER,[Ih]:n.ALWAYS,[kd]:n.LESS,[Rh]:n.LEQUAL,[Gd]:n.EQUAL,[Ch]:n.GEQUAL,[Hd]:n.GREATER,[Vd]:n.NOTEQUAL};function gt(T,M){let X=M.magFilter,de=M.minFilter;if(M.type===En&&M.format!==vi&&M.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((X!==kt||de!==kt&&de!==ol)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=kt,de=de!==kt&&de!==wn&&M.mipmaps.length>0?ol:kt),n.texParameteri(T,n.TEXTURE_WRAP_S,je[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,je[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,je[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ft[X]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ft[de]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kt||M.minFilter!==Mh&&M.minFilter!==Ps||M.type===En&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function It(T,M){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",U),I(M));let de=M.source,re=f.get(de);re===void 0&&(re={},f.set(de,re));let ve=ne(M);if(ve!==T.__cacheKey){re[ve]===void 0&&(re[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[ve].usedTimes++;let we=re[T.__cacheKey];we!==void 0&&(re[T.__cacheKey].usedTimes--,we.usedTimes===0&&V(M)),T.__cacheKey=ve,T.__webglTexture=re[ve].texture}return X}function st(T,M,X){return Math.floor(Math.floor(T/X)/M)}function Vt(T,M,X,de){let ve=T.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,X,de,M.data);else{ve.sort((xe,R)=>xe.start-R.start);let we=0;for(let xe=1;xe<ve.length;xe++){let R=ve[we],Y=ve[xe],oe=R.start+R.count,me=st(Y.start,M.width,4),Se=st(R.start,M.width,4);Y.start<=oe+1&&me===Se&&st(Y.start+Y.count-1,M.width,4)===me?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++we,ve[we]=Y)}ve.length=we+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let xe=0,R=ve.length;xe<R;xe++){let Y=ve[xe],oe=Math.floor(Y.start/4),me=Math.ceil(Y.count/4),Se=oe%M.width,Te=Math.floor(oe/M.width),Xe=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Se,Te,Xe,ue,X,de,M.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function xt(T,M,X){let de=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(de=n.TEXTURE_3D);let re=It(T,M),ve=M.source;t.bindTexture(de,T.__webglTexture,n.TEXTURE0+X);let we=i.get(ve);if(ve.version!==we.__version||re===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=ut.getPrimaries(ut.workingColorSpace),et=M.colorSpace===Vi?null:ut.getPrimaries(M.colorSpace),Oe=M.colorSpace===Vi||ue===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let K=_(M.image,!1,s.maxTextureSize);K=Be(M,K);let Me=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),R=S(M.internalFormat,Me,xe,M.normalized,M.colorSpace,M.isVideoTexture);gt(de,M);let Y,oe=M.mipmaps,me=M.isVideoTexture!==!0,Se=we.__version===void 0||re===!0,Te=ve.dataReady,Xe=b(M,K);if(M.isDepthTexture)R=x(M.format===Ti,M.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,R,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,Me,xe,null));else if(M.isDataTexture)if(oe.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Xe,R,oe[0].width,oe[0].height);for(let ue=0,et=oe.length;ue<et;ue++)Y=oe[ue],me?Te&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Me,xe,Y.data):t.texImage2D(n.TEXTURE_2D,ue,R,Y.width,Y.height,0,Me,xe,Y.data);M.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Xe,R,K.width,K.height),Te&&Vt(M,K,Me,xe)):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,Me,xe,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,R,oe[0].width,oe[0].height,K.depth);for(let ue=0,et=oe.length;ue<et;ue++)if(Y=oe[ue],M.format!==di)if(Me!==null)if(me){if(Te)if(M.layerUpdates.size>0){let Oe=Bh(Y.width,Y.height,M.format,M.type);for(let Ae of M.layerUpdates){let Qe=Y.data.subarray(Ae*Oe/Y.data.BYTES_PER_ELEMENT,(Ae+1)*Oe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ae,Y.width,Y.height,1,Me,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,K.depth,Me,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,R,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,K.depth,Me,xe,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,R,Y.width,Y.height,K.depth,0,Me,xe,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Xe,R,oe[0].width,oe[0].height);for(let ue=0,et=oe.length;ue<et;ue++)Y=oe[ue],M.format!==di?Me!==null?me?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Me,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,R,Y.width,Y.height,0,Y.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Te&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,Me,xe,Y.data):t.texImage2D(n.TEXTURE_2D,ue,R,Y.width,Y.height,0,Me,xe,Y.data)}else if(M.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,R,K.width,K.height,K.depth),Te)if(M.layerUpdates.size>0){let ue=Bh(K.width,K.height,M.format,M.type);for(let et of M.layerUpdates){let Oe=K.data.subarray(et*ue/K.data.BYTES_PER_ELEMENT,(et+1)*ue/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,K.width,K.height,1,Me,xe,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Me,xe,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,Me,xe,K.data);else if(M.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Xe,R,K.width,K.height,K.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Me,xe,K.data)):t.texImage3D(n.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,Me,xe,K.data);else if(M.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Xe,R,K.width,K.height);else{let ue=K.width,et=K.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,R,ue,et,0,Me,xe,null),ue>>=1,et>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ue){ue.appendChild(K),d.add(M),ue.onpaint=Qe=>{let zt=Qe.changedElements;for(let Bn of d)zt.includes(Bn.image)&&(Bn.needsUpdate=!0)},ue.requestPaint();return}let et;try{et=ue.getElementImageDefaultSize(K)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ue.requestPaint();return}let Oe=Math.ceil(et.width),Ae=Math.ceil(et.height);if(Oe===0||Ae===0)return;(Se||T.__width!==Oe||T.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Oe,T.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Oe,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(me&&Se){let ue=Je(oe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,R,ue.width,ue.height)}for(let ue=0,et=oe.length;ue<et;ue++)Y=oe[ue],me?Te&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me,xe,Y):t.texImage2D(n.TEXTURE_2D,ue,R,Me,xe,Y);M.generateMipmaps=!1}else if(me){if(Se){let ue=Je(K);t.texStorage2D(n.TEXTURE_2D,Xe,R,ue.width,ue.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,xe,K)}else t.texImage2D(n.TEXTURE_2D,0,R,Me,xe,K);A(M)&&M.mipmapsAutoUpdate===!0&&w(de),we.__version=ve.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Rn(T,M,X){if(M.image.length!==6)return;let de=It(T,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+X);let ve=i.get(re);if(re.version!==ve.__version||de===!0){t.activeTexture(n.TEXTURE0+X);let we=ut.getPrimaries(ut.workingColorSpace),Q=M.colorSpace===Vi?null:ut.getPrimaries(M.colorSpace),K=M.colorSpace===Vi||we===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Me=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,R=[];for(let Ae=0;Ae<6;Ae++)!Me&&!xe?R[Ae]=_(M.image[Ae],!0,s.maxCubemapSize):R[Ae]=xe?M.image[Ae].image:M.image[Ae],R[Ae]=Be(M,R[Ae]);let Y=R[0],oe=r.convert(M.format,M.colorSpace),me=r.convert(M.type),Se=S(M.internalFormat,oe,me,M.normalized,M.colorSpace),Te=M.isVideoTexture!==!0,Xe=ve.__version===void 0||de===!0,ue=re.dataReady,et=b(M,Y);gt(n.TEXTURE_CUBE_MAP,M);let Oe;if(M.isDepthTexture){if(Se=x(M.format===Ti,M.type),Xe)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,Y.width,Y.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,Y.width,Y.height,0,oe,me,null)}else if(Me){Te&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Se,Y.width,Y.height);for(let Ae=0;Ae<6;Ae++){Oe=R[Ae].mipmaps;for(let Qe=0;Qe<Oe.length;Qe++){let zt=Oe[Qe];M.format!==di?oe!==null?Te?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,zt.width,zt.height,oe,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,Se,zt.width,zt.height,0,zt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,zt.width,zt.height,oe,me,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,Se,zt.width,zt.height,0,oe,me,zt.data)}}}else{if(Oe=M.mipmaps,Te&&Xe){Oe.length>0&&et++;let Ae=Je(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(xe){Te?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,R[Ae].width,R[Ae].height,oe,me,R[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,R[Ae].width,R[Ae].height,0,oe,me,R[Ae].data);for(let Qe=0;Qe<Oe.length;Qe++){let Bn=Oe[Qe].image[Ae].image;Te?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Bn.width,Bn.height,oe,me,Bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,Se,Bn.width,Bn.height,0,oe,me,Bn.data)}}else{Te?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe,me,R[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,oe,me,R[Ae]);for(let Qe=0;Qe<Oe.length;Qe++){let zt=Oe[Qe];Te?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,oe,me,zt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,Se,oe,me,zt.image[Ae])}}}A(M)&&M.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ve.__version=re.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Pt(T,M,X,de,re,ve){let we=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),K=S(X.internalFormat,we,Q,X.normalized,X.colorSpace),Me=i.get(M),xe=i.get(X);if(xe.__renderTarget=M,!Me.__hasExternalTextures){let R=Math.max(1,M.width>>ve),Y=Math.max(1,M.height>>ve);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ve,K,R,Y,M.depth,0,we,Q,null):t.texImage2D(re,ve,K,R,Y,0,we,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,re,xe.__webglTexture,0,Tt(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,re,xe.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function On(T,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let de=M.depthTexture,re=de&&de.isDepthTexture?de.type:null,ve=x(M.stencilBuffer,re),we=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(M),ve,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(M),ve,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ve,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,T)}else{let de=M.textures;for(let re=0;re<de.length;re++){let ve=de[re],we=r.convert(ve.format,ve.colorSpace),Q=r.convert(ve.type),K=S(ve.internalFormat,we,Q,ve.normalized,ve.colorSpace);ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(M),K,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(T,M,X){let de=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(M.depthTexture);re.__renderTarget=M;let ve=de?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||ve.width!==M.width||ve.height!==M.height)&&(ve.width=M.width,ve.height=M.height,M.depthTexture.needsUpdate=!0),de?Re(M.depthTexture,0):be(M.depthTexture,0);let we=re.__webglTexture,Q=Tt(M),K=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Me=M.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===vi)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,K,we,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Me,K,we,0);else if(M.depthTexture.format===Ti)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,K,we,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Me,K,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(T){let M=i.get(T),X=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let de=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),de){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,de.removeEventListener("dispose",re)};de.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=de}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)Kt(M.__webglFramebuffer[de],T,de);else T.texture.mipmaps.length>0?Kt(M.__webglFramebuffer[0],T,0):Kt(M.__webglFramebuffer,T,0);else if(X){M.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[de]),M.__webglDepthbuffer[de]===void 0)M.__webglDepthbuffer[de]=n.createRenderbuffer(),On(M.__webglDepthbuffer[de],T,!1);else{let re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ve)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),On(M.__webglDepthbuffer,T,!1);else{let re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(T,M,X){let de=i.get(T);M!==void 0&&Pt(de.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&jt(T)}function fn(T){let M=T.texture,X=i.get(T),de=i.get(M);T.addEventListener("dispose",k),I(T);let re=T.textures,ve=T.isWebGLCubeRenderTarget===!0,we=re.length>1;if(we||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=M.version,a.memory.textures++),ve){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let K=0;K<M.mipmaps.length;K++)X.__webglFramebuffer[Q][K]=n.createFramebuffer()}else X.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)X.__webglFramebuffer[Q]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(we)for(let Q=0,K=re.length;Q<K;Q++){let Me=i.get(re[Q]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ge(T)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let K=re[Q];X.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let Me=r.convert(K.format,K.colorSpace),xe=r.convert(K.type),R=S(K.internalFormat,Me,xe,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),Y=Tt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,R,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),On(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),gt(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Pt(X.__webglFramebuffer[Q][K],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,K);else Pt(X.__webglFramebuffer[Q],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(M)?w(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(we){for(let Q=0,K=re.length;Q<K;Q++){let Me=re[Q],xe=i.get(Me),R=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,xe.__webglTexture),gt(R,Me),Pt(X.__webglFramebuffer,T,Me,n.COLOR_ATTACHMENT0+Q,R,0),A(Me)&&w(R)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,de.__webglTexture),gt(Q,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Pt(X.__webglFramebuffer[K],T,M,n.COLOR_ATTACHMENT0,Q,K);else Pt(X.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,Q,0);A(M)?w(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&jt(T)}function N(T){let M=T.textures;for(let X=0,de=M.length;X<de;X++){let re=M[X];if(A(re)&&re.mipmapsAutoUpdate===!0){let ve=E(T),we=i.get(re).__webglTexture;t.bindTexture(ve,we),w(ve),t.unbindTexture()}}}let Sn=[];function ot(T){if(T.samples>0){if(ge(T)===!1){let M=T.textures,X=T.width,de=T.height,re=n.COLOR_BUFFER_BIT,ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(T),Q=M.length>1;if(Q)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let xe=i.get(M[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,X,de,0,0,X,de,re,n.NEAREST),l===!0&&(Sn.length=0,Sn.push(n.COLOR_ATTACHMENT0+Me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Sn.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let xe=i.get(M[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Tt(T){return Math.min(s.maxSamples,T.samples)}function ge(T){let M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function At(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Be(T,M){let X=T.colorSpace,de=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==Xr&&X!==Vi&&(ut.getTransfer(X)===bt?(de!==di||re!==Dn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",X)),M}function Je(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ae,this.getTextureUnits=ce,this.setTextureUnits=Ee,this.setTexture2D=be,this.setTexture2DArray=Ie,this.setTexture3D=ke,this.setTextureCube=Re,this.rebindTextures=Mn,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ge,this.dispose=H}function yy(n,e){function t(i,s=Vi){let r,a=ut.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return n.BYTE;if(i===bh)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===Ah)return n.RGB;if(i===di)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===_a||i===ya||i===va||i===Ma)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===vl||i===Ml||i===Sl||i===bl||i===Sa||i===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===vl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return r.COMPRESSED_RG11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===kl||i===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Vl||i===ba||i===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Zh,p={},_=t.getContextAttributes(),A=null,w=null,E=[],S=[],x=new Ge,b=null,I=null,C=new an;C.viewport=new Ct;let U=new an;U.viewport=new Ct;let k=[C,U],D=new rl,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let be=E[ne];return be===void 0&&(be=new or,E[ne]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ne){let be=E[ne];return be===void 0&&(be=new or,E[ne]=be),be.getGripSpace()},this.getHand=function(ne){let be=E[ne];return be===void 0&&(be=new or,E[ne]=be),be.getHandSpace()};function q(ne){let be=S.indexOf(ne.inputSource);if(be===-1)return;let Ie=E[be];Ie!==void 0&&(Ie.update(ne.inputSource,ne.frame,c||a),Ie.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let ne=0;ne<E.length;ne++){let be=S[ne];be!==null&&(S[ne]=null,E[ne].disconnect(be))}L=null,H=null,m.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,w=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){let ne=I.camera;ne.fov=I.fov,ne.zoom=I.zoom,ne.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ke=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?Ti:vi,ke=_.stencil?Ls:hi);let je={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Hn(u.textureWidth,u.textureHeight,{format:di,type:Dn,depthTexture:new Gi(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Hn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(ne){for(let be=0;be<ne.removed.length;be++){let Ie=ne.removed[be],ke=S.indexOf(Ie);ke>=0&&(S[ke]=null,E[ke].disconnect(Ie))}for(let be=0;be<ne.added.length;be++){let Ie=ne.added[be],ke=S.indexOf(Ie);if(ke===-1){for(let je=0;je<E.length;je++)if(je>=S.length){S.push(Ie),ke=je;break}else if(S[je]===null){S[je]=Ie,ke=je;break}if(ke===-1)break}let Re=E[ke];Re&&Re.connect(Ie)}}function J(ne,be){be===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(be.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let be=ne.near,Ie=ne.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),D.near=U.near=C.near=be,D.far=U.far=C.far=Ie,(L!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,H=D.far),D.layers.mask=ne.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let ke=ne.parent,Re=D.cameras;J(D,ke);for(let je=0;je<Re.length;je++)J(Re[je],ke);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&ne.isPerspectiveCamera&&(I={camera:ne,fov:ne.fov,zoom:ne.zoom}),ae(ne,D,ke)};function ae(ne,be,Ie){Ie===null?ne.matrix.copy(be.matrixWorld):(ne.matrix.copy(Ie.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(be.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(be.projectionMatrix),ne.projectionMatrixInverse.copy(be.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=sr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(ne){return p[ne]};let ce=null;function Ee(ne,be){if(h=be.getViewerPose(c||a),g=be,h!==null){let Ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ke=!1;Ie.length!==D.cameras.length&&(D.cameras.length=0,ke=!0);for(let Ve=0;Ve<Ie.length;Ve++){let gt=Ie[Ve],It=null;if(f!==null)It=f.getViewport(gt);else{let Vt=d.getViewSubImage(u,gt);It=Vt.viewport,Ve===0&&(e.setRenderTargetTextures(w,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(w))}let st=k[Ve];st===void 0&&(st=new an,st.layers.enable(Ve),st.viewport=new Ct,k[Ve]=st),st.matrix.fromArray(gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(It.x,It.y,It.width,It.height),Ve===0&&(D.matrix.copy(st.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ke===!0&&D.cameras.push(st)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ve=d.getDepthInformation(Ie[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(Re&&Re.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ve=0;Ve<Ie.length;Ve++){let gt=Ie[Ve].camera;if(gt){let It=p[gt];It||(It=new ta,p[gt]=It);let st=d.getCameraImage(gt);It.sourceTexture=st}}}}for(let Ie=0;Ie<E.length;Ie++){let ke=S[Ie],Re=E[Ie];ke!==null&&Re!==void 0&&Re.update(ke,be,c||a)}ce&&ce(ne,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),g=null}let He=new bf;He.setAnimationLoop(Ee),this.setAnimationLoop=function(ne){ce=ne},this.dispose=function(){}}},Sy=new pt,Df=new $e;Df.set(-1,0,0,0,1,0,0,0,1);function by(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Uh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,A,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),A=_.envMap,w=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wy(n,e,t,i){let s={},r={};function a(_,A){let w=A.program;i.uniformBlockBinding(_,w,s[_.id])}function o(_,A){let w=s[_.id];w===void 0&&(g(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",m));let E=A.program;i.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let A=n.createBuffer(),w=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],w=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,x=w.length;S<x;S++){let b=w[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,E);else h(b,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,w,E){if(u(_,A,w,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let C=x[I],U=y(C,!0);d(C,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function d(_,A,w){typeof _=="number"||typeof _=="boolean"?A[w]=_:_.isMatrix3?(A[w]=_.elements[0],A[w+1]=_.elements[1],A[w+2]=_.elements[2],A[w+3]=0,A[w+4]=_.elements[3],A[w+5]=_.elements[4],A[w+6]=_.elements[5],A[w+7]=0,A[w+8]=_.elements[6],A[w+9]=_.elements[7],A[w+10]=_.elements[8],A[w+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-w),w):_.toArray(A,w)}function u(_,A,w,E){let S=_.value,x=A+"_"+w;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let b=E[x],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,E,x)}function f(_,A,w){if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let E=A[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let A=_.uniforms,w=0,E=16;for(let x=0,b=A.length;x<b;x++){let I=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,U=I.length;C<U;C++){let k=I[C],D=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(A[x])||Array.isArray(k.value),H=w;for(let V=0,se=D.length;V<se;V++){let J=D[V],ae=y(J,L),ce=w%E,Ee=ce%ae.boundary,He=ce+Ee;w+=Ee,He!==0&&E-He<ae.storage&&(w+=E-He),V===0&&(H=w),w+=ae.storage}let q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((w-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let S=w%E;return S>0&&(w+=E-S),_.__size=w,_.__cache={},this}function y(_,A){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let A=_.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Ty(){return Ai===null&&(Ai=new Kr(Ey,16,16,cs,ui),Ai.name="DFG_LUT",Ai.minFilter=wn,Ai.magFilter=wn,Ai.wrapS=_i,Ai.wrapT=_i,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Jl=class{constructor(e={}){let{canvas:t=Xd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([pl,fl,dl]),p=new Set([Dn,hi,xr,Ls,cl,hl]),_=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,k=null,D=null,L=null,H=null;this._outputColorSpace=rn;let q=0,V=0,se=null,J=-1,ae=null,ce=new Ct,Ee=new Ct,He=null,ne=new ze(0),be=0,Ie=t.width,ke=t.height,Re=1,je=null,Ft=null,Ve=new Ct(0,0,Ie,ke),gt=new Ct(0,0,Ie,ke),It=!1,st=new ns,Vt=new Ho,xt=!1,Rn=!1,Pt=new pt,On=new F,Kt=new Ct,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function fn(){return se===null?Re:1}let N=i;function Sn(v,P){return t.getContext(v,P)}let ot,Tt,ge,At,Be,Je,T,M,X,de,re,ve,we,Q,K,Me,xe,R,Y,oe,me,Se,Te;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){let P="webgl2";if(N=Sn(P,v),N===null)throw Sn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(v){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),qe("WebGLRenderer: "+v.message),v}function Xe(){ot=new Ox(N),ot.init(),me=new yy(N,ot),Tt=new Tx(N,ot,e,me),ge=new xy(N,ot),Tt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),D=N.createFramebuffer(),L=N.createFramebuffer(),H=N.createFramebuffer(),At=new kx(N),Be=new iy,Je=new _y(N,ot,ge,Be,Tt,me,At),T=new Fx(C),M=new zm(N),Se=new wx(N,M),X=new Bx(N,M,At,Se),de=new Hx(N,X,M,Se,At),R=new Gx(N,Tt,Je),K=new Ax(Be),re=new ny(C,T,ot,Tt,Se,K),ve=new by(C,Be),we=new ry,Q=new uy(ot),xe=new bx(C,T,ge,de,g,l),Me=new gy(C,de,Tt),Te=new wy(N,At,Tt,ge),Y=new Ex(N,ot,At),oe=new zx(N,ot,At),At.programs=re.programs,C.capabilities=Tt,C.extensions=ot,C.properties=Be,C.renderLists=we,C.shadowMap=Me,C.state=ge,C.info=At}y!==Dn&&(I=new Wx(y,t.width,t.height,o,s,r));let ue=new Jh(C,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=ot.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ot.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(v){v===void 0||v===Re||(Re=v,this.setSize(Ie,ke,!1))},this.getSize=function(v){return v.set(Ie,ke)},this.setSize=function(v,P,Z=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=v,ke=P,t.width=Math.floor(v*Re),t.height=Math.floor(P*Re),Z===!0&&(t.style.width=v+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Ie*Re,ke*Re).floor()},this.setDrawingBufferSize=function(v,P,Z){Ie=v,ke=P,Re=Z,t.width=Math.floor(v*Z),t.height=Math.floor(P*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Dn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ce)},this.getViewport=function(v){return v.copy(Ve)},this.setViewport=function(v,P,Z,G){v.isVector4?Ve.set(v.x,v.y,v.z,v.w):Ve.set(v,P,Z,G),ge.viewport(ce.copy(Ve).multiplyScalar(fn()).round())},this.getScissor=function(v){return v.copy(gt)},this.setScissor=function(v,P,Z,G){v.isVector4?gt.set(v.x,v.y,v.z,v.w):gt.set(v,P,Z,G),ge.scissor(Ee.copy(gt).multiplyScalar(fn()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(v){ge.setScissorTest(It=v)},this.setOpaqueSort=function(v){je=v},this.setTransparentSort=function(v){Ft=v},this.getClearColor=function(v){return v.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,Z=!0){let G=0;if(v){let W=!1;if(se!==null){let _e=se.texture.format;W=m.has(_e)}if(W){let _e=se.texture.type,he=p.has(_e),le=xe.getClearColor(),pe=xe.getClearAlpha(),Pe=le.r,Le=le.g,it=le.b;he?(_[0]=Pe,_[1]=Le,_[2]=it,_[3]=pe,N.clearBufferuiv(N.COLOR,0,_)):(A[0]=Pe,A[1]=Le,A[2]=it,A[3]=pe,N.clearBufferiv(N.COLOR,0,A))}else G|=N.COLOR_BUFFER_BIT}P&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I!==null&&I.dispose(),xe.dispose(),we.dispose(),Q.dispose(),Je.dispose(),Be.dispose(),T.dispose(),de.dispose(),X.dispose(),Se.dispose(),Te.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ha),ue.removeEventListener("sessionend",Va),pn.stop()};function et(v){v.preventDefault(),Lh("WebGLRenderer: Context Lost."),U=!0}function Oe(){Lh("WebGLRenderer: Context Restored."),U=!1;let v=At.autoReset,P=Me.enabled,Z=Me.autoUpdate,G=Me.needsUpdate,W=Me.type;Xe(),At.autoReset=v,Me.enabled=P,Me.autoUpdate=Z,Me.needsUpdate=G,Me.type=W}function Ae(v){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Qe(v){let P=v.target;P.removeEventListener("dispose",Qe),zt(P)}function zt(v){Bn(v),Be.remove(v)}function Bn(v){let P=Be.get(v).programs;P!==void 0&&(P.forEach(function(Z){re.releaseProgram(Z)}),(v.isShaderMaterial||v.isNodeMaterial)&&re.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,Z,G,W,_e){P===null&&(P=jt);let he=W.isMesh&&W.matrixWorld.determinantAffine()<0,le=tt(v,P,Z,G,W);ge.setMaterial(G,he);let pe=Z.index,Pe=1;if(G.wireframe===!0){if(pe=X.getWireframeAttribute(Z),pe===void 0)return;Pe=2}let Le=Z.drawRange,it=Z.attributes.position,Fe=Le.start*Pe,rt=(Le.start+Le.count)*Pe;_e!==null&&(Fe=Math.max(Fe,_e.start*Pe),rt=Math.min(rt,(_e.start+_e.count)*Pe)),pe!==null?(Fe=Math.max(Fe,0),rt=Math.min(rt,pe.count)):it!=null&&(Fe=Math.max(Fe,0),rt=Math.min(rt,it.count));let Rt=rt-Fe;if(Rt<0||Rt===1/0)return;Se.setup(W,G,le,Z,pe);let yt,St=Y;if(pe!==null&&(yt=M.get(pe),St=oe,St.setIndex(yt)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*fn()),St.setMode(N.LINES)):St.setMode(N.TRIANGLES);else if(W.isLine){let mn=G.linewidth;mn===void 0&&(mn=1),ge.setLineWidth(mn*fn()),W.isLineSegments?St.setMode(N.LINES):W.isLineLoop?St.setMode(N.LINE_LOOP):St.setMode(N.LINE_STRIP)}else W.isPoints?St.setMode(N.POINTS):W.isSprite&&St.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,Ue=W._multiDrawCounts,bn=W._multiDrawCount,vt=pe?M.get(pe).bytesPerElement:1,fs=Be.get(G).currentProgram.getUniforms();for(let gn=0;gn<bn;gn++)fs.setValue(N,"_gl_DrawID",gn),St.render(mn[gn]/vt,Ue[gn])}else if(W.isInstancedMesh)St.renderInstances(Fe,Rt,W.count);else if(Z.isInstancedBufferGeometry){let mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ue=Math.min(Z.instanceCount,mn);St.renderInstances(Fe,Rt,Ue)}else St.render(Fe,Rt)};function Ji(v,P,Z,G){k!==null&&v.isNodeMaterial&&k.setObject(G,v),xt===!0&&K.setState(v,Z,!1),v.transparent===!0&&v.side===Ln&&v.forceSinglePass===!1?(v.side=en,v.needsUpdate=!0,$(v,P,G),v.side=as,v.needsUpdate=!0,$(v,P,G),v.side=Ln):$(v,P,G)}this.compile=function(v,P,Z=null){Z===null&&(Z=v),k!==null&&k.renderStart(v,P,Z),S=Q.get(Z),S.init(P),b.push(S),Z.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),v!==Z&&v.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Rn=this.localClippingEnabled,xt=K.init(this.clippingPlanes,Rn),xt===!0&&K.setGlobalState(this.clippingPlanes,P),k!==null&&Me.render(S.state.shadowsArray,Z,P);let G=new Set;return v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let he=0;he<_e.length;he++){let le=_e[he];Ji(le,Z,P,W),G.add(le)}else Ji(_e,Z,P,W),G.add(_e)}),S=b.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(v,P,Z=null){let G=this.compile(v,P,Z);return new Promise(W=>{function _e(){if(G.forEach(function(he){let pe=Be.get(he).currentProgram;(pe===void 0||pe.isReady())&&G.delete(he)}),G.size===0){W(v);return}setTimeout(_e,10)}ot.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ds=null;function uc(v){ds&&ds(v)}function Ha(){pn.stop()}function Va(){pn.start()}let pn=new bf;pn.setAnimationLoop(uc),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(v){ds=v,ue.setAnimationLoop(v),v===null?pn.stop():pn.start()},ue.addEventListener("sessionstart",Ha),ue.addEventListener("sessionend",Va),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(v,P);let Z=ue.enabled===!0&&ue.isPresenting===!0,G=I!==null&&(se===null||Z)&&I.begin(C,se);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(P),P=ue.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,se),S=Q.get(v,b.length),S.init(P),S.state.textureUnits=Je.getTextureUnits(),b.push(S),Pt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Vt.setFromArrayCamera(P):st.setFromProjectionMatrix(Pt,Jn,P.reversedDepth),Rn=this.localClippingEnabled,xt=K.init(this.clippingPlanes,Rn),E=we.get(v,x.length),E.init(),x.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let he=C.xr.getDepthSensingMesh();he!==null&&B(he,P,-1/0,C.sortObjects)}B(v,P,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(je,Ft),Mn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Mn&&xe.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),xt===!0&&K.beginShadows();let W=S.state.shadowsArray;if(Me.render(W,v,P),xt===!0&&K.endShadows(),(G&&I.hasRenderPass())===!1){let he=E.opaque,le=E.transmissive;if(S.setupLights(),P.isArrayCamera){let pe=P.cameras;if(le.length>0)for(let Pe=0,Le=pe.length;Pe<Le;Pe++){let it=pe[Pe];ie(he,le,v,it)}Mn&&xe.render(v);for(let Pe=0,Le=pe.length;Pe<Le;Pe++){let it=pe[Pe];fe(E,v,it,it.viewport)}}else le.length>0&&ie(he,le,v,P),Mn&&xe.render(v),fe(E,v,P)}se!==null&&V===0&&(Je.updateMultisampleRenderTarget(se),Je.updateRenderTargetMipmap(se)),G&&I.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),Se.resetDefaultState(),J=-1,ae=null,b.pop(),b.length>0?(S=b[b.length-1],Je.setTextureUnits(S.state.textureUnits),xt===!0&&K.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function B(v,P,Z,G){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let he=P.isArrayCamera?Vt:st;if(!v.frustumCulled||v.intersectsFrustum(he)){G&&Kt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Pt);let le=de.update(v),pe=v.material;pe.visible&&E.push(v,le,pe,Z,Kt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let he=P.isArrayCamera?Vt:st;if(!v.frustumCulled||v.intersectsFrustum(he)){let le=de.update(v),pe=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Kt.copy(v.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Kt.copy(le.boundingSphere.center)),Kt.applyMatrix4(v.matrixWorld).applyMatrix4(Pt)),Array.isArray(pe)){let Pe=le.groups;for(let Le=0,it=Pe.length;Le<it;Le++){let Fe=Pe[Le],rt=pe[Fe.materialIndex];rt&&rt.visible&&E.push(v,le,rt,Z,Kt.z,Fe,P)}}else pe.visible&&E.push(v,le,pe,Z,Kt.z,null,P)}}}let _e=v.children;for(let he=0,le=_e.length;he<le;he++)B(_e[he],P,Z,G)}function fe(v,P,Z,G){let{opaque:W,transmissive:_e,transparent:he}=v;S.setupLightsView(Z),xt===!0&&K.setGlobalState(C.clippingPlanes,Z),G&&ge.viewport(ce.copy(G)),W.length>0&&j(W,P,Z),_e.length>0&&j(_e,P,Z),he.length>0&&j(he,P,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ie(v,P,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Fe=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Hn(1,1,{generateMipmaps:!0,type:Fe?ui:Dn,minFilter:Ps,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=S.state.transmissionRenderTarget[G.id],he=G.viewport||ce;_e.setSize(he.z*C.transmissionResolutionScale,he.w*C.transmissionResolutionScale);let le=C.getRenderTarget(),pe=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(ne),be=C.getClearAlpha(),be<1&&C.setClearColor(16777215,.5),C.clear(),Mn&&xe.render(Z);let Le=C.toneMapping;C.toneMapping=Ei;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),xt===!0&&K.setGlobalState(C.clippingPlanes,G),j(v,Z,G),Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let rt=0,Rt=P.length;rt<Rt;rt++){let yt=P[rt],{object:St,geometry:mn,material:Ue,group:bn}=yt;if(Ue.side===Ln&&St.layers.test(G.layers)){let vt=Ue.side;Ue.side=en,Ue.needsUpdate=!0,z(St,Z,G,mn,Ue,bn),Ue.side=vt,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e))}C.setRenderTarget(le,pe,Pe),C.setClearColor(ne,be),it!==void 0&&(G.viewport=it),C.toneMapping=Le}function j(v,P,Z){let G=P.isScene===!0?P.overrideMaterial:null;for(let W=0,_e=v.length;W<_e;W++){let he=v[W],{object:le,geometry:pe,group:Pe}=he,Le=he.material;Le.allowOverride===!0&&G!==null&&(Le=G),le.layers.test(Z.layers)&&z(le,P,Z,pe,Le,Pe)}}function z(v,P,Z,G,W,_e){k!==null&&W.isNodeMaterial&&k.setObject(v,W),v.onBeforeRender(C,P,Z,G,W,_e),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(C,P,Z,G,v,_e),W.transparent===!0&&W.side===Ln&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,C.renderBufferDirect(Z,P,G,W,v,_e),W.side=as,W.needsUpdate=!0,C.renderBufferDirect(Z,P,G,W,v,_e),W.side=Ln):C.renderBufferDirect(Z,P,G,W,v,_e),v.onAfterRender(C,P,Z,G,W,_e)}function O(v){let P=0;for(let Z of v)Z.texture!==null&&P++;return P}function $(v,P,Z){P.isScene!==!0&&(P=jt);let G=Be.get(v),W=S.state.lights,_e=S.state.shadowsArray,he=W.state.version,le=re.getParameters(v,W.state,_e,P,Z,S.state.lightProbeGridArray),pe=re.getProgramCacheKey(le),Pe=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let Le=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=T.get(v.envMap||G.environment,Le),G.envMapRotation=G.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",Qe),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let it=Pe.get(pe);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===he)return We(v,le),it}else le.uniforms=re.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,Z,le),v.onBeforeCompile(le,C),it=re.acquireProgram(le,pe),Pe.set(pe,it),G.uniforms=le.uniforms;let Fe=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Fe.clippingPlanes=K.uniform),We(v,le),G.needsLights=Gt(v),G.lightsStateVersion=he,G.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=O(S.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function ye(v,P,Z,G,W){let _e=Be.get(v),he=_e.currentProgram.id+","+G+","+W,le=_e.programVariants.get(he);return le===void 0?(le=$(v,P,Z),_e.programVariants.set(he,le)):(_e.currentProgram=le,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=W),le}function De(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=vr.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function We(v,P){let Z=Be.get(v);Z.outputColorSpace=P.outputColorSpace,Z.batching=P.batching,Z.batchingColor=P.batchingColor,Z.instancing=P.instancing,Z.instancingColor=P.instancingColor,Z.instancingMorph=P.instancingMorph,Z.skinning=P.skinning,Z.morphTargets=P.morphTargets,Z.morphNormals=P.morphNormals,Z.morphColors=P.morphColors,Z.morphTargetsCount=P.morphTargetsCount,Z.numClippingPlanes=P.numClippingPlanes,Z.numIntersection=P.numClipIntersection,Z.vertexAlphas=P.vertexAlphas,Z.vertexTangents=P.vertexTangents,Z.toneMapping=P.toneMapping}function tt(v,P,Z,G,W){P.isScene!==!0&&(P=jt),Je.resetTextureUnits();let _e=P.fog,he=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,le=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ut.workingColorSpace,pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=T.get(G.envMap||he,pe),Le=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color,yt=Ei;G.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=C.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mn=St!==void 0?St.length:0,Ue=Be.get(G),bn=S.state.lights;if(xt===!0&&(Rn===!0||v!==ae)){let Lt=v===ae&&G.id===J;K.setState(G,v,Lt)}let vt=!1,fs=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==bn.state.version||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==Pe||G.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==Le||Ue.vertexTangents!==it||Ue.morphTargets!==Fe||Ue.morphNormals!==rt||Ue.morphColors!==Rt||Ue.morphTargetsCount!==mn||Ue.numLightProbeGrids!==O(S.state.lightProbeGridArray)?vt=!0:(Ue.outputColorSpace!==le||Ue.toneMapping!==yt)&&(fs=!0):(vt=!0,Ue.__version=G.version);let gn=Ue.currentProgram;(vt===!0||fs===!0)&&(gn=fs===!0?ye(G,P,W,le,yt):$(G,P,W),k&&G.isNodeMaterial&&k.onUpdateProgram(G,gn,Ue));let Wa=!1,$i=!1,ps=!1,ft=gn.getUniforms(),sn=Ue.uniforms;if(ge.useProgram(gn.program)&&(Wa=!0,$i=!0,ps=!0),G.id!==J&&(J=G.id,$i=!0),Wa||ae!==v){ge.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ft.setValue(N,"projectionMatrix",v.projectionMatrix),ft.setValue(N,"viewMatrix",v.matrixWorldInverse);let Qt=ft.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,On.setFromMatrixPosition(v.matrixWorld)),Tt.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),ae!==v&&(ae=v,$i=!0,ps=!0)}if(Ue.needsLights&&(bn.state.sunShadowMap.length>0&&ft.setValue(N,"sunShadowMap",bn.state.sunShadowMap,Je),bn.state.directionalShadowMap.length>0&&ft.setValue(N,"directionalShadowMap",bn.state.directionalShadowMap,Je),bn.state.spotShadowMap.length>0&&ft.setValue(N,"spotShadowMap",bn.state.spotShadowMap,Je),bn.state.pointShadowMap.length>0&&ft.setValue(N,"pointShadowMap",bn.state.pointShadowMap,Je)),W.isSkinnedMesh){ft.setOptional(N,W,"bindMatrix"),ft.setOptional(N,W,"bindMatrixInverse");let Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(N,"boneTexture",Lt.boneTexture,Je))}W.isBatchedMesh&&(ft.setOptional(N,W,"batchingTexture"),ft.setValue(N,"batchingTexture",W._matricesTexture,Je),ft.setOptional(N,W,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",W._indirectTexture,Je),ft.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",W._colorsTexture,Je));let si=Z.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&R.update(W,Z,gn),($i||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,ft.setValue(N,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(sn.envMapIntensity.value=P.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Ty()),$i){if(ft.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&_t(sn,ps),_e&&G.fog===!0&&ve.refreshFogUniforms(sn,_e),ve.refreshMaterialUniforms(sn,G,Re,ke,S.state.transmissionRenderTarget[v.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Lt=w,Qt=0;for(let fi of S.state.lightProbeGridArray)fi.texture!==null&&(Lt.textures[Qt]=fi.texture,Lt.min[Qt]=fi.boundingBox.min,Lt.max[Qt]=fi.boundingBox.max,Lt.resolution[Qt]=fi.resolution,Lt.intensity[Qt]=fi.intensity,Qt++);for(let fi in Lt)Lt[fi].length=Qt;sn.probesSH.value=Lt.textures,sn.probesMin.value=Lt.min,sn.probesMax.value=Lt.max,sn.probesResolution.value=Lt.resolution,sn.probesIntensity.value=Lt.intensity}vr.upload(N,De(Ue),sn,Je)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vr.upload(N,De(Ue),sn,Je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(N,"center",W.center),ft.setValue(N,"modelViewMatrix",W.modelViewMatrix),ft.setValue(N,"normalMatrix",W.normalMatrix),ft.setValue(N,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Lt=G.uniformsGroups;for(let Qt=0,fi=Lt.length;Qt<fi;Qt++){let du=Lt[Qt];Te.update(du,gn),Te.bind(du,gn)}}return gn}function _t(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Gt(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(v,P,Z){let G=Be.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Be.get(v.texture).__webglTexture=P,Be.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let Z=Be.get(v);Z.__webglFramebuffer=P,Z.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,Z=0){se=v,q=P,V=Z;let G=null,W=!1,_e=!1;if(v){let le=Be.get(v);if(le.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,le.__webglFramebuffer),ce.copy(v.viewport),Ee.copy(v.scissor),He=v.scissorTest,ge.viewport(ce),ge.scissor(Ee),ge.setScissorTest(He),J=-1;return}else if(le.__webglFramebuffer===void 0)Je.setupRenderTarget(v);else if(le.__hasExternalTextures)Je.rebindTextures(v,Be.get(v.texture).__webglTexture,Be.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Le=v.depthTexture;if(le.__boundDepthTexture!==Le){if(Le!==null&&Be.has(Le)&&(v.width!==Le.image.width||v.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(v)}}let pe=v.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(_e=!0);let Pe=Be.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pe[P])?G=Pe[P][Z]:G=Pe[P],W=!0):v.samples>0&&Je.useMultisampledRTT(v)===!1?G=Be.get(v).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[Z]:G=Pe,ce.copy(v.viewport),Ee.copy(v.scissor),He=v.scissorTest}else ce.copy(Ve).multiplyScalar(Re).round(),Ee.copy(gt).multiplyScalar(Re).round(),He=It;if(Z!==0&&(G=D),ge.bindFramebuffer(N.FRAMEBUFFER,G)&&ge.drawBuffers(v,G),ge.viewport(ce),ge.scissor(Ee),ge.setScissorTest(He),W){let le=Be.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,Z)}else if(_e){let le=P;for(let pe=0;pe<v.textures.length;pe++){let Pe=Be.get(v.textures[pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+pe,Pe.__webglTexture,Z,le)}}else if(v!==null&&Z!==0){let le=Be.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,Z)}J=-1};function Ot(v){let P=Be.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=Tt.textureFormatReadable(v.format),P.__typeReadable=Tt.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,Z,G,W,_e,he,le=0){if(!(v&&v.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),Array.isArray(pe)&&(pe=pe[0]),pe){let Pe=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,pe);try{let Le=v.textures[le],it=Le.format,Fe=Le.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+le);let rt=Ot(Le);if(rt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-G&&Z>=0&&Z<=v.height-W&&N.readPixels(P,Z,G,W,me.convert(it),me.convert(Fe),_e)}finally{ge.bindFramebuffer(N.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,P,Z,G,W,_e,he,le=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Be.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),Array.isArray(pe)&&(pe=pe[0]),pe)if(P>=0&&P<=v.width-G&&Z>=0&&Z<=v.height-W){let Pe=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,pe);let Le=v.textures[le],it=Le.format,Fe=Le.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+le);let rt=Ot(Le);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(P,Z,G,W,me.convert(it),me.convert(Fe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yd(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Rt),N.deleteSync(yt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(v.image.width*G),_e=Math.floor(v.image.height*G),he=P!==null?P.x:0,le=P!==null?P.y:0;Je.setTexture2D(v,0),ge.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,he,le,W,_e),ge.unbindTexture()},this.copyTextureToTexture=function(v,P,Z=null,G=null,W=0,_e=0){let he,le,pe,Pe,Le,it,Fe,rt,Rt,yt=v.isCompressedTexture?v.mipmaps[_e]:v.image;if(Z!==null)he=Z.max.x-Z.min.x,le=Z.max.y-Z.min.y,pe=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,Le=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let ft=Math.pow(2,-W);he=Math.floor(v.width*ft),le=Math.floor(v.height*ft),v.isDataArrayTexture?pe=yt.depth:v.isData3DTexture?pe=Math.floor(yt.depth*ft):pe=1,Pe=0,Le=0,it=0}G!==null?(Fe=G.x,rt=G.y,Rt=G.z):(Fe=0,rt=0,Rt=0);let St=me.convert(P.format),mn=me.convert(P.type),Ue;P.isData3DTexture?(Je.setTexture3D(P,0),Ue=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Je.setTexture2DArray(P,0),Ue=N.TEXTURE_2D_ARRAY):(Je.setTexture2D(P,0),Ue=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let bn=ge.getParameter(N.UNPACK_ROW_LENGTH),vt=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),fs=ge.getParameter(N.UNPACK_SKIP_PIXELS),gn=ge.getParameter(N.UNPACK_SKIP_ROWS),Wa=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Le),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,it);let $i=v.isDataArrayTexture||v.isData3DTexture,ps=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let ft=Be.get(v),sn=Be.get(P),si=Be.get(ft.__renderTarget),Lt=Be.get(sn.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,si.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<pe;Qt++)$i&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(v).__webglTexture,W,it+Qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,_e,Rt+Qt)),N.blitFramebuffer(Pe,Le,Pe+he,Le+le,Fe,rt,Fe+he,rt+le,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Be.has(v)){let ft=Be.get(v),sn=Be.get(P);ge.bindFramebuffer(N.READ_FRAMEBUFFER,L),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let si=0;si<pe;si++)$i?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ft.__webglTexture,W,it+si):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,W),ps?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,_e,Rt+si):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,_e),W!==0?N.blitFramebuffer(Pe,Le,Pe+he,Le+le,Fe,rt,Fe+he,rt+le,N.COLOR_BUFFER_BIT,N.NEAREST):ps?N.copyTexSubImage3D(Ue,_e,Fe,rt,Rt+si,Pe,Le,he,le):N.copyTexSubImage2D(Ue,_e,Fe,rt,Pe,Le,he,le);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ps?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ue,_e,Fe,rt,Rt,he,le,pe,St,mn,yt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,_e,Fe,rt,Rt,yt.width,yt.height,pe,St,yt.data):N.texSubImage3D(Ue,_e,Fe,rt,Rt,he,le,pe,St,mn,yt):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,Fe,rt,he,le,St,mn,yt.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Fe,rt,yt.width,yt.height,St,yt.data):N.texSubImage2D(N.TEXTURE_2D,_e,Fe,rt,he,le,St,mn,yt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,bn),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,fs),ge.pixelStorei(N.UNPACK_SKIP_ROWS,gn),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,Wa),_e===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Ue),ge.unbindTexture()},this.initRenderTarget=function(v){Be.get(v).__webglFramebuffer===void 0&&Je.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Je.setTextureCube(v,0):v.isData3DTexture?Je.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Je.setTexture2DArray(v,0):Je.setTexture2D(v,0),ge.unbindTexture()},this.resetState=function(){q=0,V=0,se=null,ge.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var jl=class extends ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new jn;e.deleteAttribute("uv");let t=new Jt({side:en}),i=new Jt,s=new As(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new wi(e,i,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new dt(e,wr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new dt(e,wr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new dt(e,wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new dt(e,wr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new dt(e,wr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new dt(e,wr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wr(n){return new la({color:0,emissive:16777215,emissiveIntensity:n})}var Ca=new F;function ei(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ca.copy(e),Ca[i]=0,Ca.normalize();let c=.5*a/(a+o),h=1-Ca.angleTo(n)/l;return Math.sign(Ca[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ql=class n extends jn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new F,m=.5/a;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[_+0]=ei(y,c,"z","y",r,i),f[_+1]=1-ei(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[_+0]=1-ei(y,c,"z","y",r,i),f[_+1]=1-ei(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[_+0]=1-ei(y,c,"x","z",r,e),f[_+1]=ei(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[_+0]=1-ei(y,c,"x","z",r,e),f[_+1]=1-ei(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[_+0]=1-ei(y,c,"x","y",r,e),f[_+1]=1-ei(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[_+0]=ei(y,c,"x","y",r,e),f[_+1]=1-ei(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Uf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Nf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let g=Nf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Nf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Zt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let y=h.getComponent(u,g);o.setComponent(u+d,g,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ay=new Float64Array(1),M1=new Int32Array(Ay.buffer);var Ze=Math.PI,Wn=new Jt({vertexColors:!0,roughness:.42,metalness:.04}),Pa=new ki({vertexColors:!0,toneMapped:!1}),nt=(n,e=n<.06?8:n<.12?12:18,t=n<.06?6:n<.12?8:12)=>new Qn(n,e,t),Ut=(n,e,t,i=.05)=>new Ql(n,e,t,Math.max(n,e,t)>.3?2:1,Math.min(i,n/2.01,e/2.01,t/2.01)),Ci=(n,e)=>new na(n,e,3,9),Bt=(n,e,t=Ze*2)=>new oa(n,e,e<.03?5:8,n>.3?32:18,t),Us=(n,e)=>new sa(n,e,12),Tr=(n,e=24)=>new aa(n.map(([t,i])=>new Ge(t,i)),e),hn=(n,e,t=.04,i=n)=>Tr([[0,0],[n-t,0],[n-t*.3,t*.3],[n,t],[i,e-t],[i-t*.3,e-t*.3],[i-t,e],[0,e]]),Kh=(n,e,t=n*.62)=>Tr([[0,0],[n*.92,0],[n,.02],[n,e-.02],[n*.94,e],[t,e],[t,e*.45],[0,e*.45]],26),Er=new Nt;function ee(n,e,t=[0,0,0],{r:i=[0,0,0],s=1}={}){let r=n.index?n.toNonIndexed():n.clone();for(let c of Object.keys(r.attributes))c!=="position"&&c!=="normal"&&r.deleteAttribute(c);let a=r.attributes.position,o=new Float32Array(a.count*3),l=new ze(e.call?0:e);for(let c=0;c<a.count;c++)e.call&&l.set(e(a.getX(c),a.getY(c),a.getZ(c))),l.toArray(o,c*3);return r.setAttribute("color",new Zt(o,3)),Er.position.set(...t),Er.rotation.set(...i),Array.isArray(s)?Er.scale.set(...s):Er.scale.setScalar(s),Er.updateMatrix(),r.applyMatrix4(Er.matrix),r}var mt=(...n)=>Uf(n.flat(1/0).filter(Boolean)),on=n=>[n(-1),n(1)],tc=[Ze/2,0,0],Ff="#fbf7ee",Of="#1d1420";function ec(n,e,t,i,s=0){return[ee(nt(i),Ff,[n,e,t]),ee(nt(i*.62),Of,[n-s*i*.2,e+i*.02,t+i*.5]),ee(nt(i*.2,8,6),"#ffffff",[n+i*.22,e+i*.34,t+i*1])]}var Wi={claw:{height:.5,color:"#a8d42a",parts:[{geo:mt(ee(nt(.24,26,18),(n,e)=>e<-.1?"#7fa81c":"#a4d129",[0,.25,0],{s:[1.06,.92,.95]}),on(n=>ec(n*.1,.4,.13,.088,n)),ee(Bt(.05,.012,Ze),"#48651a",[0,.27,.222],{r:[.1,0,Ze]}),ee(nt(.04,10,8),"#8fbd22",[-.1,.42,-.1]),ee(nt(.05,10,8),"#8fbd22",[.06,.44,-.12])),pose(n,e){n.position.y=Math.abs(Math.sin(e*9))*.035,n.rotation.z=Math.sin(e*9)*.07}},...[-1,1].map(n=>({geo:mt(ee(Ci(.035,.1),"#86b01f",[n*.05,0,.02],{r:[0,0,n*1.1]}),ee(nt(.075),"#9aca24",[n*.1,0,.07]),ee(Us(.05,.16),"#b4de3c",[n*.15,.01,.17],{r:[Ze/2,0,n*.25]}),ee(Us(.036,.13),"#b4de3c",[n*.055,.01,.15],{r:[Ze/2,0,-n*.3]})),pose(e,t){e.position.set(n*.2,.2,.08),e.rotation.y=n*(Math.sin(t*9+n)*.35-.1)}})),...[0,1].map(n=>({geo:mt(on(e=>ee(Ci(.032,.07),"#6d9218",[e*(.13+(n?.03:0)),.05,n===(e>0?1:0)?.09:-.1],{r:[0,0,e*.35]}))),pose(e,t){e.rotation.x=Math.sin(t*18+n*Ze)*.35,e.position.y=Math.max(0,Math.cos(t*18+n*Ze))*.03}}))]},spit:{height:.62,color:"#f28a80",parts:[{geo:mt([0,1,2,3].map(n=>ee(nt(.19-n*.012),n%2?"#ea7d74":"#f4938a",[0,.17-n*.008,-.02-n*.12],{s:[1,.95,.72]})),ee(nt(.07),"#e0736b",[0,.1,-.47]),[-.1,-.24].map(n=>on(e=>ee(nt(.04,10,8),"#cf635d",[e*.12,.03,n])))),pose(n,e){let t=Math.sin(e*6);n.scale.set(1-t*.04,1-t*.1,1+t*.16)}},{geo:mt(ee(nt(.185),"#f4938a",[0,.03,.02],{s:[1,.85,.9]}),ee(nt(.185),"#f79d93",[0,.14,.05],{s:[.96,.9,.9]}),on(n=>[ee(nt(.042),Of,[n*.075,.2,.185]),ee(nt(.014,8,6),"#ffffff",[n*.075+.012,.218,.222]),ee(nt(.032,10,8),"#ff6f7d",[n*.12,.12,.175],{s:[1,.6,.6]})]),ee(Bt(.032,.014),"#a83f48",[0,.115,.215],{r:[-.15,0,0]})),pose(n,e){let t=Math.sin(e*6);n.position.set(0,.2-t*.04,.1+t*.05),n.rotation.x=-.12+t*.16}}]},shell:{height:.52,color:"#f0a21c",parts:[{geo:mt(ee(new Qn(.3,28,14,0,Ze*2,0,Ze/2),"#f2a51e",[0,.13,-.02],{s:[1,1.05,1.1]}),ee(Bt(.295,.035),"#c97a12",[0,.14,-.02],{r:[Ze/2,0,0],s:[1,1.1,1]}),ee(hn(.27,.06),"#6e3f16",[0,.08,-.02]),[[0,.44,-.04,.07],[.15,.36,.05,.05],[-.16,.35,-.02,.055],[.1,.36,-.2,.055],[-.09,.37,-.19,.05]].map(([n,e,t,i])=>ee(nt(i,12,8),"#d98a14",[n,e,t],{s:[1,.4,1]})),ee(nt(.12),"#8a5322",[0,.14,.27],{s:[1.15,.85,.8]}),on(n=>ec(n*.07,.19,.335,.045,n))),pose(n,e){n.position.y=Math.abs(Math.sin(e*5))*.015,n.rotation.z=Math.sin(e*5)*.035}},...[0,1].map(n=>({geo:mt([-1,0,1].flatMap(e=>on(t=>(e+(t>0?1:0)+3)%2===n?ee(Ci(.043,.07),"#5b3315",[t*.23,.06,e*.17],{r:[0,0,t*.3]}):null)).filter(Boolean)),pose(e,t){let i=t*10+n*Ze;e.position.set(0,Math.max(0,Math.cos(i))*.03,Math.sin(i)*.045)}}))]},wing:{height:.95,color:"#a873dc",hover:.52,parts:[{geo:mt(ee(nt(.17),"#a66fdb",[0,.2,0],{s:[1,1.02,.95]}),ee(nt(.13),"#8f58c8",[0,.1,-.1],{s:[.95,.9,1.35]}),ee(Bt(.115,.018),"#6f3dab",[0,.1,-.14]),ee(Bt(.095,.018),"#6f3dab",[0,.09,-.21]),on(n=>[ec(n*.07,.24,.12,.062,n),ee(Ci(.012,.12),"#6f3dab",[n*.07,.42,.04],{r:[.25,0,-n*.35]}),ee(nt(.032,10,8),"#d9a6ff",[n*.1,.5,.06]),ee(nt(.034,10,8),"#7a45b6",[n*.07,0,.03],{s:[1,1.5,1]})]),ee(Bt(.03,.009,Ze),"#4c2478",[0,.17,.158],{r:[0,0,Ze]})),pose(n,e){n.rotation.x=.12+Math.sin(e*5)*.06}},...[-1,1].map(n=>({geo:mt(ee(nt(.17),e=>Math.abs(e)>.1?"#e3c6ff":"#c79af2",[n*.17,.05,-.02],{r:[0,0,n*.35],s:[1.05,.09,.72]}),ee(nt(.12),"#b684e8",[n*.13,-.02,-.14],{r:[0,0,-n*.1],s:[1.05,.1,.75]}),ee(nt(.045,10,8),"#8a4fd0",[n*.2,.075,-.02],{r:[0,0,n*.35],s:[1,.3,1]})),pose(e,t){e.position.set(n*.11,.24,-.03),e.rotation.z=n*(.15+Math.sin(t*30)*.75)}}))]},titan:{height:1.12,color:"#6e2f7d",parts:[{geo:mt(ee(nt(.42,34,24),(n,e,t)=>e<-.18?"#4a1c5a":Math.sin(n*21)*Math.sin(e*19)*Math.sin(t*23)>.42?"#8d47a0":"#672a77",[0,.46,0],{s:[1.08,.98,1]}),on(n=>[ec(n*.15,.56,.35,.095,n),ee(Ci(.03,.14),"#3a1247",[n*.16,.68,.39],{r:[0,0,Ze/2+n*.42]}),ee(Us(.085,.3),"#e8d3a4",[n*.27,.9,.02],{r:[0,0,-n*.45]}),ee(Bt(.075,.025),"#3a1247",[n*.225,.79,.02],{r:[Ze/2,n*.45,0]}),ee(Us(.035,.11),Ff,[n*.085,.37,.42],{r:[Ze+.15,0,0]}),ee(Us(.05,.13),"#e8d3a4",[n*.4,.62,-.12],{r:[-.3,0,-n*1.1]})]),ee(Ci(.026,.2),"#2b0d36",[0,.415,.405],{r:[0,0,Ze/2]}),[.05,-.15,-.32].map((n,e)=>ee(Us(.06,.17),"#e8d3a4",[0,.92-e*.09,n],{r:[-.35-e*.4,0,0]}))),pose(n,e){n.position.y=Math.abs(Math.sin(e*3.4))*.05,n.rotation.z=Math.sin(e*3.4)*.07}},...[0,1].map(n=>({geo:mt([-1,0,1].flatMap(e=>on(t=>(e+(t>0?1:0)+3)%2===n?[ee(Ci(.075,.1),"#4a1c5a",[t*.35,.12,e*.25],{r:[0,0,t*.4]}),ee(Us(.04,.1),"#e8d3a4",[t*.39,.03,e*.25+.07],{r:[Ze/2,0,0]})]:null)).flat().filter(Boolean)),pose(e,t){let i=t*6.8+n*Ze;e.position.set(0,Math.max(0,Math.cos(i))*.07,Math.sin(i)*.07)}}))]}},Tn="#f0b02a",Ia="#b97a14",Ry=(()=>{let n=e=>Tr([[0,0],[.06*e,.015],[.085*e,.07*e],[.06*e,.15*e],[.022*e,.24*e],[0,.3*e]],14);return mt(ee(n(1),"#ff5a1f"),ee(n(.66),"#ffb02e",[0,.01,.045]),ee(n(.7),"#ff7a26",[.06,0,-.01],{r:[0,0,-.35]}),ee(n(.6),"#ff7a26",[-.06,0,0],{r:[0,0,.4]}))})();function Bf(n=1){return mt(ee(Tr([[0,0],[.055,0],[.068,.06],[.07,.16],[.052,.25],[.02,.31],[0,.325]],18),(e,t)=>t>.235?"#e2452f":t>.09&&t<.13?"#5d3b22":Tn),[0,1,2,3].map(e=>ee(Ut(.012,.1,.07,.006),"#d9861c",[Math.sin(e*Ze/2)*.085,.04,Math.cos(e*Ze/2)*.085],{r:[0,e*Ze/2,0]}))).scale(n,n,n)}var Cy={rifle:{headY:.6,muzzle:[0,.13,.52],pitch:0,base:()=>mt(ee(Ut(.78,.1,.78,.04),"#1f4f92",[0,.05,0]),ee(Ut(.7,.44,.7,.09),"#2f74cf",[0,.29,0]),ee(hn(.25,.1,.03),"#255fae",[0,.49,0]),[0,1,2,3].map(n=>{let e=n*Ze/2,t=Math.cos(e),i=Math.sin(e);return[ee(Ut(.4,.23,.05,.025),"#1c3f73",[i*.35,.29,t*.35],{r:[0,e,0]}),ee(nt(.13,18,12),"#cfe0ee",[i*.33,.27,t*.33],{r:[0,e,0],s:[1.1,.6,.55]})]}),[-1,1].flatMap(n=>[-1,1].map(e=>ee(nt(.045,12,8),Tn,[n*.31,.5,e*.31])))),head:()=>mt(ee(Ut(.42,.26,.4,.08),"#3f86e0",[0,.13,-.06]),ee(Ut(.3,.1,.3,.045),"#2f74cf",[0,.28,-.08]),on(n=>ee(Ut(.1,.2,.28,.04),"#2561b3",[n*.23,.13,-.04])),on(n=>ee(nt(.035,10,8),Tn,[n*.285,.13,-.04])),ee(Ci(.012,.18),"#cfe0ee",[-.12,.4,-.16]),ee(nt(.026,10,8),"#ff5050",[-.12,.52,-.16])),barrel:()=>mt(on(n=>[ee(Kh(.052,.42),Tn,[n*.085,.13,.08],{r:tc}),ee(Bt(.054,.02),Ia,[n*.085,.13,.47]),ee(Bt(.054,.018),Ia,[n*.085,.13,.22])]))},flame:{headY:.2,muzzle:[0,.2,.6],pitch:0,flame:[0,.44,-.04],base:()=>mt(ee(hn(.37,.2),"#4d1f1a",[0,0,0]),[0,1].flatMap(n=>Array.from({length:12},(e,t)=>{let i=(t+n*.5)/12*Ze*2;return ee(Ut(.185,.1,.12,.028),(t+n)%3?"#8f3b2e":"#7a2f26",[Math.sin(i)*.37,.055+n*.1,Math.cos(i)*.37],{r:[0,i,0]})}))),head:()=>mt(ee(new Qn(.34,30,14,0,Ze*2,0,Ze/2),"#f4705b",[0,0,0],{s:[1,1.2,1]}),ee(Bt(.335,.03),"#d9482f",[0,.02,0],{r:[Ze/2,0,0]}),ee(hn(.13,.07,.025),"#6a2a20",[0,.375,-.04]),ee(Bt(.12,.045),"#ef5d42",[0,.2,.28]),[2,3,4.2].map(n=>ee(Ut(.13,.13,.05,.022),"#e2512f",[Math.sin(n)*.31,.17,Math.cos(n)*.31],{r:[-.35,n,0]}))),barrel:()=>mt(ee(Kh(.082,.36,.055),"#e8502c",[0,.2,.24],{r:tc}),ee(Bt(.085,.028),"#b53219",[0,.2,.57]),ee(Bt(.085,.024),"#b53219",[0,.2,.42]),ee(nt(.055,12,8),"#ffb02e",[0,.2,.46]))},missile:{headY:.62,muzzle:[0,.38,.12],pitch:0,base:()=>mt(ee(hn(.4,.14,.05),"#107a6c",[0,0,0]),ee(hn(.335,.13,.05),"#18998a",[0,.13,0]),ee(hn(.25,.38,.05,.2),"#1fae9c",[0,.25,0]),Array.from({length:8},(n,e)=>{let t=e/8*Ze*2;return ee(nt(.028,10,8),"#8fe6d6",[Math.sin(t)*.36,.13,Math.cos(t)*.36])}),[0,Ze/2,Ze,-Ze/2].map(n=>ee(Ut(.15,.1,.05,.02),"#3f6b26",[Math.sin(n)*.215,.43,Math.cos(n)*.215],{r:[-.1,n,0]}))),head:()=>mt(ee(hn(.27,.12,.045),"#25bda9",[0,0,0]),ee(Bt(.25,.022),"#0f6f62",[0,.06,0],{r:[Ze/2,0,0]}),on(n=>ee(hn(.08,.06,.02),"#5d3b22",[n*.12,.11,0])),ee(Ut(.08,.14,.12,.03),"#18998a",[0,.17,-.12])),barrel:()=>mt(on(n=>Bf(1.15).rotateX(.42).translate(n*.12,.13,-.02)))},siege:{headY:.36,muzzle:[0,0,.62],pitch:-.55,pivot:[0,.2,-.04],base:()=>mt(on(n=>[ee(Ut(.18,.2,.86,.09),"#3b2c22",[n*.3,.11,0]),[-.29,-.1,.1,.29].map(e=>ee(hn(.075,.05,.015),"#7c6a4e",[n*.37,.1,e],{r:[0,0,-n*Ze/2]}))]),ee(Ut(.72,.17,.82,.07),"#6d7a2c",[0,.23,0]),ee(Ut(.56,.1,.6,.05),"#7f8d35",[0,.32,-.02]),on(n=>[ee(Ut(.12,.1,.06,.02),Tn,[n*.2,.23,.42]),ee(Ut(.12,.1,.06,.02),Tn,[n*.2,.23,-.42])])),head:()=>mt(ee(hn(.25,.08,.03),"#4b5520",[0,0,0]),on(n=>[ee(Ut(.09,.3,.3,.04),"#65722a",[n*.22,.17,-.04]),ee(hn(.07,.045,.015),"#5d3b22",[n*.26,.2,-.04],{r:[0,0,-n*Ze/2]})])),barrel:()=>mt(ee(Kh(.155,.72,.11),Tn,[0,0,-.18],{r:tc}),ee(nt(.155),Tn,[0,0,-.17]),ee(Bt(.15,.045),"#5d3b22",[0,0,.52]),ee(Bt(.155,.025),Ia,[0,0,.18]),ee(Bt(.155,.025),Ia,[0,0,-.1]))}},Iy={};function nc(n,e=Wn){let t=Cy[n],i=Iy[n]||={base:t.base(),head:t.head(),barrel:t.barrel()},s=new yn,r=new yn,a=new yn,o=d=>{let u=new dt(d,e);return u.castShadow=u.receiveShadow=e===Wn,u},l=o(i.barrel);a.position.set(...t.pivot||[0,0,0]),a.rotation.x=t.pitch,a.add(l),r.position.y=t.headY,r.add(o(i.head),a),s.add(o(i.base),r);let c=null;t.flame&&(c=new dt(Ry,e===Wn?Pa:e),c.position.set(...t.flame),r.add(c));let h=new Nt;return h.position.set(...t.muzzle),a.add(h),{kind:n,group:s,head:r,gun:a,barrel:l,flame:c,muzzle:h}}var La={bullet:{mat:Pa,geo:ee(Tr([[0,-.1],[.022,-.06],[.026,.03],[0,.1]],10),"#ffd75e",[0,0,0],{r:tc})},flame:{mat:Pa,geo:mt(ee(nt(.075,12,8),"#ff7a26"),ee(nt(.05,10,8),"#ffd24a",[0,.02,.04]))},missile:{mat:Wn,geo:Bf(.95).translate(0,-.15,0).rotateX(Ze/2)},shell:{mat:Wn,geo:mt(ee(nt(.1),"#6f7d2e"),ee(Bt(.098,.018),"#3b2c22",[0,0,0]),ee(hn(.055,.07,.015),"#3b2c22",[0,0,-.08],{r:[-Ze/2,0,0]}))}},An=(n,e)=>{let t=Math.round(n)*374761393+Math.round(e)*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Da(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=d=>d*d*(3-2*d),o=An(t,i),l=An(t+1,i),c=An(t,i+1),h=An(t+1,i+1);return o+(l-o)*a(s)+(c-o)*a(r)+(o-l-c+h)*a(s)*a(r)}var jh=(()=>{let n=new Qn(.42,30,18),e=n.attributes.position,t=new F,i=(o,l,c)=>{let h=Math.atan2(c,o);return l/.42>.55-Math.max(0,Math.sin(h*5+1))*.35-Math.max(0,Math.sin(h*3))*.12},s=[];for(let o=0;o<e.count;o++){t.fromBufferAttribute(e,o);let l=i(t.x,t.y,t.z);s.push(l);let c=Math.atan2(t.z,t.x),h=l?1.07:.96+.05*Math.sin(c*4+t.y*9)*Math.cos(t.y*11);t.multiplyScalar(h),e.setXYZ(o,t.x,t.y*.94,t.z)}n.computeVertexNormals();let r=new Float32Array(e.count*3),a=new ze;for(let o=0;o<e.count;o++)a.set(s[o]?"#1b8a68":o%5?"#d3ab74":"#c99f68").toArray(r,o*3);return n.setAttribute("color",new Zt(r,3)),n.deleteAttribute("uv"),n.translate(0,.3,0)})(),Qh=(()=>{let n=Tr([[1.35,0],[1.15,.5],[.95,.62],[.9,1.3],[.74,1.42],[.72,2.25],[.6,2.4],[.56,2.95],[.45,3.05],[0,3.08]],22),e=n.attributes.position;for(let i=0;i<e.count;i++){let s=Math.atan2(e.getZ(i),e.getX(i)),r=1+.13*Math.sin(s*3+1)+.09*Math.sin(s*7);e.setX(i,e.getX(i)*r),e.setZ(i,e.getZ(i)*r)}let t=ee(n,(i,s)=>s>2.9?"#dc9c66":Math.floor(s*2.6)%2?"#b9603f":"#cc7650");return t.computeVertexNormals(),t})();function eu(){let n=new yn,e=[],t=(a,o,l,c,h)=>e.push(ee(nt(c,24,16),h,[a,o,l]));t(0,.45,-.1,.55,"#8d42a8"),t(0,1,-.12,.4,"#a655c0"),t(-.42,.42,-.08,.33,"#9a4bb5"),t(.42,.45,-.1,.35,"#8d42a8"),t(-.32,.85,-.1,.28,"#8d42a8"),t(.34,.86,-.1,.3,"#a655c0"),t(0,.7,-.5,.45,"#7c3796"),t(-.45,.25,-.45,.35,"#7c3796"),t(.45,.25,-.45,.35,"#7c3796"),t(-.36,.14,.2,.19,"#a655c0"),t(.38,.14,.18,.2,"#9a4bb5"),t(0,1.32,-.15,.2,"#b566cf");let i=(a,o,l,c)=>e.push(ee(Bt(c,c*.35),"#b56bce",[a,o,l],{r:[-.3,a,0]}),ee(nt(c,12,8),"#3b1450",[a,o,l],{s:[1,1,.4],r:[-.3,a,0]}));i(.12,1.1,.25,.075),i(-.2,.98,.2,.05),i(.42,.95,.17,.06),i(-.5,.55,.2,.06),i(.55,.55,.2,.065),i(-.38,.94,.15,.05),e.push(ee(Bt(.29,.085),"#a9cf36",[0,.37,.36],{s:[1.1,.9,1.2]})),[-.18,.02,.2].forEach((a,o)=>e.push(ee(Ci(.035,.1+o*.03),"#a9cf36",[a,.57-o*.02,.43])));let s=new dt(mt(e),Wn);s.castShadow=s.receiveShadow=!0;let r=new dt(mt(ee(nt(.29),(a,o)=>Math.hypot(a,o)<.15?"#f2ff8a":"#a6ee22",[0,.37,.33],{s:[1.08,.88,.3]})),Pa);return n.add(s,r),{group:n,body:s,mouth:r}}function zf(){let n=new yn,e="#4a7199",t="#5a86b3",i=[];i.push(ee(hn(.8,.12,.04),"#33506e"),ee(hn(.74,.42,.04,.68),e,[0,.1,0])),i.push(ee(new Qn(.68,34,14,0,Ze*2,0,Ze/2),t,[0,.5,0],{s:[1,.72,1]})),i.push(ee(Bt(.7,.05),Tn,[0,.5,0],{r:[Ze/2,0,0]}),ee(Bt(.77,.035),Ia,[0,.13,0],{r:[Ze/2,0,0]}));for(let d=0;d<8;d++){let u=(d+.5)/8*Ze*2;i.push(ee(Ut(.09,.42,.06,.02),Tn,[Math.sin(u)*.72,.31,Math.cos(u)*.72],{r:[-.13,u,0]})),i.push(ee(Bt(.69,.028,Ze/2),Tn,[0,.5,0],{r:[0,u-Ze/2,0],s:[1,.72,1]})),i.push(ee(nt(.045,10,8),"#ffd675",[Math.sin(u)*.74,.5,Math.cos(u)*.74]))}i.push(ee(hn(.3,.2,.04),e,[0,.94,0]),ee(Bt(.29,.03),Tn,[0,.97,0],{r:[Ze/2,0,0]}),ee(hn(.23,.12,.05),t,[0,1.12,0]));for(let d=0;d<4;d++)i.push(ee(Ut(.22,.06,.04,.015),"#1c2a38",[Math.sin(d*Ze/2)*.29,1.06,Math.cos(d*Ze/2)*.29],{r:[0,d*Ze/2,0]}));i.push(ee(Ut(.5,.52,.2,.06),Tn,[0,.28,-.68]),ee(Ut(.38,.46,.2,.05),"#1c2a38",[0,.24,-.71])),i.push(ee(Ci(.022,.72),"#e9c15a",[0,1.55,0]),ee(nt(.045,12,8),Tn,[0,1.95,0]));let s=new dt(mt(i),Wn);s.castShadow=s.receiveShadow=!0;let r=new dt(ee(Ut(.28,.36,.04,.03),"#63c4ff",[0,.22,-.8]),Pa),a=new In(.56,.34,14,4).translate(.29,0,0),o=document.createElement("canvas");o.width=128,o.height=80;let l=o.getContext("2d");l.fillStyle="#2f74cf",l.fillRect(0,0,128,80),l.strokeStyle="#f0b02a",l.lineWidth=9,l.strokeRect(4,4,120,72),l.lineWidth=9;for(let d of[48,64])l.beginPath(),l.moveTo(42,d),l.lineTo(64,d-22),l.lineTo(86,d),l.stroke();let c=new Es(o);c.colorSpace=rn;let h=new dt(a,new Jt({map:c,side:Ln,roughness:.8}));return h.position.y=1.72,h.castShadow=!0,n.add(s,r,h),{group:n,body:s,door:r,flag:h}}function kf(n,e){let t=n.geometry.attributes.position;for(let i=0;i<t.count;i++)t.setZ(i,Math.sin(t.getX(i)*11-e*7)*.05*(t.getX(i)/.56));t.needsUpdate=!0}var tu=mt(ee(Ut(.9,.3,.16,.05),"#4a7199",[0,.2,0]),ee(Ut(.94,.07,.2,.03),Tn,[0,.36,0]),on(n=>ee(Ut(.1,.4,.24,.03),"#33506e",[n*.36,.2,0]))),nu=mt(ee(nt(.2),"#9a4bb5",[0,.14,0]),ee(nt(.13),"#7c3796",[.2,.08,.05]),ee(nt(.09),"#b8e63a",[0,.29,.06]));var Py=`attribute float size; attribute vec4 tint; varying vec4 v; uniform float scale;
void main(){ v = tint; vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_PointSize = size * scale / -p.z; }`,Ly=`varying vec4 v; uniform float hard;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = mix(pow(max(0., 1. - d), 1.8), smoothstep(1., .45, d), hard); if (a * v.a < .004) discard; gl_FragColor = vec4(v.rgb, a * v.a); }`,ic=class{constructor(e,t,i){this.cap=t,this.at=0,this.list=Array.from({length:t},()=>({life:0})),this.additive=i;let s=this.geo=new Wt;this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.tint=new Float32Array(t*4);for(let[a,o,l]of[["position",this.pos,3],["size",this.size,1],["tint",this.tint,4]])s.setAttribute(a,new Zt(o,l).setUsage(_r));this.mat=new Pn({vertexShader:Py,fragmentShader:Ly,uniforms:{scale:{value:800},hard:{value:i?0:1}},transparent:!0,depthWrite:!1,blending:i?pa:os});let r=new jr(s,this.mat);r.frustumCulled=!1,r.renderOrder=i?11:10,r.onBeforeRender=(a,o,l)=>{this.mat.uniforms.scale.value=a.domElement.height/(2*Math.tan(l.fov*Math.PI/360))},e.add(r)}add(e){let t=this.list[this.at++%this.cap];Object.assign(t,e),t.max=t.life}update(e){let t=0;for(let i of this.list){if(i.life<=0||(i.life-=e,i.life<=0))continue;i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let s=i.life/i.max;this.pos[t*3]=i.x,this.pos[t*3+1]=i.y,this.pos[t*3+2]=i.z,this.size[t]=i.size*(this.additive?.5+s*.5:1.7-s*.8),this.tint[t*4]=i.c.r,this.tint[t*4+1]=i.c.g,this.tint[t*4+2]=i.c.b,this.tint[t*4+3]=this.additive?s:s*.5,t++}this.geo.setDrawRange(0,t);for(let i of Object.values(this.geo.attributes))i.needsUpdate=!0}},Dy={},Gf=n=>Dy[n]||=new ze(n).convertLinearToSRGB(),sc=class{constructor(e){this.lights=new ic(e,500,!0),this.fumes=new ic(e,500,!1),this.cap=320,this.at=0,this.bits=Array.from({length:this.cap},()=>({life:0})),this.mesh=new wi(new ra(1,1),new Jt({roughness:.4}),this.cap),this.mesh.setColorAt(0,new ze),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.count=0,e.add(this.mesh),this.o=new Nt,this.c=new ze}glow(e,t,i,s,r,a,o,l,c){this.lights.add({x:e,y:t,z:i,vx:s,vy:r,vz:a,life:o,size:l,c:Gf(c)})}smoke(e,t,i,s,r,a){let o=()=>(Math.random()-.5)*s;this.fumes.add({x:e+o()*.3,y:t,z:i+o()*.3,vx:o()*1.6,vy:.25+Math.random()*s,vz:o()*1.6,life:.35+Math.random()*.45,size:r*(.7+Math.random()*.6),c:Gf(a)})}debris(e,t,i,s,r,a){for(let o=0;o<r;o++){let l=Math.random()*Math.PI*2,c=a*(.25+Math.random()*.5),h=.45+Math.random()*.4;Object.assign(this.bits[this.at++%this.cap],{x:e,y:t,z:i,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:a*(.5+Math.random()*.6),life:h,max:h,size:.028+Math.random()*.045,color:s})}}clear(){for(let e of[this.lights.list,this.fumes.list,this.bits])for(let t of e)t.life=0}update(e){this.lights.update(e),this.fumes.update(e);let t=0;for(let i of this.bits)i.life<=0||(i.life-=e,i.vy-=9*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y<.03&&(i.y=.03,i.vy*=-.35,i.vx*=.6,i.vz*=.6),this.o.position.set(i.x,i.y,i.z),this.o.scale.setScalar(i.size*Math.min(1,Math.max(.01,i.life/i.max)*2)),this.o.updateMatrix(),this.mesh.setMatrixAt(t,this.o.matrix),this.mesh.setColorAt(t++,this.c.set(i.color)));this.mesh.count=t,this.mesh.visible=t>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}};var Hf="data:image/webp;base64,UklGRtwvAABXRUJQVlA4INAvAADwFQGdASpAAUABPpU8l0ilo6IhNpVNyLASiWcAy11aVbew5octm4J52/zlt9G3n7EppIjaTHL1tcB/w/g/+af//E/wEYC9pNgt4jf0Plw+t/jvG59VL3aFlR62gxgX+MNZTO4RuC/MEI/1ZbZIAWLuzNf9Ab4XBw3jo0YOfdsNz//6T32+OF7I3wFSBSurx2zogpfolV7GaX1z/6vSwEO1fCN5v5Ud7XvIIJmMQ+8liZ0JdR4OCDli2bP6FqGh8x8/cl71cnXVAzXntBndS0xAd0G+1lYL8qe/j6R5afjHvuVWXWWPck3WGIoLU8ccsHmVXmM+GMSADidljo9F6R5K/nVJboTwSJfbzIUY79RmNTOB7FZqrXrqwQ9JHD04PMgyVfkA2c/mPvOgupH3elJKbdTMfc/6BSYhSa2/9PhtCHJyx4JVC+Z3yYtr20vH63NOaevLjgsyBd9dLSbnansPC4Cqqdv7lHEJEypBG/DkCuXHP5HacDsfmPOW6sVOisNjYjF68nT6f45dkFuo+CHiRsgIyD6qSa1rVZ+7MllVXeb6bM//JrDpNfHQA8dZirC0aDH0lv/0mP3/1qZN7WX+wV6pPhU5N/9NPqgBSnBhlu49a4WUUp310xsp+c4k5ZEaiGWPqqgvzd3BQMGgdDsdjBdAsO7sn+gNQf+6x+OftJo9fX+/XD/nQPvIznDRJhkt2WyIQndFP+1HicfKPrAa/FtcXv36roxidAZSDMvnQdlJtU0fiFjmzST1VnSBiQNiwPgcIcpimE/VY7/PTSiquamVwCv0dbOu750Qx4gdoxe716vQZ0uN4YtSkSTwJz2k5vV3hQXuL1GVnsoRgM1qQiQhnV86gwrHm8+LdnCpoYWl9TK5seQV3pBnpp3XP3W2fGxqErE7Ys36WXLTke/KxqXsBeqqGb/rs7NqHtU015S1BmzQnnoWkD0ZgjffmfE1GOqxNEPeL7bT07fNLdnQmFabInrn+WXUndds7ZBT4usvTBFOCpi9KHFQX8G96gBUUtXjpiu68Ut4LSkwvQnSGTHUVarizlQva6G4jYWhYUqTRpViq7/oxYnEvrLche4Gdi5OyBxEIaZCe7jQ6rFgqgmg/BOKFpXxiBKvoPr7Ekw3C5GX821bXXfyn1ieYsgMGE+SjxsMorrSWGrgN91ttQdZcT/MS6V4HNwhwkT0vusByan3MTMwJKX72r/sq2BSU3Ux6so4Ou/cOFLOBIXalpDlvYQHhVMd+vJ6guQDrRlUzmE2iKH7d7hlnEFh0vFH6EQmGtOWH9fqVSHacSxAw7XsupBhH++KaQSMZLVAheHHQyZlT6JXEfEhwFmHqkHUMtOzXOOQxCUpHrXFnueZ47HjoncgRAqbbVWdO11uFiH+YVYzKbi8zg7PkUakIXG2RLroBQI1O2eCER2o45nr37m7X+HzvAlKPUUzalwOYaqPzLlv9F1L5C08Yzg5i3AkjozFQXJawuUMKmJtbqCfKFWcV0msitftUB9qUtVyoh28YhBEpp4uZBf2bmMAZwpvFwf2TKdsvsTxlvFFC34TeKr7mdWVlUABj96v1fY2CBHvlHig9kqg/+1Phs66QkysqVLhNc3Pw1nfFEQdPLu6Loo3N8YsyEKdBkali4C+wxjNVuNlpG/cTkDJdwIBwsZwgZI8t7yr57ZAvBetP4Sr+lEKJDV2+oeB9d7+p8fuIv35l1BOusUj+twCUXHaaPvP6GdSSHhHGRTkBcAmrUZFnDA7j/VvX2ZXhmysuLxUDfNOqs4EUbqG+e0ZZ/Ghqj2qg4ssOUnQddWCd79Rq9nsm0WzUKMRP1+rQZDzla/LwDqF3IChitt/bQ5mfARbO+f+xkvEnlLHHBUdqxJ0r3jZw+mbO3inrJDHJTyLlWhArJs210HRojIsDgMB3izQ17c7VVe1yywDiwnVENq+gMslC58ufhP549crbVMrGmM1Lac3X7AbeXmciH1bCvjH7r7aGrUjEG+3EWSuXEbZj1c9tkcZVygwkqyNYm+M1uaS8zeZHTigV9DN2o45BKcsn5WAl+dyZmwCO+kOJ3pDLCvEj782efOVtND20/rD1uHgM4kze4qAFNI5Ctf2dqpymTApRwQwwA1nCntSGKPE4meIeH974135sa7atKga8Xe0F7cvINeTjbdtF02VGHUvVEwzEmz+sVHrpMsC2n+0MoBU/S0yM6uIGgcR1bE4ac6IAe7jwjTAz6KyxVccapLjs0PzNURv/nbgnHXfUx0uxRub7HKhMJGJD8NkxKyVA5htBKRQjO1YbuqoTI8VtH37ACYWFeUAWKMGz3ZuhJNen8doFm1XSYFsry+2n4TVPwxFlZeTzqBJO0CH5eOxdEl9OcURhKOUWBr4L1iDw3pjRUZ7T/2GjQtHf5XIAeQ8JHTa9Y8MKL3gbP39l+xQNGlSzxKeK5992TthAbJ20YQgbdaSIaiRAG3lfZ5T7ovC/B9gFsEhDgV4UW3XhNYn+nI9atSkzo5Vur0Dk+WXw19PTdL8D84LlJIR4FPsvEuxcgg9tMyFdICUcBMlTSQo7oMM0T70TCTDG2spr23asGaEf2qbmglRMPKQtYHhb05Vhas7EId/kxx1jNe/HZ5Z6lV68F3vQQAloFUb0QnF4QLddwryzvs7httlUef7RO2AtrSf9f66G7k0IcgPI3fNzHTblWXGJfARcBmQwml7+xpJNxXVhtyY8n8VS7qlFtQXypwTaSuT8E2qSIk+9cYqTjUGrOnWtkL1r75TmMq2kCEC4VkEIQxBkp6Q5mOWLffuaDNTS0hIJrBiyHlJo165+rwA2xm3zQ178523W3qzFPQvg2fNKPNcBousn8J2kalHzj5INSI1sD/RPon0St3keavCWVQ+6wEFfU6MGEpUl26xclNn7DfPgOyKnRPJeJelErNp/7CuoEhQ/pW2t/d5+dHVjpdwdctN5sklu6Y/5pccEvlP0fmndrMqcAAA/tnPAy73jtqoo3uRbMaedgBKOQZVDaPHRX//Fv62/rboQfX9a/GfqYZBfhhGn0ssACs2gaCVYpKk8FDLowGmxIghL6XupEhYmxNRk14YYkTOAZsjThBIc+Put972G+8WVehvawV9RXYYzPNi3wpTcs4NKP3ndPaHpDK/rLPrdMBIFofJeSOJo8/H5OsDaBZlJFCKtvJXo3PYF34BO3R7KLhqCkw5ngd6YVfxnWsGuCAhEKwq2ygeDztE0N0K8Be9gLL7622yDAgmmiE81RLe1443kOimkUjeJ4CkeuHYR+orDdyFde1NYXFCvhswQiOzWD/QYGOclxkPE8ib0JSfD+COujhNjxTA0ponf6+1SQfRwe/kC+fFbtVVYvBkcKoZr9T+BO3zUZON314Fnvw/8u3lLacyubZsEioUWAT19phK0kcUd7S/zonvc8XioaGBuukDDlVFWHTyK2P45IHlrAvnOBqHkYz26te3UqisvIGR6pQ4334OVU/Xx4rYGRGRjuKGNE1QkIfslTe+QQ7QYTtpUBKtI7FLTbCec54zxNWzzb0CId6ENvuCqVEPx188auQ9Cqm3ncISMq6CaM2rmme3ryGHkU2vSCd6FH9BL8KtZakFb8GJYcsAgRpiZYVHUvEhI5IBV3q8IkqQljWrqD6jbMw0zsSc6OBiANMWI8x6aTIuVk7eRs29WvkpRP/orbp/sKp9ODL/vvr4k530+Vx1YhBC3bhZVfEn76VAHE85KOJrMCIms7JHnn9P3AqYkwqw9scMli/dUHKFt/AfdS8+C0qB0K+liHoW2QGM/BM5iBVoEgmTwBtO1T9JI+DubtXj4vPccOQOHBWOWwIzIKhoMpAFvs3ZKXfph8ds7UAmhJhJoFhvbj6c73o5qxBEJ5k2Dnw2IhnR5/DpCmbmpJAKwIIJJH/DTshduDG2j21Px7DpJaVPeGMRIbR9aBNOGs8n3nWakM/CQkZ/Bwl3BC+EUIl16ck8DrVwQ9WAZXzGc6OXx+nSThG4D8thpb2NlA9oTLQ7d5Xq4iSdcjv1uWOGZ5jWDpk8/ymHNs2gvyziyteTPSfX5+EKoMTjInIBLa/ZHLzwBsPpK1kxuCfDoSpLKSNlqp82ZitKH+zkAzr2H/2BV4Ra1NIImJs9YH3+DSS7gM7FAV6kpKZafIUX7DVUXMTJlvEYpG5BRcKYFCqBI0QTD9d2otWA601QPZNM9eNnKkOa/3TS+6glOosFL1jb8Nd0E2dkqsYSHdJdns2QYxULd9igzHPNWbkTCibVOtIm4VKaXiiNHi50nwYW6NRpFx52UBi7LzvNIHuRUO6ZVe0gtb6u0ljt5KIp2iWmRFoD/HoJHrgICcFuXIwf9Pr4x+HHfn3k3BGx9PHMnSz2x+25i2CpNoMoyygZJrBvoyTCPoAc+6zhxJJXcIBRgtcfOb0DXIy+TMENL9EYerAGFCtQCheh1N3le3RHwJDYBxAZQ0SIOHMyXZdM59usrcu2L/BzafwhtNsufqsBaCIenQCVTkXkCNb5VqPYoVHdQhbc2frbbGlO/9919MzA/5t69t1+n5aGLQgRALBPsLuPWk7JFfkrCUZqysCN/WkRClSlvqikBHZaiuL+SXuvWcZcPzUWWw8z+JZT+/LdCbFA01BNj4PjPoREf0ZwVFTpHA85mIfjnDEKD4ToxVz0iSlfA7A8KYa9xciYQLX+QxwYk988ahO7wuI+HU+M41KIInGdYy3xji5V5D2R6k1C0M1hQ2C2L7tYNPizfVWMFUxkO9C2V/cN+M/iCrFzkpL5ZR+9vvUZUg5nxvGyh1yvZCZ9vlgxEoliybTVcyZZSMMemuZesYkmew0aQ0u+caVd6dt11oFEtQQQijeENaynlDe0Z8Iya4mBmzry5eqXaJBhkhae8d8NJw74YQcF8/x0J3o7Vd2R0SC0V40rdq39NCKtbNu6qhypDYNpzWQVBHwMnND9fn4zy2l3yaAB4/IbLKAAE2UJe7c5vpfkDtAWWpaqIWQ5fDazPWJ0K/qqUwg82/y4orXsppdaKGst4xnd8d6ZIViwD4WVO58Qhp/tPVoGFM6wqzGHvnWpBeSLaqLiM8ic3KHqgw7IeWb+iopNXayEP3FCRDdyCjif1XMKTZ9Wswu+ArF/gjnmXqrct46+ApVGZ3IlQE/x5up2tX/iehHowFu9/CPI0X/dDig+73uvuPO51E8PBef01Dd7I13Qokqb50MVUqbZnbOC7BKv1u6+C28nTFijkwRC3x6edLP/zBA78V57494bPNYqhqilXXElfpv28PmCmXGVpGjSnNzhiaqilry9K0xCioWQvZKV4X9NHkzAaRErfCgEa0PcCtcBKsWNoSiLqseR6JQ5zj1SC0UyJfFfoyOgSOImXN1zgO1fG0IZa+052GEEEGiaKZrlYEcy/696FegMoGGjAa8n1Jajp0W/bKXNpLSYd2apMJ+e3/AHVqse9JesvBDBFUbsg339536GU5xDMmsYGA8a08LUTCBTEXqcL6yenmK/7tEUDlAyeunxCmOefRJUNOf47A8jvufNoMqdpsQpKrB2QlDfITgkLyyKCWOUeAKHthPwl2dqXF0ozUmDB5+mx8ZtDA+2swRGPYQ/5uLdnw0yb4GeVqwda7Uj33bzrt378oI4DWqfdcQxuWnJQby8jBdAiCXZwD5nHkdOp/CQ9g3Uf0nh1dxMSdJGChGHfgHL4rLwvg4Vl0pLI6zdY3KKV6vbaW744YgZl/KdVLqNkYfgbeKEwNyIEQi6HvcPdkwGFkenPFE+AcF8AiAOh/KuyuQM/OzWWp66R9LffGZcpze6Q7DpWVhhRW3kHaGxWBa4macGFGccDkn7UOVAiW4nTosrpwWA7W1voBL1v7aSYIX9qIwzFXVuE8rhjIS6yGYmJo6Yw2lejNxya+3Om6bGUpex6HmaZfRok2XIxJyWqOi8TrL+sbP10lOKwMURewmekVwfWhiU9JIXrGJrZ0O4mbD5FkvKe5rhe+sRQnH25QkiSdPZqSiCNSeU8dmcRn3n34me832/f8fVra9EX/OR7NVUGRYI7HlbX/49YIJxR7AF7nzfuAzsF4tV7M/UEzwqAdGxAuu75rTAquv9hqTWGgCiIGsHdodlWKczjRmAwo7HF2vBsLzRppcS7E3ufeHoxzJjLYvU6WBFsfrGb8Ffi2Kuy4117inWjURmhvCj//bTL2Vcs7if+TLYeSveNkGP/9XCywVtOxESXDorrjIdXHbghWlk9ZqniJ7JOyEYaiAs6nPbSmM840Jgn9MbiViQfBCeJSLjupPVuGj2QcDP6+84c1ksV8X7vofQvN3SRFuLmSnIFkRL/7wQK+m9ddwlev4UEyjMMLKfdWiMXKhVzdkrXUeJFgyA6OZb2T/adNrox8RfNYn3uwRTrg8PHqjMHH6IMDiwYlgFivVrPHPFGLUU5RcK30tmUMY+aTP+/f53DTuikcuFntDWyhXffLledLwSEJydNQvPOUSnYTa9HRkdwJ4WKL5LnN+/sezlUTuaeGvAtlM/N1pc92qq6xI6y4QwIzoY748Iow+cLhmWsG63K1KBE7Ih8ppZ0pxqmrs4bHeerjLICcb5tOFbUdbt+pfQgpIbIpVNn9GYiXoFyobIDknHFq8A/JvA3PdGhrT0Ji9wMMIqr6NKwvl2BxLGcl3h6BNKTDI2BM26nUDD7JvoFAFrrISsEzoexL019DM7k/g+LQ9rioL1iKDaKKb8JG9S/v08H673Fi0iixD6moBifTuwdjAmEZneLNSLT8pCklAX6uixS9rBhmOTbEboM3OIV9dlgoBnF8QiEFoesUQ/4c7msNIqifINvuV41VglT2HJbnwXpk25pqk2hxkFgDsEGhPIqvojiVyxmXbOVEKIibGjs7kndJpIQ8guT+tSthpkqfbuVh6FT102w41RoVj6PKWhSaH8shUztttzMtAuaDRN/7W5vADDh/P9F1Lnb/ShdIPf02gftjg1CYF19m2OHFWMvD8iYai/9cdps6Y9H61f3zuTmmD2CCJ+XgqsaVRE6qhCaDkaQ3ttQJVNHuFa2u9ZAJOJ4gZ+hiUwPmcdD30cQEl6If+0bYpYLDqP7evtCY+5W/Ou1fb4458PYIdzvggPnkYV8tbHGZs/+ytasGuxZaZ8gx+9W+LaODbZvrbkTmkcMf3kNeV7a9sHLQGQZpF658HGHV98UUmdvGTI3s2Lzl9vOpM1XFKd6P6qNd0fMFCw6Mlwfv3BRQ1M5z1+ZBQKD5VHnAUHebRcGNzkDiPEshqHQGoOj9QJZ1zN59598GDJZTV/6qzXxmOIwHbmQN6cixSX4AEoZJUwA1I5o0raky9WwoOmehrjoQdRMbzpmQc9yJ9GW3MayYMM8uQonA2mT/3GxfKya0WukQXcQkLOD6uIdSYwS9koj0MjMyjf/EF7nzYw0F0bkxlLUgJGe+WCJGNCUpWKQ2qEnlzYGJCHQQq3D4njtB5HJ308FbGgrhiJP2Q42FQ0/pXBL9SLkapK/GbDNanlBzYJrX6UYB1Nlve/ls4QBiy6E/ViylyM4GySwu6RpKmgiHkLNLxvoOQL55cVkuJHrW468LPikAMauUuMZOTWxfrWW5jaxxjVVfuPbAe4eM/lfUooYFHlLaTbyTAExF3vBt/pnSTMnWgvmD3XDXdb7CqYQj2DeTp4BuQIH5qywXRKN/FaJmp0qB8vyt5GcoeQFBkOCyanUmsFmGSpqWeWGxlAo+qcvQ3mXXfiHLeVsycn/XCdFQeOmvc6uTEXXylOLeVGiyz7OF6sXVwCW4dZJ9A8F8n9Swk8dt5lEc9AsuzVi1CnWHuVhmBQMk1LpTTx5jU+841AI2z2LwXIBSfaZVqr+iALTditcEN7S96TorAoJ2AiDylPHHmiPTIL3AO+9fiOJqF5pZaKzDvNDnKu3v01VB23lOOzQWoWW4NqfGFHrtrVacmcrowollpBuODmYHopVl79K8xYhbQ8laizLXX3nVn0PNpMi8L3dvMmoywjxDkxA196WiImYn3pbUkx/FE2GV/QoGQGFipMdtSebBFwXXn6T1nKlvd7v2pixBv7vFOVvQFtRx/aKG/AalopQ1QrHKJ+ck/v5YiO1AEzSkUyjJYrSamsUPnxObuo9ghx8D9LpVWPBiwbGg1lR39hR/F9RL33AzRnv7XIrw1mOEVcjuPXQP8GSN3fVAKyOTCTnxL7M+GtLe4XfRNld1G8iCNXuuF4QPVG7Vg6Lop6I9dbkVF/PMULlpseKIhByx44b92AlmeyevH2rW3BDdgSY9SGKCY0ax4rZ7PxXQYWf2qLdwuXfT/ZInsyUTQfANdfJrBUK6x94GfLAZR6SnKZI+tZtEQReVAzuCjRnw8RLigmqbvNrbLoREZAr/Rzhd1QHRRdIF1olZ8l8pzxUlQLzWKfwNW7ENFeXZykCkmf+l7Hq65qFIWQimPKuhzCLrzK2atfkMFcNUuGBdnyG3cyCIRKQkQw3ZKRv59PFShcbBoqNuO3o3n3UmG2LdF4VnbOJY4G+/ZPtHgvoqYZDPHEd1HzP6gfvuV7yXvy+CLYGauTfyFwZ4LV7B3b74Jo0oyH+g47JpKyuw/+zXSQ+RyxYavOzKS0a0PBznwykirqc54dQRJevnjU5MCDe9atYdR+/fJWVMm2yWUhPyqoxAMnzXI+FR3q+WH1IFXy/4zS7vLjsbuJG+jmPYjMjGK27F7KEr6PgsS6wyvD9jJeBZwD9zoEKwHFcp2bs8tPKsjm6bSdfy3loa+o79lcytk/xPYFBvMT+Ifi9Y//5p9qpjdzAzKFFEln2WTc96E88VQUzPLoneLxS8c0BqUMGVV0I8T9dbVfhzB8x04oyytCR3Qu2+ahtQce8lnmXv1VTz0Rp3ptCy0+FTcXGXLTb4EDv3NOX7TbCPgg/MkJaj8sWvDMScSn0jQ2jZWaneeVYm+GoygJlDGd/QZDzw7NFZeA7XsQESJ2t1lZJjsw5eVe9pTlAwV1uYXZGhH7FQuItMFNtAmepoKRq/ariO50luICqk/4EYr0i6pRjuZq6hyE/OxFeXnr1WTouICxYCEG5p1XJVMhAun69U9+rKJgCBx/Au0w/IxtQUrihSiUc8r1IFkJ9P2uQ3ASDDZbFwYvamj8QV8/X6WBaJeiUjSkPQdC1CskmSeb/6kdfmSYrzKVai7eByeB5+Gwil0phD+76JTuPG/MACaNE5wE4xfsfmzCCaSZSdBz1FKweKBZAr/bHGB5mF/KQDEOlNZN6nPRNxmslGiUA2y2K0WfKS48w5hxyjNKKV4V4dK1HsDxACDexE3odhAuzChPwYtMy21FxVGbbp8fGbezsM/Dr7WsUVJ8+UyqdLysBfBUrurOruScVOraz77s9RTTX0IkkNZnN47+mWe4N1NJ5gJEVXSzr11pPmp2cFHfB+ffkyHHJ67x5T/grcWRhUPyBBne47/IsPUzB/dzS5UK+KwM0lsNPFvchmRN84tVOCSD9aucz8Kl7eDVs5NdyAcKOlJqK+qPDeYF/1QR+fVUxwQA7Kp0l+DBUGuNwGr2oseY6JaR8kWB4r7gUMPazp5orG8Q717hsI7EQ0k0JwUfA4yy9lMwKKXhGy6GFTfQW7qogcGXxfsOVJkj0BENEBbbv2BHnWGnQhcy1sbli5QQO15ODvqIC7MYE5bhppxBAXz2NYa8OFxqbmm18dy/5zErow8l3Ro8lVD4RGAh3wLQ2E9eV4WpwsYXco0/AcDKXUhACMMbLP0l1SvzcxomRj6rbOwwYx9JXd+GJtbmJi8oQO9mWEYogiarGmctdCTnsqjVJx0gEhpcRNjdTO/H+2f4Slm89kJnAb6GH1mNxc06HVtJLwHajFUEbI0xfq6XBdxtt0VazW3KtjM7KEnCxFSS0nFjbypLVVucdHfBI54EaYwvyGiIIQztAxgVqrrZihrgP9VDf4fHMAglle6bTyarNAN6JDDN/p455pEouF0S98oDqVhCiA8SVL5OIxWGxxakW4NjNhDvSILiuShwwgT+x/35uc26bVItV6PNYeToTDQD/2wgHE0r5CMofGjHdXDGbJPbXFofl72MCWJl72NFE+ZMqRGLwJpxN+EYndYlPzzbzVkXD1Na/QW/ODWGI5gaH4amEN53NbPoWodTFDD4a2604snX3ZB1bDaExenok0NR+AEFSr/96UxJg9hjjO7M+w3+s7v3tV1d2HaE7CfgxyoRsylSB4tU8BeW1TGMIiwofoY9DaaRW06Njh5baHvpeJ8DAwKsmMfYy3BlSydAHEu2SnAjrjlPYYQsEG0zqGbm0xR+Ix/QWFYy+D4fsf4Gvyu47FQqsJLiTlbmSQlTEMRA9xCFTsLULNVMuVB9wMsb781AxAlvGpxpVOqR/1GVG3CCHO1tYtncNxhlqwb6EptCKiDiGGP+DPJjoipxR2dxvKLzKgNV7yb3P0XOvTzdHhs6oSRH17LqrOJhwNA2GnYKL/Fn7kYQ3wyYXhl2ItIgIXZCx/u7z+e7xFVWK2UtXlJ0TrtjXsW7I3Ua+Q/DM5uUe2J43e04qORkn0tQDw/1JgqGkNh+z1VaBDPJXZGehY/VGT/NGDyGpJ8Nr20XkkFAjsL1I088QQ2TPH4JwHAfkKEtQrMBuX6AagHRkVTOcH8Owvw9N4O10dG0qzDahwdgpJCfWXuuHI6S7kKOIvUrwsg90V2uKAwLJMfCR7WvxITF7Chpx6gQGZhJnioIFvN512Rvczo+AcFJJcGaZIu9aWXAfcKGbIjhhnVGrFZXH7NcOj9PQmQqJk5/EpAc/BSt9M2thdgEDc0RSu2Ub+gUJUpJe9/qn5eL1rIseDHythI8E2w+QAt9OBSWnbUJZ7m3iwVc8b9qxbSBned5dO8fLO2eEnH02xgiTN5S8CVI8NmVyCQ//TVjl9ajPWeqYtiShQuInWKNFx650ZsSvVJr1O3HxQ94ZLNjJHM7TXaVGlbIP4qRZcSZuAHJc2gNMkqWNX3EYnfUkyyVFiaza2X+aYNxVpo7crdxAtv0sDtSrS2N2m91jeeWhfcmA2YbKTUEEnKy4TNRf+Wve7VfO/Ax3FqUuDIaD9lizrz52jIcKNrIWDZrLsfWOj4sYuiNMxPHoSioBjvbosbevzU1nJPU5LYfx/laPiNXzrbjtqUtVhn/wtr0uBHTV62UH7Efs4i2O1KVHEjyy7mcXB3suv/VAWqOEY0YRb1iQf9cURR7flU6fG/Rva4s4A2iqF1vgaefJEDSOiWCxc3wuYo1Ye3RdG6tWmApW6Ew7ZSyFBS1YTaMqgkxzqo0YXkL6hrP3kdgt5uHKM4kKOOakkZtATlb2qu/gQDxDFHnjswFY3x5TVW20tx0dmQgRmsYCR5UdK41KqEm+P9OAVapsoXd9mvSg1YiHK1/ErT303XgyjdQ/UT3OEE5bW2SuA0tUlNyBQ9EP0mB6GbaDnxrcfSEzcfDt7hIWgZ9li454HYEElUPTnDELc34JC3SpoX5FE7eomIdgx5/r7qjVcs+Y9tn2md0ti/x4sbA50XqoCdrDeGtSaNVZJ0/GxS2V6fkA7boTLbcvWlBwYm3mgI3QusQ/pVhBBqlUcpf6RoEnr9FNQ87vshjduU2LOHpC4DdbYJS6qUp1HvdWXt0nQwkvCFizE8DMDrHDCpY7S4poECg4ZLAqptNwiS3lYCOKlLd9yqueHAWJYn/VwsbkHuWZoHCFp1M6hQnQECwIQS8BQDItg5/Tkw/HxfB7iafe1+ASpvvyjipt7muRzv4wxaA3TsvETpFbPvOd6A0F57bGoZOTjGYN2NnpuVE95inqKE89XE3tD4S2+hXLiaF+KV2z9+KllhyV2Aq+C2qxJsuixOeJp7UU7O892lqeZSJl7sByjMG/A3uxavoZy5KFwwkbTvwggC3tKx0zJa2iscQY/4R/PN7/n+UWGWh2pNDOAawQjJFyGiDL53R8GV5ThEVg+E5HhlneUZ2vBE3Dz2RGgexRotq7WvmNp0/7CO+rqceE9vsaxDB5p9q0R+Z9ohj7lNwX5ftyVXNkCkPAtg0jJUDZLAwby+y9SJP0G/BuyByvUp2Fsi30fqIzNUqMmcYFhybWY37z9L204oadwGkuBJ9oglcaZqip5BUUb4ZfGfI3ltchvgGaqOXAgwcRqugxI+DOUDtGOMTFmr0Niv5iOZrPwd6ulGQABsLsLp1/shBkXAyVRM6srCuIxWu/kKdKBd/VZDm0Wa3d5DFxMb39F7v3lNmUp02SAFdvY+yCgQMk9ERj/f6DCEr22CZ/u62Y5k747MzdzbR5fxJVeYNOLgGqbSzqee8b7431bC3H2k0o1P1r0qRrIBx42aNgg55obnW76cBSBWqwmHZmbRiHAXx6AabJnx5HRVoRUNgxsOr0sjJ3CNl6PeLkEBk6RIYxV0ZjWzFLyh97fJ+hCpUdjCSlWz5bmLmHIkwSRm0aF8/A/a4xJ2v9P+V+jclCMFIW6op95C1x8LZAXAxsqV/2xbcj7QYJBrvpui96WVbNl3vE6j7BaXgiW089h4WkwP1vO6v9BPPSlvNprbIG5O4q9YVDnsr9wjSIiLmKHUmh6vfnhhUn4jm1c1iUxqzN8QLMu8n4j1HzixucUqz6Yhnu+0tzuQ9bKBk+//asLY7QClc3ffVl9tMlUO7y9K6m+kpl//WpRbJnxL7JwBzP7mYfz5fzaBdPnin6/uEPSuWTIagfzwKYlsviKc+EJTIiR3Fwb83CJwETR7gSnCqvFTvGbi56f9TiE3v0/PQIkVVXlkf9A6nscKxtyrAWUw5fb+Rk0j3/87AXF6By0fmUKkhydvbnGbm1lVkKpSgVp8wC5hqbQmiaKNBX1c+fa7FOl4BS1F34Wtth3hmsnEmvgjGMyRP4lQJRBlbbMfxJPI7aGWyfcEgCxmXQygHbtMiAmmNEUz5+KxOCQRPLO67WxDNdZmx7pKsGy7uUlp9dKDLOGrWRh8+dwEbvHfyVYXio77mY5EeoXJGOu83mbbDXv+4Ds6IhNrk8Swo4kUIA2B8gcL2hKpeu5LhBMjw/SF2rzy1El2QecJCrmPWCIA4Bp1HRB06dXsiSncW/mCv7R0HxVeLDtIIzzBgRVyzoQVLEdqV7AB0KPnio/AhnCmPZ/sU9t+hMqK4/mijJYn53ra6AyO1KFW8YYDFiVsaCMcAkrX6rKNGy5ot7PswwHq6jdOBMwY5BdBJpSbG9wermU7OJ8X0B8Q5Hu0pI87jmHq8DByp2/odUm9EVJ+VIwbvz+C45Z3yZmGEyMtjMsEAsfnjZntiiJNsD8qY7hZkQp3uUeME2pGKi2Yge4m0QN6wml47ZUZZ+VZod8hbQFL9ayOAiTrg0O1VACOyepGjvYiA+xBBvviE5TnL2vxXWk5JBglLqjFFmhaVMHypkYr0JqhhOYTSTwkQzSSh7SxL73MGOxgo0SscJR3rQ2hcMBsqJjIep06IilMii7HqBiaVwYvhPexH8uy9QA7s6roNnjlYq+o6+t0IuqUt0BlY9Ipg1OvZ5UXNk7Pi1sbwAw0pJrnCoqTehhe2Z2/sAtWrekQBDh1MwBgmdpPl/bYYyypsijYwOsZCN0iFceeH9GUOK96rTiXNmZ0aEoePGKz1K4E22uBhhK/e3EjVEXZk8xE2Eq1dhJEcSYWGvDNkWjNVQBZftXisw+PyfGNEZ5CZKp+y9j4pFX3TC9P87Zc5faPsGw5uSV0qviBuDaq8wuH2fqSss4yxDTlOiAfpZfTmawJ3sVGBq8GL7cPJtzWzQR0VhbW/ZzuRgkRTD3uIC8/f+4rpXqaB/pILn2u278Gbfpsrn+CLny8Np7ubuB6nmpn4tEuitP9kZRXJO8+ANutDURRC8OkqVytk30vydpiJIb/RPj/C1soYoupnt5cchJZJzuzQUXxUC5UlV9z/HUyus4WrkcyYhmgA5hnwHp8WFq5jQvjYVfPIUJcZo6ebR8TiQNrHcmuNYckG7IXbLbwcU//ldf7b6PsAbvfl3w4unNDyAcCcvIiOdLWJ5cu1G1D1rVwD4XjSihNmMx8EeUr6L9vsE7EWGhsHmJ9jqc2gIqTisMArt7BHLgqy3K8hNoxysyW2bjWYqhB696w74qy4WCeZ0J+Hsvrw2RksKmcAZpD8svYpKwHjUPKpuO6Gnp3U2Dq6iMMy24oIeEsYDzZ0saXqYt4lULuvdEdg4ocfNfdBhytOSLdsI4I4Ivs/IRhsFK+f3P4iWZJuwPiSdD1Q5EPb81TTpTFA3GH4XMW9Mwp5yLaD3THpniMuGiKZ1Qqkij6lSnc2b4x5jEe098XaimamLfqt5jxbbNyNcJrtzpGlEKy8oZgqTKNa+if5vIUb0d0uNGklWIARO0N6IK7a4be+mqynRjroe0AhlJixgNULRQulWbKlZMpYEExwKbz1KEKFbtx2cYW+SBdQ/10TYOSAwUs9yHPOtAXo1/My85NyJAPOASB2WT5+pRFsu3HbQDHMUzZhu5846JyegBqjuhyoMBssmeZTmRkT4i6wMf4dlwL9EMhNI4q/oq5rPVE6Y9rarmIqnyvu9xocMV39s0elGFQgUGoKxlscdRPLoJXlEyE/7ZO1qlla3hAK0idVFGUBEgXogOzlQgYdXt4b5WvcNcraZ3CgEYdsew+D+wxeWrp+SvNZvPrW0PoIRoY+C3ZUQ/Ri65+3CBRedBiN/3QHnkHuRMV24wnH+DU3/ALH/08YJs2l6UfnDjhUYDzsEHZUtFEXZht2s1dqHCzErO6z6p9oQXxKmct6tQMv8+DR8CY2DSK2+GcfTOnmPEvT42lHlQwGFR2JBRmu+WziOk9rjYpVWW1Of/BHxQMT4NDISpDqnJW7hXDIUhbua3FSXLFPpA/nTwSt3m12qbrc8SJXai9e+TBjSUo6+401DnT9frjPPz+bn1MCmRkYIOq4iTVWMSE+vBvBtZUT8SmP4XpL49SLI85pg5xdPbAticpnnA3HFK+F7AHzy3aT8C661NIZ0OcUk8KWT4ebFbiJuELgd2AjEMH5uPTd5+hpyr2m7YRvMgTNz2VT5FzMtlhUqcaFZ+b4uL/LwKw6tqQnje5P4hT7cDCPex76VfmetyvpmrRUAHo0mzHrjp3Mofs8XktskVBr8Bj8qQtnClezzk5VyNuznM865sS+wsNIbTISlvOXMJvz3Xq7MGnYqEIc5ylUNG76N8fwsqlzEGLuPdOTdLzHKADHYvkJPqc3pjZBWlIzuDfXxbFFrLYcxwbzan5re04pTeyv0Vw4rCWxAgWxkwS0Tm/XN1WY1QjxndILtg1kfiHAYnpniaZdGIUeKsZrvEUONFud9PzlsiAxK1FK6vx/6JClW6oBhlLROY+Vv/LvOOOjNDkHqwLSved7a3HrIPacAVr/V64tbjmAkM2BxhH7hKeMwg9PczQWwMaOTcwdyc7SKNuhssX8ZkJF5SN5Ng6gZtLxINdw3YJ1VKbRAAiqJa+M3JtDSwGhish7ojCcVjayfuo5EBLXvQ1w2VxhZy0gsiGhYg6JOwFwScWkEtIJPO5RTYj5hgyMeXrf8sC70qykjQ2pnXy4jq2VfnJNjxy/9J++ZsBlQefOQPA3xCQsrtAXzFjNFTTGF2g9v51SctIrQE3hxeOQem9hS8u6UYhE3cHJNvF06/TD7L7POr+G+mQyy0KOkchtKea8L8ujsAYX58WeYcidqIW4+vyT6AcUqCrB8PLyFkNcjPiymbGnBHzUrFr3V2AYQ7hBW15fsxPhyZ7u2Pc2heI6zhgm3h7b7TXLzxbxDr+vD1FsiPtjyJ7unBWaaCLxxR0JDqgI5q8QhR5EDIQDH0BA3pLEGEdQQjg3Cqakz3vZcv7Hp2uFszE7N1++0TVtwSGdmuI//lYVbngZu6FwP58xG5tWA65xEcyVqKh3DSnjWCXdZtTYaf6g02p7TfaxBojxeixeht7SGi7UaoAih3FYXDKkBE/jZnzcZmDR7ZxQswOB8cRODRl2nNR3FgwzX++793wgU+N62AMRmKMQMVEorFzOxkhOqSwjHqM5dnDXU1sExymWOqKrlDjNS+Ac9HtGuflhjyIj0RkD/nZMlSFcJ9j9/fZNTKJOcGEynSU2+W75aJGgzmIIsIotTxMiIJ8U1jZ1iprRKxnc9l1t8vnhijBJrEZV94CjUHtqvvlg6mtE4BW7lMVFhmmoNA6cJrwZTOT9vu+4m0Fa60Y0NET7nbI/axgqmNMsnr2Bx87qNiZ8SLptRXFsJnkSNGcSsXFxss8mp+4O712NVUvLpNKi9/BVNHwxk0PE1gfZLn9luitUKH8kaUrxtAZFu0R7vHGMUwGih4KcvsVtKyoizzKuwNbs7CLEsFGAAAA=";var Vf="data:image/webp;base64,UklGRv4gAABXRUJQVlA4IPIgAACQAwGdASpAAUABPpk8mkiloyKhNJP9+LATCWNg61iG0PH+qb5ofS9jPPn8T79OuyL+3HqG8FX1afYA/sPUIegB5r//d/c74T/79/wcdAll+Oc0hO7rrL0PNJ3N/k+jb3/8MXnbVSJfllZ/+PAgB5uBOYmHP7VysT3u536y6hHONlTRa/PHtTU5DKh21FZoxmrV1/TF0eXbtdHJysIYAaWJ2gXgO8Pm7slVf9Hnq/6hV/GfE7/PgYnNZcIozghuIKd8Oxkmpgzsf6Q5dTz7kt+cQQhnresaX6A6ZiYixpKymgl/RZc8Wt1cJzYq6ctXGvc2XrQwZh27qIGQuuMReu0X2ol7WYs70BjNrgmqJDdPlrI+4TYNt/jzeHtPufazA3uO+etbNupmM5qp2OYBCcyJ9SbtzOtu4DGAD/bniRC1lCDf0CIQjLECRVvR21DzXgbmqcu877rR8VyKCp/OL+W9B6tSBimbOeEdro2eP28Yh27AK/RVgXjzZ2zY1nnxD6RkIGaKfrhzp+UtNHXkv1hAaG25iiGI3894O3JgBtcW/FTqtpEBEuLqlQEjEGQVBe+RKkLdiR3dEN26C0+yTH2iI/Pds/qZrqPtkL/Tv/9JuhbcJ/wkCw0eBWZNUKu6j8R9qeI/a5yOQY+zcYqT8EDnCPYJjWWq62ytrBB1pvbhWbF0nez9YDQcTYS3vxq4IPVtrT9WyAS3UlilSbdBcbkk7UD5d1saQO665UMixGDahxox/1caDfF15yp1MmHrteykNA3s/idY3oUk8sAdPF6106Vd19ay6Thp0JEQhuR9b/4JuirEqQsSSqNY+WodSnnbjjXGWEZpWx3eQxbJFUaCb1ZW+7vo8agyH2zwSCCUbaCZhMHl2Tk3A32MDWu2yaoe6Owk+P8QAeVKOK84vixvqsHNYMF7YG27OvF2QZ8V0bbARgY6NNBYKQQa/AX7Pez1VXzLtCSGNRq2wVN7HK5urpHlC6Axx2HmOPGUk//2XSXuWovOJE/L0Iq1j+ZqM1+0S/0f/XWbKkz5CGcCcNbRwXZAMz8audeaZhYLQucIt6Zno44fMnTUWicCKK0uDrXn6l/zuOdVm4+RkuJ9AUSg26yb89FW8rihV+WMFW6N899xu/r8/Q6BcVKfriu5Vr2TZfRd6vBryuuEOv02TPI+OkOlsgKbevqUET/26JxL7H7MO89Qi4ka5SdYCNtuyE/IBkpabCww/uJ3TL/O4w1uP7rHqRL2pFAzFThV5WFDFrlV85S1LGFC9/NHIkHwv/KW1A1ozn6AuY3wweEsV1CY8lDXjz4FHMWSeEZy1xo1q1nacEHNHABCNPaJTBLGob58J5Alw1pgpyaDgn3O49S/vYismKodwMqhDuK306ihzp5AtT4WzcI9FksWviM7YzYfgTKqFkkGynvzwBYaHU1dDjKtHsY/TuR12GX+q5dnxZKKJnHpDle23GrOeMHWbQuXR/nSoD0Gg9WVNQ/JAAS4UNef2b2B93oL6kcOJvU/ErGSnqyHEJkU00XBWbAtY20lWavsZMGVU+Uc82Iqknp6J0iVxU/3LmUbXDk4gwPqszjS8rcWaiCUWVIANKGmf9uHyYCqqgA+c4xNOif/aX5vYuiUrpooGlaXGc7cSrqDOEXkBxA4/9V/sb8fmxFx+riv+pOYsd2xOe45+4qaSF6LxYeLMRLuGEU4n02bxLcVPeCXj7nVudGyF+7Kv2j+hAsQMcIlrmt97vTzWRn1Y8bMD/obz1qCS5Sx8e4bDVS0avRyMyJ6kTrY09n3I04CIR1O9QOnv6xhYVDt0WU9SbmjZeIB4/YJCjAzWtWqcCgYn8Xq4Axhn+/t6CC15h8DmOXSe6xX+kbN5D16Vd5LKUj3QJkOwQLiG/nETfQXC+SnLchNk93aljsU9qFoBxdIYm3VFzDZVBxxH5pfyMP2TsIXmXi7lltvASP10igYmQ+pMuSoXtywVvllXCpd3A1+ek0N2INEzVVEfOeJeX079KppxgduP1GOnXpI/Nv6bT9O7qmnbE9p+sRBIrkroHkdRpJi63mX3fP5rtSw/kdi1eGl/6MaksiRJvuH9ahk63/fAesMhmj37kHBxwdULzYJunWUB3tw/jqCBqZPWE6CV77b/UH6CQ8z2YN97VY/5+/xiMym25H57ti7Eqf72uTVgoc5oQ09/Nr74OWKpf05LKGCEGD8v26fAWW2mTcXGzT+lR/KW2eUKxDRczRVnJ1a9pqe9YW1c5HkF7mFIwDQ7wN1AftOsDKtJC8PVZVTznLNZOh+CXbAmMSN4rk/pt/I01/9YswpSia7/YkFQaP5HdkZNBhaDaiTGeyueMgHHvnBOr5HDIXc5x7n8ZSHhfvpA+o94lhuGLKdUuLiT9GFWP2zL07qKA3m51Q0ug/5S3A54Dy5s0gmCUfrQwuHGNGEKQ9G6sPrwQT6zTznAg2xLoehp4Dabs9ZI/LtdjxuEldA9i9rUhKrxX1HIaRfF4EquvNAKVq818yBJVHUepRoxU1rrK8VNQmdV0PK3Mc95KKmrY0W9J52q2wSUIfg63gcJKi8NHeFaOx89thb+oK9odxhBF6TpNUFzIJPv9Awe7zfkunfLq49bVE5R+VETWLHBF/8hYPapaeiSj2MbZHubqbB3yMrCAQi58hAeKAYSJ5FnV1/6dIBe4liyCfxwAiJ8ByPUdVcf+1gYg8lXZsQC/ogksr0suGYlubjhaYfYc9FA6I7m7N9ysqCP8pR6baY93RuDX92SaRQr2RlpBQYJaPUvVlS8AAA/gMG+ILWPkcsg/an2P9333d2d+sHVVysHOxqvEzDGIzf/Ufo2BRC2iFEX6aAxuCAD6pIeDmcWqX4spWZ9TLj60fMv+vAevfFa3+H+uFBWOaHcnhgbt7e2JV2EuIVLGDK2eqzKFGA9R7g1KQG7r6EMRbKMLPMEt82OLUSIv9WMa+rV5sBqt/x8tsyTfe7qj9ryemBwTxKpovzZTULC98tzd0RhZ5kWFkcNay9/dpKpZ5w0FXh4ZeuSg7e4cTvlSAG8OnSDTo0+BQJCvkpfp8+WQXAa6kBjbCEEyZwURFMKjitg4h2C/MxE4PhiRRb/Sb9nk9TnA/cxALf6GdZ8hdfTF1UH+HvRtq2ATu3q2U0WugN2Pa1t9rtDkISNYO+4ZMhfR/KyqgFg7T+SCUhCCuJVS0KSDHxzRUJHNDgEZZ2m3UsueUfbOG9Zz8CACQjNF5Wask0mKMEnQYBFVJII3agc2Jt3x9rNpjjZsCVndKQ/U18xDN52pnnno0D5NnDD0HaHXAX7ZMyiMs3xv+NVnYDoac2e00/PN3pKKO+zGrp8K0LpUUp71RnDTzv04VXq2D1VEYQE2bBVUKGuOVrF5VDQOIm/19dwdV0uOND+V7TIfOoRkQVuxPf9tB4Q0JwZ1mMuRCSJSmgBoyVMa7LLeOsZKYf2YmRYmKUy1Kj6OMSuzJomxhJM15KlKVIA0hjuY0PEZWKJyOtAabSObx0LMDV6SPcUIfL7lFlL0SMLjgBHb4oFdfO0X1E0bfCf4o/TbwexsU571P1uLqUGLrAODwZ9Q1IMf9Nw7UY0cjjw05f8ElMd+6RFPD19G6x6s5QoI70E4csvq0ESEi4bhcW69OjGiac5x4BcIxroMqDVxKX/I5tQ+OvJR1kbT1TaRBLBrIyLNu5gNu+G5viM79va38YkoutxqMFv7Fl7Tb3zSbGKNB877gQUmD4qdeME8x7WJm5GqPrZpNuCmRBsMqoNEf2Ec5C2sfnZ/piPKt8nwsdUGafCqiXnu3fqB4dZsjymYu3/p5gdjQ3bpRkUiIN3MEkAGuAdlBzMsWSOLg/6ZzTEOQ9TxGw6EDkeFXIMw3msarOoEg5jU9yNMfv5SiXQ+CeV76VwIfy9b6GGb6AjKXhYQ7XF5q4/KjJBkPGU0zzaZtuZqxc+f669nmAkTrSVKG93WGu7BxpTl1DLAAuA2OGMtqDdcN9XmXXgTV1k3QU+UJtPRZ18X+eUDwU2U3ntkc7FvveQaY5DPE2hSycXWrL/6AszpDyDz/CNaTw4KmG3djxKYF5+L8CWhStuF8ZLMcaejbOA7vIwcTGqVFE7adUUV+2zP8jCIhs2nyIZmIzCG6be5hZ+NrTsRu1oUmtAuA0oVrrPG6jX163btTDoNbxBhO2c8tWSaM7nrOGxf4MyYD47P4LwZn8cL4LJv6MvixRYIEgckH232T3M2fZnfABK6YzgcLpW2+Xr5WxHfYWPWMpeCrCT9DbhfviTP+XUWmEEkJJiJl1i4+WBshxAZBZV3qYheG2JY6ZInwibWMPzI7mTKvBgM+zW7oeVeG3H34Y9lRaSEYhIJfX4iYZbTWsUo40//l9FAAtUP9ArXjy/yBLovjm8lYt8GLkmTYDp/a9V1g1IB2iAorHP0z4NLQrn0dUVAb9wOTAOAN5jF+h/u5/gjaYeGJ6kQV9mfXKDs84w81Ieh4/9wQYMJe0fjZu+QAc7SqHMWDIKEbXCo2yG5Y42yZSpWoXmq5dNpwnhBSyjcqzCJnCvByfHnTwo5aNWb4sSIV/uT6e/T7QInpMQEEwPWH+mlI7uGnwNhrLqVxzPUdtKtwhTyr2h2PbCE+y/u3p2jWKpi0Wuf0tpd2VXd6oTFgj4RkypJY2CtzpMMntl8GYj4k6NfeiO+Vm+98HyXeDTsA56tJtvOFzYrJietVNs20lEKqJ/yJKMXpQ6hzh5cw43vguU4yzaWpEuWQDVcW4bNYY2VnGFBc7bd+mk0kbu6VQQFCyLtw5+TsqhvaUMnop454rVeIoid9N12JLJcCDPFpdnANxYSWcZg52LtxC1gXNjjFSHDbIfDkDxMS1N8zoBg4NY9TXCLynQWwRri4R277IUmWT6sBVjEi4y12dE12KViu6OM9Dhp4BsNbWEpkQTc8m/HY5kyGa+lqRV76hM1aaHj7xMBipUsgmTzAVZ9XwxnkVhMpjgX0LUo2Pz3xwPmT/7XwNYxgiItnyrKWrKUKHvE3/8s7P1vxk9QoCCFzt2IWE0iDn9ysq29MBOpvhqXLhd3KA4m5tCCBHVRNudj9ENlycsZvN7mZBNSO+uNYnx7tWBLRHIXka9CPV+ulV07h3jeEW9jhtBfhSbtGz3H47ZeT9Z5KsTvSHt8j9EXL7c+KJuQv5N/9o7KaaviDH6LhrrbxYcp9/gt/VrZO6w7LWiGuXPJKgcpQZr8gjJVXKCjoXmFHjzk4jsASHAP2H5LWiwewGDn78kUJkv4uXFkA7L4Bxt2pMWOWj87SOJoHRmUtRwl8CiYmwxG1SBDUvjqI7u4KoHnlz6zDqjJB7h64iN4IE095vp2PBxEIuQrUrk+lRb0w55hSbKaf8HBMIkM2Ts+z6NM0cyah92L9OiDZKApNgUEtDMPf8HfvCiCLfdYpS9TUKFqOS1GvO03U8Ry6znwRhQF+abzM02MXL3XTb5tS46HuRMEvVMOJzCTkmR0wvnCBKd1kQUaf9jrIcvgbBHezmyhczo4wMdSZ6CuENgdugaTa53AsxlfZZbiUyLtFgIxG97PL9BoQBrsYeRJJDYoaYG7stqKFnnusNFp/CPfD+GevyH9HcJ+8WxURqH8wndwaewcc9n9Qy9PFv6Z9VockIyuI7Habnj605R7WUNOaTmy8Id28hCWO+TJeu6EubsCsyNaona9ElMieQaX/RO7njYrjfrsQkLhkH56E8PhhBVDt2wDB/TXh3gmnyqS56tO7VN3ZvH41ZNHQTqm3ZnoA3EAJqG+EZ9vJbfDyQ7sj04PBGmKUR5kY/A63+x5F0VnWqpvnJ0hC1F372A9Ww/EbcudqwCKsTCltvXeGnkiyhjkbT49V4qwx/6NLs83kuKtEyZKNq7Xsy0VyvTj9Hsl+KVyr6s0KTWTpmEpWutOTjTA129STpY1dx3/EOtgB0uDxL96Cd+R+PSzPlHSl/DF1lTPiNGh9A8nxiRYoT+bv04dBvyaU6Aw3WEYDNCa+3tMkSzb3gWYjh1zav6hPJWbFDOZi2UEoGgdC0Kz7s562kYyXTsDRzGkaOphzyHig14BLZTReCU7ew7HoJyrWvopn7C435AM0l3KTt/GlHWOh3DtmqaPIOvzPyzsK9wZJiRqLq97x5qQZCuEuKyRnBLwG1cMGPtoO32G/PL4tLd9XcrzpNYfDphUzHjlNmWLY9loDhB3NPRe+ETEJLHMBgPxUrgqKPZk/AH3lxyywE5B+kAqHRWmutxYhN6z/Jgis2CTVNaTMSK2W1J0PnpBmW3EG4uctw5Hri4c40UEYUZPAf4a3sdNxjvWc//zOcQFfIACD80Ysbo8G/4boXaWKls4GfB08UZKr5B7RzSGIM3hu+Iocb47fFVI2ZLOPDsoG+Mtd371yQVxeY5N55uOQ9Yx5QGPimOJUYBeGf+NGNnmUcrvUJyD3FQ9xF/KneGmcUWPJgz2/hBfZli8jXVsdtvifltv8kEa4lmMny+AuhQR5w+dyEMEPVM9ZbCbS/7gtza2TXsBUDwvMHfWwHKvH3scP0fNpVdMhKBCg3ZI7+0AUu1J1YSS3lcjujim7jNFNDrql/k5Vs1TARX6/5c3nIblFviky3h6he47BkMlmUNUyixDdFnmPnRIbmHpLo5GhD199DfmcJIfq8d3XKwg232wo8f6JBYi/2qr1p0wGD+cPO5+FnMZyBhqrk58zGWoUvGQo0bC3dKYEqkVWCBzbKNnEgVMz/khYDXFZXgs+EWEaaJ+UIrY3JGFs5Egs3cdjjVLga7nJ/9WANpw6s2XqdrQ5bZzt7K5BdDgOp3EMaYLAUJO5v7m+8FQB64RUU3N5tUn8Yo1LDiyrfZSIwQpyOUs+GJNuuMzkEYA+zEr5lVB5gkmYKfFnrKHkvW0CcR/DCuoKaCoCmpdOROhoRSD3o41Uix56rEKR/8lJp8WNQp1amhM2Zns6meAGPl6uGi2sQqv+M7nTYeA+psVSEUAkrPdmqX3rBgADNVouL9G/C0T0puY5N1g0/lfWZPN6JW4fklZNqPDXMDHLknoNEKmgxDefYd/JP2WQPzrwc5mxw/a1/PGoIkf3D1p5PQanbuJ/gMUXAmNU0J7AsIypXWA0ODTOMuHSmxSxb5gzCj8Nga/PvLSR1Z73BZrHH1ACW99n7kgF5+vbV3L7FH4L7x9FVD8LaPv7CcwANWu2t+E3+898cablkHKNbDsw4ScTaARo7vI4K6hTti2R8CNaokAO9ZIgwjRBi/L9ZeSg5WuXebI2fDf2XsxShcOmTmycrkmSQ+sZI9xVe2nDm2KNWn6WBJObNwRMqt0Zev17iTPx/fzjZ2SPJUWl//FlbA8V5QEAcNZI5xvWuoUs0pP4xG8J4PLznPjdEKoEZdVPKDt5ENHUvMtEq9/EwlCTh4N5M2Je5oDzhGw/QEjgLtehP9BiktlCBaT5QwpOTPcGAn/+gt+6Ath/u53P/P3iqR2VMSlmZoC1i9AXdD+y94dcorTyQ9GVrHmXVsb+SVpX03m0OOjfuu/ILxRNnCDwPJzouXXw87ezJfH8tI1mqdccIwgEgwiYD+ysNd+Lsk6znsXgCATRn3P3K2APWJ8lFwrDZFjaiH0hRMcmuhmnMvPyd6/dXwRKO6S0f3b13ZqST2miaj6eyfopy3qkX22RXkrU7C79F/V0hBEYfY3zOcCA3x8q59PxQ12kttngZY1y1zUW7CrgWBOzIZx5BhuEooLhBao2UZ4TGNz6YDLazbJEUrmycrDZFQc0eM7siOVwSm07qgwKnD/SUPSxlVUew41ER6iZbKUG0amG6YRKyjiA46exJAPP7Qd0feAvq4jo6sj5jhz3afNDwLPsoqDb/ocLA9O7wNhPgJAtTCAI0TiHgYw2JIM2eRkXUhZNs/c4/Q9xhb6R/3F9tsBLsbHZOdvgfTyBjPv1Uo7uU5K1GdRUO2TC8nowRtcHYQPCKhhEcCTT3DVV5MgSWOxpCfq2FhDS7VI/cGpY1l6inWTpBjgGYBh4etVmlg7g5UMijTmHVymcjQk8DEDTJN1mvLInsrM4nn1UNHZELEYN7Kro4/0mVLpwKjE6hNhVjz2Mm/LS8uPw3kcdG3NcSJOsuNNtx1N3V+LOnRr2gRlNckEJHt6Tvv7yj6i37za46TNd1N77CSQmLdS81vNyu9XPjfc98sOzyFp+1Blb+zrsE3oPdxrHvIwAJOF+QPMYoSJkTcXkUOp9f7NNngojAPoeU0xe+mMMX5pT56MwK/BZ01Vcru3OeTg3lzKQ+MJkIUt6p9XlgwJeTi6N8afF5N17N+iUp98F02fPUgQuDtshpL8M1bVEeAm1Irwr8gMc/bR2mra5faaTHGmHfaHHXjKZ1HDatodfg9qsekRFE+dQecF5F7KgiMm6zHQ9DUjDHGwmzvZiD2iLqtxQPCVqHJ70VeULCz43IAzZA8DI5QqkBPR8oRkjrj6w9qfiAELnTLCO1ksWHr9UiKESQBBy23rRPIBU8M+fOOQJ4oF8FI30cfU/nqnLHj9PEk6GvdaP4axrHHTIDi2dh0EDNpEI+Cf2TltxMkCgOqTR1Hw9bDVCHe3xoIF5l2+8H03dR+EQLG93SNwyc2iSpAXn/EzOzx20nLUhGAXMlpw2DTYEKuG0IyqPVaI/xoTYotCcE0Qk/DrEOoI4EMbMO+2HkkuvrUZcqD3o+tMSfClFB0rN+kzN5bG1D6lZ7OZ7fiL5PysOQ2hLitpMRagVpltv7c334K7IgqkRBEwl46RmBjU42Sbp0l+YWs0+xmPr1pwsc0BjT0VZ195qtMdQmOFaFk0CzvfcYuq+D4vGH/yQp2BAbYX1MMTCj+s0/wQhH4DsOgc8U4M35wLs500hQ1h1Bk408yB2bKxQMZZ9dpuTa72O28vYcavjMPTBsoU56zS2/Ht9oKaisCW29v9Z1xMiXI0VHsg+BQLlx4YRAwD7SG8WhjYRszp3QwrP+69DAcditfKaiTJKsqEO3CRAOcegfHa7eRBmlYKtemaUBT4j/c1oZQJD3/yddp6CcZ1aP3AioOR9HGmLggurCv+cA2toW+arB5mAHzGVVgpuDPtAqZQukMwGOqxEKPFwFZvvd+y8xBWwzyPBrjw6lrWgCu3cmOJCj4j96AYkHoQoMHM8i0EIJJq8na0Q8TDweCTY9Kio0eSfzyGyZoVXaIF7aOxOlBdKV6MBXbJfwSpTKKZw/0/aPauRsVMdSUEc/FsQbiA0HZWyiqWb/BOz6GbIXQcH0RO70we1zi2Lq3P2yqAHpnmGsBwhzYuHAYWVQ+LWNBu3IbaTadz9i2P45w5JCSmsFWcWqFZMiuO9letUP05Wul71XuQ+GpqQJAKCRsl1PumCRXuzgAvvDKAEOk3PCOh9IllFsN9PC4QTOcig5vH2rn5XuR6GXtZr3mbUYbT/4ud8xMDy/WotxeKYReEpxuvGAjoxtRLmjUCX7GVqBeRLhZyDEMCSQgMiENtLTt4YmIERq+8Ldvs5HGv+poCBcZAKUidJSWR7ymq5fFwb6N+7UMRh2TZyrMyvvoiErjhUwQiUzO78zqZNXTuoMwNI4WmYoWubhZhjOXAi4FlKZHe5MPJRvsNq/f9ZHsFKrkt13lxBNTNB6awajLBEFoy7E/k5Iuc+cDUsxlukSJntnqZarIUKXioGntWU5x8Nicw7nXA6PCgcGWL9P2h+LLalewxOZLyS1XHvy9MFKSPTM7GJmxbNS0O5VIhxSFsnaoouzgS+371PNFqhbWmQuKzN/ds6DFP+qFwq0gUm2fqV0agaTYfbujjQ7o3fDmUeWrBMi/2FuIj48VjF1M/jf2oDcLEctxzpKpMUkDXBSSvw370aRbpPgz5xrD+7rAPrOA2sssWQIIWZvt85dnBdFR5N0LDosc0Ik+SSFEfW/qXKYewJBcJqHhdoLn4QdIw3X7RvNadR8ANFFkxvXnSWe0CGg0w2j24ZLKmNxVSqgYzGWvVv8dMi64/CBeU2HrQwQDCPgoyfXedmMvDAFqmz58bee1RpGgpPw/fdPvPHXITwE010cvyxwxOvBzi9ocmnCD8piLMF8UzV3HsXStzX6sHLeuLxcTSGm7z0VnsIiZwtV+oE2mlX+9fgJP7TaI6s7E2GGiHk1WfdosM8sa2Vmff//yf52SZgnshDFFm0NP9Bvmit1JIhZCdg6/T0ok31N0R9u0kg9ZAG/ILNY4g9JNGENJ5KnucvWxsZY4WIQjr4bHSZE7paS/9x592Sk+qj3orEbI3v+lK+j2KYt+YsYfrOjW8Dr9PLjcwdfeV/Sm5VGFzik0vfdTnQGORUuK3NrRZukVvucElMtALvnfSnW7qQtBwGTrsV6NJZZjhPkfDIqAsOoilPuf3ot1RNxGa4/nQQkfQTfT7rdTqGf0wo9fc0qeo0Y2jDc2zUTwoXjbZ4MGhqKqniXDX2K9ZPTZzeyRqzgArWaMBlAZo3KTeYvktVNR3RKZwZGPh3WDkSIW6Ho+LCRK02OANHAm3gJVx89NtzyNPieiN1hRqQPjiDhZKM+taqefBWeE8Z25PKUWQBle6Seeb53bSwRtLll5mft4oFu5Nfe50RYKYKsSo54d2E/7Zu7YeWxaTuoqfFBi7qAQc+MTVKLOD+SF6HMeC6NA9B+WII+gqkZOvX39blLAYgAxmJFy9WKAIvUPq1EFKGavBNxMFQIXgtGI1oUZuKkruWx9iPxi10ly1KZxQKq49pIrUP9aPJQV39X3Qj+9yVqb9H8Aqjlt1KA2yBiWJ5gqOW2bhOrTCd+qMf3UvGRgjfEMNaIdZHDo2qfEBQQWekHUpTXX8HnCbzNNn419g07QNpokP0imNBsOPOgSOzcgJ5gbx6TI56AQK5/ZG6ZcfWxV64qavyPM/MP/LUckbW799TZhCj5IDuNH9aLvYPd70FBkx90M3s0dSWyVsD596OfBsVT3ffFbwnJiRzcRICERm/Wi0/XA8isU7IKTXyCG71sty4qE4+g7yO9DOCL1Fu0Lomf/OUTBX+ecWW4Xik2d4mkftQiRseOEs/YaFVaSZNAqQZSKoXbxhXmKncaXfqwzqSxCQ5ld+9UbFrjSNlHO4WJ0aJfWBr/UCWqKyd7M8ZG8uQcAnADf2OTKirL59vC9sQtOvrYy2G1u+xcnLQ6rkRBw7dSCr+XryDKIrNVvMuW+MV94Hur0WkNlrIJ5+lj2klLOWHSsA+f2MJRl8o2dHuqwINtl6wMzJwUYdfo5YOpSv9Rz95O2r8zQiJj1U4rOKaSNzfXwAAA";var Xi=Math.PI,Na=500,ti=Ds.clamp,Fs=Ds.lerp,rc=(n,e)=>1-Math.exp(-n*e),iu=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,Wf=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n}),Fy=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Oy=[{ground:"#ffffff",far:"#d99a66",fog:"#efc48e",low:"#f5c98f",mid:"#73c2cc",high:"#29789e",sun:"#ffe6bd",power:3.1},{ground:"#ffb08c",far:"#b85c3e",fog:"#e79a6c",low:"#f4a878",mid:"#e58a6a",high:"#8f3f4c",sun:"#ffd2a0",power:3.1},{ground:"#c3dc9c",far:"#7f9a5c",fog:"#cfdba4",low:"#e0e6b0",mid:"#86c8b4",high:"#2f7f86",sun:"#fff3cc",power:2.9},{ground:"#e6b4c4",far:"#a0607c",fog:"#e8a99c",low:"#ffbb8c",mid:"#c46f92",high:"#4c3478",sun:"#ffc08a",power:2.9},{ground:"#9ccbb8",far:"#4c7c70",fog:"#94bfa4",low:"#b4d8a8",mid:"#5c9c90",high:"#1f4c5c",sun:"#e4ffd8",power:2.5},{ground:"#c09ad0",far:"#6c4488",fog:"#a880b8",low:"#d89cc0",mid:"#7c50a0",high:"#2c1c50",sun:"#ffd0f0",power:2.7}];function By(n,e,t){let i=xs(n,e-.2),s=xs(n,e+.2);return t.x=(i.x+s.x)/2,t.y=(i.y+s.y)/2,t.yaw=Math.hypot(s.x-i.x,s.y-i.y)<.01?0:Math.atan2(s.x-i.x,s.y-i.y),t}async function Xf(n,e){let t=new Jl({canvas:n,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Rs,t.toneMapping=ma,t.toneMappingExposure=.92;let i=new ts,s=new an(38,1,.1,160);i.fog=new Jr("#efc48e",26,78);let r=new Mr(t);i.environment=r.fromScene(new jl,.04).texture,i.environmentIntensity=.3,i.add(new fr("#cfeaf5","#a8683c",.75));let a=new pr("#ffe6bd",3.1);a.position.set(-7,13,-4),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-9.5,right:9.5,top:9.5,bottom:-9.5,near:1,far:32}),a.shadow.bias=-6e-4,a.shadow.normalBias=.025,i.add(a);let o=null,l=null,c=6,h=10,d=B=>B-c/2,u=B=>B-h/2,f={low:{value:new ze},mid:{value:new ze},high:{value:new ze}},[g,y]=await Promise.all([Wf(Hf),Wf(Vf)]);i.add(new dt(new Qn(120,32,16),new Pn({side:en,depthWrite:!1,fog:!1,uniforms:f,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 low, mid, high; void main(){ float h = normalize(p).y; vec3 c = mix(low, mid, smoothstep(-.02,.32,h)); c = mix(c, high, smoothstep(.25,.9,h)); gl_FragColor = vec4(c,1.); }"})));let m=new cn(g);m.colorSpace=rn,m.wrapS=m.wrapT=tr,m.anisotropy=8,m.needsUpdate=!0;let p=(B,fe)=>Math.hypot(Math.max(0,Math.abs(B)-c/2),Math.max(0,Math.abs(fe)-h/2)),_=(B,fe)=>{let ie=p(B,fe);return ie<.05?-.06:-.02+Ds.smoothstep(ie,2.2,14)*Da(B*.17+40,fe*.17+40)*2.6+Ds.smoothstep(ie,.4,3)*Da(B*.6+9,fe*.6+9)*.22};function A(B){let fe=new ze(B.ground),ie=new In(150,150,130,130).rotateX(-Xi/2),j=ie.attributes.position,z=ie.attributes.uv,O=new Float32Array(j.count*3),$=new ze,ye=new ze(B.far);for(let We=0;We<j.count;We++){let tt=Ot=>Math.sign(Ot)*75*Math.pow(Math.abs(Ot)/75,1.9),_t=tt(j.getX(We)),Gt=tt(j.getZ(We));j.setXYZ(We,_t,_(_t,Gt),Gt),z.setXY(We,_t/2.5,-Gt/2.5),$.copy(fe).multiplyScalar(.74+Da(_t*.35,Gt*.35)*.22).lerp(ye,ti(p(_t,Gt)/26,0,.75)).toArray(O,We*3)}ie.setAttribute("color",new Zt(O,3)),ie.computeVertexNormals();let De=new dt(ie,new Jt({map:m,vertexColors:!0,roughness:.95}));De.receiveShadow=!0,l.add(De)}function w(B){let ie=c*160,j=h*160,z=()=>{let he=document.createElement("canvas");return he.width=ie,he.height=j,[he,he.getContext("2d")]},[O,$]=z(),[ye,De]=z(),We=(he,le)=>{let pe=$.createPattern(he,"repeat");return pe.setTransform(new DOMMatrix().scale(le*160/he.width)),pe};$.fillStyle=We(g,2.5),$.fillRect(0,0,ie,j),$.globalCompositeOperation="multiply",$.fillStyle=B.ground,$.fillRect(0,0,ie,j),$.globalCompositeOperation="source-over",$.fillStyle="rgba(255,226,166,.16)",$.fillRect(0,0,ie,j);for(let he=0;he<h;he++)for(let le=0;le<c;le++)!mc(o,le,he)&&!Za(o,le,he)&&($.beginPath(),$.roundRect(le*160+10,he*160+10,140,140,24),$.fillStyle="rgba(255,240,205,.17)",$.fill(),$.strokeStyle="rgba(122,78,34,.3)",$.lineWidth=4,$.stroke());let tt=he=>{he.beginPath();for(let{cells:le}of o.routes){he.moveTo((le[0][0]+.5)*160,-160);for(let[pe,Pe]of le)he.lineTo((pe+.5)*160,(Pe+.5)*160);he.lineTo((o.exit+.5)*160,j+160)}he.lineJoin=he.lineCap="round"};tt($);for(let[he,le]of[[1.02,"rgba(80,40,30,.28)"],[.95,"#5a2374"],[.88,"#7c3a9c"]])$.lineWidth=he*160,$.strokeStyle=le,$.stroke();$.lineWidth=.82*160,$.strokeStyle=We(y,2.2),$.stroke(),$.strokeStyle="rgba(74,18,104,.42)",$.stroke(),De.fillStyle="#f0f0f0",De.fillRect(0,0,ie,j),tt(De),De.lineWidth=.92*160,De.strokeStyle="#484848",De.stroke();let _t=(he,le)=>{let pe=new Es(he);return le&&(pe.colorSpace=rn),pe.anisotropy=8,pe},Gt=new In(c,h,c*12,h*12).rotateX(-Xi/2),Ot=Gt.attributes.position,v=new Map,P=(he,le)=>v.set(he+"/"+le,[he,le]);for(let{cells:he}of o.routes){let le=[he[0][0]+.5,-1];for(let[pe,Pe]of[...he,[o.exit,h+.5]]){let Le=[pe+.5,Pe+.5];P(le,Le),le=Le}}let Z=[...v.values()];for(let he=0;he<Ot.count;he++){let le=Ot.getX(he)+c/2,pe=Ot.getZ(he)+h/2,Pe=9;for(let[[Le,it],[Fe,rt]]of Z){let Rt=Fe-Le,yt=rt-it,St=ti(((le-Le)*Rt+(pe-it)*yt)/(Rt*Rt+yt*yt),0,1);Pe=Math.min(Pe,Math.hypot(le-Le-Rt*St,pe-it-yt*St))}Ot.setY(he,Pe<.5?Math.exp(-(((Pe-.39)/.075)**2))*.075+(Pe<.36?Da(le*5,pe*5)*.03:0):0)}Gt.computeVertexNormals();let G=new dt(Gt,new Jt({map:_t(O,!0),roughnessMap:_t(ye),roughness:1}));G.receiveShadow=!0,l.add(G);let W=new Jt({color:"#ecd6a2",roughness:.7}),_e=(he,le,pe,Pe)=>{let Le=new dt(new jn(he,.13,le),W);Le.position.set(pe,.02,Pe),Le.castShadow=Le.receiveShadow=!0,l.add(Le)};for(let he of[-1,1])_e(.1,h+.2,he*(c/2+.05),0);for(let[he,le]of[[-.05,o.gates],[h+.05,[o.exit]]]){let pe=0;for(let Pe of[...le].sort((Le,it)=>Le-it)){let Le=Pe-.05;Le>pe&&_e(Le-pe,.1,d((pe+Le)/2),u(he)),pe=Pe+1.05}c>pe&&_e(c-pe,.1,d((pe+c)/2),u(he))}}let E=[eu(),eu()],S=zf();for(let B of E)B.group.scale.setScalar(1.05),i.add(B.group);S.group.scale.setScalar(1.12),i.add(S.group);function x(B,fe,ie){let j=new wi(B,fe,ie.length),z=new Nt;ie.forEach(({x:O,z:$,s:ye,r:De=0,y:We,sy:tt=1},_t)=>{z.position.set(O,We??_(O,$)-.03,$),z.rotation.set(0,De,0),z.scale.set(ye,ye*tt,ye),z.updateMatrix(),j.setMatrixAt(_t,z.matrix)}),j.castShadow=j.receiveShadow=!0,j.computeBoundingSphere(),l.add(j)}let b=new Jt({vertexColors:!0,roughness:.8}),I=new Jt({vertexColors:!0,roughness:.95}),C=new Set([jh,Qh,nu,tu,b,I,Wn,m]);function U(B){let fe=[],ie=[],j=o.gates.map(O=>O+.5),z=o.exit+.5;I.color.set(B.ground),b.color.set(B.ground);for(let O=0;O<h;O++)for(let $=0;$<c;$++)Za(o,$,O)&&fe.push({x:d($+.5),z:u(O+.5),s:.95,r:$+O,y:-.03});for(let O=-20;O<=20;O++)for(let $=-20;$<=20;$++){let ye=O+(An(O+91,$)-.5)*.7,De=$+(An(O,$+57)-.5)*.7,We=p(ye,De);We<1.1||An(O,$)>.09||j.some(tt=>Math.hypot(ye-d(tt),De-u(-.4))<1.9)||Math.hypot(ye-d(z),De-u(h+.6))<2||fe.push({x:ye,z:De,s:.5+An(O+13,$+29)*(We>5?1.4:.7),r:An(O,$+3)*6})}x(jh,b,fe);for(let O=0;O<46;O++){let $=O/46*Xi*2+An(O,5)*.12,ye=25+An(O,9)*26,De=1.4+An(O,2)*2.6;ie.push({x:Math.cos($)*ye,z:Math.sin($)*ye,s:De,sy:.7+An(O,7)*.9,r:O,y:0})}x(Qh,I,ie),x(nu,Wn,j.flatMap(O=>[[-1.3,-.75,1.1],[1.45,-.7,1.2],[2.1,-.5,.7],[-2,-1.3,.8],[.9,-1.5,1.4],[-.9,-1.7,1]].map(([$,ye,De])=>[$+O,ye,De])).filter(([O])=>j.every($=>Math.abs(O-$)>.85)).map(([O,$,ye])=>({x:d(O),z:u($),s:ye,r:O*3}))),x(tu,Wn,[[-1.75,.5,0],[1.75,.5,0],[2.9,.6,.25],[-2.9,.6,-.25]].map(([O,$,ye])=>({x:d(z+O),z:u(h+$),s:1,r:ye})))}function k(B){l&&(i.remove(l),l.traverse(O=>{if(O.isInstancedMesh&&O.dispose(),O.geometry&&!C.has(O.geometry)&&O.geometry.dispose(),O.material&&!C.has(O.material)){for(let $ of["map","roughnessMap"])O.material[$]&&!C.has(O.material[$])&&O.material[$].dispose();O.material.dispose()}})),o=B,c=o.cols,h=o.rows,l=new yn,i.add(l);let fe=Oy[o.theme];i.fog.color.set(fe.fog);for(let O in f)f[O].value.set(fe[O]).convertLinearToSRGB();a.color.set(fe.sun),a.intensity=fe.power,A(fe),w(fe),U(fe),E.forEach((O,$)=>{O.group.visible=$<o.gates.length,O.group.visible&&O.group.position.set(d(o.gates[$]+.5),0,u(-.12))}),S.group.position.set(d(o.exit+.5),0,u(h+.5)),ke.forEach((O,$)=>{let[ye,De]=o.hints[$];O.position.set(d(ye+.5),.05,u(De+.5))});let ie=c/2+.1,j=h/2,z=d(o.exit+.5);Xe=[[-ie,0,-j-.2],[ie,0,-j-.2],[-ie,0,j+.2],[ie,0,j+.2],...o.gates.flatMap(O=>{let $=d(O+.5);return[[$-1,.5,-j-1.2],[$+.8,.5,-j-.9],[$,1.5,-j-.6]]}),[z-.9,.3,j+1.3],[z+.9,.3,j+1.3],[z,2,j+.5]],ue=""}let D=(B,fe,ie,j=!0)=>{let z=new wi(B,fe,ie);return z.instanceMatrix.setUsage(_r),z.setColorAt(0,new ze(1,1,1)),z.instanceColor.setUsage(_r),z.count=0,z.frustumCulled=!1,z.castShadow=z.receiveShadow=j,i.add(z),z},L=(B,fe)=>{B.count=fe,B.visible=fe>0,fe&&(B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0)},H={},q={},V={};for(let B in Wi)H[B]=Wi[B].parts.map(fe=>D(fe.geo,Wn,Na));for(let B in La)q[B]=D(La[B].geo,La[B].mat,120,La[B].mat===Wn);let se=()=>new ki({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),J=D(new In(1,1),se(),Na,!1),ae=D(new In(1,1),se(),Na,!1);J.renderOrder=20,ae.renderOrder=21,J.material.color.set("#101820"),J.material.opacity=.8;let ce=new sc(i),Ee=(B,fe,ie)=>{let j=new dt(B.rotateX(-Xi/2),new ki({color:fe,transparent:!0,opacity:ie,depthWrite:!1,side:Ln,toneMapped:!1,fog:!1}));return j.visible=!1,i.add(j),j},He=Ee(new ia(1,64),"#3aa0ff",.13),ne=Ee(new Ts(.975,1,96),"#f0b429",.95),be=Ee(new In(.94,.94),"#3aa0ff",.35),Ie=Ee(new In(.94,.94),"#ff2f6e",0),ke=[0,1].map(()=>Ee(new Ts(.27,.34,40),"#ffb400",.9));He.position.y=.09,ne.position.y=.1,be.position.y=Ie.position.y=.04;let Re=new Jt({vertexColors:!0,transparent:!0,opacity:.6,roughness:.5}),je=Object.fromEntries(Li.map(B=>{let fe=nc(B,Re);return fe.group.visible=!1,i.add(fe.group),[B,fe]})),Ft=Array.from({length:8},()=>({m:Ee(new Ts(.82,1,48),"#ffd08a",0),life:0,max:1,r:1})),Ve=Array.from({length:3},()=>{let B=new As("#ffa040",0,4,1.6);return i.add(B),B}),gt=0,It=0,st=(B,fe,ie,j,z)=>{let O=Ve[gt++%Ve.length];O.position.set(B,fe,ie),O.color.set(z),O.intensity=j},Vt=(B,fe,ie,j)=>{let z=Ft[It++%Ft.length];z.life=z.max=.38,z.r=ie,z.m.material.color.set(j),z.m.position.set(B,.11,fe)},xt=new Map,Rn=new Qn(.05,12,8),Pt=new Jt({color:"#ffc02e",emissive:"#ff9a00",emissiveIntensity:.9}),On=new Jt({color:"#59b8ff",emissive:"#1c8cff",emissiveIntensity:1});function Kt(B,fe,ie){let j=new Set;for(let z of B.towers){j.add(z.id);let O=xt.get(z.id);O||(O={...nc(z.kind),yaw:Math.atan2(-z.gx+1,-z.gy),born:0,recoil:0,studs:new yn,ranks:-1},O.group.position.set(d(z.gx+.5),0,u(z.gy+.5)),O.group.add(O.studs),i.add(O.group),xt.set(z.id,O));let $=z.dmgRank*10+z.rateRank;O.ranks!==$&&(O.ranks=$,O.studs.clear(),[[z.dmgRank,Pt,1],[z.rateRank,On,-1]].forEach(([tt,_t,Gt])=>{for(let Ot=0;Ot<tt;Ot++)for(let v of[-1,1]){let P=new dt(Rn,_t);P.position.set(v*.43,.1,Gt*(.08+Ot*.1)),O.studs.add(P)}})),O.born=Math.min(1,O.born+fe*3.6);let ye=O.born,De=ye<1?1+Math.sin(ye*Xi*1.5)*(1-ye)*.55-(1-ye)*.9:1;O.group.scale.set(De,De*(1-O.recoil*.05),De),O.group.position.y=(1-ye)*(1-ye)*1.4;let We=B.phase==="combat"?_c(B,z,Pi[z.kind].range+.5):null;if(We?O.yaw=iu(O.yaw,Math.atan2(We.x-z.gx-.5,We.y-z.gy-.5),rc(12,fe)):O.yaw+=Math.sin(ie*.6+z.id)*fe*.25,O.head.rotation.y=O.yaw,O.head.scale.setScalar(1+(z.dmgRank+z.rateRank)*.022),O.recoil=Math.max(0,O.recoil-fe*4.5),z.kind==="missile"){let tt=1-O.recoil;O.barrel.scale.setScalar(tt<.25?.001:Math.min(1,(tt-.25)/.6))}else O.barrel.position.z=-O.recoil*(z.kind==="siege"?.2:.09);O.flame&&O.flame.scale.set(1+Math.sin(ie*17)*.1,1+Math.sin(ie*23+1)*.18+O.recoil*.4,1)}for(let[z,O]of xt)j.has(z)||(i.remove(O.group),xt.delete(z))}let jt=[],Mn=new pt,fn=new pt,N=new $n,Sn=new F(0,1,0),ot=new F,Tt=new F,ge=new Nt,At=new ze,Be={},Je=B=>B.kind==="titan"?0:(An(B.id,3)-.5)*.24,T=B=>Wi[B].hover||0;function M(B,fe,ie,j,z,O,$,ye){let De=V[B];De>=Na||(N.setFromAxisAngle(Sn,z),Mn.compose(ot.set(fe,ie,j),N,Tt.set(O,$,O)),Wi[B].parts.forEach((We,tt)=>{ge.position.set(0,0,0),ge.rotation.set(0,0,0),ge.scale.set(1,1,1),We.pose(ge,ye),ge.updateMatrix();let _t=H[B][tt];_t.setMatrixAt(De,fn.multiplyMatrices(Mn,ge.matrix)),_t.setColorAt(De,At)}),V[B]++)}function X(B,fe,ie){for(let z in Wi)V[z]=0;let j=0;for(let z of B.enemies){if(!z.alive)continue;let O=z.pathDist+z.speed*ie;if(O<-.15)continue;By(z.route,O,Be);let $=Je(z),ye=d(Be.x+Math.cos(Be.yaw)*$),De=u(Be.y-Math.sin(Be.yaw)*$),We=ti((O+.15)/.55,.05,1)*ti((z.route.total+.1-O)/.4,.3,1),tt=B.time*(.6+z.speed*.45)+z.id*1.7,_t=T(z.kind),Gt=.05+(_t&&_t+Math.sin(B.time*5+z.id)*.06);At.setRGB(1,1,1),z.flash>0&&At.setRGB(3,.5,.45);let Ot=z.flash>0?1.06:1;if(M(z.kind,ye,Gt,De,Be.yaw,We*Ot,We/Ot,tt),z.vx=ye,z.vy=Gt,z.vz=De,z.yaw=Be.yaw,z.hp<z.maxHp&&j<Na){let v=1-R.fly*.5,P=(z.kind==="titan"?.95:.5)*v,Z=(z.kind==="titan"?.1:.065)*v,G=ti(z.hp/z.maxHp,.03,1),W=Gt+Wi[z.kind].height-_t*.45+.14;J.setMatrixAt(j,fn.compose(ot.set(ye,W,De),s.quaternion,Tt.set(P+.045*v,Z+.045*v,1))),J.setColorAt(j,At.setRGB(1,1,1)),ot.set(-(1-G)*P*.5,0,0).applyQuaternion(s.quaternion),ot.x+=ye,ot.y+=W,ot.z+=De,ae.setMatrixAt(j,fn.compose(ot,s.quaternion,Tt.set(P*G,Z,1))),ae.setColorAt(j,At.set(G>.5?"#b6f03c":G>.25?"#ffb51f":"#ff3f7c")),j++}}for(let z=jt.length-1;z>=0;z--){let O=jt[z];if(O.life-=fe,O.life<=0){jt.splice(z,1);continue}let $=1-O.life/O.max;At.setRGB(1+(1-$)*1.4,1-$*.35,1-$*.35),M(O.kind,O.x,O.y*(1-$*$),O.z,O.yaw+$*O.spin,(1+Math.sin($*Xi*.8)*.45)*(1-$*$*$),Math.max(.04,1-$*1.25),O.t)}for(let z in Wi)for(let O of H[z])L(O,V[z]);L(J,j),L(ae,j)}let de={bullet:.74,flame:.4,missile:1.05,shell:.95},re={bullet:0,flame:.05,missile:.65,shell:1.5},ve=(B,fe)=>{let ie=Math.hypot(B.tx-B.x,B.ty-B.y),j=ti(fe/(fe+ie||1),0,1);return Fs(de[B.kind],B.toFly?.75:B.kind==="shell"?.1:.28,j)+Math.sin(j*Xi)*re[B.kind]};function we(B,fe,ie){let j={bullet:0,flame:0,missile:0,shell:0};for(let z of B.shots){if(z.life<=0||z.traveled<.25||j[z.kind]>=120)continue;let O=d(z.x+z.vx*ie),$=u(z.y+z.vy*ie),ye=ve(z,z.traveled);ot.set(z.vx,0,z.vy).normalize();let De=ti((ye-(z.py??ye))/Math.max(.001,z.speed*fe),-3,3);z.py=ye,ge.position.set(O,ye,$),ge.rotation.set(0,0,0),ge.scale.setScalar(z.kind==="flame"?.8+z.traveled*.9:1),ge.lookAt(O+ot.x,ye+De,$+ot.z),ge.updateMatrix();let We=q[z.kind],tt=j[z.kind]++;We.setMatrixAt(tt,ge.matrix),We.setColorAt(tt,At.setRGB(1,1,1)),fe>0&&(z.kind==="missile"?(ce.glow(O-ot.x*.18,ye,$-ot.z*.18,0,0,0,.2,.32,"#ff8a2a"),ce.smoke(O-ot.x*.25,ye,$-ot.z*.25,.1,.2,"#d8d2c8")):z.kind==="flame"?ce.glow(O,ye,$,0,.4,0,.18,.34,"#ff6a1a"):z.kind==="shell"?ce.smoke(O,ye,$,.05,.13,"#8a8072"):ce.glow(O,ye,$,0,0,0,.05,.2,"#ffc94a"))}for(let z in q)L(q[z],j[z])}let Q=0,K=new F;function Me(B,fe){if(B.type==="fire"){let ie=xt.get(B.tower.id);if(!ie)return;let j=B.shot;ie.yaw=Math.atan2(j.vx,j.vy),ie.head.rotation.y=ie.yaw,ie.recoil=1,ie.muzzle.getWorldPosition(K);let z=j.vx/j.speed,O=j.vy/j.speed;if(j.kind==="shell"){for(let $=0;$<9;$++)ce.smoke(K.x,K.y,K.z,.5,.35,"#cfc4b2");ce.glow(K.x,K.y,K.z,0,0,0,.14,1.5,"#ffb347"),st(K.x,K.y+.2,K.z,9,"#ffb050"),Q=Math.max(Q,.18)}else if(j.kind==="missile")for(let $=0;$<5;$++)ce.smoke(K.x-z*.2,K.y-.2,K.z-O*.2,.4,.25,"#e6e0d6");else j.kind==="bullet"&&ce.glow(K.x,K.y,K.z,z,0,O,.07,.55,"#ffd35a")}else if(B.type==="hit"){let ie=B.shot,j=d(ie.x),z=u(ie.y),O=ie.toFly?.75:.25;if(ie.kind==="shell"){ce.glow(j,.3,z,0,0,0,.26,3,"#ffa53a"),ce.debris(j,.15,z,"#d9a55e",14,3.4),ce.debris(j,.15,z,"#8d42a8",8,2.8);for(let $=0;$<12;$++)ce.smoke(j,.25,z,.9,.42,$%3?"#7a6552":"#f59a42");Vt(j,z,.95,"#ffd08a"),st(j,.7,z,16,"#ff9838"),Q=Math.max(Q,.32)}else if(ie.kind==="missile"){ce.glow(j,O,z,0,0,0,.2,1.3,"#ff8a2a"),ce.debris(j,O,z,"#ffb02e",6,2.4);for(let $=0;$<4;$++)ce.smoke(j,O,z,.5,.24,"#b9ada0");st(j,O+.2,z,5,"#ff8a2a")}else ie.kind==="flame"?(ce.glow(j,O,z,0,.7,0,.24,.75,"#ff5a14"),Math.random()<.3&&ce.smoke(j,O+.1,z,.3,.2,"#6a5a50")):(ce.glow(j,O,z,0,0,0,.09,.5,"#ffe08a"),ce.debris(j,O,z,"#ffd75e",2,1.8))}else if(B.type==="kill"){let ie=B.enemy;if(ie.vx===void 0)return;let j=ie.kind==="titan",z=Wi[ie.kind].color;jt.push({kind:ie.kind,x:ie.vx,y:ie.vy,z:ie.vz,yaw:ie.yaw,t:fe.time,spin:(Math.random()-.5)*3,life:j?.7:.34,max:j?.7:.34}),ce.debris(ie.vx,ie.vy+.25,ie.vz,z,j?30:9,j?4:2.6),ce.glow(ie.vx,ie.vy+.25,ie.vz,0,0,0,.16,j?3:.9,"#d8ff7a"),j&&(Q=Math.max(Q,.55),Vt(ie.vx,ie.vz,2,"#e6a6ff")),e.float("+"+ie.gold,"#ffc83d",ie.vx,ie.vy+.7,ie.vz)}else if(B.type==="leak"){let ie=d(o.exit+.5),j=u(h-.35);ce.glow(ie,.5,j,0,0,0,.35,2.4,"#ff2f6e"),ce.debris(ie,.4,j,"#ff4f86",12,3),st(ie,.8,j,14,"#ff2f6e"),Q=Math.max(Q,B.enemy.leak>=5?.9:.45),e.float("-"+B.enemy.leak,"#ff5b8f",ie,1.5,j)}else if(B.type==="titan")Q=Math.max(Q,.6);else if(B.type==="place"||B.type==="upgrade"||B.type==="sell"){let ie=B.tower,j=d(ie.gx+.5),z=u(ie.gy+.5),O=B.type==="sell"?"#cdbb9a":B.stat==="dmg"?"#ffc83d":"#6cc4ff";Vt(j,z,.8,O),ce.debris(j,.3,z,O,B.type==="place"?6:10,2.2);for(let $=0;$<6;$++)ce.smoke(j,.08,z,.8,.22,"#d9bb8a");B.type==="upgrade"&&ce.glow(j,.6,z,0,.6,0,.35,1.6,O)}else B.type==="error"&&B.gx!==void 0&&(Ie.position.set(d(B.gx+.5),.04,u(B.gy+.5)),Ie.material.opacity=.6)}let xe={az:0,pol:.75,zoom:1,px:0,pz:0,mode:"field",tower:null},R={az:0,pol:.75,dist:20,x:0,y:0,z:0,fly:0},Y={w:1,h:1,safe:{l:0,r:0,t:0,b:0}},oe=new an(38,1,.1,160),me=new F,Se=()=>Y.w>Y.h*1.05?{az:-Xi/2,pol:.78}:{az:0,pol:.62},Te=(B,fe,ie,j,z,O,$)=>{B.position.set(z+Math.sin(fe)*Math.sin(ie)*j,O+Math.cos(ie)*j,$+Math.cos(fe)*Math.sin(ie)*j),B.lookAt(z,O,$)},Xe=[],ue="",et={dist:20,x:0,z:0};function Oe(B,fe){let{l:ie,r:j,t:z,b:O}=Y.safe,$=[Y.w,Y.h,ie,j,z,O,B.toFixed(3),fe.toFixed(3)].join();if($===ue)return et;ue=$;let ye=Math.max(.2,1-(ie+j)/Y.w),De=Math.max(.2,1-(z+O)/Y.h),We=20,tt=0,_t=0;oe.aspect=Y.w/Y.h,oe.updateProjectionMatrix();for(let Gt=0;Gt<14;Gt++){Te(oe,B,fe,We,tt,0,_t),oe.updateMatrixWorld();let Ot=9,v=-9,P=9,Z=-9;for(let[he,le,pe]of Xe)me.set(he,le,pe).project(oe),Ot=Math.min(Ot,me.x),v=Math.max(v,me.x),P=Math.min(P,me.y),Z=Math.max(Z,me.y);let G=Math.tan(oe.fov*Xi/360)*We,W=(Ot+v)/2*G*oe.aspect,_e=(P+Z)/2*G/Math.max(.35,Math.cos(fe));tt+=Math.cos(B)*W-Math.sin(B)*_e,_t+=-Math.sin(B)*W-Math.cos(B)*_e,We=ti(We*Math.max((v-Ot)/2/ye,(Z-P)/2/De)*1.02,6,70)}return et={dist:We,x:tt,z:_t}}function Ae(B,fe,ie){let j=Se(),z=B?j.az+Math.sin(ie*.12)*.3:xe.az,O=B?1.08:xe.pol,$=rc(B?2:9,fe),ye=Oe(B?j.az:xe.az,B?j.pol:xe.pol);R.az=iu(R.az,z,$),R.pol=Fs(R.pol,O,$),R.dist=Fs(R.dist,ye.dist*(B?.92:xe.zoom),$),R.x=Fs(R.x,ye.x+xe.px,$),R.z=Fs(R.z,ye.z+xe.pz,$),Te(s,R.az,R.pol,R.dist,R.x,0,R.z);let De=xe.mode==="tower"?xt.get(xe.tower):null;if(xe.mode==="tower"&&!De&&(xe.mode="field"),R.fly=Fs(R.fly,De?1:0,rc(6,fe)),R.fly<.001&&(R.fly=0),De&&(R.ty=R.ty===void 0||R.fly<.05?De.yaw:iu(R.ty,De.yaw,rc(3.5,fe)),R.tx=De.group.position.x,R.tz=De.group.position.z),R.fly>0){let v=Math.sin(R.ty),P=Math.cos(R.ty);oe.position.set(R.tx-v*1.5,1.75,R.tz-P*1.5),oe.lookAt(R.tx+v*2.2,.15,R.tz+P*2.2);let Z=R.fly*R.fly*(3-2*R.fly);s.position.lerp(oe.position,Z),s.quaternion.slerp(oe.quaternion,Z)}let We=Fs(38,62,R.fly);if(Q=Math.max(0,Q-fe*1.6),Q>.01&&!Fy){let v=Q*.16;s.position.x+=(Math.random()-.5)*v,s.position.y+=(Math.random()-.5)*v,s.position.z+=(Math.random()-.5)*v}let{l:tt,r:_t,t:Gt,b:Ot}=Y.safe;s.fov=We,s.aspect=Y.w/Y.h,s.setViewOffset(Y.w,Y.h,(_t-tt)/2,(Ot-Gt)/2,Y.w,Y.h),s.updateMatrixWorld()}let Qe=new fa,zt=new Ge,Bn=new Gn(Sn,-.03),Ji=new F,ds=new Kn;function uc(B,fe,ie){if(zt.set(B/Y.w*2-1,1-fe/Y.h*2),Qe.setFromCamera(zt,s),!ie.armed){let O=null,$=1/0;for(let ye of ie.towers){let De=d(ye.gx+.5),We=u(ye.gy+.5);if(ds.min.set(De-.4,0,We-.4),ds.max.set(De+.4,.95,We+.4),Qe.ray.intersectBox(ds,Ji)){let tt=Ji.distanceTo(Qe.ray.origin);tt<$&&($=tt,O={gx:ye.gx,gy:ye.gy})}}if(O)return O}if(!Qe.ray.intersectPlane(Bn,Ji))return null;let j=Math.floor(Ji.x+c/2),z=Math.floor(Ji.z+h/2);return j<0||z<0||j>=c||z>=h?null:{gx:j,gy:z}}let Ha=(B,fe,ie)=>(me.set(B,fe,ie).project(s),me.z>1?null:{x:(me.x+1)/2*Y.w,y:(1-me.y)/2*Y.h});function Va(B,fe,ie){let j=Yn(B)&&B.armed&&fe,z=!B.armed&&mi(B),O=0,$,ye,De=!0;if(j?(De=Bs(B,fe.gx,fe.gy)&&B.gold>=_s(Pi[B.armed].cost,B.towers.length),O=Pi[B.armed].range,$=fe.gx,ye=fe.gy):z&&(O=Lr(z).range,$=z.gx,ye=z.gy),He.visible=ne.visible=O>0,be.visible=!!j,O){let We=d($+.5),tt=u(ye+.5);for(let _t of[He,ne])_t.position.x=We,_t.position.z=tt,_t.scale.set(O,1,O);ne.material.color.set(De?"#ffc02e":"#ff2f6e"),He.material.color.set(De?"#3aa0ff":"#ff2f6e"),be.position.set(We,.04,tt),be.material.color.set(De?"#3aa0ff":"#ff2f6e")}for(let We of Li){let tt=je[We];tt.group.visible=!!j&&B.armed===We&&Bs(B,fe.gx,fe.gy),tt.group.visible&&(tt.group.position.set(d($+.5),.02,u(ye+.5)),tt.head.rotation.y=ie*.8)}for(let We of ke)We.visible=Yn(B)&&!B.towers.length&&B.waveCursor===0,We.scale.setScalar(1+Math.sin(ie*4)*.12)}let pn=0;return{renderer:t,cam:xe,pick:uc,project:Ha,resize(B,fe,ie,j){let z=Se().az,O=Y.w===1;(Y.w!==B||Y.h!==fe||t.getPixelRatio()!==ie)&&(t.setPixelRatio(ie),t.setSize(B,fe,!1)),Y.w=B,Y.h=fe,Y.safe=j,(O||Se().az!==z)&&this.home()},home(){Object.assign(xe,Se(),{zoom:1,px:0,pz:0,mode:"field"})},top(){Object.assign(xe,{az:Se().az,pol:.06,zoom:1,px:0,pz:0,mode:"field"})},rotate(B,fe){xe.az+=B,xe.pol=ti(xe.pol+fe,.05,1.32)},zoom(B){xe.zoom=ti(xe.zoom*B,.28,1.5)},pan(B,fe){let ie=R.dist*.7/Y.h,j=Math.cos(xe.az),z=Math.sin(xe.az);xe.px=ti(xe.px-(B*j+fe*z)*ie,-4,4),xe.pz=ti(xe.pz-(-B*z+fe*j)*ie,-6,6)},towerView(B){xe.mode=B==null?"field":"tower",xe.tower=B},clear(){jt.length=0,ce.clear();for(let B of xt.values())i.remove(B.group);xt.clear()},frame(B,fe,ie,j,z,O){B.map!==o&&(this.clear(),k(B.map),this.home()),pn+=fe,Kt(B,ie,pn);for(let ye of B.events)Me(ye,B);let $=B.phase==="combat"?j:0;Ae(O,fe,pn),X(B,ie,$),we(B,ie,$),ce.update(ie),Va(B,O?null:z,pn),Ie.material.opacity>0&&(Ie.material.opacity-=fe*1.8),Ie.visible=Ie.material.opacity>0;for(let ye of Ft)if(ye.m.visible=ye.life>0,ye.life>0){ye.life-=fe;let De=1-ye.life/ye.max;ye.m.scale.setScalar(ye.r*(.25+De*.85)),ye.m.material.opacity=Math.max(0,1-De)*.85}for(let ye of Ve)ye.intensity=ye.intensity<.05?0:ye.intensity*Math.exp(-fe*14);kf(S.flag,pn);for(let ye of E)ye.mouth.scale.set(1+Math.sin(pn*3)*.03,1+Math.sin(pn*3)*.09,1),ye.body.scale.y=1+Math.sin(pn*1.7)*.015;t.render(i,s)},icons(){let B=new ts,fe=new an(20,1,.1,10),ie={},j=160;B.environment=i.environment,B.environmentIntensity=.5,B.add(new fr("#ffffff","#b99",1.4));let z=new pr("#fff",3);z.position.set(-2,4,3),B.add(z);let O=document.createElement("canvas");O.width=O.height=j,fe.position.set(-1.6,1.9,2.6),fe.lookAt(0,.43,0);let $=O.getContext("2d"),ye=t.getPixelRatio(),De=t.getSize(new Ge);t.setPixelRatio(1),t.setSize(j,j,!1),t.setClearColor("#24384c",1);for(let We of Li){let tt=nc(We);tt.head.rotation.y=-.5,B.add(tt.group),t.render(B,fe),$.drawImage(t.domElement,0,0,j,j),ie[We]=O.toDataURL("image/png"),B.remove(tt.group)}return t.setPixelRatio(ye),t.setSize(De.x,De.y,!1),ie}}}var zy=Math.PI*2;function Ua(n,e,t=.707,i=0){let s=zy*e/44100,r=Math.cos(s),a=Math.sin(s),o=a/(2*t),l=10**(i/40),c,h,d,u=1+o,f=-2*r,g=1-o;n==="lp"?(h=1-r,c=d=h/2):n==="hp"?(h=-(1+r),c=d=-h/2):n==="bp"?(c=o,h=0,d=-o):(c=1+o*l,h=-2*r,d=1-o*l,u=1+o/l,g=1-o/l),c/=u,h/=u,d/=u,f/=u,g/=u;let y=0,m=0;return p=>{let _=c*p+y;return y=h*p-f*_+m,m=d*p-g*_,_}}var Rr=44100,su=Math.PI*2,qt=()=>Math.random()*2-1,Nn=(n,e=.06)=>n*(1+qt()*e),Ke=(n,e)=>Math.exp(-n*e),un=(n,e)=>Math.min(1,n/e),Xt=Math.tanh,qi=(n,e)=>Math.sin(Math.PI*Math.min(1,Math.max(0,n/e))),lt=(n,e="sin")=>{let t=0;return i=>(t=(t+n(i)/Rr)%1,e==="sin"?Math.sin(su*t):e==="saw"?2*t-1:t<.5?1:-1)},Ht=(n,e,t)=>i=>e+(n-e)*Math.exp(-i*t),Fa=(n,e)=>Ua("lp",n,e),Oa=(n,e)=>Ua("hp",n,e),Ar=(n,e)=>Ua("bp",n,e),ni=n=>{let e=0,t=0;return(i,s)=>{let r=1-Math.exp(-su*n(s)/Rr);return e+=r*(i-e),t+=r*(e-t),t}},Os=(n,e)=>{let t=[1,1.51,2.27,3.43,5.11].map(i=>lt(()=>n*i*1));return i=>t.reduce((s,r,a)=>s+r(i)*Ke(i,e*(1+a*.5))/(a+1.4),0)},Ba=(n,e,t,i)=>{let s=0,r=lt(l=>n(l)*(1+(s=s*.995+qt()*.006)),"saw"),a=lt(()=>t),o=e.map(([l,c,h])=>[Ar(l,c),h]);return l=>{let c=r(l)*(.6+.4*a(l))+qt()*i;return o.reduce((h,[d,u])=>h+d(c)*u,0)}},Yi=(n,e)=>{let t=n.flatMap(s=>[lt(()=>s*.997,"saw"),lt(()=>s*1.004,"saw")]),i=ni(s=>300+2600*un(s,.06)*Ke(s,1.8/e));return s=>s<0?0:i(t.reduce((r,a)=>r+a(s),0)/Math.sqrt(t.length),s)*un(s,.02)*Math.min(1,Math.max(0,(e-s)/(e*.45)))},qf={bullet:[.17,.3,.12,5,()=>{let n=lt(Ht(Nn(230),72,55)),e=Ar(Nn(2300,.12),.7),t=Fa(1500),i=Os(Nn(1450),60);return s=>{let r=qt();return Xt(2.6*(n(s)*Ke(s,34)*.8+e(r)*Ke(s,62)*1.3+t(r)*Ke(s,24)*.35+i(s)*.1))}}],flame:[.42,.34,.06,3,()=>{let n=ni(i=>260+1500*qi(i,.36)),e=lt(()=>Nn(27,.3)),t=Oa(110);return i=>Xt(3.4*t(n(qt(),i))*qi(i,.42)*(.75+.25*e(i)))}],missile:[.95,.42,.25,3,()=>{let n=lt(Ht(170,55,26)),e=ni(s=>500+3800*un(s,.12)*Ke(s,3.4)),t=lt(s=>420+900*s),i=Oa(140);return s=>{let r=qt();return Xt(2*(n(s)*Ke(s,18)*.9+i(e(r,s))*un(s,.03)*Ke(s,4.6)*1.5+t(s)*.05*qi(s,.6)))}}],shell:[1.25,.72,.4,3,()=>{let n=lt(Ht(Nn(150),36,16)),e=ni(Ht(5200,240,13)),t=Os(Nn(540),13);return i=>Xt(2.6*(n(i)*Ke(i,5)+e(qt(),i)*Ke(i,7.5)*1.5))*.9+t(Math.max(0,i-.2))*(i>.2?.09:0)}],bulletHit:[.11,.17,.05,4,()=>{let n=lt(Ht(Nn(420,.15),130,45)),e=Ar(Nn(1100,.2),1.1);return t=>Xt(2*(n(t)*Ke(t,48)*.6+e(qt())*Ke(t,55)*1.2))}],missileHit:[.85,.52,.35,3,()=>{let n=lt(Ht(Nn(140),42,20)),e=ni(Ht(4600,260,11));return t=>Xt(2.5*(n(t)*Ke(t,8)+e(qt(),t)*Ke(t,7)*1.3))}],shellHit:[1.7,.85,.5,3,()=>{let n=lt(Ht(Nn(105),28,9)),e=ni(Ht(6e3,150,8)),t=Ar(900,.8),i=0;return s=>(Math.random()<.0022*Ke(s,1.6)&&(i=1),i*=.994,Xt(3*(n(s)*Ke(s,3.4)*1.1+e(qt(),s)*Ke(s,4)*1.4))+t(qt())*i*.6*Ke(s,1.5))}],claw:[.24,.3,.12,4,()=>{let n=Nn(620,.18),e=Ba(i=>n*(1.35-i*2.6),[[1150,3,1],[2700,4,.8]],46,.35),t=Fa(1300);return i=>Xt(2.6*e(i)*un(i,.008)*Ke(i,13)+t(qt())*Ke(i,26)*1.2)}],spit:[.42,.34,.15,3,()=>{let n=lt(t=>170+120*Math.sin(su*(9+t*22)*t)),e=ni(Ht(2600,260,12));return t=>Xt(1.8*(n(t)*Ke(t,9)*.7+e(qt(),t)*Ke(t,11)*1.6))}],shellDie:[.55,.42,.2,3,()=>{let n=Ba(Ht(170,78,7),[[480,3,1],[1250,4,.6]],31,.3),e=Ar(2400,.9),t=0;return i=>(Math.random()<.006*Ke(i,7)&&(t=1),t*=.982,Xt(2.8*(n(i)*un(i,.01)*Ke(i,6)+e(qt())*t*1.1)))}],wing:[.4,.3,.25,3,()=>{let n=Nn(1050,.12),e=Ba(t=>n*(1+.5*qi(t,.16)-t*1.3),[[1900,4,1],[3600,5,.9]],58,.25);return t=>Xt(2.4*e(t)*un(t,.012)*Ke(t,8))}],titanDie:[2.3,.9,.6,1,()=>{let n=Ba(i=>92-24*i,[[260,2.4,1.2],[620,3,1],[1500,4,.4]],23,.5),e=lt(Ht(80,27,3)),t=ni(Ht(3e3,120,4));return i=>Xt(3*n(i)*un(i,.05)*Ke(i,1.7))*.8+Xt(2*(e(i)+t(qt(),i))*Ke(i,2.4))*.6}],titan:[2.6,.75,.7,1,()=>{let n=Ba(t=>58+46*qi(t,1.9),[[240,2.4,1.2],[560,3,1],[1350,4,.5]],19,.45),e=lt(()=>34);return t=>Xt(3.2*n(t)*qi(t,2.3))*.85+e(t)*qi(t,2.6)*.45}],leak:[.95,.75,.35,1,()=>{let n=lt(Ht(130,34,12)),e=ni(Ht(2600,200,12)),t=[lt(()=>622,"sq"),lt(()=>466,"sq")],i=Fa(2300);return s=>Xt(2.3*(n(s)+e(qt(),s))*Ke(s,6))*.8+i(t[s%.3<.15?0:1](s))*.16*qi(s-.08,.8)}],place:[.85,.6,.25,2,()=>{let n=lt(Ht(120,42,18)),e=Os(Nn(390),14),t=Os(Nn(720),22),i=lt(a=>180+520*un(a-.2,.35),"saw"),s=ni(a=>500+1700*un(a,.5)),r=Oa(3200);return a=>{let o=a-.13;return Xt(2*n(a)*Ke(a,11))*.8+e(a)*.34+(o>0?t(o)*.28:0)+(a>.2?s(i(a),a)*.2*qi(a-.2,.5):0)+r(qt())*.14*Ke(Math.max(0,a-.05),12)*un(a,.05)}}],upgrade:[.95,.5,.35,1,()=>{let n=[lt(()=>1760),lt(()=>40)],e=[523.25,783.99,1046.5].map(r=>lt(()=>r)),t=[524.9,786,1049].map(r=>lt(()=>r)),i=lt(r=>140*2**(r*5.5),"saw"),s=ni(r=>400+5200*r);return r=>{let a=r<.32?s(i(r),r)*.4*un(r,.04)*Math.min(1,(.32-r)*14):0;return r<.24&&(a+=n[0](r)*(n[1](r)>0?.09:0)),e.forEach((o,l)=>{let c=r-.28-l*.055;c>0&&(a+=(o(r)+t[l](r))*.2*un(c,.004)*Ke(c,6))}),a}}],sell:[.65,.5,.2,1,()=>{let n=Os(330,11),e=Os(505,13),t=lt(r=>620*Ke(r,3.6),"saw"),i=Fa(1300),s=Oa(2600);return r=>n(r)*.36+(r>.17?e(r-.17)*.36:0)+i(t(r))*.24*Ke(r,5)+s(qt())*.2*Ke(r,9)}],select:[.2,.32,.12,1,()=>{let n=lt(()=>880),e=lt(()=>1318.5),t=Ar(2600,2);return i=>n(i)*.5*un(i,.003)*Ke(i,34)+(i>.055?e(i)*.5*un(i-.055,.003)*Ke(i-.055,26):0)+t(qt())*.2*Ke(i,60)}],arm:[.16,.34,.08,1,()=>{let n=Os(960,48),e=lt(Ht(300,110,60));return t=>n(t)*.45+e(t)*Ke(t,45)*.6}],click:[.08,.28,.05,1,()=>{let n=lt(Ht(1500,620,90)),e=Oa(2500);return t=>n(t)*Ke(t,75)*.7+e(qt())*Ke(t,170)*.5}],error:[.32,.4,.05,1,()=>{let n=lt(()=>155,"saw"),e=lt(()=>164,"saw"),t=Fa(1100);return i=>t(n(i)+e(i))*.55*(i<.12||i>.165?1:0)*un(i,.004)*Math.min(1,(.3-i)*25>0?(.3-i)*25:0)}],wave:[1.7,.55,.55,1,()=>{let n=Yi([110,164.81,220],.55),e=Yi([146.83,220,293.66],1.1),t=lt(Ht(110,40,9));return i=>Xt(1.5*(n(i)+e(i-.42)))*.75+t(i)*Ke(i,5)*.6}],perfect:[1.2,.45,.5,1,()=>{let n=[587.33,880,1174.66,1479.98].map(e=>[lt(()=>e),lt(()=>e*2.004)]);return e=>n.reduce((t,[i,s],r)=>{let a=e-r*.075;return a>0?t+(i(e)+s(e)*.35*Ke(a,9))*.3*un(a,.004)*Ke(a,4.4):t},0)}],stage:[2.5,.6,.6,1,()=>{let n=[Yi([146.83,220,293.66],.34),Yi([174.61,261.63,349.23],.34),Yi([220,293.66,369.99,440],1.7)],e=lt(Ht(120,45,9));return t=>Xt(1.5*(n[0](t)+n[1](t-.26)+n[2](t-.52)))*.8+(t>.52?e(t)*Ke(t-.52,4)*.5:0)}],win:[4,.65,.7,1,()=>{let n=[[[146.83,220,293.66],.5],[[174.61,261.63,349.23],.5],[[196,293.66,392],.5],[[146.83,220,293.66,369.99,587.33],2.5]].map(([t,i])=>Yi(t,i)),e=lt(()=>73.4);return t=>Xt(1.6*n.reduce((i,s,r)=>i+s(t-r*.4),0))*.8+(t>1.2?e(t)*.35*Ke(t-1.2,1.4):0)}],lose:[3.2,.7,.7,1,()=>{let n=[Yi([146.83,174.61,220],.8),Yi([130.81,155.56,196],.8),Yi([110,130.81,155.56],1.8)],e=lt(Ht(90,26,1.6)),t=ni(Ht(2600,90,3));return i=>Xt(1.4*n.reduce((s,r,a)=>s+r(i-a*.55),0))*.6+Xt(2*(e(i)+t(qt(),i))*Ke(i,1.5))*.55}]},ac=Object.fromEntries(Object.entries(qf).map(([n,[,e,t,i]])=>[n,{gain:e,wet:t,variants:i}]));function Yf(n){let[e,,,,t]=qf[n],i=Math.round(e*Rr),s=new Float32Array(i),r=t(),a=Ua("hp",28),o=0;for(let l=0;l<i;l++)s[l]=a(r(l/Rr))*Math.min(1,(i-l)/900,(l+1)/40),o=Math.max(o,Math.abs(s[l]));for(let l=0;l<i;l++)s[l]/=o||1;return s}var ky=(()=>{let n,e,t,i,s,r=!1,a=!1,o="menu",l=null,c=new Map,h=new Set,d=new Map,u=.25,f={menu:5760/82,stage1:7680/108,stage2:9600/128,stage3:6720/94,stage4:7680/100,stage5:6720/90,stage6:11520/140},g=.48,y=.95;function m(L,H){let q=n.createDynamicsCompressor();return q.threshold.value=L,q.knee.value=6,q.ratio.value=H,q.attack.value=.003,q.release.value=.15,q}function p(){let L=window.AudioContext||window.webkitAudioContext;if(L){if(!n){n=new L;let H=m(-3,20);H.connect(n.destination),e=n.createGain(),e.gain.value=r?0:.7,e.connect(H);let q=m(-10,12);q.connect(e),t=n.createGain(),t.gain.value=y,t.connect(q),i=n.createGain(),i.gain.value=g,i.connect(e);let V=n.sampleRate*1.3|0,se=n.createBuffer(2,V,n.sampleRate);s=n.createConvolver();for(let ae=0;ae<2;ae++){let ce=se.getChannelData(ae),Ee=0;for(let He=0;He<V;He++){let ne=He/V;Ee+=(.65-ne*.5)*(Math.random()*2-1-Ee),ce[He]=Ee*(1-ne)*Math.exp(-ne*5)}}s.buffer=se;let J=n.createGain();J.gain.value=.5,s.connect(J),J.connect(t),C()}n.state==="suspended"&&n.resume(),a=!0,_()}}function _(){if(!n||!a||r||l&&l.name===o)return;let L=o,H=c.get(L);if(H){A(L,H);return}h.has(L)||(d.get(L)||0)>Date.now()||(h.add(L),fetch("music/"+L+".mp3").then(q=>{if(!q.ok)throw new Error("bgm "+q.status);return q.arrayBuffer()}).then(q=>n.decodeAudioData(q)).then(q=>{for(c.set(L,q);c.size>2;)c.delete(c.keys().next().value)}).catch(()=>d.set(L,Date.now()+15e3)).finally(()=>{h.delete(L),_()}))}function A(L,H){w(1.2);let q=n.createBufferSource(),V=n.createGain(),se=n.currentTime;q.buffer=H,q.loop=!0,q.loopStart=u,q.loopEnd=u+f[L],V.gain.setValueAtTime(1e-4,se),V.gain.linearRampToValueAtTime(1,se+.4),q.connect(V),V.connect(i),q.start(se,u),l={name:L,src:q,g:V}}function w(L=.05){if(!l)return;let{src:H,g:q}=l,V=n.currentTime;l=null,q.gain.cancelScheduledValues(V),q.gain.setTargetAtTime(0,V,L/4),H.stop(V+L),H.onended=()=>q.disconnect()}let E={},S={},x={},b={bullet:[.055,4],flame:[.12,3],missile:[.08,3],shell:[.09,3],bulletHit:[.06,3],missileHit:[.09,3],shellHit:[.12,3],claw:[.05,4],spit:[.07,3],shellDie:[.07,3],wing:[.06,3],leak:[.3,2]};function I(L){return E[L]??=Array.from({length:ac[L].variants},()=>{let H=Yf(L),q=n.createBuffer(1,H.length,Rr);return q.copyToChannel(H,0),q})}function C(){let L=Object.keys(ac),H=()=>{let q=L.shift();q&&(I(q),setTimeout(H,30))};setTimeout(H,60)}function U(L,H=0,q=1){if(!n||r||n.state!=="running")return;let V=n.currentTime,[se,J]=b[L]||[.04,3];if(V-(S[L]??-9)<se||(x[L]||0)>=J)return;let ae=I(L),ce=n.createBufferSource(),Ee=n.createGain(),He=n.createStereoPanner(),ne=n.createGain(),be=ac[L];S[L]=V,x[L]=(x[L]||0)+1,ce.buffer=ae[Math.random()*ae.length|0],be.variants>1&&(ce.playbackRate.value=.94+Math.random()*.12),Ee.gain.value=be.gain*q,He.pan.value=Math.max(-.75,Math.min(.75,H||0)),ne.gain.value=be.wet,ce.connect(Ee),Ee.connect(He),He.connect(t),He.connect(ne),ne.connect(s),ce.onended=()=>{x[L]--,He.disconnect(),ne.disconnect()},ce.start()}let k={bullet:"bulletHit",missile:"missileHit",shell:"shellHit"},D={claw:"claw",spit:"spit",shell:"shellDie",wing:"wing",titan:"titanDie"};return{unlock:p,play:U,setMuted(L){r=L,e&&n&&e.gain.setTargetAtTime(L?0:.7,n.currentTime,.03),L?w():a&&_()},shot(L,H){U(L,H)},hit(L,H){k[L]&&U(k[L],H)},kill(L,H){U(D[L],H)},music(L){o!==L&&(o=L,_())},now:()=>l&&l.name,pump(){a&&!r&&_()}}})(),Et=ky;var Ne=n=>document.getElementById(n),ii=Ne("board"),Qf="cheolgap-3d-save-v1";function Gy(){let n={version:1,bestWave:0,bestKills:0,muted:!1,difficulty:"easy",nick:""};try{let e=JSON.parse(localStorage.getItem(Qf)||"null"),t=e?null:JSON.parse(localStorage.getItem("cheolgap-play-v1")||"null");return t?{...n,muted:!!t.muted,difficulty:Ya[t.difficulty]?t.difficulty:"easy"}:!e||e.version!==1?n:{...n,bestWave:e.bestWave|0,bestKills:e.bestKills|0,muted:!!e.muted,difficulty:Ya[e.difficulty]?e.difficulty:"easy",nick:String(e.nick||"").trim().slice(0,10)}}catch{return n}}var $t=Gy(),oc=()=>{try{localStorage.setItem(Qf,JSON.stringify($t))}catch{}},te=Ja($t.difficulty),Ir=ep(),Xn=!1,Zi=!1,Fn=null,hu=!0,Mt;function ep(){let n=Ja("easy",{classic:!0});n.phase="prep",n.gold=1e9,n.lives=1e9,n.waveCursor=7;for(let[e,t,i,s]of[["rifle",2,1,1],["siege",3,3,1],["flame",0,3,0],["missile",5,3,1],["rifle",2,5,2],["missile",0,5,0],["siege",3,7,0],["flame",5,6,1],["rifle",1,7,0]])n.armed=e,$a(n,t,i),Object.assign(n.towers.at(-1),{dmgRank:s,rateRank:s});return n.armed=null,n.events.length=0,n}var us=[],Hy={float(n,e,t,i,s){if(te.phase==="menu")return;let r=us.length>26?us.shift().el:document.createElement("span");r.textContent=n,r.style.color=e,Ne("labels").appendChild(r),us.push({el:r,x:t,y:i,z:s,life:.9})}};function Vy(n){for(let e=us.length-1;e>=0;e--){let t=us[e];if(t.life-=n,t.y+=n*.6,t.life<=0){t.el.remove(),us.splice(e,1);continue}let i=Mt.project(t.x,t.y,t.z);t.el.style.opacity=i?Math.min(1,t.life*2.2):0,i&&(t.el.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px) translate(-50%,-50%)`)}}function hs(n,e){let t=Ne("announce");t.textContent=n,t.style.animation="none",t.offsetWidth,t.style.animation=`announce ${e}s ease-out forwards`}var ou=(n,e)=>{let t=Mt.project(n-te.map.cols/2,.3,e-te.map.rows/2);return t?(t.x/window.innerWidth*2-1)*.7:0},ru=n=>ou(n.gx+.5,n.gy+.5);function Wy(n){let e=Ne("toast");e.textContent=n,e.getAnimations().forEach(t=>t.cancel()),e.animate([{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none",offset:.06},{opacity:1,transform:"none",offset:.9},{opacity:0,transform:"none"}],4500)}function Xy(n){switch(hu=!0,n.type){case"fire":Et.shot(n.shot.kind,ru(n.tower));break;case"hit":Et.hit(n.shot.kind,ou(n.shot.x,n.shot.y));break;case"kill":Et.kill(n.enemy.kind,ou(n.enemy.x,n.enemy.y));break;case"leak":Et.play("leak"),Ne("hurt").animate([{opacity:.8},{opacity:0}],450);break;case"place":Et.play("place",ru(n.tower)),Wy("\uAC74\uBB3C\uC744 \uC120\uD0DD\uD558\uBA74 \uC5C5\uADF8\uB808\uC774\uB4DC \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4");break;case"upgrade":case"sell":Et.play(n.type,ru(n.tower));break;case"error":Et.play("error");break;case"titan":Et.play("titan"),hs("\uAC70\uB300\uCDA9 \uC811\uADFC",1.7);break;case"wave":Et.play("wave"),hs((n.titan?"\uAC70\uB300\uCDA9 \uC811\uADFC":n.n%qn===0?"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4":"\uC81C "+((n.n-1)%qn+1)+" \uD30C\uB3C4")+(n.boosted?" +5%":""),1.6);break;case"perfect":Et.play("perfect"),hs((n.streak>1?n.streak+"\uC5F0\uC18D \uC644\uBCBD \uBC29\uC5B4 +":"\uC644\uBCBD \uBC29\uC5B4 +")+n.bonus+(n.boost?" \xB7 \uB2E4\uC74C \uD30C\uB3C4 +5%":""),1.8);break;case"stageclear":Et.play("stage"),hs("\uC2A4\uD14C\uC774\uC9C0 "+n.n+" \uB3CC\uD30C",1.6),Mt.towerView(null),qy(te.nextMap);break;case"defeat":Et.play("lose"),hs("\uC804\uC120 \uBD95\uAD34",2),Zf();break;case"victory":Et.play("win"),hs("\uC804\uC120 \uC0AC\uC218",2.2),Zf();break}}function Zf(){te.armed=null,te.selected=null,Mt.towerView(null),te.rank=Tu(te),Ne("clear-name").value=$t.nick,Ru(te,dn)}var uu=n=>n.stage<Ii.length?n.name:n.name+" "+(n.stage+1);function qy(n){let e=Ne("mini"),t=22,i=e.getContext("2d");e.width=n.rows*t,e.height=n.cols*t;let s=(r,a,o,l=2)=>{i.fillStyle=o,i.beginPath(),i.roundRect(a*t+l,(n.cols-1-r)*t+l,t-l*2,t-l*2,5),i.fill()};for(let r=0;r<n.cols;r++)for(let a=0;a<n.rows;a++){let o=r+a*n.cols;n.road.has(o)?s(r,a,"#a257c8",0):s(r,a,n.blocked.has(o)?"#17222d":"#4d6579")}for(let r of n.gates)s(r,0,"#ff6b9d",3);s(n.exit,n.rows-1,"#3aa0ff",3)}var wt=(n,e)=>{let t=Ne(n);t.textContent!==String(e)&&(t.textContent=e)};function dn(){hu=!1;let n=Yn(te),e=te.phase==="victory"||te.phase==="defeat",t=mi(te);document.body.dataset.phase=te.phase,wt("lives",te.lives),wt("gold",te.gold),wt("kills","\uCC98\uCE58 "+te.kills);let i=(te.phase==="combat"?te.activeWave:te.waveCursor)%qn+1,s=pi(te)?"":"/"+Ii.length;wt("wave","\uC2A4\uD14C\uC774\uC9C0 "+(te.stage+1)+s+" \xB7 \uD30C\uB3C4 "+i+"/"+qn),wt("speed","\xD7"+te.speed),wt("mute",$t.muted?"\uC18C\uB9AC":"\uC74C\uC18C\uAC70"),Ne("hud").hidden=!n,Ne("menu").hidden=te.phase!=="menu"||Zi,Ne("ranks").hidden=!Zi,Ne("end").hidden=!e||Zi,Ne("pause").hidden=!Xn,Ne("stage").hidden=te.phase!=="stage"||Zi,Ne("dock").hidden=!n,wt("mode-hint",pi(te)?"\uB2E4\uC12F \uD30C\uB3C4\uB97C \uB9C9\uC744 \uB54C\uB9C8\uB2E4 \uC0C8 \uC9C0\uB3C4\uAC00 \uB05D\uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uAC15\uD654\uB294 \uAC01 4\uB2E8\uACC4\uAE4C\uC9C0 \uAC00\uB2A5\uD569\uB2C8\uB2E4.":"\uD310\uB9C8\uB2E4 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC9C0\uB294 \uC5EC\uC12F \uC804\uC7A5\uC744 \uCC28\uB840\uB85C \uC9C0\uD0A4\uC138\uC694. \uC804\uC7A5\uB9C8\uB2E4 \uB2E4\uC12F \uD30C\uB3C4\uAC00 \uBC00\uB824\uC635\uB2C8\uB2E4."),Ne("best").hidden=$t.bestWave<=0,wt("best","\uCD5C\uACE0 \uAE30\uB85D "+ja($t.bestWave)+" \xB7 \uCC98\uCE58 "+$t.bestKills);for(let l of document.querySelectorAll("#diff button"))l.setAttribute("aria-pressed",l.dataset.diff===te.difficulty);if(te.phase==="stage"){let l=te.nextMap;wt("stage-kicker","\uC2A4\uD14C\uC774\uC9C0 "+(te.stage+1)+" \uB3CC\uD30C"),wt("stage-title",uu(l)),wt("stage-kind","\uC2A4\uD14C\uC774\uC9C0 "+(te.stage+2)+" \xB7 "+l.kind),wt("stage-lives",te.lives),wt("stage-gold",te.gold),wt("stage-refund","+"+te.refund)}if(e){let l=te.phase==="victory",c=Pr(te),h="\uC2A4\uD14C\uC774\uC9C0 "+ja(te.activeWave+1);wt("end-kicker",l?"\uC2B9\uB9AC":pi(te)?"\uBB34\uC81C\uD55C \xB7 \uAC8C\uC784 \uC624\uBC84":"\uD328\uBC30"),wt("end-title",l?"\uC778\uB958\uB294 \uC2B9\uB9AC\uD588\uB2E4":"\uC804\uC120 \uBD95\uAD34"),wt("end-copy",(l?"\uC5EC\uC12F \uC804\uC7A5\uC744 \uBAA8\uB450 \uC9C0\uCF30\uC2B5\uB2C8\uB2E4.":h+"\uC5D0\uC11C \uAD70\uCCB4\uAC00 \uC0AC\uB839\uBD80\uB97C \uB6AB\uC5C8\uC2B5\uB2C8\uB2E4.")+(te.rank?" "+wu[te.difficulty]+" \uAE30\uB85D "+te.rank+"\uC704\uC5D0 \uC62C\uB790\uC2B5\uB2C8\uB2E4.":"")),wt("end-rank",te.rankMessage),Ne("end-rank").hidden=!c,Ne("end-nick").hidden=te.rankState!=="qualified",Ne("submit-record").hidden=!["qualified","saving"].includes(te.rankState),Ne("submit-record").disabled=te.rankState==="saving",Ne("end-board").hidden=!c,wt("end-lives",te.lives),wt("end-gold",te.gold),wt("end-kills",te.kills)}if(!n)return;let r=te.enemies.length+te.jobs.reduce((l,c)=>l+c.left,0),a=te.phase==="prep"&&Mc(te);Ne("play").disabled=Xn||te.phase!=="prep",wt("play",te.phase==="prep"?"\uD50C\uB808\uC774 \xB7 \uC81C "+i+" \uD30C\uB3C4":"\uAD50\uC804 \uC911 \xB7 \uC801 "+r);let o=!te.towers.length&&te.phase==="prep"&&te.waveCursor===0;wt("preview",o?"\uD3EC\uD0D1\uC744 \uACE0\uB974\uACE0, \uB178\uB780 \uC6D0\uC774 \uB72C \uCE78\uC5D0 \uB193\uC740 \uB4A4 \uD50C\uB808\uC774\uB97C \uB204\uB974\uC138\uC694":a?a.map(l=>gc[l.type].name+" "+l.count).join(" \xB7 "):""),Ne("shop").hidden=!!t,Ne("up").hidden=!t;for(let l of Li){let c=Ne("t-"+l),h=_s(Pi[l].cost,te.towers.length);c.querySelector("em").textContent=h,c.setAttribute("aria-pressed",te.armed===l),c.dataset.poor=te.gold<h}if(t){let l=Lr(t);wt("up-name",l.name),wt("up-special",t.kind==="siege"?"\uB113\uC740 \uD3ED\uBC1C. \uC7A5\uAC11\uC744 \uB300\uBD80\uBD84 \uBB34\uC2DC\uD558\uC9C0\uB9CC \uC775\uCDA9\uC5D0\uAC8C \uC57D\uD569\uB2C8\uB2E4.":l.special),wt("up-stats","\uACF5\uACA9 "+Math.round(l.damage)+" \xB7 \uC5F0\uC0AC "+(1/l.interval).toFixed(1)+"/\uCD08"),wt("up-target","\uBAA9\uD45C "+xu[t.target]),Ne("up-img").dataset.kind!==t.kind&&(Ne("up-img").dataset.kind=t.kind,Ne("up-img").src=Ne("t-"+t.kind).querySelector("img").src);for(let[c,h,d]of[["dmg","\uACF5\uACA9\uB825 ",t.dmgRank],["rate","\uC5F0\uC0AC ",t.rateRank]]){let u=yc(te,t,c),f=Ne("up-"+c);f.disabled=u==null||te.gold<u,f.querySelector("span").textContent=h+(u??"\uCD5C\uB300"),Ne("pips-"+c).innerHTML=Array.from({length:pc(te)},(g,y)=>`<i${y<d?' class="on"':""}></i>`).join("")}wt("up-sell","\uD310\uB9E4 +"+xc(t)),wt("up-view",Mt.cam.mode==="tower"?"\uC804\uC7A5 \uC2DC\uC810":"\uD3EC\uD0D1 \uC2DC\uC810")}}function cc(){let{online:n,diff:e}=hc,t=n?Cn.rows[e]:Ka[e],i=e==="endless",s=Ne("rank-list");s.textContent=n&&Cn.state==="loading"?"\uC21C\uC704\uD45C\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4.":n&&Cn.state==="error"?"\uC628\uB77C\uC778 \uC21C\uC704\uD45C\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.":t.length?"":"\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",wt("rank-note",i?"\uBA40\uB9AC \uAC04 \uC21C\uC11C\uC785\uB2C8\uB2E4.":"\uC5EC\uC12F \uC2A4\uD14C\uC774\uC9C0\uB97C \uC9C0\uD0A4\uACE0 \uB0A8\uAE34 \uAD11\uBB3C\uC774 \uB9CE\uC740 \uC21C\uC11C\uC785\uB2C8\uB2E4.");for(let r of document.querySelectorAll("#rank-where button"))r.setAttribute("aria-pressed",r.dataset.where==="online"===n);for(let r of document.querySelectorAll("#rank-diff button"))r.setAttribute("aria-pressed",r.dataset.rank===e);s.textContent||t.forEach((r,a)=>{let o=document.createElement("div"),l=(u,f)=>{let g=document.createElement(u);return g.textContent=f,g},c=document.createElement("div");o.className="rank";let h=i?"\uC2A4\uD14C\uC774\uC9C0 "+ja(r.wave):"\uBAA9\uC228 "+r.lives,d=new Date(r.at).toLocaleDateString("ko-KR");c.append(l("b",n?r.name:h),l("small",(n?h+" \xB7 ":"")+d+" \xB7 \uCC98\uCE58 "+r.kills)),o.append(l("span",a+1),c,l("strong","\u25C6 "+r.gold)),s.append(o)})}var hc={online:!0,diff:"easy"};async function Yy(){Zi=!0,Object.assign(hc,{online:!0,diff:te.difficulty});let n=Ec();cc(),dn(),await n,cc()}function lu(){if(!(te.phase!=="stage"||Zi)){Et.unlock(),vu(te),Ga=!1,Fn=null;for(let n of us.splice(0))n.el.remove();hs("\uC2A4\uD14C\uC774\uC9C0 "+(te.stage+1)+" \xB7 "+uu(te.map),2),dn()}}function au(n){Et.unlock(),te=Ja($t.difficulty),te.phase=n,Xn=!1,Fn=null;for(let e of us.splice(0))e.el.remove();Ne("announce").style.animation="none",n==="menu"&&(Ir=ep()),Ga=!1,Mt.clear(),Mt.home(),dn(),n==="prep"&&hs("\uC2A4\uD14C\uC774\uC9C0 1 \xB7 "+uu(te.map),2)}var za=n=>{n&&!Yn(te)||(Xn=n,n&&(te.armed=null,te.selected=null,Mt.towerView(null)),dn())},Un=n=>()=>{Et.unlock(),!(Xn||!Yn(te))&&(n(),mi(te)||Mt.towerView(null),dn())},Jf=n=>{Et.play("arm"),te.armed=te.armed===n?null:n,te.selected=null},$f=()=>{let n=mi(te);n&&Mt.towerView(Mt.cam.mode==="tower"?null:n.id)},Ga=!1,Kf=()=>{Ga=!Ga,Ga?Mt.top():Mt.home()};function Zy(){for(let a of["pointerup","keydown"])window.addEventListener(a,()=>Et.unlock(),{once:!0});Ne("go").onclick=()=>au("prep"),Ne("again").onclick=()=>au("prep"),Ne("to-menu").onclick=Ne("end-menu").onclick=()=>au("menu"),Ne("open-board").onclick=Ne("end-board").onclick=Yy,Ne("close-board").onclick=()=>{Zi=!1,dn()},Ne("next-stage").onclick=lu,Ne("submit-record").onclick=()=>{let a=Ne("clear-name").value.trim().slice(0,10);a&&($t.nick=a,oc()),Cu(te,a,dn)};for(let a of document.querySelectorAll("#rank-where button"))a.onclick=()=>{hc.online=a.dataset.where==="online",cc()};for(let a of document.querySelectorAll("#rank-diff button"))a.onclick=()=>{hc.diff=a.dataset.rank,cc()};document.addEventListener("click",a=>{let o=a.target.closest?.("button");o&&!o.closest("#shop")&&!["up-dmg","up-rate","up-sell","play"].includes(o.id)&&Et.play("click")},!0);for(let a of document.querySelectorAll("#diff button"))a.onclick=()=>{te.difficulty=$t.difficulty=a.dataset.diff,oc(),dn()};Ne("play").onclick=Un(()=>Dr(te)),Ne("speed").onclick=Un(()=>{te.speed=3-te.speed}),Ne("cam").onclick=Un(Kf),Ne("mute").onclick=()=>{Et.unlock(),$t.muted=!$t.muted,Et.setMuted($t.muted),oc(),dn()},Ne("pause-btn").onclick=()=>za(!0),Ne("resume").onclick=()=>{Et.unlock(),za(!1)},Ne("up-target").onclick=Un(()=>{let a=mi(te);a&&(a.target={first:"close",close:"strong",strong:"first"}[a.target])}),Ne("up-dmg").onclick=Un(()=>vc(te,"dmg")),Ne("up-rate").onclick=Un(()=>vc(te,"rate")),Ne("up-sell").onclick=Un(()=>Mu(te)),Ne("up-close").onclick=Un(()=>{te.selected=null}),Ne("up-view").onclick=Un($f);for(let a of Li)Ne("t-"+a).onclick=Un(()=>Jf(a));let n=new Map,e=!1,t=a=>{let o=ii.getBoundingClientRect();return[a.clientX-o.left,a.clientY-o.top]},i=()=>Yn(te)&&!Xn;ii.addEventListener("pointerdown",a=>{if(Et.unlock(),!i())return;ii.setPointerCapture(a.pointerId);let[o,l]=t(a);n.size?e=!0:e=!1,n.set(a.pointerId,{x:o,y:l,sx:o,sy:l,pan:a.button===2||a.button===1}),Fn=Mt.pick(o,l,te)}),ii.addEventListener("pointermove",a=>{if(!i())return;let[o,l]=t(a),c=n.get(a.pointerId);if(!c){Fn=Mt.pick(o,l,te);return}if(!e&&Math.hypot(o-c.sx,l-c.sy)<(a.pointerType==="touch"?12:6))return;e=!0,Fn=null;let h=o-c.x,d=l-c.y,u=[...n].find(([f])=>f!==a.pointerId)?.[1];if(u){let f=Math.hypot(c.x-u.x,c.y-u.y),g=Math.hypot(o-u.x,l-u.y);g>1&&Mt.zoom(f/g),Mt.pan(h/2,d/2)}else c.pan?Mt.pan(h,d):Mt.rotate(-h*.006,-d*.005);c.x=o,c.y=l});let s=a=>{let o=n.get(a.pointerId);if(n.delete(a.pointerId),!o||a.type!=="pointerup"||e||o.pan||!i())return;let l=Mt.pick(...t(a),te),c=te.towers.length,h=te.selected;l?$a(te,l.gx,l.gy):te.selected=null,te.towers.length>c?(te.armed=null,Fn=null):te.selected!=null&&te.selected!==h&&Et.play("select");let d=mi(te);Mt.cam.mode==="tower"&&Mt.towerView(d?d.id:null),a.pointerType==="touch"&&(Fn=null),dn()};ii.addEventListener("pointerup",s),ii.addEventListener("pointercancel",s),ii.addEventListener("pointerleave",()=>{Fn=null}),ii.addEventListener("contextmenu",a=>a.preventDefault()),ii.addEventListener("wheel",a=>{a.preventDefault(),i()&&Mt.zoom(Math.exp(r(a)*.0011))},{passive:!1});let r=a=>Math.max(-240,Math.min(240,a.deltaY*(a.deltaMode===1?30:1)));window.addEventListener("keydown",a=>{if(!(a.target instanceof HTMLElement&&a.target.matches("input, textarea"))&&!(a.ctrlKey||a.metaKey||a.altKey)){if(a.key==="Escape"){a.preventDefault(),Zi?(Zi=!1,dn()):Xn?za(!1):te.armed?(te.armed=null,dn()):Mt.cam.mode==="tower"?(Mt.towerView(null),dn()):za(!0);return}if(te.phase==="stage"&&a.code==="Space"){a.preventDefault(),a.repeat||lu();return}Xn||!Yn(te)||(a.code==="Space"?(a.preventDefault(),a.repeat||Un(()=>Dr(te))()):a.key>="1"&&a.key<="4"?Un(()=>Jf(Li[a.key-1]))():a.code==="KeyQ"||a.code==="KeyE"?Mt.rotate(a.code==="KeyQ"?-.14:.14,0):a.code==="KeyV"?Un(Kf)():a.code==="KeyF"&&Un($f)())}}),document.addEventListener("visibilitychange",()=>{document.hidden&&te.phase==="combat"&&za(!0)})}var cu=0,Cr=0,ka=0,lc=2;function Jy(){let n=window.innerWidth,e=window.innerHeight,t={l:0,r:0,t:0,b:0},i=n>e;if(te.phase==="menu"||te.phase==="stage"){let s=document.querySelector((te.phase==="menu"?"#menu":"#stage")+" .card").getBoundingClientRect();s.width&&(i?t.l=s.right:t.b=e-s.top)}else if(Yn(te)){let s=Ne("hud").getBoundingClientRect(),r=Ne("dock").getBoundingClientRect(),a=Ne("play").getBoundingClientRect().top-8;t.t=s.bottom,r.width&&(getComputedStyle(Ne("dock")).getPropertyValue("--side").trim()==="1"?t.r=n-r.left:t.b=Math.min(e*.45,Ne("shop").hidden?jf:jf=e-a))}Mt.resize(n,e,Math.min(lc,window.devicePixelRatio||1),t)}function $y(){let n=Fn&&Yn(te)&&!Xn,e=n&&te.towers.some(i=>i.gx===Fn.gx&&i.gy===Fn.gy),t=n?te.armed&&!e&&!(Bs(te,Fn.gx,Fn.gy)&&te.gold>=_s(Pi[te.armed].cost,te.towers.length))?"bad":e?"pick":"":"";ii.dataset.aim!==t&&(ii.dataset.aim=t)}var jf=150;function tp(n){let e=te.phase==="menu"?Ir:te,t=Xn||te.phase==="stage"||te.phase==="victory"||te.phase==="defeat",i=te.phase==="combat"?te.speed:1;if(t)Xn&&(Cr=0);else for(e===Ir&&Ir.phase==="prep"&&(Ir.waveCursor=[2,7,8,12,16][Math.floor(Math.random()*5)],Dr(Ir)),Cr=Math.min(.2,Cr+n*i);Cr>=1/60;)yu(e,1/60),Cr-=1/60;if(e===te)for(let s of te.events)Xy(s);if(Jy(),$y(),Mt.frame(e,n,Xn?0:n*i,t?0:Cr,Fn,te.phase==="menu"),e.events.length=0,Vy(Xn?0:n),Et.music(te.phase==="menu"?"menu":"stage"+(te.map.theme+1)),Et.pump(),te.phase!=="menu"){let s=te.phase==="victory"?ys:te.activeWave+1;(s>$t.bestWave||te.kills>$t.bestKills)&&($t.bestWave=Math.max($t.bestWave,s),$t.bestKills=Math.max($t.bestKills,te.kills),oc())}(hu||te.phase==="combat")&&dn()}function np(n){let e=(n-cu)/1e3;cu=n,e<.2&&(ka=e>1/40?ka+1:Math.max(0,ka-.5),ka>70&&lc>.8&&(lc=Math.max(.75,Math.min(lc,window.devicePixelRatio||1)-.35),ka=0)),tp(Math.min(.05,e)),requestAnimationFrame(np)}(async()=>{try{Mt=await Xf(ii,Hy)}catch(e){console.error(e),Ne("loading").innerHTML="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.";return}let n=Mt.icons();for(let e of Li)Ne("t-"+e).querySelector("img").src=n[e];Lu(),Et.setMuted($t.muted),Zy(),dn(),Ne("loading").remove(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__cheolgap={get g(){return te},view:Mt,tick:tp,paint:dn,startWave:Dr,onCell:$a,advance:lu,sfx:Et}),cu=performance.now(),requestAnimationFrame(np)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
