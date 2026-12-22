// How Video 18 was built (How Many Explosions Can One Free Kit Survive). Result: src/config/example.engine.json.
// Example only: its voice, song and footage are not in the repo.
import fs from "node:fs"; import {execFileSync as X} from "node:child_process";
const probe=f=>+X("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",f]).toString();
const dur=probe("public/audio/video-18.mp3");
const raw=JSON.parse(fs.readFileSync("public/audio/v18/final.tr.json")); const rw=(raw.words||raw.segments.flatMap(s=>s.words||[])).map(w=>({w:(w.word||w.text).trim(),a:w.start,b:w.end}));
// Whisper writes numbers and "slash kit" differently, the spoken script is fixed here
const text="How many explosions can one free kit survive? /kit on CPVP Network. 22 totems. Armor OFF! One. Two. Three. This is fine. Ten! Fifteen! This is NOT fine! Last totem... and I'm dead. 23 explosions! But wait, the server just gave me MORE totems? So join, type /kit and beat my number. IP is right here.".split(" ");
const M=[];for(let i=0;i<rw.length;i++){const r=rw[i],n=rw[i+1];if(/^slash$/i.test(r.w)&&n){M.push({a:r.a,b:n.b});i++}else M.push({a:r.a,b:r.b})}
if(M.length!==text.length)throw Error(`words ${M.length} vs script ${text.length}`);
const words=text.map((w,i)=>({word:w,startSec:+M[i].a.toFixed(3),endSec:+M[i].b.toFixed(3)}));
fs.writeFileSync("public/audio/video-18.timings.json",JSON.stringify({text:text.join(" "),engine:"gemini-4-live",voice:"Achird",audioFile:"public/audio/video-18.mp3",durationSec:dur,words},null,2));
const at=(re,k=0)=>{const h=words.filter(w=>re.test(w.word));if(!h[k])throw Error("word "+re);return h[k].startSec};
const x=(n,delaySec=0,volume=0.4,durationSec)=>{if(!fs.existsSync(`public/sfx/${n}.wav`))throw Error(n);return {src:`sfx/${n}.wav`,delaySec:+Math.max(0,delaySec).toFixed(3),volume,durationSec}};
const fb=n=>`footage/v18-fb-${n}.mp4`, live=n=>`footage/v18-live-${n}.mp4`; const V=(...v)=>({framing:"gui-push",guiViews:v.map(([atSec,x,y,scale])=>({atSec,x,y,scale}))});
// second of the real explosion inside each clip
const BOOM={hook:0.77,b1:0.63,b2:0.8,b3:0.75,a10:0.9,a15:0.7,a16:0.8,a19:0.93,a22:0.85};
const booms=[]; // clip starts so that the explosion lands on the word
const boom=(id,start,word,clip,extra={},vol=0.36,len=0.9)=>{const d=word-start;booms.push([clip,word]);return [id,start,fb(clip),+Math.max(0,BOOM[clip]-d).toFixed(3),{...extra,impactShake:true,extraSfx:[x("mc-explode",d,vol,len),x("mc-totem",d+0.05,vol*0.6,len-0.1),...(extra.extraSfx||[])]}]};
const one=at(/^One/),two=at(/^Two/),three=at(/^Three/),ten=at(/^Ten/),fif=at(/^Fifteen/),nf=at(/^This$/,1),last=at(/^Last/);
const L=[
boom("hook",0,at(/^explosions/),"hook",{enterStyle:"hook-slam"},0.32,0.55),
["stand",at(/^free/),fb("stand"),0.1,{enterStyle:"zoom-punch",extraSfx:[x("mc-orb",0.75,0.2)]}],
["kit",at(/^\/kit/),live("kit"),0.2,{...V([0,1165,575,1.95],[0.8,1175,575,2.05]),enterStyle:"zoom-punch",extraSfx:[x("mc-click",0.75,0.44)]}],
["join",at(/^CPVP/),fb("spawnA"),0.1,{overlay:"center-logo",enterStyle:"zoom-punch",extraSfx:[x("mc-levelup",0.3,0.3)]}],
["totems",at(/^22/),live("totems"),0.2,{...V([0,960,575,1.95],[0.9,960,590,2.08]),extraSfx:[x("mc-orb",0.1,0.4),x("mc-orb",0.4,0.4)]}],
["armor",at(/^Armor/),fb("armor"),0.32,{extraSfx:[x("mc-equip-netherite",0.02,0.4),x("mc-equip-netherite",0.5,0.36)]}],
boom("one",one-0.12,one+0.04,"b1"),
boom("two",two-0.1,two+0.05,"b2"),
boom("three",three-0.16,three+0.02,"b3"),
["fine",at(/^This$/),fb("fine"),0.45,{extraSfx:[x("pop",0.3,0.34)]}],
boom("ten",ten-0.06,ten+0.02,"a10",{enterStyle:"zoom-punch"},0.42),
boom("fifteen",fif-0.05,fif+0.05,"a15",{},0.4),
boom("notfine",nf,nf+0.3,"a19",{enterStyle:"zoom-punch"},0.38),
boom("last",last,last+0.32,"a22",{},0.38),
["dead",at(/^and$/),live("dead"),0.4,{...V([0,960,540,1.8],[0.9,960,530,1.95]),impactShake:true,extraSfx:[x("mc-explode",0.4,0.42,0.9),x("error-buzz",0.5,0.3)]}],
["wide",at(/^23/),fb("wide"),0.8,{extraSfx:[x("whoosh",0,0.42),x("impact",0.05,0.4)]}],
["wait",at(/^But/),fb("spawnC"),0.05,{enterStyle:"zoom-punch",extraSfx:[x("snap",0,0.38)]}],
["more",at(/^gave/),live("more"),0.2,{...V([0,960,575,1.95],[1.2,960,590,2.08]),extraSfx:[x("mc-equip-netherite",0,0.38),x("mc-orb",0.35,0.42)]}],
["so",at(/^So$/),fb("spawnB"),0.1,{extraSfx:[x("whoosh",0,0.34)]}],
boom("beat",at(/^beat/),at(/^beat/)+0.22,"a16",{},0.34),
["cta",at(/^IP/),fb("spawnC"),1.5,{enterStyle:"zoom-punch",overlay:"drive-blur-cta",blurPx:8,ctaPrimary:"IP: CPVPNETWORK.NET",ctaSecondary:"PORT: 19132",ctaShowPrimaryAfterSec:0.02,extraSfx:[x("whoosh",0,0.32),x("mc-levelup",0.45,0.3)]}]];
const END=dur+0.4; const scenes=L.map(([id,s,footage,sf,e],i)=>{const a=i?+(s-0.03).toFixed(3):0,b=i<L.length-1?+(L[i+1][1]-0.03).toFixed(3):END;const f="public/"+footage;if(fs.existsSync(f)){const len=probe(f);if(sf+b-a+0.08>len)console.log("KURZ",id,"braucht",(sf+b-a).toFixed(2),"hat",len)}else console.log("FEHLT",f);return {id,startSec:a,durationSec:+(b-a).toFixed(3),footage,startFromSec:sf,framing:"cover",dim:0,zoomFrom:1,zoomAmount:0.04,enterStyle:"cut",exitStyle:"cut",...e}});
const S=id=>scenes.find(s=>s.id===id), endOf=id=>+(S(id).startSec+S(id).durationSec).toFixed(3), J=S("join"); J.logoStartSec=0.04; J.logoEndSec=+(J.durationSec-0.03).toFixed(2); J.logoWidth=760;
const cta=S("cta").startSec, lab=S("so").startSec+0.05, T={durationSec:+(cta-lab).toFixed(2),triggerSec:lab,fontSize:66,color:"#FFFFFF",plain:true};
// live counter: one label per number, each stays until the next one
const C=[[one+0.04,"1","#FFFFFF"],[two+0.05,"2","#FFFFFF"],[three+0.02,"3","#FFFFFF"],[ten+0.02,"10","#FACC15"],[fif+0.05,"15","#FB923C"],[nf+0.3,"19","#FF6B3D"],[last+0.32,"22","#FF425E"],[S("wide").startSec,"23","#FF425E"]];
const counter=C.map(([t,n,color],i)=>({triggerSec:+t.toFixed(3),durationSec:+((n==="22"?S("dead").startSec+0.36:i<C.length-1?C[i+1][0]:endOf("wide"))-t).toFixed(3),text:n,topPx:n==="23"?330:250,fontSize:n==="23"?380:240,color,plain:true}));
const hide=[[J.startSec,at(/^22/)+0.02],[one,two],[two,three],[three,at(/^This$/)+0.02],[ten,fif],[fif,nf],[at(/^23/),at(/^explosions/,1)]].map(([a,b])=>({startSec:+(a-0.02).toFixed(3),endSec:+(b-0.02).toFixed(3)}));
const c={id:"Video18Ad",title:"How Many Explosions Can One Free Kit Survive? CPVP Network",audioPath:"audio/video-18.mp3",timingsPath:"audio/video-18.timings.json",voiceVolume:0.95,bgm:{path:"audio/bgm-v18-uranium.mp3",startFromSec:0,volume:0.11,fadeOutFrames:18},fps:60,overlapFrames:4,semanticCaptions:false,captionWordColors:{not:"#FF425E",more:"#4ADE80"},pixelCaptions:false,pixelCta:false,ctaFontScale:1.32,ctaStartSec:cta,endPadSec:0.4,
captionShifts:[["kit",560],["totems",560],["dead",430],["more",560],["stand",430],["armor",430],["fine",430],["wait",430]].map(([id,offsetPx])=>({startSec:S(id).startSec,endSec:endOf(id),offsetPx})),
captionHideWindows:hide,
screenFlashes:[{triggerSec:0,color:"white",durationFrames:6,peakOpacity:0.5},{triggerSec:ten,color:"white",durationFrames:6,peakOpacity:0.45}],
commandLabels:[...counter,{...T,text:"IP: CPVPNETWORK.NET",topPx:1500},{...T,text:"PORT: 19132",topPx:1575}],scenes};
fs.writeFileSync("src/config/video-18.engine.json",JSON.stringify(c,null,2)+"\n");
console.log("dur",dur.toFixed(2),"ende",END.toFixed(2),"IP sichtbar",(END-lab).toFixed(1)); console.log(scenes.map(s=>`${s.id} ${s.startSec} +${s.durationSec} src${s.startFromSec}`).join("\n"));
