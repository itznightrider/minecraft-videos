// node scripts/flashback-shots.mjs shots.json [scale 0.5 preview|1 final] [names]: exports [{name,start,end,time,fov:[a,b],cam:[[tick,ex,ey,ez,lx,ly,lz,roll?],...],speed?,size?:[w,h] (default 1080x1920),keep?:[players],text?:true (show holograms),equip?:[hidden armor slots]}] from the open replay, next to shots.json. Run from the repo root.
// For edits: interp:"LINEAR" (camera keys every 2 ticks), hideMe:true (empty world), hideTypes:["minecraft:item_display"] (props), particles:false, cutout:"still" (player alone + name-m.mp4 matte from the depth map) or "moving" (player alone, keyed later)
import {spawn} from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import readline from "node:readline";
const me=JSON.parse(fs.readFileSync("local/factory.json","utf8")).account; // player in the replay
const src=path.resolve(process.argv[2]), d=path.dirname(src); const pick=process.argv.slice(4), shots=JSON.parse(fs.readFileSync(src,"utf8")).filter(s=>!pick.length||pick.includes(s.name)); const k=Number(process.argv[3]||1);
for(const s of shots) if(!(s.start>=0&&s.end>s.start)) throw Error(`${s.name}: bad start/end tick (would freeze Minecraft)`);
const p=spawn(process.execPath,[path.resolve("mcp/flashback/flashback-director-mcp.mjs")],{stdio:["pipe","pipe","inherit"]}); let id=0; const w=new Map();
readline.createInterface({input:p.stdout}).on("line",l=>{try{const m=JSON.parse(l);w.get(m.id)?.(m)}catch{}});
const rpc=(m,q)=>new Promise(r=>{const i=++id;w.set(i,r);p.stdin.write(JSON.stringify({jsonrpc:"2.0",id:i,method:m,params:q})+"\n")});
await rpc("initialize",{protocolVersion:"2025-06-18",capabilities:{},clientInfo:{name:"v",version:"1"}}); p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
const call=async(n,a)=>{const r=await rpc("tools/call",{name:n,arguments:a});const t=r.result?.content?.find(c=>c.type==="text")?.text||JSON.stringify(r.error);if(/^\[|error/i.test(t.slice(0,40)))console.log("!",n,t.slice(0,300));try{return JSON.parse(t)}catch{return t}};
const only=(keep=[me],text,scope="players",types=[])=>call("director_configure_entities",{keep_entities_only_for:keep,show_entities:keep,hide_nametags:keep,keep_entities_scope:scope,filtered_entities:[...(text?[]:["minecraft:text_display"]),...types]});
const sl=ms=>new Promise(r=>setTimeout(r,ms));
await only();
for(const s of shots){
 await call("director_set_visuals",{values:{overrideTimeOfDay:s.time,overrideFov:false,renderBlocks:!s.cutout,renderParticles:!s.cutout&&s.particles!==false}}); await call("director_manage_scene",{action:"add",name:"shot-"+s.name+"-"+Date.now()%10000});
 const c0=s.cam[0]; await call("director_set_camera",{x:c0[1],y:c0[2]-1.62,z:c0[3],look_at:[c0[4],c0[5],c0[6]]}); await call("director_seek",{tick:s.start,apply_keyframes:false}); await sl(s.warm??1500); await only(s.keep,s.text,s.cutout?"all":"players",s.hideTypes);
 if(s.hideMe) await call("director_configure_entities",{hide_entities:[me]});
 if(s.equip!==undefined) await call("director_configure_entities",{hidden_equipment:{[me]:s.equip}});
 await call("director_set_keyframes",{track_type:"CAMERA",clear_existing:true,keyframes:s.cam.map(c=>({tick:c[0],position:[c[1],c[2]-1.62,c[3]],look_at:[c[4],c[5],c[6]],...(c[7]!==undefined&&{roll:c[7]}),interpolation:s.interp||"SMOOTH"}))});
 await call("director_set_keyframes",{track_type:"FOV",clear_existing:true,keyframes:[[s.start,s.fov[0]],[s.end,s.fov[1]]].map(([tick,fov])=>({tick,fov,...(s.interp&&{interpolation:s.interp})}))});
 if(s.speed) await call("director_set_keyframes",{track_type:"SPEED",clear_existing:true,keyframes:[{tick:s.start,speed:s.speed}]});
 for(const depth of s.cutout==="still"?[false,true]:[false]){
 // both exports of a cut-out must start from the same state, so run up to the start again
 if(s.cutout){await call("director_seek",{tick:Math.max(0,s.start-60),apply_keyframes:false}); await sl(300); await call("director_seek",{tick:s.start,apply_keyframes:false}); await sl(500); await only(s.keep,s.text,"all",s.hideTypes); if(s.equip!==undefined) await call("director_configure_entities",{hidden_equipment:{[me]:s.equip}}); await sl(200);}
 const out=path.join(d,s.name+(depth?"-m":"")+".mp4"); try{fs.unlinkSync(out)}catch{}
 const r=await call("director_export_video",{output:out,overwrite:true,width:(s.size?.[0]??1080)*k,height:(s.size?.[1]??1920)*k,framerate:60,start_tick:s.start,end_tick:s.end,no_gui:true,ssaa:k===1,bitrate:k===1?"40m":"8m",...(s.cutout&&{depth_map:depth,reset_rng:true}),wait:true,wait_seconds:90});
 for(let i=0;i<200;i++){const st=await call("director_status",{}); if(st.state!=="exporting"&&fs.existsSync(out)&&fs.statSync(out).size>1000)break; await sl(500);}
 console.log(s.name+(depth?"-m":""), fs.existsSync(out)?fs.statSync(out).size:"MISSING");
 }
 if(s.cutout||s.hideMe||s.particles===false){await call("director_configure_entities",{clear_hidden_entities:true,...(s.cutout&&{hidden_equipment:{[me]:[]}})}); await call("director_set_visuals",{values:{renderBlocks:true,renderParticles:true}});}
}
p.kill();process.exit(0);
