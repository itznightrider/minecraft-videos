// Build script of Video 54, the standard style. Copy to local/video-XX/build.mjs, change the import to "../../scripts/ad-lib.mjs", then text, names and shots. Run from the repo root.
// Footage, voice, song, public/icons/chat/ (chat lines cut out of a recording) and the server and item icons are not in the repo.
import {voice,ad,x,sw,V,pop,CTA} from "../scripts/ad-lib.mjs";
const {at}=voice(54,`What 0 happens .18 if .48 you .64 blow .72 up .9 a 1.02 WHOLE 1.14 PvP 1.36 arena? 1.88 On 2.52 Donut 2.6 SMP, 2.94 the 3.44 holes 3.5 just 3.68 stay 3.92 there, 4.22 so 4.58 you 4.68 fight 4.82 between 4.98 old 5.22 CRATERS. 5.46 But 6.32 on 6.42 CPVP 6.52 Network, 7.28 I 7.82 took 7.94 my 8.04 free 8.18 kit, 8.38 and 8.6 blew 8.78 up 8.96 EVERYTHING. 9.16 Then 10 the 10.14 chat 10.32 counts 10.48 down, 10.74 five 11.2 seconds, 11.4 and 12.02 BOOM, 12.12 the 12.64 arena 12.7 is 12.98 brand 13.24 NEW. 13.48 So 14.04 the 14.18 craters 14.3 never 14.58 stay, 14.76 and 15.2 you 15.3 get 15.4 your 15.5 FLAT 15.58 ground 15.8 back. 16.02 Join 16.58 now 16.76 with 16.98 this 17.14 IP. 17.26`);
const banner=(n,w,s,d,topPx=-60)=>({pixelPop:{iconSrc:`icons/chat/${n}.png`,triggerSec:+Math.max(0,w-s).toFixed(3),durationSec:d,size:780,topPx}});
const c1=at("Then")-.05,c2=at("five")-.05,r=at("BOOM")-.35,k=at("I")-.05,e2=at("blew")-.35;
const L=[
["hook",0,"run",.1,{enterStyle:"hook-slam",extraSfx:[x("impact",0,.3)]}],
["bang",.48,"anchor",.27,{enterStyle:"zoom-punch",impactShake:true,extraSfx:[x("mc-explode3",.23,.22)]}],
["arena",at("WHOLE")-.08,"reset",.1,{enterStyle:"zoom-punch",extraSfx:[x("bassdrop",.05,.3)]}],
["donut",2.47,"d-over",.1,{enterStyle:"push-up",pixelPop:{iconSrc:"icons/donut51.png",triggerSec:.25,durationSec:.75,size:420,topPx:620},extraSfx:[...sw(),x("mc-pop",.27,.4)]}],
["hole",at("holes")-.06,"d-hole",.1,{enterStyle:"push-left",...pop("obsidian",at("stay"),at("holes")-.06,340,260),extraSfx:[...sw(),x("mc-obsidian",at("stay")-at("holes")+.06,.36)]}],
["bad",at("so")-.05,"d-stand",.1,{enterStyle:"zoom-punch",saturation:{from:1,to:.1,durationSec:1.2},extraSfx:[x("mc-click",0,.36),x("error-buzz",at("CRATERS")-at("so")+.05,.34)]}],
["spawn",at("But")-.05,"spawn",.1,{enterStyle:"spin",overlay:"center-logo",extraSfx:[x("mc-plate",0,.34),x("whoosh",0,.36),x("bassdrop",.28,.36)]}],
["kit",k,"hook",.5,{enterStyle:"push-left",extraSfx:[...sw(),x("mc-equip-diamond",at("free")-k,.38)]}],
["blast",e2,"boom2",.55,{enterStyle:"push-up",impactShake:true,extraSfx:[...sw(),x("mc-explode2",.38,.2)]}],
["lapse",at("EVERYTHING")-.05,"lapse",0,{enterStyle:"zoom-punch",playbackRate:3,extraSfx:[x("mc-explode4",0,.18)]}],
["chat",c1,"crater",.9,{enterStyle:"push-up",...banner("w-ten",at("chat"),c1,.62),extraSfx:[...sw(),x("mc-pop",at("chat")-c1,.36)]}],
["five",c2,"crater",.9+c2-c1,{...banner("w-five",at("five"),c2,.66),extraSfx:[x("mc-pop",.05,.36),x("mc-heartbeat",.1,.3)]}],
["reset",r,"reset",1.76-.35,{enterStyle:"zoom-punch",...banner("w-new",at("arena",1),r,1.25),extraSfx:[x("impact",.35,.36),x("bassdrop",.35,.4),x("mc-levelup",at("NEW")-r,.34)]}],
["flat",at("So")-.05,"flat",0,{enterStyle:"push-left",extraSfx:sw()}],
["fight",at("and",2)-.05,"boom1",.35,{enterStyle:"push-up",impactShake:true,extraSfx:[...sw(),x("mc-explode2",.58,.2)]}],
["join",16.53,"spawn2",.1,{enterStyle:"spin",overlay:"top-logo",logoWidth:560,extraSfx:[x("mc-plate",0,.34),x("whoosh",0,.34),x("impact",.05,.26)]}],
["cta",17.95,"end",.1,CTA]];
ad({n:54,title:"What Happens If You Blow Up a WHOLE PvP Arena?",END:19.9,L,over:({S,end,sh,ipLab})=>{
 Object.assign(S("spawn"),{logoStartSec:.28,logoEndSec:+(S("spawn").durationSec-.03).toFixed(2),logoWidth:820});
 const lab=(text,a,b,color,topPx=330,fontSize=170)=>({triggerSec:a,durationSec:+(b-a).toFixed(2),text,topPx,fontSize,color,plain:true});
 return {bgm:{path:"audio/bgm-v54.mp3",startFromSec:0,volume:.12,fadeOutFrames:30},
 captionWordColors:{new:"#4ADE80",flat:"#4ADE80"},
 captionShifts:[sh("join",330),...["hook","bang","arena","donut","hole","bad","kit","blast","lapse","chat","five","reset","flat","fight"].map(i=>sh(i,230))],
 captionHideWindows:[{startSec:at("Donut")-.02,endSec:end("donut")},{startSec:at("CPVP")-.02,endSec:end("spawn")}],
 screenFlashes:[{triggerSec:.72,color:"white",durationFrames:8,peakOpacity:.4},{triggerSec:at("CRATERS"),color:"red",durationFrames:12,peakOpacity:.5},{triggerSec:at("CPVP"),color:"purple",durationFrames:12,peakOpacity:.5},{triggerSec:at("free"),color:"green",durationFrames:10,peakOpacity:.35},{triggerSec:at("BOOM"),color:"white",durationFrames:12,peakOpacity:.7},{triggerSec:at("NEW"),color:"green",durationFrames:12,peakOpacity:.45},{triggerSec:16.58,color:"purple",durationFrames:10,peakOpacity:.35}],
 verdicts:[{triggerSec:at("CRATERS"),good:false,durationSec:.6,topPx:330},{triggerSec:at("NEW"),good:true,durationSec:.48,topPx:520}],
 commandLabels:[lab("?",at("arena"),end("arena"),"#FFD83D",260,320),lab("/kit",at("free"),end("kit"),"#FFFFFF",300,160),...ipLab(S("flat").startSec)]}}});
