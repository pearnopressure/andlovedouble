
const releaseArt={cover:"./assets-b/fb45a49e87ba38d2.webp",thanks:"./assets-b/aaca5936f2a68e0b.webp"};

const names={H:"章昊",R:"Ricky",S:"昇彦",G:"奎彬",Y:"维辰"};
const ids={H:"푸젠名物!장하오",R:"Ricky",S:"유승언",G:"GGYU",Y:"한유진🍑"};
const colors={H:"#DC6E28",S:"#0AD2FF",R:"#EE71A0",G:"#FFB700",Y:"#6CC214"};
const $=x=>document.getElementById(x);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const screens=[...prologue,{kind:"routes",title:"主角选择",time:""},...chapter,{kind:"end1",title:"第一章结束",time:"2027年春"},...chapter2,{kind:"end2",title:"第二章结束",time:"2027年5月"},...chapter3,{kind:"end3",title:"第三章结束",time:"2027年5月20日"},...chapter4,{kind:"end4",title:"第四章结束",time:"2027年夏末"},...chapter5,{kind:"end5",title:"第五章结束",time:"2027年秋"},...chapter6,{kind:"end6",title:"第六章结束",time:"2027年秋"},...chapter7,{kind:"end7",title:"第七章结束",time:"2027年秋"},...chapter8,{kind:"end",title:"第八章结束",time:"2027年冬"},...hiddenBusan,{kind:"endB",title:"隐藏章节结束",time:"2027年冬"},...chapterH1,{kind:"endH1",title:"第一章结束",time:"2026年"},...chapterH2,{kind:"endH2",title:"第二章结束",time:"2027年5月 · 520前"},...chapterH3,{kind:"endH3",title:"第三章结束",time:"2027年5月20日"},...chapterH4,{kind:"endH4",title:"第四章结束",time:"2027年初夏"},...chapterH5,{kind:"endH5",title:"第五章结束",time:"2027年盛夏"},...chapterH6,{kind:"endH6",title:"第六章结束",time:"冬末至次年初"},...hiddenHao,{kind:"endHX",title:"隐藏章节结束",time:"2028年春及以后"}];
const startR=6, end1=startR+chapter.length, start2=end1+1, end2=start2+chapter2.length, start3=end2+1, end3=start3+chapter3.length, start4=end3+1, end4=start4+chapter4.length, start5=end4+1, end5=start5+chapter5.length, start6=end5+1, end6=start6+chapter6.length, start7=end6+1, end7=start7+chapter7.length, start8=end7+1, endR=start8+chapter8.length, startB=endR+1, endB=startB+hiddenBusan.length, startH=endB+1, endH=startH+chapterH1.length, startH2=endH+1, endH2=startH2+chapterH2.length, startH3=endH2+1, endH3=startH3+chapterH3.length, startH4=endH3+1, endH4=startH4+chapterH4.length, startH5=endH4+1, endH5=startH5+chapterH5.length, startH6=endH5+1, endH6=startH6+chapterH6.length, startHX=endH6+1, endHX=startHX+hiddenHao.length, hPairNoticeAt=screens.findIndex(sc=>sc.kind==="hPairNotice"), hRestoreAvatarAt=screens.findIndex(sc=>sc.kind==="hRestoreAvatar"), hAvatarAt=screens.findIndex(sc=>sc.kind==="hAvatar"), hiddenThreshold=4, hiddenThresholdH=3, pairAt=screens.findIndex(sc=>sc.kind==="pairavatar"), renameAt=screens.findIndex(sc=>sc.kind==="rename"), redeemAt=screens.findIndex(sc=>sc.kind==="redeem"), key="and-love-double-cn-review02-save";
const editorMode=false;
const storageKey="and-love-double-release-mechanics-v1";
const newProgress=()=>({completed:{R:false,H:false},unlocked:{R:false,H:false},extras:{R:false,H:false},world:1,worlds:{"1":{}},worldHE:{"1":false},entries:{},pendingEntries:{},read:{},album:[],wishUsed:false});
let progress=newProgress(),reviewSession=null,loadedRecord=null,storageIssue=false;
if(!editorMode)try{const raw=JSON.parse(localStorage.getItem(storageKey)||"null");if(raw){if(raw.schema!==1||!raw.progress?.worlds||!raw.progress?.read||!raw.progress?.entries||!raw.progress?.worldHE||!raw.progress?.pendingEntries||!Array.isArray(raw.progress.album)||!raw.progress.completed||!raw.progress.extras||!raw.progress.unlocked||!raw.slot?.state)throw Error("invalid save");loadedRecord=raw;progress=raw.progress}}catch(e){storageIssue=true}
// Progress and active slot are committed together by autoSave after a legal action.
function saveProgress(){}
const sharedDefaults={"R01-S02":1,"R01-S06":1,"R01-S11":0,"R05-S06":0,"R08-S09":0};
const sharedRChoiceId=i=>i===startR+1?"R01-S02":i===startR+5?"R01-S06":i===startR+10?"R01-S11":i===start5+5?"R05-S06":i===start8+8?"R08-S09":null;
const starts=[0,startR,start2,start3,start4,start5,start6,start7,start8,startB,startH,startH2,startH3,startH4,startH5,startH6,startHX];
const ends=[5,end1,end2,end3,end4,end5,end6,end7,endR,endB,endH,endH2,endH3,endH4,endH5,endH6,endHX];
const labels=["序章",...Array.from({length:8},(_,i)=>"Ricky · 第"+String(i+1).padStart(2,"0")+"章"),"Ricky · 隐藏章节",...Array.from({length:6},(_,i)=>"章昊 · 第"+String(i+1).padStart(2,"0")+"章"),"章昊 · 隐藏章节"];
function chapterLabel(i){if(i<0)return "";if(i===5)return "主角选择";let j=starts.findIndex((x,n)=>i>=x&&i<=ends[n]);return labels[j]||""}
function currentShared(st=state){return reviewSession||editorMode?(st.sharedChoices||{}):(progress.worlds[String(st.world)]||(progress.worlds[String(st.world)]={}))}
function lockShared(id,i){const map=currentShared();if(!Number.isInteger(map[id]))map[id]=i;state.sharedChoices={...map};saveProgress();return map[id]}
function refreshShared(){const map=currentShared();state.sharedChoices={...map};const sc=screens[state.s];if(sc?.sharedOptions&&!Number.isInteger(map[sc.sharedEventId]))lockShared(sc.sharedEventId,sharedDefaults[sc.sharedEventId]??0)}
function lockedOption(sc){const id=sharedRChoiceId(state.s);return id?currentShared()[id]:undefined}
function bothHE(){return progress.completed.R&&progress.completed.H}
function threshold(r){return r==="H"?hiddenThresholdH:hiddenThreshold}
function recordCompletion(){if(reviewSession||editorMode)return;const main=state.s===endR?"R":state.s===endH6?"H":null,extra=state.s===endB?"R":state.s===endHX?"H":null;if(main){progress.completed[main]=true;progress.worldHE[String(state.world)]=true;for(const [k,v] of Object.entries(progress.pendingEntries))if(Number(k)===0||(main==="R"?Number(k)>=startR&&Number(k)<startB:Number(k)>=startH&&Number(k)<startHX))progress.entries[k]=copy(v);if(state.affinity>=threshold(main)){progress.unlocked[main]=true;const x=main==="R"?startB:startHX;const st=copy(state);Object.assign(st,{s:x,i:0,choice:-1,povNotice:null,gift:false,watched:false,done:false,hChecks:[],hView:"room",log:[]});progress.entries[x]=st;}}if(extra){progress.extras[extra]=true;const x=extra==="R"?startB:startHX;if(progress.pendingEntries[x])progress.entries[x]=copy(progress.pendingEntries[x]);}}
function captureChapter(){if(reviewSession||editorMode||!starts.includes(state.s)||state.s===5)return;const st=copy(state);st.log=[];progress.pendingEntries[state.s]=st}
function startStory(){if(editorMode){go(0,true);return}if(saved){resume();return}resetRun(false,false)}
function restartStory(){if(editorMode){closeModal();go(0,true);return}if(reviewSession)return;const active=activeSlot();if(active&&isUnfinished(active)){restartPrompt();return}closeModal();resetRun(false,false)}
function newWorldPrompt(){if(!progress.completed.R&&!progress.completed.H)return;openModal("开启新周目",'<p>将重新选择本周目的公共群聊分支。已完成的主线、隐藏章节、收藏及已读记录保留；当前阅读进度会被替换。</p><button class="primary" onclick="newWorld()">确认开启新周目</button> <button class="secondary" onclick="closeModal()">取消</button>')}
function newWorld(){if(!progress.completed.R&&!progress.completed.H||reviewSession)return;closeModal();resetRun(true,false)}
function reviewMenu(){if(!bothHE()&&!editorMode){toast("完成两条主线后开放章节回看");return}let html='<div class="legacy-buttons">'+starts.map((x,i)=>{let r=x===startB?"R":x===startHX?"H":null;return (r&&!progress.unlocked[r]&&!editorMode)||(!editorMode&&!progress.entries[x])?"":'<button class="secondary" onclick="startReview('+x+')">'+esc(labels[i])+'</button>'}).join("")+'</div>';openModal("章节回看",html)}
function startReview(x){if(!editorMode&&(!bothHE()||!progress.entries[x]||(x===startB&&!progress.unlocked.R)||(x===startHX&&!progress.unlocked.H)))return;closeModal();if(!reviewSession)reviewSession={state:copy(state),trail:copy(trail)};let rec=progress.entries[x];state=rec?copy(rec):blank(x);state.sharedChoices={...(progress.worlds[String(state.world)]||state.sharedChoices||{})};state.log=[];trail=[];state.povNotice=noticeFor(-1,x,true);refreshShared();render(false)}
function endReview(){if(!reviewSession)return;state=reviewSession.state;trail=reviewSession.trail;reviewSession=null;render(false)}
function openUnlockedExtra(r){if(reviewSession||!progress.unlocked[r])return;const x=r==="R"?startB:startHX;const en=progress.entries[x];if(!en)return;const active=activeSlot();if(active&&isUnfinished(active)&&active.s>=startR){if(active.s>=x&&active.s<(r==="R"?endB:endHX)){resume();return}toast("请先完成当前阅读，或确认放弃当前进度后再进入隐藏章节");return}closeModal();stopSkip();state=copy(en);state.log=[];trail=[];progress.pendingEntries={};refreshShared();captureChapter();render();}
function mainPov(i){
 const sc=screens[i];if(i<startH||i>=endH6||!sc||sc.kind.startsWith("end"))return null;
 if(sc.perspective?.includes("金奎彬、韩维辰"))return "金奎彬、韩维辰视角";
 if(sc.perspective?.includes("韩维辰"))return "韩维辰视角";
 return "章昊视角";
}
function noticeFor(from,to,fresh){
 const nextPov=mainPov(to);if(!nextPov)return null;
 if(fresh)return nextPov==="章昊视角"?null:nextPov;
 const prior=mainPov(from)||"章昊视角";
 return prior!==nextPov?nextPov:null;
}
const blank=(s=-1)=>({s,i:0,povNotice:null,choice:-1,gift:false,watched:false,done:false,route:s>=startH?"H":s>=startR?"R":"",remark:s>renameAt&&s<startH?"Q빙":"宋江",affinity:0,album:s>=start4&&s<startH?["wish"]:[],wishUsed:s>redeemAt&&s<startH,contact:false,hChecks:[],hView:"room",world:progress.world,sharedChoices:{...(progress.worlds[String(progress.world)]||{})},log:[]});
let state=blank(),trail=[],saved=null,saveError=storageIssue,toastTimer=null,skipTimer=null,thanksOpen=false;
const valid=v=>v&&Number.isInteger(v.s)&&v.s>=-1&&v.s<=endHX&&Number.isInteger(v.i)&&v.i>=0&&Array.isArray(v.album)&&Array.isArray(v.log);
function unpackSaved(raw){return {...raw,trail:(raw.trail||[]).map(t=>{if(!Number.isInteger(t.logLength))return t;const {logLength,...rest}=t;return {...rest,log:raw.state.log.slice(0,logLength)}})}}
if(!editorMode&&loadedRecord){if(valid(loadedRecord.slot.state)){saved=unpackSaved(loadedRecord.slot)}else{storageIssue=true;saveError=true;progress=newProgress();state=blank()}}
function activeSlot(){return state.s>=0?state:saved?.state||null}
function isUnfinished(st){return !!st&&st.s>=0&&![endR,endH6,endB,endHX].includes(st.s)}
function canBack(){if(!trail.length)return false;if(editorMode||reviewSession)return true;const prev=trail.at(-1);return !(state.route&&prev.s<=5)}
function restartPrompt(){if(editorMode||reviewSession)return;openModal("放弃当前进度？",'<p>确认后将从共通序章重新开始，当前未完成的阅读进度、选择和友情值会被替换。此前通关、解锁、收藏和已读记录保留。若本周目尚未完成任何主线，公共选择将重新决定。</p><button class="primary" onclick="confirmAbandon()">确认放弃并从序章开始</button> <button class="secondary" onclick="closeModal()">取消，继续阅读</button>')}
function confirmAbandon(){if(editorMode||reviewSession)return;closeModal();resetRun(false,true)}
function resetRun(freshWorld,abandon){stopSkip();thanksOpen=false;if(freshWorld){progress.world++;progress.worlds[String(progress.world)]={};progress.worldHE[String(progress.world)]=false}else if(abandon&&!progress.worldHE[String(progress.world)]){progress.worlds[String(progress.world)]={};}progress.pendingEntries={};state=blank(0);trail=[];captureChapter();render()}
function copy(x){return JSON.parse(JSON.stringify(x))}
function snapshot(){trail.push(copy(state));if(trail.length>140)trail.shift()}
function remember(){if(state.s<0)return;const s=state.s;const sc=screens[s];if(!sc||!["routes","end"].includes(sc.kind))return; if(s===endR)state.route="R"}
function autoSave(){if(state.s<0||editorMode||reviewSession||thanksOpen)return;const packed=trail.slice(-50).map(t=>{const {log,...rest}=t;return log.length<=state.log.length&&log.every((l,i)=>l===state.log[i])?{...rest,logLength:log.length}:t});const slot={state:copy(state),trail:copy(packed),date:Date.now()};saved=unpackSaved(slot);try{localStorage.setItem(storageKey,JSON.stringify({schema:1,progress,slot}));saveError=false;storageIssue=false}catch(e){saveError=true;storageIssue=true}updateSaveWarning()}
function toast(t){$("toast").textContent=t;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,1800)}
function openHome(){stopSkip();if(reviewSession){endReview();return}if(thanksOpen){thanksOpen=false;}if(state.s>=0)autoSave();state=blank();trail=[];render(false)}
function resume(){if(saved&&valid(saved.state)){stopSkip();thanksOpen=false;state=copy(saved.state);trail=copy(saved.trail||[]);refreshShared();render()}}
function unlock(k){if(!state.album.includes(k))state.album.push(k);if(!editorMode&&!reviewSession&&!progress.album.includes(k))progress.album.push(k);if(k==="wish"&&state.wishUsed&&!editorMode&&!reviewSession)progress.wishUsed=true}
function go(s,fresh=false){
 if(!editorMode&&!reviewSession){if(fresh)return;if(state.s===5){if(s!==startR&&s!==startH)return}else{if(s!==state.s+1)return;if(state.s<0||state.s===endB||state.s===endHX)return;if(state.s===endR&&state.affinity<threshold("R"))return;if(state.s===endH6&&state.affinity<threshold("H"))return;if(state.route==="R"&&s>=startH||state.route==="H"&&s<startH)return;}}
 const notice=noticeFor(state.s,s,fresh);if(fresh){state=blank(s);trail=[]}else{snapshot();state={...state,s,i:0,choice:-1,gift:false,watched:false,done:false,hChecks:[],hView:"room"}};state.povNotice=notice;if(s>=startH)state.route="H";else if(s>=startR)state.route="R";if(s>renameAt&&s<startH)state.remark="Q빙";if(!editorMode&&!reviewSession&&(s===startR||s===startH))trail=[];refreshShared();captureChapter();render()}
function back(){stopSkip();if(canBack()){state=trail.pop();refreshShared();render()}}
function chatMessages(sc,st=state){if(st.s<5){return sc.options&&st.choice>=0?[...sc.messages,["R",sc.options[st.choice][0]],...sc.options[st.choice][1]]:sc.messages}
if(sc.sharedOptions){const o=sc.sharedOptions[st.sharedChoices?.[sc.sharedEventId]??sc.defaultSharedBranch??0]||sc.sharedOptions[0];return [...sc.messages,["R",o.label],...o.after,...(sc.tail||[])];}
const chosen=sc.options&&st.choice>=0?sc.options[st.choice]:null;return [...sc.messages,...(chosen?[[sc.owner||"R",chosen.label],...chosen.after]:[]),...((!sc.options||chosen)?(sc.tail||[]):[])]}
function maxLines(sc,st=state){return sc.kind==="chat"?chatMessages(sc,st).length:(sc.lines?.length||1)}
function entry(sc,st=state){if(sc.kind==="football"&&st.i===3)return ["R",st.choice===0?"啊！！！进了——！！":"啊啊啊！！传回来了，进了！！"];if(sc.kind==="ricecake"&&st.i===3)return ["R",st.choice===0?"我捏了个半月形的，像样吧？":"我这个圆滚滚的，好像还挺可爱的！"];return sc.kind==="chat"?chatMessages(sc,st)[st.i]:sc.lines?.[st.i]}
function addLog(){const sc=screens[state.s];if(sc?.kind==="hExTransition"){const label=sc.who+"视角";if(state.log.at(-1)!==label)state.log.push(label);return;}const ent=sc&&entry(sc);if(!ent)return;let [k,t]=ent;let l=(sc.perspective?"〔"+sc.perspective+"〕":"")+(names[k]||k)+"："+({"@TRAILER":"[预告片]","@PHOTO":"[见面会合照]","@VIDEO":"[见面会录像]","@DOGPHOTO":"[小狗照片]","@WORK8":"[平面拍摄工作照]","@SNAPBUSAN":"[Ricky与昇彦合照]","@NIGHTBUSAN":"[釜山夜景合照]","@HVOICE1":"[练歌语音 · 第一遍]","@HVOICE2":"[练歌语音 · 第二遍]","@HSONG":"[昇彦练习录音]","@HCAT":"[小猫视频]","@HDOG":"[小狗视频]","@H2SET":"[片场工作照]","@H2VOCAL":"[昇彦练声录音]","@H4VOICE":"[维辰的中文作业录音]","@H6HSELF":"[章昊的自拍插画]","@H6YSELF":"[维辰的自拍插画]","@HXDEMO":"[海边录制预览]","@HXUPDATE":"[昇彦工作花絮插画]","@HXCHALLENGE":"[挑战舞拍摄片段]"}[t]||t);if(state.log.at(-1)!==l)state.log.push(l)}
function choose(i){if(state.povNotice)return;const sc=screens[state.s];if(!sc.options||state.choice>=0||!sc.options[i])return;const id=sharedRChoiceId(state.s),fixed=lockedOption(sc);if(Number.isInteger(fixed)&&fixed!==i)return;snapshot();state.choice=i;state.i=sc.messages.length;state.affinity+=sc.options[i].affinity||0;if(id)lockShared(id,i);render()}
function next(){const sc=screens[state.s];if(!sc)return;if(state.povNotice){snapshot();const label=state.povNotice;if(state.log.at(-1)!==label)state.log.push(label);state.povNotice=null;render();return;}if(sc.kind==="chat"){const ms=chatMessages(sc);if(ms[state.i]?.[1]==="@TRAILER"&&!state.watched){playMedia("trailer");return}if(state.s>=startH2&&ms[state.i]?.[1]==="@VIDEO"&&!state.watched){playMedia("record");return}if(state.i>=ms.length-1&&sc.options&&state.choice<0)return}
if((sc.kind==="football"||sc.kind==="ricecake")&&state.i===2&&state.choice<0)return;
if(["end1","end2","end3","end4","end5","end6","end7","end","endB","endH1","endH2","endH3","endH4","endH5","endH6","endHX"].includes(sc.kind))return;
if(sc.kind==="hLive"&&state.i===sc.giftAt&&!state.gift){gift();return;}
if(sc.kind==="hContact"&&state.i===sc.lines.length-1&&!state.done){act();return;}
if(sc.kind==="hAvatar"&&state.i===sc.lines.length-1&&!state.done){act();return;}
if(sc.kind==="hPrep"&&state.i===sc.revealAt&&state.hChecks.length<3)return;
if(sc.kind==="hLesson"&&state.i===sc.revealAt&&state.hChecks.length<sc.cards.length)return;
if(sc.kind==="hCompare"&&state.i===sc.revealAt&&state.hChecks.length<sc.compare.length)return;
if(sc.kind==="hPetPrep"&&state.i===sc.revealAt&&state.hChecks.length<sc.cards.length)return;
if(sc.kind==="hPetMeet"&&state.i===sc.revealAt&&!state.done){act();return;}
if(["hExRecord","hExVideo","hExRelease"].includes(sc.kind)&&state.i===sc.revealAt&&!state.done){act();return;}
if(["hExCredits","hExDance","hExFilm"].includes(sc.kind)&&state.i===sc.revealAt&&state.hChecks.length<(sc.cards||sc.checks).length)return;


if(["hSongLive","hConfess","hRestoreAvatar"].includes(sc.kind)&&state.i===sc.revealAt&&!state.done){act();return;}
if(sc.kind==="hSplitLive"&&state.i===sc.revealAt&&!state.done){act();return;}
if(sc.kind==="hCall"&&state.i===0&&!state.done){act();return;}
if((sc.kind==="hWatchCake"||sc.kind==="hObserveVoucher")&&state.i===sc.revealAt&&!state.done){act();return;}
if((sc.kind==="historyclip"||sc.kind==="hold7"||sc.kind==="farewell8")&&state.i===sc.revealAt&&!state.done){act();return;}
 if(sc.kind==="pairavatar"&&state.i===sc.lines.length-1&&!state.done){act();return;}
if(sc.kind==="highbye"&&state.i===1&&!state.done){act();return}if((["photo","record","contact","receipt","rename","cake","voucher","redeem"].includes(sc.kind))&&state.i===sc.lines.length-1&&!state.done){act();return}
if(state.i<maxLines(sc)-1){snapshot();state.i++;render()}else go(state.s+1)}
function act(){if(state.povNotice)return;const sc=screens[state.s];if(state.done)return;snapshot();state.done=true;if(sc.kind==="hSplitLive")state.hView="stream";if(sc.kind==="hContact")state.contact=true;if(sc.kind==="photo")unlock("trio");if(sc.kind==="record")unlock("record");if(sc.kind==="contact")state.contact=true;if(sc.kind==="rename")state.remark="Q빙";if(sc.kind==="voucher"){unlock("wish");state.wishUsed=false;}if(sc.kind==="redeem"){unlock("wish");state.wishUsed=true;if(!editorMode&&!reviewSession)progress.wishUsed=true;}if(sc.kind==="cake")unlock("cake520");if(sc.kind==="hold7")unlock("hands7");if(sc.kind==="farewell8"){unlock("home8");state.i++;}const t={"photo":"合照已保存","highbye":"击掌成功！","record":"录像已保存","contact":"已添加好友","receipt":"账单已结清","rename":"备注已更改为Q빙","cake":"23岁生日快乐！","voucher":"生日愿望券已收藏","historyclip":"旧视频回放","redeem":"愿望券已使用","pairavatar":"头像已更换","hContact":"已添加好友 · 宝宝酱👼🏻","hAvatar":"头像已更换","hCall":"已接听视频通话","hWatchCake":"生日快乐！","hRestoreAvatar":"已恢复头像","hConfess":"已接听视频通话"}[sc.kind];render();if(t)toast(t);const e=$("content").querySelector(".event-card");if(e){e.classList.add("flash");}}
function kick(i){const sc=screens[state.s];if(sc?.kind!=="football"||state.i!==2||state.choice>=0||![0,1].includes(i))return;snapshot();state.choice=i;state.i++;render();toast(i===0?"射门得分！":"配合得分！")}
function makeRicecake(i){const sc=screens[state.s];if(sc?.kind!=="ricecake"||state.i!==2||state.choice>=0||![0,1].includes(i))return;snapshot();state.choice=i;state.i++;render()}
function gift(){if(!state.gift){snapshot();state.gift=true;render()}}
function route(r){if(state.s!==5&&!editorMode)return;if(r==="R")go(startR);else if(r==="H")go(startH)}
function sceneReadId(i){const sc=screens[i];if(!sc)return null;const j=starts.findIndex((x,n)=>i>=x&&i<=ends[n]);if(j<0)return null;const prefix=j===0?"P":j<=8?"R"+String(j).padStart(2,"0"):j===9?"B":j===16?"HX":"H"+String(j-9).padStart(2,"0");return sc.id||prefix+"-S"+String(i-starts[j]+1).padStart(2,"0")}
function readId(st=state){const sc=screens[st.s],sid=sceneReadId(st.s);if(!sc||!sid)return null;if(st.povNotice)return sid+"-POV";if(!entry(sc,st))return null;let branch="";if(sc.kind==="chat"&&st.s>=5&&st.i>=sc.messages.length){if(sc.sharedOptions)branch="-SH"+(st.sharedChoices[sc.sharedEventId]??sc.defaultSharedBranch??0);else if(sc.options)branch="-O"+st.choice;}else if(["football","ricecake"].includes(sc.kind)&&st.i>=3)branch="-O"+st.choice;return sid+branch+"-L"+String(st.i+1).padStart(3,"0")}
function markRead(){if(editorMode||reviewSession)return;const id=readId();if(id)progress.read[id]=1}
function skipTarget(){if(editorMode||reviewSession||thanksOpen||state.povNotice)return null;const sc=screens[state.s];if(!sc||!["vn","chat"].includes(sc.kind))return null;const current=entry(sc);if(!current||String(current[1]).startsWith("@"))return null;const id=readId();if(!id||!progress.read[id])return null;let target={...state};if(state.i<maxLines(sc)-1){target.i++}else{if(sc.options&&state.choice<0)return null;const n=screens[state.s+1];if(!n||!["vn","chat"].includes(n.kind)||noticeFor(state.s,state.s+1,false))return null;if(n.sharedOptions&&!Number.isInteger(currentShared()[n.sharedEventId]))return null;target={...target,s:state.s+1,i:0,choice:-1,povNotice:null,gift:false,watched:false,done:false,hChecks:[],hView:"room"};}const targetSc=screens[target.s],ent=entry(targetSc,target);if(!ent||String(ent[1]).startsWith("@"))return null;const nextId=readId(target);return nextId&&progress.read[nextId]?target:null}
function stopSkip(){if(skipTimer!==null){clearInterval(skipTimer);skipTimer=null}const btn=$("menuSkip");if(btn)btn.textContent="已读快进"}
function fastForward(){if(skipTimer!==null){stopSkip();return}if(!skipTarget()){toast("已到未读内容、选择或互动，请手动继续");return}const btn=$("menuSkip");if(btn)btn.textContent="停止快进";skipTimer=setInterval(()=>{if(!skipTarget()||$("modal").open){stopSkip();return}next()},70)}
function updateSaveWarning(){const el=$("saveWarning");if(el){el.hidden=!saveError;el.textContent=saveError?"当前浏览器无法持久保存。请勿关闭页面，或在允许本地存储的浏览器重试。":""}}
function allClear(){return !editorMode&&progress.completed.R&&progress.completed.H&&progress.extras.R&&progress.extras.H}
function showThanks(preview=false){if((!allClear()&&!(editorMode&&preview))||reviewSession)return;stopSkip();thanksOpen=true;closeModal();$("minor").textContent="全部故事已完成";$("sceneLabel").textContent="";$("sceneTime").textContent="";$("stage").className="stage";$("meter").style.width="100%";$("content").className="content scene-thanks";$("content").innerHTML='<div class="release-thanks-card"><img src="'+releaseArt.thanks+'" alt="作者亲笔感谢：感谢通关！梨 · pear no pressure" width="1024" height="1536"><button class="secondary" onclick="closeThanks()">返回</button></div>'}
function closeThanks(){thanksOpen=false;render(false)}
function thanksButton(){return allClear()&&!reviewSession?'<div><button class="primary accent" onclick="showThanks()">查看全通关感谢</button></div>':""}
function controls(label="继续",enabled=true){const sc=screens[state.s];const n=sc?maxLines(sc):1;return '<div class="controls"><button class="secondary" onclick="back()" '+(canBack()?"":"disabled")+'>上一步</button><span class="step">'+(sc?.lines||sc?.messages?(state.i+1)+" / "+n:"")+'</span><button class="primary" onclick="next()" '+(enabled?"":"disabled")+'>'+esc(label)+'</button></div>'}
function art(key,label,cls=""){const im=assets[key]||assets.practice;return '<div class="visual'+(key.endsWith('7')?' ch7-visual':(key.endsWith('8')||key.endsWith('B'))?(' ch8-visual'+(key==='cafeB'?' busan-wide':'')):'')+'"><img class="'+cls+'" src="'+im+'" alt="'+esc(label||"场景插画")+'">'+'</div>'}
function dialog(k,t){return '<div class="dialogue"><div class="speaker" style="color:'+(colors[k]||"#c2c0c4")+'">'+esc(names[k]||k)+'</div><div class="line" data-l10n-id="'+sceneReadId(state.s)+"-L"+String(state.i+1).padStart(3,"0")+'">'+esc(t)+'</div></div>'}
function avatar(k,st=state){if(k==="H"&&st.s>=startH){const changed=st.s>hAvatarAt||(st.s===hAvatarAt&&st.done);const restored=st.s>hRestoreAvatarAt||(st.s===hRestoreAvatarAt&&st.done);return avatars[changed&&!restored?"H_alt":"H"];}const paired=(st.s<startH&&(st.s>pairAt||(st.s===pairAt&&st.done)))||(st.s>=hPairNoticeAt);return avatars[k==="H"&&st.s>=startR&&st.s<start5?"H_alt":paired&&(k==="G"||k==="R")?k+"_alt":k]}
function peerName(sc,st=state){const peer=sc.peer||"G";if(sc.owner==="Y")return ({G:"奎彬哥",H:"哈哦哥哥",R:"Ricky哥",S:"昇彦哥"})[peer]||ids[peer]||peer;if(sc.owner==="H")return ({Y:"宝宝酱👼🏻",R:"沈泉锐",G:"GGYU",S:"유승언"})[peer]||ids[peer]||peer;return peer==="G"?(st.remark||"宋江"):peer==="H"?"章昊":peer==="S"?"昇彦":ids[peer]||peer;}
// Stable localization IDs are attached only to rendered text, never save data.
function chatLocId(sc,st,idx){if(sc!==screens[st.s]||!Number.isInteger(idx))return "";const sid=sceneReadId(st.s),base=sc.messages.length,z=(n,p)=>String(n).padStart(p,"0");if(idx<base)return sid+"-L"+z(idx+1,3);let choice=sc.sharedOptions?(st.sharedChoices?.[sc.sharedEventId]??sc.defaultSharedBranch??0):st.choice;let arr=sc.sharedOptions||sc.options;const o=arr&&choice>=0?arr[choice]:null;let off=idx-base;if(o){const p=sid+"-"+(sc.sharedOptions?"SH":"O")+(choice+1),after=o.after||o[1]||[];if(off===0)return p;if(off<=after.length)return p+"-L"+z(off,2);off-=1+after.length;}return sid+"-TAIL"+z(off+1,2);}
function row(k,t,sc,st=state,idx){const lid=chatLocId(sc,st,idx);if(k==="旁白")return '<div class="note-in-chat" data-l10n-id="'+lid+'">'+esc(t)+'</div>';let own=k===(sc.owner||"R");let bubble=esc(t);if(hMedia[t])bubble=hAttachment(t);if(t==="@TRAILER")bubble='<button class="attachment" onclick="playMedia(\'trailer\')"><img src="'+assets.poster+'" alt="近于谎言"><small>播放官方预告 · 0:09</small></button>';if(t==="@PHOTO")bubble='<button class="attachment" onclick="showImage(\'trio\')"><img src="'+assets.trio+'" alt="三人合照" class="photo-sharp"><small>1对2合照 · 查看</small></button>';if(t==="@DOGPHOTO")bubble='<button class="attachment" onclick="showImage(\'dogphoto4\')"><img src="'+assets.dogphoto4+'" alt="小狗的照片（故事插画）" class="photo-sharp"><small>小狗 · 查看照片</small></button>';if(t==="@WORK8")bubble='<button class="attachment" onclick="showImage(\'studio8\')"><img src="'+assets.studio8+'" alt="平面模特工作照（故事插画）" class="photo-sharp"><small>平面拍摄 · 查看照片</small></button>';if(t==="@SNAPBUSAN")bubble='<button class="attachment" onclick="showImage(\'snapB\')"><img src="'+assets.snapB+'" alt="Ricky与昇彦两人合照（奎彬拍摄）"><small>两人合照 · 查看</small></button>';if(t==="@NIGHTBUSAN")bubble='<button class="attachment" onclick="showImage(\'nightB\')"><img src="'+assets.nightB+'" alt="釜山旅行照片"><small>釜山合照 · 查看</small></button>';if(t==="@VIDEO")bubble='<button class="attachment" onclick="playMedia(\'record\')"><img src="'+assets.meet+'" alt="见面会录像示意"><small>▶ 视频 · 0:06</small></button>';return '<div class="msg '+(own?"own":"")+'">'+(own?"":'<img class="av" src="'+avatar(k,st)+'" alt=""><div><div class="msg-name">'+esc(sc.room==="private"?peerName(sc,st):ids[k]||k)+'</div>')+'<div class="bubble" data-l10n-id="'+lid+'">'+bubble+'</div>'+(own?"":"</div>")+'</div>'}
function chat(sc){const ms=chatMessages(sc),visible=ms.slice(0,state.i+1),atEnd=state.i>=ms.length-1,waiting=atEnd&&sc.options&&state.choice<0;let group=sc.room!=="private";return '<div class="phone"><div class="phonehead"><span>‹</span><div style="text-align:center"><strong>'+ (group?(sc.room==="group5"?"三艺人私联两素人 (5)":sc.room==="trip3"?"04z (3)":sc.room==="secret4"?"希望不是笨猫 (4)":"迟早买下首尔 (3)"):esc(peerName(sc,state)))+'</strong><div class="sub">'+(group?"KakaoTalk · 群聊":"KakaoTalk · 私聊")+'</div></div><span>'+(group?"•••":"♪")+'</span></div><div id="chat" class="chat"><div class="chat-date">'+esc(sc.time)+'</div>'+visible.map(([k,t],idx)=>row(k,t,sc,state,idx)).join("")+'</div><div class="phonefoot">'+(waiting?'<div class="phone-sub">选择'+esc(names[sc.owner||"R"])+'的回复</div>'+sc.options.map((o,i)=>Number.isInteger(lockedOption(sc))&&lockedOption(sc)!==i?"":'<button class="reply" data-l10n-id="'+sceneReadId(state.s)+'-O'+(i+1)+'" onclick="choose('+i+')">'+esc(o.label||o[0])+'</button>').join(""):'<div class="phone-sub">'+(atEnd?"聊天结束":"继续查看消息")+'</div>')+'</div></div>'+controls(atEnd?"下一场":(sc.owner==="R"&&sc.title==="有个事情告诉大家"&&ms[state.i+1]?.[0]==="R"&&ms[state.i+1]?.[1]==="恭喜")?"发送「恭喜」":(sc.owner==="R"&&sc.title==="你们现在都在吗"&&ms[state.i+1]?.[1]==="我跟Q빙谈恋爱了")?"发送消息":"下一条",!waiting)}
function flashChat(){const sc={room:"group",owner:"R",time:"出道当天"};return '<div class="phone"><div class="phonehead"><span>‹</span><strong>迟早买下首尔 (3)</strong><span>•••</span></div><div class="chat"><div class="chat-date">出道当天</div>'+[["S","亲故们！！！我的出道舞台看了吗！！！"],["H","当然！！！"],["H","我们的super idol什么时候请客？"],["R","等你结算了我要吃韩牛"],["S","ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"],["S","等着吧！！！"]].map(([k,t])=>row(k,t,sc)).join("")+'</div></div>'}
function vn(sc){let [k,t,type]=entry(sc);let image=(sc.revealArt&&state.i>=sc.revealAt?sc.revealArt:sc.art)||(type==="art"?"project5":type==="lesson"?"hTutor":"practice");let a=type==="debutChat"?flashChat():art(image,"",image==="home"?"homeart":"");return a+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":sc.title==="因为我喜欢你啊"&&sc.lines[state.i+1]?.[1]==="那你要不要跟我谈恋爱？"?"问奎彬":sc.title==="还有什么没做"&&sc.lines[state.i+1]?.[1]==="我想和你做爱。"?"说出心意": "继续")}
function live(sc){const [k,t]=entry(sc);return '<div class="live"><div class="live-head"><b>LIVE</b><span>BL团播 · 2026</span><span>♡</span></div><div class="live-view"><img src="'+assets.live2+'" alt="团播局部画面">'+(state.gift?'<b class="hearts">♥</b>':"")+'</div><div class="live-comment">粉丝A：ㅋㅋㅋㅋㅋㅋ<br>粉丝B：维辰可以跳一段舞吗？'+(state.gift?'<br>🎻 送出了一颗爱心 ♥':"")+'</div><button class="gift" onclick="gift()" '+(state.gift?"disabled":"")+'>'+(state.gift?"♥ 已送出":"♡ 送出爱心")+'</button><span style="font-size:11px;margin-left:7px">虚拟互动</span></div>'+dialog(k,t)+controls(state.i===sc.lines.length-1?"回到现在":"继续")}

const hMedia={
 "@HXDEMO":{title:"昇彦发来海边录制预览",label:"视频预览 · 冬日海边",note:"昇彦在釜山海边唱起三人共同创作的冬日歌曲；这份预览只发送给共同创作者，正式发布前还需要确认。",image:"hxSea"},
 "@HXUPDATE":{title:"昇彦收到好消息的工作花絮",label:"照片 · 昇彦",note:"听到歌曲进入日榜后，昇彦拿着手机笑得合不拢嘴。",image:"hxUpdate",still:true},
 "@HXCHALLENGE":{title:"五人聚餐时的短视频片段",label:"视频预览 · Challenge",note:"维辰和昇彦示范八拍动作，奎彬掌镜，章昊提出动作建议，Ricky核对构图。团队确认后再制作正式发布版本。",image:"hxFilm"},

 "@H6HSELF":{title:"章昊发来的自拍",label:"照片 · 章昊",note:"章昊特意拍了一张自己今天的新造型。",image:"h6SelfH",still:true},
 "@H6YSELF":{title:"维辰发来的自拍",label:"照片 · 维辰",note:"维辰笑着对镜头比了一个小小的手指爱心。",image:"h6SelfY",still:true},

 "@H4VOICE":{title:"维辰的中文作业",label:"语音 · 中文作业",note:"维辰先停顿了一下，然后用中文慢慢说：「我今天很开心。谢谢你来看我。」最后又把第二句重新念了一遍。",voice:true},
 "@H2SET":{title:"拍摄间隙的片场",label:"工作花絮 · 片场",note:"还在布置的剧组场地，灯架和拍摄设备旁，两位演员正在等待下一场戏。",image:"h2Set",still:true},
 "@H2VOCAL":{title:"昇彦的练声录音",label:"语音 · 昇彦",note:"短短几句练声，最后一句的节奏有些赶。",voice:true},
 "@HVOICE1":{title:"维辰的练歌录音 · 第一遍",label:"语音 · 第一遍",note:"一小段练习。最后两个字气息不足，尾音有些紧。",image:"hRecording",voice:true},
 "@HVOICE2":{title:"维辰的练歌录音 · 第二遍",label:"语音 · 第二遍",note:"放慢速度重新练习，气息更稳定，最后的尾音放松了一些。录完传来一声轻笑。",image:"hRecording",voice:true},
 "@HSONG":{title:"昇彦的练习录音",label:"语音 · 昇彦",note:"一小段日常练声。昇彦试了一次高音，正在练习之前讨论过的换气。",voice:true},
 "@HCAT":{title:"猫猫一直盯着小狗",label:"视频 · 小猫",note:"小猫端端正正坐着，目光跟着身边的小狗移动。小狗走过去，它仍然保持原来的姿势。",image:"hCat"},
 "@HDOG":{title:"尾巴快转成电风扇了",label:"视频 · 小狗",note:"小狗坐在地毯上，看见镜头便兴奋地摇尾巴，抬起爪子跑近。",image:"hDog"}
};
function hAttachment(key){
 const m=hMedia[key];
 if(m.still)return '<button class="attachment h-pet" onclick="openHMedia(\''+esc(key)+'\')"><img src="'+assets[m.image]+'" alt="'+esc(m.title)+'"><small>'+esc(m.label)+' · 查看</small></button>';
 if(m.voice)return '<button class="h-voice" onclick="openHMedia(\''+esc(key)+'\')"><span class="h-play">▶</span><span class="h-wave" aria-hidden="true">▂▃▅▆▃▅▂▆▅▃▂</span><small>'+esc(m.label)+'</small><span class="h-caption">文字示意</span></button>';
 return '<button class="attachment h-pet" onclick="openHMedia(\''+esc(key)+'\')"><img src="'+assets[m.image]+'" alt="'+esc(m.title)+'"><small>▶ '+esc(m.label)+' · 插画预览</small></button>';
}
function openHMedia(key){const m=hMedia[key];if(!m)return;openModal(m.title,(m.image?'<img class="h-media-img" src="'+assets[m.image]+'" alt="'+esc(m.title)+'">':'')+'<p>'+esc(m.note)+'</p><p class="smallnote">'+(m.voice?'此为中文阶段试稿的语音文字示意，暂未录制音频。':(m.still?(key.startsWith("@H6")?'剧情自拍插画，不是真实照片。':'剧情工作花絮插画，不是真实照片。'):'虚构视频卡片，现为故事插画及内容示意。'))+'</p>')}
function hLive(sc){const [k,t]=entry(sc),waiting=state.i===sc.giftAt&&!state.gift;
 const dance=state.gift&&state.i>=sc.giftAt;return '<div class="live h-live"><div class="live-head"><b>LIVE</b><span>团体直播 · 2026</span><span>♡</span></div><div class="live-view h-liveview"><img src="'+assets[dance?"hSolo":"live2"]+'" alt="'+(dance?"维辰单人舞蹈插画":"团播局部画面")+'">'+(state.gift?'<b class="hearts">♥</b>':"")+'</div><div class="live-comment">粉丝A：维辰今晚跳什么？<br>粉丝B：单人舞蹈！<br>🎻：维辰加油'+(state.gift?'<br>🎻 送出了单人舞蹈礼物 ♥<br>维辰：谢谢🎻！':"")+'</div>'+(state.i>=sc.giftAt?'<button class="gift" onclick="gift()" '+(state.gift?"disabled":"")+'>'+(state.gift?"♥ 已送出":"♡ 支持维辰 · 单人舞蹈")+'</button> <span class="smallnote">虚拟礼物 · 无真实消费</span>':'')+'</div>'+dialog(k,t)+controls(waiting?"送出礼物":state.i===sc.lines.length-1?"下一场":"继续")}
function hContact(sc){const [k,t]=entry(sc),waiting=state.i===sc.lines.length-1&&!state.done;
 return '<div class="cardcontact"><img src="'+avatars.Y+'" alt="한유진🍑 的头像"><h3>한유진🍑</h3>'+(state.done?'<div class="contact-done">✓ 已成为好友</div><div class="smallnote">联系人备注　宝宝酱👼🏻</div>':waiting?'<button class="primary accent" onclick="act()">接受好友申请</button>':'<div class="smallnote">KakaoTalk好友申请</div>')+'</div>'+dialog(k,t)+controls(waiting?"接受好友申请":state.i===sc.lines.length-1?"打开私聊":"继续")}

function hAvatar(sc){
 const [k,t]=entry(sc),last=state.i===sc.lines.length-1;
 const image=(key,name,active)=>'<div class="h2-avatar-option'+(active?' selected':'')+'"><img src="'+avatars[key]+'" alt="'+esc(name)+'"><span>'+esc(name)+'</span></div>';
 const view='<div class="h2-avatar-card"><h3>我的头像</h3><div class="h2-avatar-row">'+image('H','当前自拍',!state.done)+'<span class="h2-arrow">→</span>'+image('H_alt',state.done?'已选用':'新头像',state.done)+'</div>'+(state.done?'<div class="contact-done">✓ 已保存汗滴头像</div>':"")+'</div>';
 return view+dialog(k,t)+controls(last&&!state.done?"更换头像":last?"返回聊天":"继续");
}
const prepItems=[
 {title:"已约定的工作",desc:"采访、见面会、正式宣传拍摄：金奎彬和韩维辰愿继续认真完成。"},
 {title:"新增要求与私人边界",desc:"生活短片、留宿或私人空间直播、限制私人社交：未同意，不作承诺。"},
 {title:"需要问清的事项",desc:"核对原文件与新方案，保留沟通记录；由双方及专业人士判断、争取书面确认。"}
];
function togglePrep(i){
 const sc=screens[state.s];if(sc.kind!=="hPrep"||state.i!==sc.revealAt||!Number.isInteger(i)||i<0||i>=prepItems.length)return;
 snapshot();state.hChecks=state.hChecks.includes(i)?state.hChecks.filter(n=>n!==i):[...state.hChecks,i];render();
}
function hPrep(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt;
 if(!waiting)return art(sc.art)+dialog(k,t)+controls();
 const items=prepItems.map((o,i)=>{const yes=state.hChecks.includes(i);return '<button class="prep-item'+(yes?' checked':'')+'" aria-pressed="'+yes+'" onclick="togglePrep('+i+')"><span class="prep-check">'+(yes?'✓':'')+'</span><span><strong>'+esc(o.title)+'</strong><small>'+esc(o.desc)+'</small></span></button>'}).join("");
 return '<div class="h2-prep"><div class="h2-prep-head"><h3>沟通前的整理</h3><span>'+state.hChecks.length+' / 3</span></div><div class="h2-prep-list">'+items+'</div><div class="smallnote">记下三部分，整理维辰与奎彬已经表达的诉求。</div></div>'+dialog(k,t)+controls("整理完毕",state.hChecks.length===3);
}
function hCall(sc){
 const [k,t]=entry(sc),accepted=state.done;
 if(!accepted)return '<div class="h2-call-incoming"><div class="h2-call-ring"><img src="'+avatars.Y+'" alt="宝宝酱的桃子头像"></div><strong>宝宝酱👼🏻</strong><span>视频通话邀请</span><div class="h2-ring-dot">⋯</div></div>'+dialog(k,t)+controls("接听");
 const y=state.i>=sc.tearYAt&&state.i<sc.relaxAt?"h2TearY":"h2CallY",h=state.i>=sc.tearHAt&&state.i<sc.relaxAt?"h2TearH":"h2CallH";
 return '<div class="h2-call"><div class="h2-call-main"><img src="'+assets[y]+'" alt="维辰在自己的卧室里视频通话"><div class="h2-call-top"><span class="h2-call-dot"></span> 视频通话</div><span class="h2-call-peer">宝宝酱👼🏻</span><div class="h2-call-self"><img src="'+assets[h]+'" alt="章昊在自己的房间"><span>你</span></div></div></div>'+dialog(k,t)+controls(state.i===sc.lines.length-1?"结束通话":"继续");
}
function endingH1(){return '<div class="center he8-wrap"><div class="edition">CHAPTER 01 · END</div><h2>第01章结束</h2><div class="event-card end-art"><img src="'+assets.hNight+'" alt="夜色中的两人"></div><div><button class="primary accent" onclick="go(startH2)">继续第二章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}

function endingH2(){return '<div class="center he8-wrap"><div class="edition">CHAPTER 02 · END</div><h2>第02章结束</h2><div class="h2-end-art"><img src="'+assets.h2CallY+'" alt="视频通话中的维辰"><img src="'+assets.h2CallH+'" alt="视频通话中的章昊"></div><div><button class="primary accent" onclick="go(startH3)">继续第三章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function hWatchCake(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;
 return art(state.done?'h3CakeOut':'cake520')+dialog(k,t)+controls(waiting?'一起拍手庆祝':state.i===sc.lines.length-1?'下一场':'继续')
}
function hObserveVoucher(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;
 return (state.done?wishCard(false):art(sc.art))+dialog(k,t)+controls(waiting?'看看愿望券':state.i===sc.lines.length-1?'下一场':'继续')
}

function endingH3(){return '<div class="center he8-wrap"><div class="edition">CHAPTER 03 · END</div><h2>第03章结束</h2><div class="event-card end-art"><img src="'+assets.h3Exit+'" alt="聚餐结束后五个朋友走在首尔夜色里"></div><div><button class="primary accent" onclick="go(startH4)">继续第四章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function flipWord(i){
 const sc=screens[state.s];
 if(sc.kind!=="hLesson"||state.i!==sc.revealAt||!Number.isInteger(i)||i<0||i>=sc.cards.length||state.hChecks.includes(i))return;
 snapshot();state.hChecks=[...state.hChecks,i];render();
}
function hLesson(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt,last=state.i===sc.lines.length-1;
 if(!waiting)return art(sc.art)+dialog(k,t)+controls(last?"下一场":"继续");
 const grid=sc.cards.map((c,i)=>{
  const shown=state.hChecks.includes(i);
  return '<button class="h4-word-card'+(shown?' opened':'')+'" aria-expanded="'+shown+'" onclick="flipWord('+i+')"><strong>'+esc(c.word)+'</strong>'+(shown?'<span class="h4-pinyin">'+esc(c.pinyin)+'</span><small>'+esc(c.note)+'</small>':'<span class="h4-flip">翻开词卡</span>')+'</button>'
 }).join('');
 return '<div class="h4-lesson"><div class="h4-lesson-banner"><img src="'+assets.h4Notes+'" alt="中文课笔记"><div><b>今天的四个词</b><span>'+state.hChecks.length+' / '+sc.cards.length+'</span></div></div><div class="h4-word-grid">'+grid+'</div></div>'+dialog(k,t)+controls("教完这四个词",state.hChecks.length===sc.cards.length)
}
function setLiveView(view){
 if(view===0)view='stream';if(view===1)view='room';
 if(screens[state.s].kind!=="hSplitLive"||!state.done||!["stream","room"].includes(view)||state.hView===view)return;
 snapshot();state.hView=view;render()
}
function hSplitLive(sc){
 const [k,t]=entry(sc),watching=state.done,ended=state.i===sc.lines.length-1,stream=watching&&state.hView==="stream";
 let panel;
 if(stream){
  const com=sc.comments.filter(c=>c.at<=state.i).slice(-4).map(c=>'<div><span>'+esc(c.name)+'：</span>'+esc(c.text)+'</div>').join("");
  panel='<div class="h4-broadcast"><div class="h4-broadcast-head"><b>'+ (ended?'已结束':'<span class="h4-live-dot"></span> LIVE')+'</b><span>한유진🍑 · 个人直播</span><small>剧情示意</small></div><div class="h4-broadcast-image'+(ended?' ended':'')+'"><img src="'+assets.h4StreamCam+'" alt="维辰的直播镜头，只拍到他与白墙">'+(ended?'<span>直播已结束</span>':'')+'</div><div class="h4-comments">'+(com||'<div>观众正在进入直播间……</div>')+'</div></div>'
 }else{
  panel=art(ended?'hHome':'h4StreamRoom');
 }
 const switcher=watching?'<div class="h4-view-tabs" role="group" aria-label="选择观看视角"><button class="'+(stream?' selected':'')+'" aria-pressed="'+stream+'" onclick="setLiveView(0)">手机 · 直播间</button><button class="'+(!stream?' selected':'')+'" aria-pressed="'+(!stream)+'" onclick="setLiveView(1)">现实 · 客厅</button></div>':'';
 return switcher+panel+dialog(k,t)+controls(!watching?"打开直播间":ended?"回到客厅":"继续")
}
function hBed(sc){
 const [k,t]=entry(sc);
 return art(sc.art,"",state.i>=sc.darkAt?"h4-dark":"")+dialog(k,t)+controls(state.i===sc.lines.length-1?"第二天":"继续")
}

function endingH4(){return '<div class="center he8-wrap"><div class="edition">CHAPTER 04 · END</div><h2>第04章结束</h2><div class="event-card end-art"><img src="'+assets.h4Meal+'" alt="维辰为章昊做饭，两人一起吃晚餐"></div><div><button class="primary accent" onclick="go(startH5)">继续第五章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function seeComparison(i){
 const sc=screens[state.s];if(sc.kind!=="hCompare"||state.i!==sc.revealAt||!Number.isInteger(i)||i<0||i>=sc.compare.length)return;
 if(state.hView===String(i)&&state.hChecks.includes(i))return;
 snapshot();state.hView=String(i);if(!state.hChecks.includes(i))state.hChecks=[...state.hChecks,i];render();
}
function hCompare(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt,done=state.hChecks.length===sc.compare.length;
 if(!waiting)return art(sc.art)+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
 const tabs=sc.compare.map((c,i)=>'<button class="'+(state.hView===String(i)?' selected':'')+'" aria-pressed="'+(state.hView===String(i))+'" onclick="seeComparison('+i+')">'+esc(c.label)+(state.hChecks.includes(i)?' ✓':'')+'</button>').join('');
 const selected=sc.compare[Number(state.hView)];
 const body=selected?'<div class="h5-compare-list">'+selected.segments.map(([who,t])=>'<div class="h5-quote"><b>'+esc(who)+'</b><span>'+esc(t)+'</span></div>').join('')+'<p>'+esc(selected.note)+'</p></div>':'<div class="h5-empty">分别查看两个语境。</div>';
 return '<div class="h5-compare"><div class="h5-compare-cover"><img src="'+assets.h5Show+'" alt="综艺录制插画"><span>节目内容对照</span></div><div class="h4-view-tabs" role="group" aria-label="查看前后语境">'+tabs+'</div>'+body+'</div>'+dialog(k,t)+controls("核对完毕",done)
}
function hSongLive(sc){
 const [k,t]=entry(sc),shown=state.done,waiting=state.i===sc.revealAt&&!shown,home=shown&&[6,7,8,11,12,14,15,18].includes(state.i);
 const track=shown?'<div class="h5-track"><span>♪</span><div><b>像初雪一样靠近你</b><small>Ailee · 첫눈처럼 너에게 가겠다</small></div></div>':'';
 const com=sc.comments.filter(c=>c.at<=state.i).slice(-3).map(c=>'<div><span>'+esc(c.name)+'：</span>'+esc(c.text)+'</div>').join("");
 const panel='<div class="h4-broadcast h5-broadcast"><div class="h4-broadcast-head"><b><span class="h4-live-dot"></span> LIVE</b><span>'+ (home?'章昊 · 客厅':'维辰 · 个人拉票')+'</span><small>文字及CG示意</small></div><div class="h4-broadcast-image"><img src="'+assets[home?'h5Watch':'h5Song']+'" alt="'+(home?'章昊在家静静看着直播':'维辰认真唱歌')+'"></div>'+track+'<div class="h4-comments">'+(com||'<div>才艺展示即将开始……</div>')+'</div></div>';
 return panel+dialog(k,t)+controls(waiting?"查看曲目":state.i===sc.lines.length-1?"下播之后":"继续")
}
function hConfess(sc){
 const [k,t]=entry(sc),accepted=state.done,answer=state.i===sc.answerAt,last=state.i===sc.lines.length-1;
 if(!accepted)return '<div class="h2-call-incoming"><div class="h2-call-ring"><img src="'+avatars.Y+'" alt="宝宝酱的桃子头像"></div><strong>宝宝酱👼🏻</strong><span>视频通话邀请</span><div class="h2-ring-dot">⋯</div></div>'+dialog(k,t)+controls("接听");
 const him=state.i>=20?'h5CallH':'h2CallH';
 return '<div class="h2-call h5-call"><div class="h2-call-main"><img src="'+assets.h5CallY+'" alt="维辰认真地对着手机说话"><div class="h2-call-top"><span class="h2-call-dot"></span> 视频通话</div><span class="h2-call-peer">宝宝酱👼🏻</span><div class="h2-call-self"><img src="'+assets[him]+'" alt="章昊正在视频通话"><span>你</span></div></div></div>'+dialog(k,t)+controls(answer?"答应维辰":last?"结束通话":"继续")
}
function hRestoreAvatar(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;
 const image=(key,name,active)=>'<div class="h2-avatar-option'+(active?' selected':'')+'"><img src="'+avatars[key]+'" alt="'+esc(name)+'"><span>'+esc(name)+'</span></div>';
 const panel='<div class="h2-avatar-card"><h3>我的头像</h3><div class="h2-avatar-row">'+image('H_alt','当前汗滴头像',!state.done)+'<span class="h2-arrow">→</span>'+image('H',state.done?'已选用':'原来的自拍',state.done)+'</div>'+(state.done?'<div class="contact-done">✓ 已恢复原头像</div>':"")+'</div>';
 return panel+dialog(k,t)+controls(waiting?"换回自拍":state.i===sc.lines.length-1?"返回聊天":"继续")
}
function hPairNotice(sc){
 const [k,t]=entry(sc);
 const one=(who,label)=>'<div class="h6-pair-item"><img src="'+avatars[who]+'" alt="原头像"><span>→</span><img src="'+avatars[who+"_alt"]+'" alt="'+esc(label)+'"><b>'+esc(label)+'</b></div>';
 return '<div class="h6-pair"><div class="h6-pair-title">群成员头像更新</div>'+one("G","GGYU · 小狗")+one("R","Ricky · 小猫")+'</div>'+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
}
function togglePet(i){
 const sc=screens[state.s];if(sc.kind!=="hPetPrep"||state.i!==sc.revealAt||!Number.isInteger(i)||i<0||i>=sc.cards.length)return;
 snapshot();state.hChecks=state.hChecks.includes(i)?state.hChecks.filter(n=>n!==i):[...state.hChecks,i];render();
}
function hPetPrep(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt;
 if(!waiting)return art(sc.art)+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
 const items=sc.cards.map((o,i)=>{const yes=state.hChecks.includes(i);return '<button class="prep-item'+(yes?' checked':'')+'" aria-pressed="'+yes+'" onclick="togglePet('+i+')"><span class="prep-check">'+(yes?'✓':'')+'</span><span><strong>'+esc(o.label)+'</strong><small>'+esc(o.detail)+'</small></span></button>'}).join("");
 return '<div class="h2-prep h6-prep"><div class="h2-prep-head"><h3>一起准备</h3><span>'+state.hChecks.length+' / '+sc.cards.length+'</span></div><div class="h2-prep-list">'+items+'</div></div>'+dialog(k,t)+controls("准备好了",state.hChecks.length===sc.cards.length);
}
function hPetMeet(sc){
 const [k,t]=entry(sc),shown=state.done||state.i>sc.revealAt;
 return art(shown?sc.revealArt:sc.art,shown?"":"")+dialog(k,t)+controls(state.i===sc.revealAt&&!state.done?"让它们先看看彼此":state.i===sc.lines.length-1?"完成章昊主线":"继续");
}
function enterHaoExtra(){if(state.s===endH6&&state.affinity>=hiddenThresholdH)go(startHX)}
function endingHX(){return '<div class="center he8-wrap"><div class="edition">HAO · EXTRA STORY END</div><h2 class="he8">隐藏章节 · 完</h2><div class="event-card end-art end8-art"><img src="'+assets.hxDinner+'" alt="五位朋友一起庆祝原创歌曲"></div><div class="smallnote">章昊隐藏篇 · 完</div><div><button class="primary accent" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function perspectivePage(label){
 return '<div class="pov-card"><h2>'+esc(label)+'</h2></div><div class="controls pov-controls"><button class="secondary" onclick="back()" '+(canBack()?"":"disabled")+'>上一步</button><button class="primary" onclick="next()">继续</button></div>';
}
function hExTransition(sc){return perspectivePage(sc.who+"视角")}
function hExRecord(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;
 const visual=art(state.done?"hxSea":sc.art);
 return visual+(state.done?'<div class="hx-rec"><span></span>录制中 · 剧情演示</div>':'')+dialog(k,t)+controls(waiting?"开始录制":state.i===sc.lines.length-1?"继续":"继续");
}
function hExVideo(sc){
 const [k,t]=entry(sc),shown=state.done,waiting=state.i===sc.revealAt&&!shown;
 const f=sc.frames.filter(x=>x.at<=state.i).at(-1);
 const credits=shown&&state.i>=6?'<div class="hx-credit-overlay"><span>共同创作</span><b>章昊 · 刘昇彦 · Ricky</b><span>演唱 · 刘昇彦</span></div>':'';
 const panel='<div class="hx-video"><div class="hx-panel-head"><span class="hx-chip">生日特辑</span><small>官方频道 · 剧情演示</small></div><div class="hx-video-frame"><img src="'+assets[shown?f.art:"hxSea"]+'" alt="'+esc(shown?f.label:"冬日海岸封面")+'">'+credits+(!shown?'<div class="hx-play">▶</div>':'')+'</div><div class="hx-video-foot"><span>'+esc(shown?f.label:"冬季单曲 · 视频封面")+'</span><small>插画及文字演示 · 无实际音源</small></div>'+(shown?'<div class="hx-progress"><i style="width:'+Math.round((state.i+1)/sc.lines.length*100)+'%"></i></div>':'')+'</div>';
 return panel+dialog(k,t)+controls(waiting?"查看生日视频":state.i===sc.lines.length-1?"返回群聊":"继续");
}
function hExPulse(sc){
 const [k,t]=entry(sc),idx=sc.beats.findLastIndex(b=>b.at<=state.i),b=sc.beats[Math.max(0,idx)];
 const series=sc.beats.map((x,i)=>'<div class="hx-epoch'+(i===idx?' current':i<idx?' passed':'')+'"><i></i><span>'+esc(x.time)+'</span></div>').join("");
 const comments=b.comments.map(x=>'<div class="hx-comment"><span>听众</span>'+esc(x)+'</div>').join("");
 const label=sc.title==="从一小段舞开始"?"短视频动态":"视频反馈";
 return '<div class="hx-pulse"><div class="hx-pulse-hero"><img src="'+assets[sc.art]+'" alt="剧情插画"><span>'+label+'</span></div><div class="hx-epochs">'+series+'</div><div class="hx-pulse-body"><b>'+esc(b.note)+'</b>'+comments+'<small>故事内虚构反馈 · 不显示具体播放数据</small></div></div>'+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
}
function hxCheck(i){
 const sc=screens[state.s];if(!["hExCredits","hExDance","hExFilm"].includes(sc.kind)||state.i!==sc.revealAt||!Number.isInteger(i)||i<0||i>=(sc.cards||sc.checks).length)return;
 if(sc.kind==="hExDance"){
  if(i!==state.hChecks.length)return;
  snapshot();state.hChecks=[...state.hChecks,i];
 }else{snapshot();state.hChecks=state.hChecks.includes(i)?state.hChecks.filter(n=>n!==i):[...state.hChecks,i];}
 render();
}
function hExCredits(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt;
 if(!waiting)return art(sc.art)+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
 const items=sc.cards.map((o,i)=>{const yes=state.hChecks.includes(i);return '<button class="prep-item'+(yes?' checked':'')+'" aria-pressed="'+yes+'" onclick="hxCheck('+i+')"><span class="prep-check">'+(yes?'✓':'')+'</span><span><strong>'+esc(o.label)+'</strong><small>'+esc(o.detail)+'</small></span></button>'}).join("");
 return '<div class="h2-prep hx-review"><div class="h2-prep-head"><h3>发行方案核对</h3><span>'+state.hChecks.length+' / '+sc.cards.length+'</span></div><div class="h2-prep-list">'+items+'</div></div>'+dialog(k,t)+controls("核对完毕",state.hChecks.length===sc.cards.length);
}
function hExRelease(sc){
 const [k,t]=entry(sc),shown=state.done,waiting=state.i===sc.revealAt&&!shown;
 return '<div class="hx-release"><div class="hx-release-top"><img src="'+assets.hxSea+'" alt="海边录制画面"><div><small>新单曲 · 正式发行</small><h3>冬日歌曲</h3><p>刘昇彦 · Solo</p><span class="hx-release-tag">已上线</span></div></div>'+(shown?'<div class="hx-release-credits"><b>创作者信息</b><div><span>共同创作</span><strong>章昊 · 刘昇彦 · Ricky</strong></div><div><span>演唱</span><strong>刘昇彦</strong></div><small>歌曲发行信息（剧情内虚构）</small></div>':'<div class="hx-release-muted">查看这首歌曲的创作者信息</div>')+'</div>'+dialog(k,t)+controls(waiting?"查看署名":state.i===sc.lines.length-1?"下一场":"继续");
}
function hExDance(sc){
 const [k,t]=entry(sc);
 if(state.i!==sc.revealAt)return art(sc.art)+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
 const cards=sc.cards.map((o,i)=>{const yes=state.hChecks.includes(i),current=i===state.hChecks.length;return '<button class="hx-move'+(yes?' finished':current?' active':'')+'" onclick="hxCheck('+i+')" '+(current?'':'disabled')+'><span>'+esc(o.count)+'</span><div><b>'+esc(o.label)+(yes?' ✓':'')+'</b><small>'+esc(o.detail)+'</small></div></button>'}).join("");
 return '<div class="hx-dance"><div class="hx-dance-hero"><img src="'+assets[sc.art]+'" alt="维辰和昇彦练习挑战舞"></div><div class="hx-panel-head"><b>跟着维辰学八拍</b><span>'+state.hChecks.length+' / '+sc.cards.length+'</span></div><div class="hx-moves">'+cards+'</div></div>'+dialog(k,t)+controls("练习完成",state.hChecks.length===sc.cards.length);
}
function hExFilm(sc){
 const [k,t]=entry(sc);
 if(state.i!==sc.revealAt)return art(sc.art)+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续");
 const items=sc.checks.map((x,i)=>{let yes=state.hChecks.includes(i);return '<button class="hx-film-check'+(yes?' selected':'')+'" aria-pressed="'+yes+'" onclick="hxCheck('+i+')">'+(yes?'✓ ':'')+esc(x)+'</button>'}).join("");
 return '<div class="hx-film"><div class="hx-film-view"><img src="'+assets[sc.art]+'" alt="奎彬掌镜，维辰与昇彦完成挑战舞"><span>TAKE 02 · 拍摄预览</span></div><div class="hx-panel-head"><b>回看最终片段</b><span>'+state.hChecks.length+' / '+sc.checks.length+'</span></div><div class="hx-film-checks">'+items+'</div><small>分镜插画 · 剧情模拟</small></div>'+dialog(k,t)+controls("保留片段",state.hChecks.length===sc.checks.length);
}
function endingH6(){const eligible=state.affinity>=threshold("H");return '<div class="center he8-wrap"><div class="edition">HAO · HAPPY ENDING</div><h2 class="he8">章昊主线 · 完</h2><div class="event-card end-art end8-art"><img src="'+assets.h6Pets+'" alt="主线结局插画"></div><div><button class="secondary" onclick="album()">查看相册与道具</button></div>'+(eligible?'<div class="smallnote">隐藏章节已解锁！因为你在故事中与昇彦建立了更深的友情，一段额外的故事正在等待你。</div><div><button class="primary accent" onclick="enterHaoExtra()">进入隐藏章节</button></div>':'<div class="smallnote">本次未达到隐藏章节解锁条件。下次游玩时，多和昇彦互动吧。</div>')+'<div><button class="secondary" onclick="restartStory()">从序章重新游玩</button><button class="secondary" onclick="openHome()">回到首页</button></div>'+(bothHE()?'<div><button class="secondary" onclick="reviewMenu()">章节回看</button></div>':'')+'</div>'}
function endingH5(){return '<div class="center he8-wrap"><div class="edition">CHAPTER 05 · END</div><h2>第05章结束</h2><div class="h2-end-art"><img src="'+assets.h5CallY+'" alt="告白时的维辰"><img src="'+assets.h5CallH+'" alt="答应告白的章昊"></div><div><button class="primary accent" onclick="go(startH6)">继续第六章</button></div><div><button class="primary accent" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function event(sc){const [k,t]=entry(sc),last=state.i===sc.lines.length-1;let vis=art(sc.art);
let label=last?"下一场":"继续";
if(sc.kind==="highbye"){vis='<div class="event-card"><img src="'+(state.i===0?assets.meet:assets.palm||assets.meet)+'" alt="highbye插画">'+(state.i===1?'<div class="floating"><div class="big">'+(state.done?"✓":"highbye")+'</div><div>'+(state.done?"拍掌完成":"<button class=\"primary accent\" onclick=\"act()\">击掌</button>")+'</div></div>':"")+'</div>';if(state.i===1&&!state.done)label="击掌"}
if(sc.kind==="photo"){vis=state.done?'<div class="event-card"><img src="'+assets.trio+'" alt="1对2合照" class="photo-sharp"><span class="camerafooter">已保存至相册</span></div>':'<div class="event-card"><img src="'+assets.meet+'" alt="见面会">'+(last?'<div class="floating"><div class="big">1 : 2</div><h3>合照时间</h3><button class="primary accent" onclick="act()">拍照</button></div>':"")+'</div>';if(last&&!state.done)label="拍照"}
if(sc.kind==="contact"){vis='<div class="cardcontact"><img src="'+avatars.G+'" alt="GGYU的头像"><h3>GGYU</h3>'+(state.done?'<div class="contact-done">✓ 已成为好友</div><div class="smallnote">联系人备注　宋江</div>':last?'<button class="primary accent" onclick="act()">添加好友</button>':'<div class="smallnote">kakao talk联系人</div>')+'</div>';if(last&&!state.done)label="添加好友"}
if(sc.kind==="record"){vis='<div class="event-card"><img src="'+assets.meet+'" alt="录制见面会示意"><span class="recording"><i class="rec-dot"></i>'+(state.done?"已保存":state.i>=2?"REC 00:0"+Math.min(6,state.i):"相机")+'</span>'+(last&&!state.done?'<div class="floating"><button class="primary accent" onclick="act()">结束录像并保存</button></div>':"")+'</div>';if(last&&!state.done)label="保存录像"}
if(sc.kind==="receipt"){vis='<div class="event-card"><img src="'+assets.beef+'" alt="韩牛餐厅"><div class="floating bill"><h3>'+(state.done?"已结账":"韩牛店 · 账单")+'</h3><p>'+(state.done?"✓ 已完成游戏内付款":"两人用餐")+'</p>'+(state.done?"":last?'<button class="primary accent" onclick="act()">悄悄结账</button>':"")+'</div></div>';if(last&&!state.done)label="悄悄结账"}
if(sc.kind==="rename"){vis='<div class="cardcontact"><img src="'+avatars.G+'" alt="GGYU的头像"><h3>GGYU</h3><div class="rename-label">好友备注</div><div class="remark-change">'+(state.done?'<span class="former-name">宋江</span><span>→</span><b>Q빙</b>':last?'<b>宋江</b><span>→</span><b>Q빙</b>':'<b>宋江</b>')+'</div>'+(state.done?'<div class="contact-done">✓ 已保存</div>':last?'<button class="primary accent" onclick="act()">保存新备注</button>':"")+'</div>';if(last&&!state.done)label="保存新备注"}
if(sc.kind==="cake"){
 vis='<div class="event-card"><img src="'+assets.cake520+'" alt="23岁生日蛋糕">'+(last?'<div class="floating cake-float"><h3>'+(state.done?"生日快乐，Ricky！":"许好愿了吗？")+'</h3>'+(state.done?'<span class="status-note">蜡烛吹灭了</span>':'<button class="primary accent" onclick="act()">吹蜡烛</button>')+'</div>':"")+'</div>';if(last&&!state.done)label="吹蜡烛";
}
if(sc.kind==="voucher"){
 if(state.i>=3){vis='<div class="voucher-scene">'+wishCard(state.done) +(last&&!state.done?'<button class="primary accent" onclick="act()">收下愿望券</button>':"")+'</div>'}
 if(last&&!state.done)label="收下愿望券";
}
if(sc.kind==="redeem"){
 if(state.i>=3){vis='<div class="voucher-scene">'+wishCard(true)+(last&&!state.done?'<button class="primary accent" onclick="act()">使用愿望券</button>':"")+'</div>'}
 if(last&&!state.done)label="使用愿望券";
}
return vis+dialog(k,t)+controls(label)}
function wishCard(collected=false,compact=false){
 return '<div class="wish-card'+(compact?' compact':'')+(state.wishUsed?' used':'')+'"><div class="wish-top"><span>HAPPY BIRTHDAY</span><span>2027.05.20</span></div><div class="wish-title">生日愿望券</div><div class="wish-sub">TO. Ricky</div><div class="wish-terms">只要我能做到，<br>就帮你实现一个愿望。</div><div class="wish-bottom"><span>可兑现一次</span><b>FROM. Qbing</b></div>'+(collected?'<div class="wish-status">'+(state.wishUsed?'已使用 · 保留纪念':'未使用 · 已收藏')+'</div>':'')+'</div>'
}
function historyclip(sc){
 const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done,shown=state.done;
 let vis;
 if(shown&&sc.reactionArt&&state.i>=sc.reactionAt){
  vis=art(sc.reactionArt);
 }else if(shown&&sc.textOnly){
  vis='<div class="clip-stage clip-text"><span class="clip-tag">旧视频 · 文字回放</span><div><span class="clip-play-glyph">▶</span><h3>'+esc(sc.clipTitle)+'</h3><p>表演课：一场努力演得很伤心的离别。</p></div></div>';
 }else if(shown){
  vis='<div class="event-card clip-stage"><img src="'+assets[sc.art]+'" alt="'+esc(sc.clipTitle)+'"><span class="clip-tag">旧视频 · 插画回放</span><span class="clip-caption">'+esc(sc.clipSummary)+'</span></div>';
 }else{
  vis='<div class="clip-stage clip-preview"><span class="clip-tag">第'+esc(sc.round)+'轮</span><div><span class="clip-play-glyph">▶</span><h3>'+esc(sc.clipTitle)+'</h3>'+(waiting?'<button class="primary accent" onclick="act()">播放旧视频</button>':'')+'</div></div>';
 }
 return vis+dialog(k,t)+controls(waiting?"播放旧视频":state.i===sc.lines.length-1?"下一轮":"继续")
}
function football(sc){
 const [k,t]=entry(sc),waiting=state.i===2&&state.choice<0,goal=state.i>=3;
 let vis='<div class="event-card game-card"><img src="'+assets.football+'" alt="两人一起玩足球游戏"><div class="scoreboard"><span>Ricky一方</span><b>'+(goal?'1 : 0':'0 : 0')+'</b><span>对手</span></div>'+(waiting?'<div class="floating play-options"><h3>最后一次进攻！</h3><div class="kick-choices"><button class="primary accent" onclick="kick(0)">直接射门</button><button class="secondary" onclick="kick(1)">传球配合</button></div></div>':"")+'</div>';
 return vis+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续",!waiting)
}
function ricecake(sc){
 const [k,t]=entry(sc),waiting=state.i===2&&state.choice<0;
 let vis='<div class="event-card"><img src="'+assets.cook5+'" alt="一家人一起做松饼（송편）">'+(waiting?'<div class="floating play-options"><h3>做一个松饼</h3><div class="kick-choices"><button class="primary accent" onclick="makeRicecake(0)">捏成半月形</button><button class="secondary" onclick="makeRicecake(1)">捏得圆滚滚</button></div></div>':state.i===3?'<span class="camerafooter">'+(state.choice===0?"半月形":"圆滚滚")+'</span>':"")+'</div>';
 return vis+dialog(k,t)+controls(state.i===sc.lines.length-1?"下一场":"继续",!waiting)
}
function hold7(sc){const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;return art(state.done?sc.revealArt:sc.art)+dialog(k,t)+controls(waiting?"牵住他的手":state.i===sc.lines.length-1?"下一场":"继续")}
function pairavatar(sc){const [k,t]=entry(sc),last=state.i===sc.lines.length-1;const paired=state.done;const card=(key,name,desc)=>'<div class="pair-card"><img src="'+avatars[key]+'" class="photo-sharp" alt="'+esc(desc)+'"><strong>'+esc(name)+'</strong></div>';let vis='<div class="pair-wrap"><h3>头像预览</h3><div class="pair-cards">'+card('G_alt','Q빙','玻璃后的小狗')+card('R_alt','Ricky','玻璃后的小猫')+'</div><div class="smallnote">'+(paired?'已保存':'更换Ricky的头像')+'</div></div>';return vis+dialog(k,t)+controls(last&&!paired?"保存头像":last?"下一场":"继续")}
function fade8(sc){const [k,t]=entry(sc);return '<div class="fade8-stage'+(state.i>0?' faded':'')+'"><img src="'+assets[sc.art]+'" alt="冬夜慢慢淡出"></div>'+dialog(k,t)+controls(state.i===sc.lines.length-1?"第二天":"继续")}
function farewell8(sc){const [k,t]=entry(sc),waiting=state.i===sc.revealAt&&!state.done;return art(state.done?sc.revealArt:sc.art)+dialog(k,t)+controls(waiting?"跟他一起回家":state.i===sc.lines.length-1?"结束本章":"继续")}

function cover(){const played=progress.completed.R||progress.completed.H;return '<div class="cover release-cover"><div class="cover-poster"><img src="'+releaseArt.cover+'" alt="AND, LOVE DOUBLE." width="1024" height="1536"></div><div class="cover-text"><p class="nickname7">作者口语赐汉字俗名《倍倍爱》</p><div class="buttons">'+(saved?'<button class="primary accent" onclick="resume()">继续上次进度</button><button class="secondary" onclick="restartStory()">从序章重新开始</button>':'<button class="primary accent" onclick="startStory()">开始故事</button>')+(played?'<button class="secondary" onclick="newWorldPrompt()">开启新周目</button>':'')+(bothHE()?'<button class="secondary" onclick="reviewMenu()">章节回看</button>':'')+(progress.unlocked.R&&progress.entries[startB]?'<button class="secondary" onclick="openUnlockedExtra(\'R\')">Ricky · 隐藏章节</button>':'')+(progress.unlocked.H&&progress.entries[startHX]?'<button class="secondary" onclick="openUnlockedExtra(\'H\')">章昊 · 隐藏章节</button>':'')+thanksButton()+'</div><p class="smallnote">进度保存在当前浏览器。请使用同一链接和浏览器继续阅读。</p></div></div>'}
function routes(){return '<div class="center"><h2>请选择主角</h2><p class="route-note">选择后将以该主角的视角完成故事。通关后可选择另一位主角；若想提前切换，请在首页确认放弃当前进度，从序章重新开始。</p><div class="route-picker"><button class="route-card" onclick="route(\'R\')"><div><img src="'+assets.cast+'" alt="Ricky" class="cast-crop r"></div><strong>Ricky</strong></button><button class="route-card" onclick="route(\'H\')"><div><img src="'+assets.cast+'" alt="章昊" class="cast-crop h"></div><strong>章昊</strong></button></div><div><button class="secondary" onclick="back()">上一步</button></div></div>'}
function ending1(){return '<div class="center"><div class="edition">CHAPTER 01 · END</div><h2>第01章结束</h2><div><button class="primary accent" onclick="go(start2)">继续第二章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending2(){return '<div class="center"><div class="edition">CHAPTER 02 · END</div><h2>第02章结束</h2><div class="event-card end-art"><img src="'+assets.football+'" alt="两人一起打游戏"></div><div><button class="primary accent" onclick="go(start3)">继续第三章</button> <button class="secondary" onclick="album()">查看相册</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending3(){return '<div class="center"><div class="edition">CHAPTER 03 · END</div><h2>第03章结束</h2><div class="event-card end-art"><img src="'+assets.dinner520+'" alt="五人聚餐"></div><div><button class="primary accent" onclick="go(start4)">继续第四章</button> <button class="secondary" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending4(){return '<div class="center"><div class="edition">CHAPTER 04 · END</div><h2>第04章结束</h2><div class="event-card end-art"><img src="'+assets.rest4+'" alt="客厅安静下来"></div><div><button class="primary accent" onclick="go(start5)">继续第五章</button> <button class="secondary" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending5(){return '<div class="center"><div class="edition">CHAPTER 05 · END</div><h2>第05章结束</h2><div class="event-card end-art"><img src="'+assets.alone5+'" alt="深夜独自坐在客厅"></div><div><button class="primary accent" onclick="go(start6)">继续第六章</button> <button class="secondary" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending6(){return '<div class="center"><div class="edition">CHAPTER 06 · END</div><h2>第06章结束</h2><div class="event-card end-art"><img src="'+assets.morning6+'" alt="清晨拿起手机"></div><div><button class="primary accent" onclick="go(start7)">继续第七章</button> <button class="secondary" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending7(){return '<div class="center"><div class="edition">CHAPTER 07 · END</div><h2>第07章结束</h2><div class="event-card end-art"><img src="'+assets.hands7+'" alt="两个人牵着手"></div><div><button class="primary accent" onclick="go(start8)">继续第八章</button> <button class="secondary" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function ending(){const eligible=state.affinity>=threshold("R");return '<div class="center he8-wrap"><div class="edition">RICKY · HAPPY ENDING</div><h2 class="he8">Ricky主线 · 完</h2><div class="event-card end-art end8-art"><img src="'+assets.home8+'" alt="主线结局插画"></div><div><button class="secondary" onclick="album()">查看相册与道具</button></div>'+(eligible?'<div class="smallnote">隐藏章节已解锁！因为你在故事中与昇彦建立了更深的友情，一段额外的故事正在等待你。</div><div><button class="primary accent" onclick="enterBusan()">进入隐藏章节</button></div>':'<div class="smallnote">本次未达到隐藏章节解锁条件。下次游玩时，多和昇彦互动吧。</div>')+'<div><button class="secondary" onclick="restartStory()">从序章重新游玩</button><button class="secondary" onclick="openHome()">回到首页</button></div>'+(bothHE()?'<div><button class="secondary" onclick="reviewMenu()">章节回看</button></div>':'')+'</div>'}
function enterBusan(){if(state.s===endR&&state.affinity>=hiddenThreshold)go(startB)}
function endingB(){return '<div class="center he8-wrap"><div class="edition">RICKY · EXTRA STORY END</div><h2 class="he8">隐藏章节 · 完</h2><div class="event-card end-art end8-art"><img src="'+assets.nightB+'" alt="三人广安里夜景合照"></div><div class="smallnote">隐藏章节 · 完</div><div><button class="primary accent" onclick="album()">查看相册与道具</button></div><div><button class="secondary" onclick="openHome()">回到首页</button></div></div>'}
function render(persist=true){const sc=screens[state.s];const isPov=!!state.povNotice||sc?.kind==="hExTransition";
$("stage").className="stage"+(isPov?" pov-stage":"");
$("content").className="content "+(isPov?"scene-pov":!sc?"scene-cover":sc.kind==="chat"?"scene-chat":sc.kind==="vn"?"scene-vn":"scene-other");
updateSaveWarning();$("minor").textContent=reviewSession?"章节回看 · "+chapterLabel(state.s):chapterLabel(state.s)||"";$("sceneLabel").textContent=isPov?"":chapterLabel(state.s)||"欢迎";$("sceneTime").textContent=isPov?"":sc?.time||"";const ratio=state.s<0?0:state.s>=startHX?(state.s===endHX?1:(state.s-startHX+(state.i+1)/maxLines(sc))/hiddenHao.length):state.s>=startH6?(state.s===endH6?1:(state.s-startH6+(state.i+1)/maxLines(sc))/chapterH6.length):state.s>=startH5?(state.s===endH5?1:(state.s-startH5+(state.i+1)/maxLines(sc))/chapterH5.length):state.s>=startH4?(state.s===endH4?1:(state.s-startH4+(state.i+1)/maxLines(sc))/chapterH4.length):state.s>=startH3?(state.s===endH3?1:(state.s-startH3+(state.i+1)/maxLines(sc))/chapterH3.length):state.s>=startH2?(state.s===endH2?1:(state.s-startH2+(state.i+1)/maxLines(sc))/chapterH2.length):state.s>=startH?(state.s===endH?1:(state.s-startH+(state.i+1)/maxLines(sc))/chapterH1.length):state.s>=startB?(state.s===endB?1:(state.s-startB+(state.i+1)/maxLines(sc))/hiddenBusan.length):state.s===endR||state.s===end1||state.s===end2||state.s===end3||state.s===end4||state.s===end5||state.s===end6||state.s===end7?1:state.s===5?1:state.s<5?(state.s+(state.i+1)/maxLines(sc))/5:state.s<end1?(state.s-startR+(state.i+1)/maxLines(sc))/chapter.length:state.s<end2?(state.s-start2+(state.i+1)/maxLines(sc))/chapter2.length:state.s<end3?(state.s-start3+(state.i+1)/maxLines(sc))/chapter3.length:state.s<end4?(state.s-start4+(state.i+1)/maxLines(sc))/chapter4.length:state.s<end5?(state.s-start5+(state.i+1)/maxLines(sc))/chapter5.length:state.s<end6?(state.s-start6+(state.i+1)/maxLines(sc))/chapter6.length:state.s<end7?(state.s-start7+(state.i+1)/maxLines(sc))/chapter7.length:(state.s-start8+(state.i+1)/maxLines(sc))/chapter8.length;$("meter").style.width=Math.max(0,Math.min(1,ratio))*100+"%";
if(!sc){$("content").innerHTML=cover();return}
if(state.povNotice){$("content").innerHTML=perspectivePage(state.povNotice);if(persist){markRead();autoSave()}return}
if(reviewSession&&(sc.kind.startsWith("end")||sc.kind==="routes")){$("content").innerHTML='<div class="center"><h2>回看结束</h2><button class="primary" onclick="endReview()">返回当前进度</button></div>';return}
const previouslyCleared=allClear();recordCompletion();
let fn={routes,routesUnused:routes,end1:ending1,end2:ending2,end3:ending3,end4:ending4,end5:ending5,end6:ending6,end7:ending7,end:ending,endB:endingB,endH1:endingH1,endH2:endingH2,endH3:endingH3,endH4:endingH4,endH5:endingH5,endH6:endingH6,endHX:endingHX,hExTransition,hExRecord,hExVideo,hExPulse,hExCredits,hExRelease,hExDance,hExFilm,hPairNotice,hPetPrep,hPetMeet,hCompare,hSongLive,hConfess,hRestoreAvatar,hWatchCake,hObserveVoucher,hLesson,hSplitLive,hBed,chat,vn,live,hLive,hContact,hAvatar,hPrep,hCall,highbye:event,photo:event,contact:event,record:event,receipt:event,rename:event,cake:event,voucher:event,redeem:event,historyclip,football,ricecake,hold7,pairavatar,fade8,farewell8}[sc.kind];$("content").innerHTML=fn(sc)+([endR,endH6,endB,endHX].includes(state.s)?thanksButton():"");const c=$("chat");if(c)c.scrollTop=c.scrollHeight;addLog();remember();if(state.s>=startR&&state.s<startH){if(state.s===startR)unlock("home");if(state.s<end1&&sc.art==="studio"&&sc.lines&&state.i>=6)unlock("studio");if(state.s>=start2&&sc.kind==="receipt"&&state.done)unlock("beef");if(state.s>=start2&&sc.art==="cinema"&&state.i>=7)unlock("cinema");if(state.s>=start2&&sc.kind==="football"&&state.choice>=0)unlock("football");if(state.s>=start3&&state.s<end3&&sc.art==="dinner520")unlock("dinner520");if(state.s>=start4&&state.wishUsed&&sc.art==="comfort4"&&sc.kind==="vn"&&state.i>=14)unlock("comfort4");if(state.s>=start4&&sc.art==="rest4"&&sc.title==="今天就睡这儿"&&state.i>=6)unlock("rest4");if(state.s>=start5&&sc.art==="project5"&&state.i>=1)unlock("project5");if(state.s>=start5&&sc.kind==="ricecake"&&state.choice>=0)unlock("cook5");if(state.s>=start5&&sc.title==="一家人一起吃饭"&&state.i>=15)unlock("meal5");if(state.s>=start6&&sc.art==="studio6"&&state.i===sc.lines.length-1)unlock("studio6");if(state.s>=start6&&sc.art==="dream6"&&state.i>=5)unlock("dream6");if(state.s>=start7&&sc.revealArt==="hug7"&&state.i>=sc.revealAt+2)unlock("hug7");if(state.s>=start8){if(sc.art==="cafe8"&&state.i>=3)unlock("cafe8");if(sc.art==="shop8"&&state.i>=11)unlock("shop8");if(sc.art==="cinema8"&&state.i>=11)unlock("cinema8");if(sc.title==="还有什么没做"&&entry(sc)?.[1]==="Rick，我现在可以亲你吗？")unlock("street8");if(sc.kind==="chat"&&entry(sc)?.[1]==="@WORK8")unlock("studio8");}if(sc.kind==="photo"&&state.done)unlock("trio")}
if(state.s>=startB&&state.s<startH){if(sc.kind==="chat"&&entry(sc)?.[1]==="@SNAPBUSAN")unlock("snapB");if(sc.kind==="chat"&&entry(sc)?.[1]==="@NIGHTBUSAN")unlock("nightB");if(sc.kind==="vn"&&state.i===sc.lines.length-1&&["soupB","cafeB","beachB","streetB","nightB"].includes(sc.art))unlock(sc.art)}
if(state.s>=startH&&state.s<endH&&sc.kind==="vn"&&state.i===sc.lines.length-1&&["hSteak","hMala","hNight"].includes(sc.art))unlock(sc.art);
if(state.s>=startH&&entry(sc)?.[1]==="@HCAT")unlock("hCat");if(state.s>=startH&&entry(sc)?.[1]==="@HDOG")unlock("hDog");
if(state.s>=startH2&&state.s<endH2){
 const e=entry(sc)?.[1];
 if(e==="@H2SET")unlock("h2Set");
 if(e==="@PHOTO")unlock("trio");
 if(e==="@VIDEO")unlock("record");
 if(sc.kind==="hPrep"&&state.hChecks.length===3)unlock("h2Desk");
 if(sc.kind==="hCall"&&state.done&&state.i===sc.lines.length-1){unlock("h2CallY");unlock("h2CallH");}
}
if(state.s>=startH3&&state.s<endH3){
 const last=state.i===maxLines(sc)-1;
 if(sc.sharedEventId==="R03-S05"&&last)unlock("dinner520");
 if(sc.kind==="hWatchCake"&&state.done)unlock("h3CakeOut");
 if(sc.sharedEventId==="R03-S09"&&last)unlock("h3Listen");
 if(sc.kind==="historyclip"&&sc.reactionArt&&state.done&&last)unlock(sc.reactionArt);
 if(sc.art==="h3Exit"&&last)unlock("h3Exit");
}
if(state.s>=startH4&&state.s<endH4){
 const last=state.i===maxLines(sc)-1;
 if(sc.title==="章老师"&&last)unlock("h4Class");
 if(sc.kind==="hLesson"&&state.hChecks.length===sc.cards.length)unlock("h4Notes");
 if(sc.art==="h4Arrival"&&last)unlock("h4Arrival");
 if(sc.kind==="hSplitLive"&&last&&state.done)unlock("h4StreamRoom");
 if(sc.kind==="hBed"&&last)unlock("h4Bed");
 if(sc.title==="你真的会做饭啊？"&&last)unlock("h4Cook");
 if(sc.title==="怎么这么好吃"&&last)unlock("h4Meal");
}
if(state.s>=startH5&&state.s<endH5){
 const last=state.i===maxLines(sc)-1;
 
 if(sc.kind==="hSongLive"&&state.done&&last){unlock("h5Song");unlock("h5Watch");}
 if(sc.kind==="hConfess"&&state.done&&last){unlock("h5CallY");unlock("h5CallH");}
 if(sc.title==="早上醒来的第一件事"&&last)unlock("h5Morning");
}
if(state.s>=startH6&&state.s<endH6){
 const e=entry(sc)?.[1],last=state.i===maxLines(sc)-1;
 if(e==="@H6HSELF")unlock("h6SelfH");if(e==="@H6YSELF")unlock("h6SelfY");
 if(e==="@VIDEO"&&state.watched)unlock("record");
 if(last&&["h6Dinner","h6Durian","h6Songpyeon","h6Brothers","h6Hands","h6Studio","h6Date","h6Mala"].includes(sc.art))unlock(sc.art);
 if(sc.kind==="hPetPrep"&&state.hChecks.length===sc.cards.length)unlock("h6PetPrep");
 if(sc.kind==="hPetMeet"&&state.done&&last)unlock("h6Pets");
}
if(state.s>=startHX&&state.s<endHX){
 const e=entry(sc)?.[1],last=state.i===maxLines(sc)-1;
 if(e==="@SNAPBUSAN")unlock("snapB");
 if(e==="@HXDEMO")unlock("hxSea");
 if(e==="@HXUPDATE")unlock("hxUpdate");
 if(e==="@HXCHALLENGE")unlock("hxFilm");
 if(last&&["hxSea","hxRecorder","hxMemory","hxWatch","hxBooth","hxSession","hxPaper","hxDinner","hxDance","hxFilm","hxChoreo"].includes(sc.art)&&!["hExTransition","hExCredits","hExDance","hExFilm"].includes(sc.kind))unlock(sc.art);
 if(sc.kind==="hExCredits"&&state.hChecks.length===sc.cards.length)unlock("hxPaper");
 if(sc.kind==="hExDance"&&state.hChecks.length===sc.cards.length)unlock("hxDance");
 if(sc.kind==="hExFilm"&&state.hChecks.length===sc.checks.length)unlock("hxFilm");
 if(sc.kind==="hExRelease"&&state.done)unlock("hxSongCredit");
}
if(persist){markRead();autoSave();if(!previouslyCleared&&allClear())showThanks()}}
let timer=null,media=null;function stopMedia(){if(timer){clearInterval(timer);timer=null}media=null}function openModal(title,body){stopSkip();stopMedia();$("modTitle").textContent=title;$("modalBody").innerHTML=body;if(!$("modal").open)$("modal").showModal()}function closeModal(){stopMedia();$("modal").close()}
const albumNames={hxSongCredit:"正式音源 · 共同创作署名（剧情卡）",hxSea:"釜山海边 · 冬日歌曲录制",hxRecorder:"录制准备 · 剧情CG",hxMemory:"练习室 · 三人共同写歌",hxWatch:"和维辰分享新版本 · 剧情CG",hxBooth:"昇彦正式录音 · 剧情CG",hxSession:"再次一起改歌 · 剧情CG",hxPaper:"共同创作者 · 剧情CG",hxUpdate:"收到好消息 · 工作花絮插画",hxDinner:"五人庆祝原创单曲 · 剧情CG",hxDance:"副歌挑战舞 · 剧情CG",hxFilm:"奎彬掌镜 · 剧情CG",hxChoreo:"维辰的编舞工作 · 剧情CG",h6Dinner:"第一次以男朋友的身份 · 剧情CG",h6Durian:"哥最喜欢的榴莲 · 剧情CG",h6SelfH:"章昊的自拍 · 剧情插画",h6SelfY:"维辰的自拍 · 剧情插画",h6Songpyeon:"一起做松饼 · 剧情CG",h6Brothers:"兄弟间的心事 · 剧情CG",h6Hands:"一路牵手回家 · 剧情CG",h6Studio:"韩老师下课了 · 剧情CG",h6Date:"冬夜红豆鲫鱼饼 · 剧情CG",h6Mala:"金韩兄弟约饭 · 剧情CG",h6PetPrep:"一起准备 · 剧情CG",h6Pets:"猫狗初见 · 结局CG",h5Song:"像初雪一样靠近你 · 告白曲CG",h5Watch:"屏幕另一边 · 剧情CG",h5CallY:"告白 · 维辰 · 剧情CG",h5CallH:"告白 · 章昊 · 剧情CG",h5Morning:"告白次日 · 剧情CG",h4Class:"中文一对一 · 剧情CG",h4Notes:"宝宝，怎么说？ · 课堂笔记CG",h4Arrival:"第一次留宿 · 剧情CG",h4StreamRoom:"屏幕里，屏幕外 · 剧情CG",h4Bed:"第一次睡前道晚安 · 剧情CG",h4Cook:"维辰第一次下厨 · 剧情CG",h4Meal:"以后想吃什么就告诉我 · 剧情CG",h3CakeOut:"520 · 一起庆祝生日 · 剧情CG",h3Listen:"520 · 维辰听章昊讲过去 · 剧情CG",h3React:"520 · 黑历史交换大会 · 剧情CG",h3Exit:"520 · 五人聚餐散场 · 剧情CG",h2Set:"拍摄间隙 · 工作花絮插画",h2Desk:"沟通前的笔记 · 剧情CG",h2CallY:"第一次睡前视频 · 维辰 · 剧情CG",h2CallH:"第一次睡前视频 · 章昊 · 剧情CG",hSteak:"第一次约饭 · 西餐厅",hMala:"第二次约饭 · 麻辣烫",hNight:"晚餐后一起走",hCat:"维辰发来的小猫视频 · 插画",hDog:"章昊发来的小狗视频 · 插画",home:"首尔的追剧夜晚",studio:"第一次工作相识",trio:"见面会1对2合照",record:"见面会录像",beef:"韩牛店",cinema:"电影散场前",football:"今天先来一局",dinner520:"520 · 五人聚餐",cake520:"23岁生日",wish:"生日愿望券",dogphoto4:"奎彬发来的小狗照片（故事插画）",comfort4:"愿望",rest4:"安静的一夜",project5:"三扇窗 · 设计稿示意",cook5:"一起做松饼",meal5:"秋夕 · 家庭餐桌",studio6:"新作品",dream6:"梦里的那只手",hands7:"终于牵住了",hug7:"再抱一会儿",cafe8:"第一次约会 · 四杯饮料",shop8:"帮你整理衣领",cinema8:"这次一起看",street8:"冬夜",studio8:"平面拍摄工作照（故事插画）",home8:"此刻 · 一起回家",snapB:"Ricky与昇彦 · 奎彬拍摄",soupB:"釜山 · 猪肉汤饭",cafeB:"海边咖啡店",beachB:"广安里 · 猫猫拳",streetB:"傍晚的街道",nightB:"04z · 广安里夜景合照"};
function showImage(k){if(k==="hxSongCredit"){openModal("共同创作署名",'<div class="hx-release"><div class="hx-release-top"><img src="'+assets.hxSea+'" alt="海边画面"><div><small>新单曲 · 正式发行</small><h3>冬日歌曲</h3><p>刘昇彦 · Solo</p></div></div><div class="hx-release-credits"><b>创作者信息</b><div><span>共同创作</span><strong>章昊 · 刘昇彦 · Ricky</strong></div><div><span>演唱</span><strong>刘昇彦</strong></div><small>歌曲发行收藏卡（剧情内虚构）</small></div></div>');return;}if(k==="wish"){openModal("生日愿望券",wishCard(true));return;}openModal(albumNames[k]||"查看图片",'<img class="'+((k==="trio"||k==="dogphoto4"||k==="studio8")?"photo-sharp":"atmosphere")+'" style="display:block;width:100%;border-radius:8px" src="'+assets[k]+'" alt="'+esc(albumNames[k])+'">')}
function album(){const collected=editorMode?state.album:[...new Set([...progress.album,...(!reviewSession?state.album:[])])];openModal("相册与道具",collected.length?'<div class="album-grid">'+collected.map(k=>k==="wish"?'<button class="thumb-card wish-thumb" onclick="showImage(\'wish\')">'+wishCard(true,true)+'<span>生日愿望券 · '+((state.album.includes("wish")?state.wishUsed:progress.wishUsed)?"已使用":"未使用")+'</span></button>':'<button class="thumb-card" onclick="'+(k==="record"?"playMedia(\'record\')":"showImage(\'"+k+"\')")+'"><img class="'+((k==="trio"||k==="dogphoto4"||k==="studio8")?"photo-sharp":"atmosphere")+'" src="'+assets[k==="record"?"meet":k==="hxSongCredit"?"hxSea":k]+'" alt=""><span>'+esc(albumNames[k])+'</span></button>').join("")+'</div>':'<p>故事中的图片、录像与道具会在这里收集。</p>')}
const trailerShots=[{end:1,text:"2027 SPRING\nNEW BL DRAMA"},{end:2.5,img:"roof"},{end:4,img:"hall",text:"越是靠近，越不知道什么才是真的。"},{end:5.5,img:"rain"},{end:6.8,img:"near"},{end:8.5,img:"poster"}];
const recShots=[{end:1.5,img:"meet",text:"Ricky：奎彬啊——"},{end:3.5,img:"meet",text:"亲一下维辰的脸颊吧！！"},{end:6,img:"meet",text:"奎彬亲了一下维辰的脸颊。\n观众们欢呼起来。"}];
function playMedia(type){const record=type==="record";openModal(record?"见面会录像（插画示意）":"《近于谎言》官方预告",'<div class="media-view"><img id="mi" alt=""><div class="media-sub" id="mt"></div></div><div class="media-progress"><i id="mp"></i></div><div class="media-buttons"><button class="secondary" id="pauseMedia">暂停</button><button class="secondary" id="replayMedia">重播</button><button class="primary" onclick="closeModal()">返回</button></div>');if(!record||(state.s>=startH2&&entry(screens[state.s])?.[1]==="@VIDEO")){state.watched=true;if(record&&state.s>=startH6)unlock("record");autoSave()}media={type,t:0,playing:true,shots:record?recShots:trailerShots,total:record?6:8.5};const paint=()=>{if(!media)return;const sh=media.shots.find(x=>media.t<x.end)||media.shots.at(-1);const im=$("mi");if(sh.img){if(im.getAttribute("src")!==assets[sh.img])im.src=assets[sh.img];im.style.display="block"}else{im.style.display="none";im.removeAttribute("src")}$("mt").textContent=sh.text||"";$("mp").style.width=(media.t/media.total*100)+"%";$("pauseMedia").textContent=media.t>=media.total?"重播":media.playing?"暂停":"继续播放"};$("pauseMedia").onclick=()=>{if(!media)return;if(media.t>=media.total){media.t=0;media.playing=true}else media.playing=!media.playing;paint()};$("replayMedia").onclick=()=>{media.t=0;media.playing=true;paint()};paint();timer=setInterval(()=>{if(media&&media.playing){media.t=Math.min(media.total,media.t+.05);if(media.t===media.total)media.playing=false;paint()}},50)}
$("closeModal").onclick=closeModal;$("modal").addEventListener("close",stopMedia);
$("menuHome").onclick=openHome;$("menuHistory").onclick=()=>openModal("剧情回顾",((bothHE()||editorMode)&&!reviewSession?'<div style="margin-bottom:12px"><button class="secondary" onclick="reviewMenu()">章节回看</button></div>':'')+'<div class="history-body">'+(state.log.length?state.log.map(t=>'<div class="history-line">'+esc(t)+'</div>').join(""):"尚无剧情记录")+'</div>');$("menuAlbum").onclick=album;$("menuSave").onclick=()=>{if(reviewSession||editorMode){toast("回看不改变正式存档");return}if(state.s<0){toast(saveError?"保存失败：浏览器存储受限":saved?"已有上次进度":"尚无进度");return}autoSave();toast(saveError?"保存失败：浏览器存储受限":"当前进度已保存")};
if($("menuSkip"))$("menuSkip").onclick=fastForward;
document.addEventListener("keydown",e=>{if(thanksOpen||$("modal").open||["BUTTON","SELECT","INPUT"].includes(document.activeElement.tagName))return;if(e.key==="ArrowRight"&&state.s>=0){e.preventDefault();const b=$("content").querySelector(".controls .primary");if(b&&!b.disabled)b.click()}if(e.key==="ArrowLeft"){e.preventDefault();back();}});
render(false);

