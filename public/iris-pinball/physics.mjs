export const W=480,H=3000,R=11, FINISH=H-45, EXIT_LEFT=215, EXIT_RIGHT=265;
export const palette=['#F4AEC8','#F2D36E','#B5DEA0','#9FCFF5','#F4F4F7'];
export const members={'이라':'ira.png','유상츄':'sangchu.png','세온':'seon.png','루빗':'rubit.png','류새백':'sebek.png'};
const rand=(a,b)=>a+Math.random()*(b-a), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const maps=[{id:'tower',name:'IRIS TOWER'},{id:'rainbow',name:'RAINBOW ROAD'}];
export function createRace(names,map='tower'){
 if(!maps.some(m=>m.id===map))map="tower";
 const obstacles=[], spinners=[], balls=[], results=[];
 const seg=(x1,y1,x2,y2,r=6,color='#e5ccdd',spin=null)=>{const s={x1,y1,x2,y2,r,color,spin};obstacles.push(s);return s};
 const circle=(x,y,r,color,shape='circle')=>obstacles.push({x1:x,y1:y,x2:x,y2:y,r,color,shape});
 const spinner=(x,y,len,arms=3,final=false)=>{const s={x,y,len,arms,angle:rand(0,Math.PI*2),omega:rand(.65,1.2)*(Math.random()<.5?-1:1),final,segments:[]};spinners.push(s);for(let i=0;i<arms;i++)s.segments.push(seg(x,y,x,y,7,palette[i%5],s));return s};
 seg(0,0,0,H,5);seg(W,0,W,H,5);
 seg(4,180,142,235,7,palette[0]);seg(W-4,180,W-142,235,7,palette[3]);
 for(let row=0;row<4;row++)for(let col=0;col<6;col++)circle(42+col*75+(row%2)*20,320+row*76,7,palette[(row+col)%5]);
 if(map==='rainbow'){
 // IRIS: strokes are actual colliders, not just painted letters.
 const letters=[[[0,0,50,0],[25,0,25,90],[0,90,50,90]],[[0,90,0,0],[0,0,40,0],[40,0,50,35],[50,35,0,45],[0,45,50,90]],[[0,0,50,0],[25,0,25,90],[0,90,50,90]],[[50,0,0,0],[0,0,0,40],[0,40,50,50],[50,50,50,90],[50,90,0,90]]];
 letters.forEach((l,i)=>l.forEach(([a,b,c,d])=>seg(44+i*113+a,760+b,44+i*113+c,760+d,5,palette[i])));
 for(let i=0;i<5;i++){const x=50+i*95,y=1020+(i%2)*80;circle(x,y,24,palette[i],'heart');}
 }else if(map==='tower'){
 for(let i=0;i<5;i++){let y=730+i*110; if(i%2===0)seg(5,y,310,y+65,8,palette[i]);else seg(W-5,y,170,y+65,8,palette[i]);}
 }
 for(let i=0;i<4;i++){let y=1360+i*170; if(i%2===0)seg(4,y,170,y+55,7,palette[i]);else seg(W-4,y,310,y+55,7,palette[i]);spinner(i%2===0?322:158,y+70,60,3);}
 for(let i=0;i<5;i++)circle(48+i*96,2090+(i%2)*60,15,palette[i]);
 // Independent final zones. The upper courses are deliberately exchanged.
 if(map==='tower'){
   seg(0,2310,EXIT_LEFT,2850,6);seg(W,2310,EXIT_RIGHT,2850,6);
   seg(EXIT_LEFT,2850,EXIT_LEFT,H,6);seg(EXIT_RIGHT,2850,EXIT_RIGHT,H,6);
   // Preserve the previous Rainbow Road single-sided final gate.
   const gate=spinner(EXIT_LEFT,2840,56,1,true);gate.omega=-2.4;gate.gate=true;
 }else{
   // Raised central chute: the entrance is above the jar floor by 245px.
   // A roof diverts incoming marbles into the two side chambers.
   seg(240,2240,90,2360,7,palette[0]);seg(240,2240,390,2360,7,palette[3]);
   seg(EXIT_LEFT,2570,EXIT_LEFT,H,6);seg(EXIT_RIGHT,2570,EXIT_RIGHT,H,6);
   for(const side of [1,-1]){
     const x=v=>side===1?v:W-v;
     seg(x(0),2240,x(15),2320,6);seg(x(15),2320,x(15),2780,6);
     seg(x(15),2780,x(55),2860,6);seg(x(55),2860,x(140),2890,6);seg(x(140),2890,x(EXIT_LEFT),2850,6);
     // Counter-rotating side paddles lift marbles; the inner sweep launches them toward the mouth.
     for(let i=0;i<4;i++){
       const paddle=spinner(x(55+i*6),2440+i*107,51,2,true);
       paddle.omega=-side*5.2;paddle.gate=true;paddle.lift=side;paddle.angle=i*.85;
     }
     const scoop=spinner(x(152),2840,54,2,true);scoop.omega=-side*5.4;scoop.gate=true;scoop.lift=side;
   }
 }
 const shuffled=names.map((name,id)=>({name,id}));for(let i=shuffled.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
 shuffled.forEach(({name,id},i)=>balls.push({name,id,x:40+(i%15)*28+rand(-1,1),y:135-Math.floor(i/15)*27,vx:rand(-20,20),vy:0,color:palette[Object.keys(members).indexOf(name)]||`hsl(${id*137.508%360} 68% 68%)`,image:Object.hasOwn(members,name)?members[name]:undefined,done:false,best:-999,stuck:0}));
 const state={balls,obstacles,spinners,results,time:0,map};updateSpinners(state,0);return state;
}
function updateSpinners(s,dt){for(const a of s.spinners){a.angle+=a.omega*dt;for(let i=0;i<a.arms;i++){const p=a.angle+i*Math.PI*2/a.arms,l=a.segments[i];l.x2=a.x+Math.cos(p)*a.len;l.y2=a.y+Math.sin(p)*a.len;}}}
function collide(b,s){const dx=s.x2-s.x1,dy=s.y2-s.y1,t=clamp(((b.x-s.x1)*dx+(b.y-s.y1)*dy)/(dx*dx+dy*dy||1),0,1),x=s.x1+t*dx,y=s.y1+t*dy;let nx=b.x-x,ny=b.y-y,d=Math.hypot(nx,ny),need=R+s.r;if(d>=need)return;if(s.spin?.gate)b.gateHits=(b.gateHits||0)+1;if(d<.0001){nx=1;ny=0;d=1;}else{nx/=d;ny/=d;}b.x+=nx*(need-d+.01);b.y+=ny*(need-d+.01);const sx=s.spin?-s.spin.omega*(y-s.spin.y):0,sy=s.spin?s.spin.omega*(x-s.spin.x):0;const vn=(b.vx-sx)*nx+(b.vy-sy)*ny;if(vn<0){const bounce=s.spin?.gate?1.8:1.55;b.vx-=bounce*vn*nx;b.vy-=bounce*vn*ny;
 // Powered paddles impart an upward/inward impulse only on real contact, with a cooldown.
 if(s.spin?.lift && b.y>2580 && !b.inChute && (b.liftCooldown||0)<=0){
   const g=560, targetY=2570-R-8, height=Math.max(0,b.y-targetY)+rand(45,115);
   const up=Math.sqrt(2*g*height), t=(up+Math.sqrt(Math.max(0,up*up-2*g*(b.y-targetY))))/g;
   b.vy=-up; b.vx=(240-b.x+rand(-42,42))/t; b.liftCooldown=.42; b.lifted=true;
 }
 }}
export function step(s,dt=1/120){s.time+=dt;updateSpinners(s,dt);const active=s.balls.filter(b=>!b.done);for(const b of active){b.prevY=b.y;b.prevX=b.x;b.liftCooldown=Math.max(0,(b.liftCooldown||0)-dt);b.vy=Math.min(s.map==='tower'&&b.y>2650?230:650,b.vy+(s.map==='tower'&&b.y>2650?320:560)*dt);b.vx*=.999;b.x+=b.vx*dt;b.y+=b.vy*dt;for(const o of s.obstacles)collide(b,o);b.x=clamp(b.x,R+5,W-R-5);if(b.y>b.best+8){b.best=b.y;b.stuck=0;}else b.stuck+=dt;if(b.stuck>3 && !(s.map==='rainbow' && b.y>2350)){b.vx+=rand(-170,170);b.vy-=b.y>2300?rand(130,230):rand(30,100);b.stuck=0;} }
 for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){const a=active[i],b=active[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=2*R||d<.001)continue;const nx=dx/d,ny=dy/d,over=(2*R-d)/2;a.x-=nx*over;a.y-=ny*over;b.x+=nx*over;b.y+=ny*over;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const k=-.77*v;a.vx-=k*nx;a.vy-=k*ny;b.vx+=k*nx;b.vy+=k*ny;}}
 for(const b of active){for(const o of s.obstacles)collide(b,o);b.x=clamp(b.x,R+5,W-R-5);
 // Resolve outer-wall penetration under crowd pressure; no acceleration toward exit.
 if(s.map==='tower'){
   const edge=b.y<2310?0:b.y<2850?EXIT_LEFT*(b.y-2310)/540:EXIT_LEFT;
   const lo=edge+R+6,hi=W-lo;if(b.x<lo){b.x=lo;b.vx=Math.abs(b.vx)*.5;}if(b.x>hi){b.x=hi;b.vx=-Math.abs(b.vx)*.5;}
 }else{
   // Only a downward crossing of the raised mouth after a paddle launch admits a marble.
   if(!b.inChute && b.lifted && b.prevY<2570 && b.y>=2570 && b.x>EXIT_LEFT+R+6 && b.x<EXIT_RIGHT-R-6){b.inChute=true;}
   if(b.inChute){b.x=clamp(b.x,EXIT_LEFT+R+6,EXIT_RIGHT-R-6);}
   else if(b.y>2570){
     const side=(b.prevX||b.x)<240?1:-1;
     if(side===1)b.x=Math.min(b.x,EXIT_LEFT-R-6);else b.x=Math.max(b.x,EXIT_RIGHT+R+6);
     const floor=b.x<55||b.x>425?2860:2890;
     if(b.y>floor-R-6){b.y=floor-R-6;b.vy=-Math.abs(b.vy)*.5;}
   }
 }
 }
 // All results require actual crossing; never invent a winner for stuck balls.
 active.filter(b=>(s.map!=='rainbow'||b.inChute)&&b.y>=FINISH&&b.x>EXIT_LEFT+6&&b.x<EXIT_RIGHT-6).sort((a,b)=>b.y-a.y).forEach(b=>{b.done=true;s.results.push({name:b.name,id:b.id,time:s.time,color:b.color,image:b.image});});
}
