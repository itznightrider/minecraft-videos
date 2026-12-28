// Shared builder for ads in the standard style. From local/video-XX/build.mjs: import {ad} from "../../scripts/ad-lib.mjs"; every shot and sound is tied to a spoken word.
import fs from "node:fs"; import {execFileSync as X} from "node:child_process";
export const probe=f=>+X("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",f]).toString();
export const x=(n,delaySec=0,volume=.3)=>{if(!fs.existsSync(`public/sfx/even/${n}.wav`))throw Error(n);return {src:`sfx/even/${n}.wav`,delaySec:+Math.max(0,delaySec).toFixed(3),volume}};
export const sw=(v=.3)=>[x("mc-button",0,.38),x("whoosh",.02,v)];
export const V=(...v)=>({framing:"gui-push",guiViews:v.map(([atSec,x,y,scale])=>({atSec,x,y,scale}))});
export const pop=(icon,w,scene,size=380,topPx=250)=>({pixelPop:{iconSrc:icon.includes("/")?icon:`icons/mc/${icon}.png`,triggerSec:+Math.max(0,w-scene).toFixed(3),durationSec:.75,size,topPx}});
export function voice(n,timed,say){ // timed: "word start word start ..."
 const t=timed.trim().split(/\s+/),w=[]; for(let i=0;i<t.length;i+=2)w.push([t[i],+t[i+1]]);
 for(let i=1;i<w.length;i++)if(!(w[i][1]>w[i-1][1]))throw Error("time order at "+w[i]);
 const words=w.map(([word,s],i)=>({word,startSec:s,endSec:+Math.min(w[i+1]?.[1]??s+.35,s+.6).toFixed(3)}));
 const a=`public/audio/video-${n}.mp3`; fs.writeFileSync(`public/audio/video-${n}.timings.json`,JSON.stringify({text:w.map(q=>q[0]).join(" "),engine:"gemini-3.8-flash-tts",voice:"Fenrir",audioFile:a,durationSec:probe(a),words},null,2));
 const at=(q,k=0)=>{const h=words.filter(y=>y.word.replace(/[.,?]/g,"")===q)[k];if(!h)throw Error("word "+q);return h.startSec}; return {at,dur:probe(a)};
}
export function ad({n,title,END,L,over,OV=.2}){ // L: [id,start,clip,from,extra]
 const {dur}={dur:probe(`public/audio/video-${n}.mp3`)};
 const scenes=L.map(([id,s,f,sf,e],i)=>{const a=+s.toFixed(3),b=i<L.length-1?+L[i+1][1].toFixed(3):END;if(!(b>a))throw Error("scene order "+id);const footage=`footage/v${n}-${f}.mp4`,need=(b-a+(i<L.length-1?OV:0)+.03)*(e.playbackRate||1),len=probe("public/"+footage);
  if(sf+need>len){console.log(id,need>len?"TOO SHORT":"moved",(len-need).toFixed(2));sf=Math.max(0,len-need)}
  return {id,startSec:a,durationSec:+(b-a).toFixed(3),footage,startFromSec:+sf.toFixed(3),framing:"cover",dim:0,zoomFrom:1,zoomAmount:.04,enterStyle:"cut",exitStyle:/^push|^spin/.test(L[i+1]?.[4].enterStyle||"")?L[i+1][4].enterStyle:"cut",...e}});
 const S=id=>scenes.find(s=>s.id===id),end=id=>+(S(id).startSec+S(id).durationSec).toFixed(3),sh=(id,offsetPx)=>({startSec:S(id).startSec,endSec:end(id),offsetPx});
 const ipLab=from=>{const l={triggerSec:from,durationSec:+(S("cta").startSec-from).toFixed(2),color:"#FFFFFF",plain:true};return [{...l,text:"IP: CPVPNETWORK.NET",topPx:1560,fontSize:66},{...l,text:"PORT: 19132",topPx:1640,fontSize:66}]};
 const c={id:`Video${n}Ad`,title,audioPath:`audio/video-${n}.mp3`,timingsPath:`audio/video-${n}.timings.json`,voiceVolume:1,fps:60,overlapFrames:12,semanticCaptions:false,pixelCaptions:false,pixelCta:false,ctaFontScale:1.32,ctaStartSec:S("cta").startSec,endPadSec:+(END-dur).toFixed(2),...over({S,end,sh,ipLab}),scenes};
 fs.writeFileSync(`src/config/video-${n}.engine.json`,JSON.stringify(c,null,2)+"\n");
 console.log(scenes.map(s=>`${s.id} ${s.startSec} +${s.durationSec} src${s.startFromSec}`).join("\n"));
}
export const CTA={enterStyle:"zoom-punch",overlay:"drive-blur-cta",blurPx:7,dim:.12,filter:"brightness(1.35)",ctaPrimary:"IP: CPVPNETWORK.NET",ctaSecondary:"PORT: 19132",ctaShowPrimaryAfterSec:.02,extraSfx:[x("mc-challenge",0,.2)]};
