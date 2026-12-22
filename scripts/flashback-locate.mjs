// node scripts/flashback-locate.mjs '[[tick,x,y,z],...]' (camera near the player): position, yaw and pitch of your account at each tick of the open replay. Run from the repo root.
import {spawn} from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import readline from "node:readline";
const me=JSON.parse(fs.readFileSync("local/factory.json","utf8")).account; // player in the replay
const p=spawn(process.execPath,[path.resolve("mcp/flashback/flashback-director-mcp.mjs")],{stdio:["pipe","pipe","ignore"]}); let id=0; const w=new Map();
readline.createInterface({input:p.stdout}).on("line",l=>{try{const m=JSON.parse(l);w.get(m.id)?.(m)}catch{}});
const rpc=(m,q)=>new Promise(r=>{const i=++id;w.set(i,r);p.stdin.write(JSON.stringify({jsonrpc:"2.0",id:i,method:m,params:q})+"\n")});
await rpc("initialize",{protocolVersion:"2025-06-18",capabilities:{},clientInfo:{name:"v",version:"1"}}); p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
const call=async(n,x)=>(await rpc("tools/call",{name:n,arguments:x})).result.content[0].text; const t0=Date.now();
for(const t of JSON.parse(process.argv[2])){ if(Date.now()-t0>80000){console.log("stopped after 80s");break;} const [tk,...c]=[t].flat(); if(c.length){await call("director_set_camera",{x:c[0],y:c[1],z:c[2]});} await call("director_seek",{tick:tk}); if(c.length){await call("director_set_camera",{x:c[0],y:c[1],z:c[2]});} await new Promise(r=>setTimeout(r,120)); const e=await call("director_list_entities",{players_only:true,limit:60,radius:1000000}); let o; try{const j=JSON.parse(e);const a=j.entities||j.players||j;const n=a.find(x=>JSON.stringify(x).includes(me));o=JSON.stringify(n)?.slice(0,230)}catch{o=e.slice(0,200)} console.log(t,o);}
p.kill();process.exit(0);
