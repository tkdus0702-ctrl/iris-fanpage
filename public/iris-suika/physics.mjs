export const W=420,H=620,TOP=94;
export const radii=[16,20,25,31,38,46,55,66,78,92,108];
export class Game {
 constructor(random=Math.random){this.random=random;this.reset()}
 reset(){this.balls=[];this.score=0;this.max=0;this.next=this.roll();this.current=this.roll();this.cool=0;this.over=false;this.danger=0;this.events=[];this.id=0;}
 get spawnCount(){return this.max>=6?5:this.max>=5?4:this.max>=4?3:2}
 roll(){return Math.floor(this.random()*this.spawnCount)}
 drop(x){if(this.over||this.cool>0)return false;let r=radii[this.current];this.balls.push({id:++this.id,x:Math.max(r+3,Math.min(W-r-3,x)),y:35+r,vx:0,vy:0,l:this.current,age:0});this.current=this.next;this.next=this.roll();this.cool=.55;return true}
 step(dt){if(this.over)return;this.cool=Math.max(0,this.cool-dt);for(const b of this.balls){b.age+=dt;b.vy=Math.min(900,b.vy+850*dt);b.vx*=Math.exp(-.45*dt);b.x+=b.vx*dt;b.y+=b.vy*dt;}
 for(let iter=0;iter<5;iter++){
 for(const b of this.balls){let r=radii[b.l];if(b.x<r+2){b.x=r+2;b.vx=Math.abs(b.vx)*.23}if(b.x>W-r-2){b.x=W-r-2;b.vx=-Math.abs(b.vx)*.23}if(b.y>H-r-2){b.y=H-r-2;b.vy=-Math.abs(b.vy)*.14;b.vx*=.94}}
 let merged=false;outer:for(let i=0;i<this.balls.length;i++)for(let j=i+1;j<this.balls.length;j++){const a=this.balls[i],b=this.balls[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),ra=radii[a.l],rb=radii[b.l],over=ra+rb-d;if(over<0)continue;if(a.l===b.l){let l=a.l+1,x=(a.x+b.x)/2,y=(a.y+b.y)/2;this.balls.splice(j,1);this.balls.splice(i,1);let points=l===11?150:(l*(l+1))/2;this.score+=points;this.max=Math.max(this.max,Math.min(l,10));this.events.push({x,y,l,points});if(l<11)this.balls.push({id:++this.id,x,y,l,vx:(a.vx+b.vx)*.35,vy:(a.vy+b.vy)*.25,age:0});merged=true;break outer}
 let nx=d>1e-6?dx/d:1,ny=d>1e-6?dy/d:0,ia=1/(ra*ra),ib=1/(rb*rb),sum=ia+ib;let correction=Math.max(0,over-.08)*.86;a.x-=nx*correction*ia/sum;a.y-=ny*correction*ia/sum;b.x+=nx*correction*ib/sum;b.y+=ny*correction*ib/sum;let rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rel<0){let impulse=-1.12*rel/sum;a.vx-=impulse*ia*nx;a.vy-=impulse*ia*ny;b.vx+=impulse*ib*nx;b.vy+=impulse*ib*ny;let tx=-ny,ty=nx,fric=Math.max(-impulse*.16,Math.min(impulse*.16,-((b.vx-a.vx)*tx+(b.vy-a.vy)*ty)/sum));a.vx-=fric*ia*tx;a.vy-=fric*ia*ty;b.vx+=fric*ib*tx;b.vy+=fric*ib*ty;}}
 if(merged)continue;}
 const unsafe=this.balls.some(b=>b.age>1.1&&b.y-radii[b.l]<TOP);this.danger=unsafe?this.danger+dt:Math.max(0,this.danger-dt*2);if(this.danger>=2)this.over=true;}
}
