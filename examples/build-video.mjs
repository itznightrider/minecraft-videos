// How Video 24 was built (3 Facts About This Server, One Is a LIE). Result: src/config/example.engine.json. Run from the repo root.
// Example only: its voice, song, footage and the user-*.wav sounds are not in the repo. The song drop (34.85 s) lands on the first TRUE.
import fs from "node:fs"; import {execFileSync as X} from "node:child_process";
const probe=f=>+X("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",f]).toString();
const dur=probe("public/audio/video-24.mp3");
const raw=JSON.parse(fs.readFileSync("public/audio/v24/final.tr.json")); const M=(raw.words||raw.segments.flatMap(s=>s.words||[])).map(w=>({a:w.start,b:w.end}));
const text="Three facts about this server, and one is a LIE! ONE: you get 22 totems for FREE! TWO: you can literally BLOW UP the arena! THREE: die... and you start with NOTHING! Got your guess? One is... TRUE! Two is... TRUE! Look at this CRATER! And three? THAT is the LIE! You come back with 11 totems! So join CPVP Network, Java or Bedrock. The IP is right here!".split(" ");
if(M.length!==text.length)throw Error(`words ${M.length} vs script ${text.length}`);
const words=text.map((w,i)=>({word:w,startSec:+M[i].a.toFixed(3),endSec:+M[i].b.toFixed(3)}));
fs.writeFileSync("public/audio/video-24.timings.json",JSON.stringify({text:text.join(" "),engine:"gemini-4-live",voice:"Puck",audioFile:"public/audio/video-24.mp3",durationSec:dur,words},null,2));
const at=(re,k=0)=>{const h=words.filter(w=>re.test(w.word)).at(k);if(!h)throw Error("word "+re);return h.startSec};
const x=(n,delaySec=0,volume=0.4,durationSec)=>{if(!fs.existsSync(`public/sfx/even/${n}.wav`))throw Error(n);return {src:`sfx/even/${n}.wav`,delaySec:+Math.max(0,delaySec).toFixed(3),volume,durationSec}};
const fb=n=>`footage/v24-fb-${n}.mp4`, old=n=>`footage/v23-fb-${n}.mp4`, live=n=>`footage/v18-live-${n}.mp4`; const V=(...v)=>({framing:"gui-push",guiViews:v.map(([atSec,x,y,scale])=>({atSec,x,y,scale}))});
// transition sound: wooden button or pressure plate + swoosh
const sw=(v=0.34)=>[x("mc-button",0,0.4),x("whoosh",0.02,v)], pl=(v=0.32)=>[x("mc-plate",0,0.34),x("whoosh",0.02,v)];
const DIE=0.72, lie1=at(/^LIE/), lie2=at(/^LIE/,1), t1=at(/^TRUE/), t2=at(/^TRUE/,1);
// [scene id, start on a spoken word, clip, start inside the clip, options]; in b1 n1 n2 n3 n4 the explosion is at 0.58 s
const L=[
["hook",0,fb("n2"),0.52,{enterStyle:"hook-slam",impactShake:true,extraSfx:[x("mc-explode2",0,0.34)]}],
["liar",at(/^and$/)-0.05,fb("shake2"),0.1,{enterStyle:"spin",extraSfx:[...pl(),x("riser",0.05,0.24,0.85),x("error-buzz",lie1-at(/^and$/)+0.1,0.34)]}],
["kit",at(/^ONE:/)-0.08,live("kit"),0.2,{...V([0,1165,575,1.95],[0.8,1175,575,2.05]),enterStyle:"push-left",extraSfx:[...sw(),x("mc-click",0.8,0.42)]}],
["rain",at(/^22/)-0.04,fb("rain"),0.25,{enterStyle:"zoom-punch",extraSfx:[x("mc-pop",0,0.28),x("mc-pop",0.22,0.18),x("mc-totem",at(/^FREE/)-at(/^22/)+0.35,0.24)]}],
["arm",at(/^TWO:/)-0.08,fb("n4"),0,{enterStyle:"push-left",extraSfx:[...sw(),x("mc-anchor-charge",0.25,0.34),x("riser",0.3,0.22,0.7)]}],
["blow",at(/^BLOW/)-0.03,fb("b1"),0.52,{enterStyle:"zoom-punch",impactShake:true,extraSfx:[x("mc-explode",0,0.16),x("mc-explode3",0.4,0.18)]}],
["blow2",at(/^the$/,0)-0.02,fb("n3"),0.6,{enterStyle:"zoom-punch",impactShake:true,extraSfx:[x("mc-explode4",0.12,0.24)]}],
["die",at(/^THREE:/)-0.08,fb("dieb"),0.0,{enterStyle:"push-left",saturation:{from:0.95,to:0,durationSec:1.7},extraSfx:[...sw(),x("mc-explode2",DIE,0.2),x("mc-hurt",DIE+0.05,0.36),x("user-vineboom",at(/^NOTHING/)-at(/^THREE:/)+0.4,0.3)]}],
["guess",at(/^Got/)-0.1,fb("think2"),0.1,{enterStyle:"spin",extraSfx:[...pl(),x("mc-heartbeat",0.02,0.28),x("mc-heartbeat",0.6,0.24)]}],
["nod",at(/^One$/)-0.05,fb("nod"),0.3,{enterStyle:"zoom-punch",extraSfx:[x("riser",0,0.26,0.45)]}],
["true1",t1-0.03,fb("rain"),1.5,{enterStyle:"zoom-punch",impactShake:true,extraSfx:[x("bassdrop",0,0.42),x("mc-levelup",0.12,0.42)]}],
["two",at(/^Two$/)-0.08,fb("n1"),0.58-(t2-at(/^Two$/)+0.08),{enterStyle:"push-left",impactShake:false,extraSfx:[...sw(),x("mc-explode3",t2-at(/^Two$/)+0.06,0.34),x("mc-levelup",t2-at(/^Two$/)+0.22,0.42),x("mc-villager-yes",t2-at(/^Two$/)+0.4,0.28)]}],
["look",at(/^Look/)-0.06,fb("crater2"),0.1,{enterStyle:"push-up",extraSfx:[x("whoosh",0,0.32),x("mc-orb",at(/^CRATER/)-at(/^Look/)+0.5,0.16)]}],
["three",at(/^three/)-0.12,fb("dieb"),0.1,{enterStyle:"spin",saturation:{from:0.4,to:0.4},extraSfx:[...pl(),x("mc-heartbeat",0.25,0.5),x("riser",0.3,0.24,0.8)]}],
["lie",lie2-0.03,fb("shake2"),1.7,{enterStyle:"zoom-punch",impactShake:true,extraSfx:[x("user-vineboom",0,0.4),x("error-buzz",0.14,0.36),x("mc-villager-no",0.3,0.34)]}],
["back",at(/^come/)-0.1,fb("back"),0.1,{enterStyle:"push-up",extraSfx:[x("whoosh",0,0.32),x("mc-equip-netherite",0.12,0.34)]}],
["eleven",at(/^11/)-0.04,fb("back2"),0.2,{enterStyle:"zoom-punch",pixelPop:{iconSrc:"icons/mc/totem.png",triggerSec:0.05,durationSec:1.0,size:300,topPx:420},extraSfx:[x("mc-totem",0.72,0.26),x("mc-orb",0,0.16)]}],
["logo",at(/^join/)-0.05,fb("hero2"),0.1,{overlay:"center-logo",enterStyle:"push-left",extraSfx:[...sw(),x("impact",0,0.26),x("mc-challenge",1.5,0.18,1.2)]}],
["join",at(/^Java/)-0.05,fb("fight3"),0.5,{enterStyle:"push-left",extraSfx:[...sw(),x("mc-explode2",0,0.14)]}],
["cta",at(/^The$/)-0.02,fb("fight2"),0.3,{enterStyle:"zoom-punch",overlay:"drive-blur-cta",blurPx:8,dim:0.28,ctaPrimary:"IP: CPVPNETWORK.NET",ctaSecondary:"PORT: 19132",ctaShowPrimaryAfterSec:0.02,extraSfx:[x("mc-plate",0,0.34),x("mc-levelup",0.45,0.3)]}]];
const END=dur+0.45, OV=12/60;
const scenes=L.map(([id,s,footage,sf0,e],i)=>{const a=i?+(s-0.03).toFixed(3):0,b=i<L.length-1?+(L[i+1][1]-0.03).toFixed(3):END;let sf=Math.max(0,sf0);const f="public/"+footage;let foot=footage;
 if(fs.existsSync(f)){const len=probe(f),need=b-a+(i<L.length-1?OV:0)+0.02;if(sf+need>len){const n=len-need;console.log(n<0?"TOO SHORT":"moved",id,"from",sf.toFixed(2),"to",Math.max(0,n).toFixed(2));sf=Math.max(0,n)}}else{console.log("MISSING",f);foot=fb("nod");sf=0}
 const nx=L[i+1]?.[4].enterStyle||"";return {id,startSec:a,durationSec:+(b-a).toFixed(3),footage:foot,startFromSec:+sf.toFixed(3),framing:"cover",dim:0,zoomFrom:1,zoomAmount:0.03,enterStyle:"cut",exitStyle:/^push|^spin/.test(nx)?nx:"cut",...e}});
const S=id=>scenes.find(s=>s.id===id), endOf=id=>+(S(id).startSec+S(id).durationSec).toFixed(3), J=S("logo"); J.logoStartSec=0.16; J.logoEndSec=+(J.durationSec-0.03).toFixed(2); J.logoWidth=760;
const cta=S("cta").startSec, lab=S("logo").startSec+0.12, T={durationSec:+(cta-lab).toFixed(2),triggerSec:lab,fontSize:66,color:"#FFFFFF",plain:true};
const good=t=>[{triggerSec:t,color:"white",durationFrames:7,peakOpacity:0.4},{triggerSec:t,color:"green",durationFrames:42,peakOpacity:1,edge:true}], bad=(t,n=42)=>[{triggerSec:t,color:"red",durationFrames:n,peakOpacity:1,edge:true}];
const c={id:"Video24Ad",title:"3 Facts About This Server. One Is a LIE",audioPath:"audio/video-24.mp3",timingsPath:"audio/video-24.timings.json",voiceVolume:1,
bgm:{path:"audio/bgm-v24-estrela.mp3",startFromSec:+(34.85-t1).toFixed(2),volume:0.085,impactSilence:{startSec:+(t1-0.28).toFixed(2),endSec:+t1.toFixed(2),duckVolume:0.01,rampFrames:4},fadeOutFrames:18},
fps:60,overlapFrames:12,semanticCaptions:false,captionWordColors:{lie:"#FF425E",nothing:"#FF425E",crater:"#4ADE80",free:"#4ADE80",true:"#4ADE80"},pixelCaptions:false,pixelCta:false,ctaFontScale:1.32,ctaStartSec:cta,endPadSec:0.45,
captionShifts:scenes.filter(s=>!["logo","cta"].includes(s.id)).map(({id})=>({startSec:S(id).startSec,endSec:endOf(id),offsetPx:({join:330,kit:560})[id]??430})),
captionHideWindows:[{startSec:J.startSec,endSec:endOf("logo")}],
screenFlashes:[{triggerSec:0,color:"white",durationFrames:6,peakOpacity:0.5},...bad(lie1,32),...bad(at(/^NOTHING/),36),...good(t1),...good(t2+0.06),{triggerSec:lie2,color:"white",durationFrames:6,peakOpacity:0.45},...bad(lie2+0.02,50),{triggerSec:at(/^11/),color:"green",durationFrames:36,peakOpacity:0.8,edge:true}],
verdicts:[{triggerSec:t1,good:true,durationSec:0.72},{triggerSec:+(t2+0.2).toFixed(2),good:true,durationSec:0.62},{triggerSec:lie2,good:false,durationSec:0.62}],
factBoard:{startSec:0.12,endSec:S("logo").startSec,topPx:250,facts:[{showSec:at(/^ONE:/),revealSec:t1,good:true},{showSec:at(/^TWO:/),revealSec:+(t2+0.2).toFixed(2),good:true},{showSec:at(/^THREE:/),revealSec:lie2,good:false}]},
commandLabels:[{...T,text:"IP: CPVPNETWORK.NET",topPx:1500},{...T,text:"PORT: 19132",topPx:1575}],scenes};
fs.writeFileSync("src/config/video-24.engine.json",JSON.stringify(c,null,2)+"\n");
console.log("dur",dur.toFixed(2),"end",END.toFixed(2),"IP visible",(END-lab).toFixed(1)); console.log(scenes.map(s=>`${s.id} ${s.startSec} +${s.durationSec} src${s.startFromSec} ${s.enterStyle}`).join("\n"));
