// Camera paths of Videos 54 and 55. Copy to local/video-XX/shots.mjs, change ticks and places: node local/video-XX/shots.mjs > shots.json, then scripts/flashback-shots.mjs exports them. fn(t 0..1, tick) -> [eye, look], one key every 2 ticks.
const S=[],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),e=t=>1.35*t-.35*t*t;
const add=(name,start,len,fov,time,fn,x={})=>{const cam=[];for(let q=start;;q=Math.min(start+len,q+2)){const [a,l]=fn((q-start)/len,q);cam.push([q,...a,...l,0].map(v=>+v.toFixed(3)));if(q===start+len)break}S.push({name,start,end:start+len,fov,time,cam,interp:"LINEAR",...x})};
const lin=(a,b,la,lb=la)=>t=>[mix(a,b,e(t)),mix(la,lb,e(t))],E={hideMe:true},T={text:true};
const h=d=>d<4?117:d<12?117-(d-4)*3/8:d<21?114:d<27?114-(d-21)/6:113; // spawn stairs, d = distance from the middle
const orbit=(c,r,up,a0,a1)=>t=>{const a=(a0+(a1-a0)*t)*Math.PI/180;return [[c[0]+Math.sin(a)*r,c[1]+up,c[2]+Math.cos(a)*r],c]};
add("warm",2000,8,[70,70],6000,lin([0,118,-10],[0,118,-11],[0,116,-30]));
// hook: straight from the front, the camera runs backwards 3.4 to 2.9 blocks ahead of the walking player
add("a-hook",506,66,[70,66],6000,(t,q)=>{const z=.7+.2159*(q-505),d=3.4-.5*t;return [[.5,h(z)+1.95,z+d],[.5,h(z)+1.02,z]]});
// fight: close to the ground, player and crystal both in the frame
add("a-boom1",1786,56,[70,66],6000,lin([3.6,104.9,-157],[3.2,104.8,-156.4],[.9,105.5,-151]));
add("a-boom2",1938,56,[70,66],6000,lin([15.8,104.9,-151.5],[15.2,104.8,-151.2],[10.4,105.4,-147.8]));
// server name: the plaza from above, no player
add("a-spawnA",2000,64,[72,72],6000,orbit([.5,113,.5],38,36,72,92),E);
add("a-spawnB",2000,64,[72,72],6000,lin([.5,132,-46],[.5,146,-34],[.5,116,0],[.5,113,2]),E);
add("a-spawnC",2000,64,[72,72],6000,orbit([.5,113,.5],38,38,-20,2),E);
// end: about 4 blocks behind the running player
add("a-irun",9010,56,[72,72],6000,(t,q)=>{const z=irz(q);return [[.5+1.1,115.9,z+4.2],[.2,114.6,z-6]]},T);
add("a-ifront",8988,56,[70,66],6000,(t,q)=>{const z=irz(q),y=h(-z);return [[.5,y+1.95,z-3.5+.4*t],[.5,y+1.02,z]]});
add("b-run",2428,40,[70,68],6000,(t,q)=>{const z=q<2422?-154.03:Math.max(-164.13,-156.78-.2806*(q-2431));return [[1.63,105.85,z-3.6],[1.63,105.02,z]]});
add("b-anchor",2474,46,[70,66],6000,lin([5.2,105.2,-173.8],[4.8,105.1,-173.2],[2,105,-166.5]));
// time lapse and arena reset from the same high spot
add("b-lapse",2440,3060,[72,72],6000,lin([0,126,-150],[0,126,-150],[0,102,-178]),{speed:40,...E});
add("b-reset",17990,80,[72,72],6000,lin([0,125,-151],[0,121,-154],[0,102,-180]),E);
add("b-crater",17244,110,[70,70],6000,lin([-7,108.5,-186],[-7,107.5,-184],[-9,103,-172]));
add("b-flat",1738,30,[72,70],6000,(t,q)=>{const z=-141.13-.2806*(q-1736)*.93;return [[.5,105.3,z-3.7],[.5,105,z]]});
const rp=[[17540,-21.851,-198.117],[17600,-28.064,-213.766],[17626,-30.9,-220.9]],run=q=>{const i=q<17600?1:2,a=rp[i-1],b=rp[i],k=(q-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
add("c-run",17542,76,[72,72],6000,(t,q)=>{const [x,z]=run(q),dx=-.369,dz=-.929;return [[x-dx*4.4+1,106.4,z-dz*4.4],[x+dx*6-.4,105.9+1.6*t,z+dz*6]]});
add("c-chest",18330,60,[70,62],6000,lin([-31.6,69.6,-228.4],[-32.4,69,-229.6],[-35.5,69.6,-232.5],[-35.5,69,-232.5]),T);
add("c-low",18410,56,[74,70],6000,lin([-37.6,67.9,-229.2],[-37,67.9,-229.6],[-35.5,71.5,-232.5],[-35.5,68.8,-232.5]),T);
add("c-land",18300,60,[72,72],6000,orbit([-35.5,74,-232.5],26,20,196,216));
function irz(q){return -29.472-.2806*(q-9000)}
console.log(JSON.stringify(S));
