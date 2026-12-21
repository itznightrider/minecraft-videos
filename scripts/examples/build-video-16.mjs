// EXAMPLE: how Video 16 was built. Copy and adapt it, do not run it as is:
// its voice take and footage are not in the repo. It cuts long pauses out of the voice, moves the
// word times to match, ties every shot to a spoken word and writes the ShortsEngine config.
import fs from "node:fs"; import {execFileSync as X, spawnSync} from "node:child_process";
const D="public/audio/v16/", TEMPO=1.07;
const sil=[...spawnSync("ffmpeg",["-hide_banner","-i",D+"take-b.mp3","-af","silencedetect=n=-34dB:d=0.2","-f","null","-"],{encoding:"utf8"}).stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map(m=>[+m[1],+m[2]]);
const end=24.55; const cuts=sil.filter(([a,b])=>b<24.3).map(([a,b])=>{const keep=(a>2.7&&a<2.8)?0.2:0.14;return [a+keep/2,b-keep/2]}).filter(([a,b])=>b>a);
const keepS=[];let p=0;for(const [a,b] of cuts){keepS.push([p,a]);p=b}keepS.push([p,end]);
const f=keepS.map(([a,b],i)=>`[0]atrim=${a}:${b},asetpts=N/SR/TB,afade=t=in:d=0.006,afade=t=out:st=${(b-a-0.006).toFixed(4)}:d=0.006[s${i}]`).join(";")+";"+keepS.map((_,i)=>`[s${i}]`).join("")+`concat=n=${keepS.length}:v=0:a=1,atempo=${TEMPO}`;
X("ffmpeg",["-v","error","-y","-i",D+"take-b.wav","-filter_complex",f,"-b:a","256k","public/audio/video-16.mp3"]);
const m=t=>{let o=0;for(const [a,b] of keepS){if(t<=b)return (o+Math.max(0,t-a))/TEMPO;o+=b-a}return o/TEMPO};
const dur=+X("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0","public/audio/video-16.mp3"]).toString();
const raw=JSON.parse(fs.readFileSync(D+"b.tr.json")).words.map(w=>({w:(w.word||w.text).trim(),a:w.start,b:w.end}));
const W=[];for(let i=0;i<raw.length;i++){let {w,a,b}=raw[i];const n=raw[i+1];
 if(w==="slash"&&n){W.push({w:"/kit",a,b:n.b});i++;continue} if(w==="kid")w="kit"; if(w==="typed")w="type"; if(w==="GPVP")w="CPVP"; if(w==="network")w="Network"; if(w==="or"&&n?.w==="right")w="are"; if(w==="five")w="V"; if(w==="sharpness")w="Sharpness"; if(w==="boom.")w="BOOM!"; if(/^IP/.test(w))w="IP"; W.push({w,a,b})}
const words=W.map((x,i)=>({word:x.w,startSec:+m(x.a).toFixed(3),endSec:+m(x.b).toFixed(3)}));
fs.writeFileSync("public/audio/video-16.timings.json",JSON.stringify({text:words.map(w=>w.word).join(" "),engine:"gemini-3.8-flash-tts",voice:"Fenrir",audioFile:"public/audio/video-16.mp3",durationSec:dur,words},null,2));
const at=(re,k=0)=>{const h=words.filter(w=>re.test(w.word));if(!h[k])throw Error("word "+re);return h[k].startSec};
const sfx=n=>{if(!fs.existsSync(`public/sfx/${n}.wav`))throw Error(n);return `sfx/${n}.wav`}; const x=(n,delaySec=0,volume=0.4,durationSec)=>({src:sfx(n),delaySec,volume,durationSec});
const fb=n=>`footage/v16-fb-${n}.mp4`, live=n=>`footage/v16-live-${n}.mp4`; const V=(...v)=>({framing:"gui-push",guiViews:v.map(([atSec,x,y,scale])=>({atSec,x,y,scale}))});
const L=[ // [id, start, footage, startFrom, extra]
["hook",0,fb("hook2"),0.32,{enterStyle:"hook-slam",sfx:sfx("mc-explode"),sfxVolume:0.5,impactShake:true}],
["hook-b",at(/^to$/),fb("hook"),0,{extraSfx:[x("mc-explode",0.62,0.44)],impactShake:false}],
["dont-care",at(/^And$/i),fb("bare"),2.45,{extraSfx:[x("pop",0,0.4)]}],
["most-servers",at(/^You$/),fb("chop"),1.35,{saturation:{from:0.35,to:0.3,brightness:1.15},extraSfx:[x("snap",0.15,0.38)]}],
["hours",at(/^that's$/),fb("chop"),2.55,{saturation:{from:0.3,to:0.25,brightness:1.15},zoomFrom:1.22,flipX:true,extraSfx:[x("snap",0.1,0.38),x("snap",0.6,0.36)]}],
["gone",at(/^Gone/),live("death-cut"),1.55,{...V([0,960,515,2.05],[0.8,960,515,2.25]),enterStyle:"zoom-punch",extraSfx:[x("user-vineboom",0,0.36,0.42)]}],
["watch",at(/^But$/),fb("armor"),1.2,{extraSfx:[]}],
["kit-menu",at(/^I$/,2),live("kit-cut"),1.28,{...V([0,960,560,1.95],[0.3,990,560,1.98],[0.8,1170,570,2.05],[1.3,1175,570,2.12]),enterStyle:"zoom-punch",extraSfx:[x("mc-click",0,0.44),x("mc-click",0.92,0.36)]}],
["boom",at(/^BOOM/),fb("armor"),2.5,{enterStyle:"cut",impactShake:true,extraSfx:[x("mc-equip-netherite",0.36,0.36),x("mc-levelup",0.4,0.34)]}],
["diamond",at(/^Full$/),fb("hold"),1.45,{extraSfx:[x("mc-equip-netherite",0,0.42)]}],
["sharp",at(/^Sharpness/),live("kit-cut"),18.5,{...V([0,985,830,2.0],[0.9,985,850,2.2]),extraSfx:[x("mc-click",0,0.42)]}],
["totems",at(/^totems/),fb("rain"),2.55,{extraSfx:[x("mc-totem",0,0.38,1)]}],
["crystals",at(/^crystals/),fb("hold"),4.0,{zoomFrom:1.12,objectPosition:"center 60%",extraSfx:[x("mc-glass",0,0.38)]}],
["free",at(/^all$/),live("kit-cut"),5.2,{...V([0,960,560,1.9],[1,960,600,2.1]),enterStyle:"zoom-punch",extraSfx:[x("mc-orb",0.18,0.44)]}],
["best-part",at(/^And$/i,2),fb("rain"),3.35,{extraSfx:[x("mc-orb",0.75,0.34)]}],
["again",at(/^You$/,1),fb("hook2"),0.35,{impactShake:true,extraSfx:[x("mc-explode",0.12,0.4)]}],
["fifteen",at(/^every$/),live("kit-cut"),1.34,{...V([0,1165,590,2.0],[0.5,1178,610,2.14]),extraSfx:[x("mc-click",0,0.4),x("mc-orb",0.5,0.4)]}],
["join",at(/^So$/),fb("spawn"),0.1,{overlay:"center-logo",enterStyle:"zoom-punch",extraSfx:[x("whoosh",0,0.38),x("impact",0.25,0.36)]}],
["first-one",at(/^Type$/i,0),fb("armor"),1.55,{extraSfx:[x("mc-click",0,0.4),x("mc-equip-netherite",0.95,0.46)]}],
["cta",at(/^IP$/)-0.06,fb("hold"),1.9,{enterStyle:"zoom-punch",overlay:"drive-blur-cta",blurPx:10,ctaPrimary:"IP: CPVPNETWORK.NET",ctaSecondary:"PORT: 19132",ctaShowPrimaryAfterSec:0.02,extraSfx:[x("whoosh",0,0.34),x("mc-levelup",1.0,0.34)]}]];
// "Type /kit" near the end is the 2nd match of type
const ti=words.findIndex((w,i)=>/^type$/i.test(w.word)&&i>40); L.find(l=>l[0]==="first-one")[1]=words[ti].startSec;
const END=dur+0.4; const scenes=L.map(([id,s,footage,sf,e],i)=>{const a=i?+(s-0.03).toFixed(3):0,b=i<L.length-1?+(L[i+1][1]-0.03).toFixed(3):END;return {id,startSec:a,durationSec:+(b-a).toFixed(3),footage,startFromSec:sf,framing:"cover",dim:0,zoomFrom:1,zoomAmount:0.04,enterStyle:"cut",exitStyle:"cut",...e}});
const J=scenes.find(s=>s.id==="join"),lg=at(/^CPVP$/); J.logoStartSec=+(lg-J.startSec).toFixed(2); J.logoEndSec=+(J.logoStartSec+1.05).toFixed(2); J.logoWidth=760; J.extraSfx[1].delaySec=J.logoStartSec;
const cta=scenes.at(-1).startSec, boom=scenes.find(s=>s.id==="boom").startSec;
const c={id:"Video16Ad",title:"I Lost My Kit And I Don't Even Care — CPVP Network",audioPath:"audio/video-16.mp3",timingsPath:"audio/video-16.timings.json",voiceVolume:0.95,bgm:{path:"audio/bgm-funk-breakbeat.mp3",startFromSec:8,volume:0.13,fadeOutFrames:18,impactSilence:{startSec:+(boom-0.4).toFixed(2),endSec:+boom.toFixed(2),duckVolume:0.01,rampFrames:5}},fps:60,overlapFrames:4,semanticCaptions:false,captionWordColors:{gone:"#FF425E",free:"#4ADE80"},pixelCaptions:false,pixelCta:false,ctaFontScale:1.32,ctaStartSec:cta,endPadSec:0.4,captionShifts:[["gone",-190],["kit-menu",-660],["fifteen",560]].map(([id,offsetPx])=>{const s=scenes.find(s=>s.id===id);return {startSec:s.startSec,endSec:+(s.startSec+s.durationSec).toFixed(3),offsetPx}}),captionHideWindows:[{startSec:+(lg-0.02).toFixed(2),endSec:+(lg+1).toFixed(2)}],
screenFlashes:[{triggerSec:0,color:"white",durationFrames:7,peakOpacity:0.6},{triggerSec:boom,color:"white",durationFrames:9,peakOpacity:0.7}],
commandLabels:[{triggerSec:J.startSec+0.1,durationSec:+(cta-J.startSec-0.1).toFixed(2),text:"IP: CPVPNETWORK.NET",topPx:1500,fontSize:66,color:"#FFFFFF",plain:true},{triggerSec:J.startSec+0.1,durationSec:+(cta-J.startSec-0.1).toFixed(2),text:"PORT: 19132",topPx:1575,fontSize:66,color:"#FFFFFF",plain:true}],scenes};
fs.writeFileSync("src/config/video-16.engine.json",JSON.stringify(c,null,2)+"\n");
console.log("dur",dur.toFixed(2),"removed",cuts.reduce((s,[a,b])=>s+b-a,0).toFixed(2)); console.log(scenes.map(s=>`${s.id} ${s.startSec} +${s.durationSec} src${s.startFromSec}`).join("\n"));
