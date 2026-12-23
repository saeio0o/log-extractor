'use strict';
const $=id=>document.getElementById(id);
const STATUS_FIELDS=[['inner','💭','INNER THOUGHTS'],['relationship','👥','RELATIONSHIP'],['todo','💌','TO-DO LIST'],['tmi','💬','TMI'],['interview','📝','INTERVIEW'],['love','💘','DO YOU LOVE ME?']];
const reversePairs=['heimdall','teddy'];
const defaults={photoLayoutDefaultV30:true,autoLengthDefaultV29:true,statusBarWidthDefaultV27:true,statusSpacingDefaultV26:true,statusSpacingDefaultV25:true,statusLineDefaultV24:true,statusLine:1.6,statusBarDefaultV23:true,statusBarWidth:3,statusBarGap:18,statusBarAuto:true,statusBarColor:'#999999',neutralStatusBorderV19:true,roleOrderV17:true,basicHighlightColor:'#F1F1F1',statusRuleGap:18,statusLabelGap:5,statusHidden:'[]',statusDetect:true,statusMode:'include',statusStyle:'bar',statusFields:STATUS_FIELDS.map(f=>f[0]).join(','),statusBefore:30,statusAfter:30,statusGap:16,statusPad:16,statusPadX:16,statusOuterX:0,statusSize:13,statusNameSize:11,statusHeadingAuto:true,statusHeadingColor:'#808080',statusBodyColor:'#333333',statusBorderColor:'#E0E0E0',font:'pretendard',verticalAlign:'center',nameSize:10.5,photoGap:30,portraitTextSize:12,translationGray:true,showTitle:false,titleText:'',titleSize:18,titleAlign:'left',titleDefaultV2:true,titleColor:'#303541',titleHighlight:false,titleHighlightUseA:true,titleHighlightColor:'#EEEEEE',titlePages:'first',showHeader:false,headerText:'',headerSize:10,headerColor:'#9ca3af',pageNumberPosition:'bottom',pageNumberSize:10,pageNumberColor:'#b9b9b9',footerSize:11,footerAlign:'center',footerBottom:26,footerBottomDefaultV2:true,squarePortrait:true,autoDialogue:true,autoSpeaker:false,autoEmphasis:true,emphasisStyle:'highlight',autoHighlightMode:'default',autoHighlightCustomColor:'#EEEEEE',wrapMode:'word',pair:'none',manualPalette:'',highlightStyle:'thin',size:14,line:1.8,gap:24,tracking:-0.25,align:'left',dialogueBold:false,dialogueBar:false,dialogueStyle:'plain',avatarShape:'circle',avatarSize:40,coupleFooter:false,footerColor:'#b9b9b9',footerText:'',hideQuotes:true,indent:false,bodyColor:'#808080',dialogueColor:'#000000',barColor:'#a5aeb9',aColor:'#999999',bColor:'#999999',cColor:'#999999',rColor:'#999999',rHighlightColor:'#EEEEEE',highlight:'#EEEEEE',aHighlightColor:'#EEEEEE',bHighlightColor:'#EEEEEE',cHighlightColor:'#EEEEEE',bgColor:'#ffffff',transparent:false,bgFit:'cover',bgFocusX:50,bgFocusY:50,bgZoom:100,overlay:0,ratio:'auto',width:600,height:1067,padX:48,padY:52,pageNumbers:false,scale:3,preset:'default'};
const previousPalettes={default:{barColor:'#a5aeb9',aColor:'#527f9d',bColor:'#af6483',highlight:'#f7e7a9'},eden:{barColor:'#8fbad5',aColor:'#527f9d',bColor:'#b76a87',highlight:'#f7dfe8'},smolder:{barColor:'#83b4a1',aColor:'#507e6e',bColor:'#8668aa',highlight:'#e5d9f3'},liam:{barColor:'#91b8df',aColor:'#555c68',bColor:'#5c89b2',highlight:'#d9eaf8'},hugo:{barColor:'#eeb18b',aColor:'#ba7750',bColor:'#98802e',highlight:'#f8e9b6'}};
const presets={"default":{"barColor":"#a5aeb9","aColor":"#999999","bColor":"#999999","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#EEEEEE","bHighlightColor":"#EEEEEE","cHighlightColor":"#EEEEEE","dialogueStyle":"plain","autoSpeaker":false,"autoHighlightMode":"default"},"auto":{"barColor":"#a5aeb9","aColor":"#999999","bColor":"#999999","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#EEEEEE","bHighlightColor":"#EEEEEE","cHighlightColor":"#EEEEEE","dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"eden":{"barColor":"#a5aeb9","aColor":"#33B0DD","bColor":"#FF8FAB","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#E2F2F8","bHighlightColor":"#FFEAF0","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"smolder":{"barColor":"#a5aeb9","aColor":"#186818","bColor":"#6D2591","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#E0F2E8","bHighlightColor":"#F2EAFA","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"liam":{"barColor":"#a5aeb9","aColor":"#95ACBA","bColor":"#58BDE2","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#EDF3F5","bHighlightColor":"#E7F3FB","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"hugo":{"barColor":"#a5aeb9","aColor":"#FF7B7B","bColor":"#FFC851","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#FFEBE8","bHighlightColor":"#FFF5E1","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"lumiere":{"barColor":"#a5aeb9","aColor":"#777C83","bColor":"#A4ADB8","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#EBEEF0","bHighlightColor":"#F4F5F7","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"luca":{"barColor":"#a5aeb9","aColor":"#C5C2BA","bColor":"#E58B3B","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#F8F3E6","bHighlightColor":"#FFF0E3","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"enzo":{"barColor":"#a5aeb9","aColor":"#7B3F00","bColor":"#E8C64E","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#F7EDE3","bHighlightColor":"#FBF3DE","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"zero":{"barColor":"#a5aeb9","aColor":"#BFC4CB","bColor":"#283A7C","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#E9EDF3","bHighlightColor":"#E9EDF8","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"eli":{"barColor":"#a5aeb9","aColor":"#B57EDC","bColor":"#DC7E9A","cColor":"#85532F","highlight":"#F1F1F1","aHighlightColor":"#F2EAFA","bHighlightColor":"#FFEAF0","cHighlightColor":"#F7EFE5","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"lucas":{"barColor":"#a5aeb9","aColor":"#299FA7","bColor":"#DC7E9A","cColor":"#85532F","highlight":"#F1F1F1","aHighlightColor":"#E3F4F3","bHighlightColor":"#FFEAF0","cHighlightColor":"#F7EFE5","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A","rColor":"#D2A34F","rHighlightColor":"#FFF3DC"},"vance":{"barColor":"#a5aeb9","aColor":"#2D5A27","bColor":"#7F676D","cColor":"#85532F","highlight":"#F1F1F1","aHighlightColor":"#E7F2E5","bHighlightColor":"#F5EDEF","cHighlightColor":"#F7EFE5","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"code":{"barColor":"#a5aeb9","aColor":"#2E2E32","bColor":"#7F676D","cColor":"#85532F","highlight":"#F1F1F1","aHighlightColor":"#ECECEF","bHighlightColor":"#F5EDEF","cHighlightColor":"#F7EFE5","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"karma":{"barColor":"#a5aeb9","aColor":"#B8860B","bColor":"#B80B0B","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#FCF3DF","bHighlightColor":"#FCEAEA","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"syndrome":{"barColor":"#a5aeb9","aColor":"#393C3D","bColor":"#468653","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#ECEFEE","bHighlightColor":"#E7F2E8","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"heimdall":{"barColor":"#a5aeb9","aColor":"#ABBAC6","bColor":"#858298","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#F1F5F8","bHighlightColor":"#EFEAF5","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"teddy":{"barColor":"#a5aeb9","aColor":"#CA5358","bColor":"#B58F73","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#FCEBEC","bHighlightColor":"#F6EDE7","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"catch":{"barColor":"#a5aeb9","aColor":"#986541","bColor":"#393C42","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#F2EBE5","bHighlightColor":"#EBEDF0","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"magnum":{"barColor":"#a5aeb9","aColor":"#939BA4","bColor":"#9564C5","cColor":"#529B56","highlight":"#F1F1F1","aHighlightColor":"#EBEFF0","bHighlightColor":"#F2EAFA","cHighlightColor":"#E5F4E7","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"phantom":{"barColor":"#a5aeb9","aColor":"#50B4DF","bColor":"#365A9F","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#E6F3FA","bHighlightColor":"#E9EDF8","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"},"judas":{"barColor":"#a5aeb9","aColor":"#1B2F5E","bColor":"#232429","cColor":"#999999","highlight":"#F1F1F1","aHighlightColor":"#E9EDF7","bHighlightColor":"#ECECEF","cHighlightColor":"#EEEEEE","dialogueBar":false,"dialogueStyle":"heart","autoSpeaker":true,"autoHighlightMode":"A"}};
const previousHighlightPalettes={"lumiere":{"aHighlightColor":"#ECEEF0","bHighlightColor":"#F5F6F8"},"luca":{"aHighlightColor":"#F2F4F6"},"enzo":{"aHighlightColor":"#F9EBDC","bHighlightColor":"#FFFDDB"},"zero":{"aHighlightColor":"#F6F6F6","bHighlightColor":"#E5E6EE"},"eli":{"aHighlightColor":"#F7EEFF","bHighlightColor":"#FFEFF4","cHighlightColor":"#F0ECEB"},"lucas":{"aHighlightColor":"#E1F5F5","bHighlightColor":"#FFEFF4","cHighlightColor":"#F0ECEB"},"vance":{"aHighlightColor":"#EAF4E8","bHighlightColor":"#F3EBEE","cHighlightColor":"#F0ECEB"},"code":{"aHighlightColor":"#EDEDED","bHighlightColor":"#F3EBEE","cHighlightColor":"#F0ECEB"},"karma":{"aHighlightColor":"#F7EBCD","bHighlightColor":"#FFE1E1"}};
const previousPaletteV20={"luca":{"aColor":"#A9B2BD","aHighlightColor":"#F1F3F5"},"enzo":{"bColor":"#FFEE00","bHighlightColor":"#FFF8DC"},"zero":{"aColor":"#CCCCCC","aHighlightColor":"#F2F2F2"},"eli":{"cColor":"#4B311A","cHighlightColor":"#F5EDE4"},"lucas":{"cColor":"#4B311A","cHighlightColor":"#F5EDE4"},"vance":{"cColor":"#4B311A","cHighlightColor":"#F5EDE4"},"code":{"cColor":"#4B311A","cHighlightColor":"#F5EDE4"}};
const previousPaletteV21={"luca":{"aColor":"#B9B09A"},"zero":{"aColor":"#8290A5"},"enzo":{"bColor":"#BA963A"},"eli":{"cColor":"#B18B68"},"lucas":{"cColor":"#B18B68"},"vance":{"cColor":"#B18B68"},"code":{"cColor":"#B18B68"}};
const previousPaletteV22={"luca":{"aColor":"#C9BEA4"},"zero":{"aColor":"#9EAFBF"},"eli":{"cColor":"#A87951"},"lucas":{"cColor":"#A87951"},"vance":{"cColor":"#A87951"},"code":{"cColor":"#A87951"}};
const previousPaletteV24={"syndrome":{"aColor":"#45494B","bColor":"#628269"},"teddy":{"aColor":"#A88E7D","bColor":"#B85F60"},"catch":{"aColor":"#826651","bColor":"#44474C"},"magnum":{"aColor":"#7F8990","bColor":"#906DB7"},"phantom":{"aColor":"#65ABCC","bColor":"#425E9B"}};
const SAMPLE='*창밖으로는 언제나처럼 새하얀 눈발이 흩날리고 있었다. 에덴은 식탁 위에 두 잔의 커피를 내려놓고, 창백한 겨울빛이 번지는 거실을 바라보았다.*\n\n[A]오늘도 같이 있어 줄 거지?[/A]\n\n*블룸은 그의 손을 천천히 맞잡으며 미소 지었다.*\n\n[B]당연하지. 어디 안 가.[/B]\n\n**그의 곁에는 여전히 사랑하는 아내가 있었다.** 그것으로 충분했다.';
const KEY='maengi-log-studio-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}
let pagePhotos=new Map(),sharedPhoto=null,avatars=new Map(),photoReady=false,photoDBPromise;
let cfg,bg=null,bgURL='',bgName='',pages=[],active=0,zoom=0,renderTimer,toastTimer,renderVersion=0,working=false;
const numKeys=['statusLine','statusBarWidth','statusBarGap','statusLabelGap','statusRuleGap','statusBefore','statusAfter','statusGap','statusPad','statusPadX','statusOuterX','statusSize','statusNameSize','size','line','gap','tracking','overlay','bgFocusX','bgFocusY','bgZoom','width','height','padX','padY','scale','avatarSize','nameSize','photoGap','portraitTextSize','titleSize','headerSize','pageNumberSize','footerSize','footerBottom'];
const boolKeys=['statusBarAuto','statusDetect','statusHeadingAuto','squarePortrait','autoDialogue','autoSpeaker','autoEmphasis','dialogueBold','coupleFooter','hideQuotes','indent','transparent','pageNumbers','translationGray','showTitle','titleHighlight','titleHighlightUseA','showHeader'];
const colorKeys=['statusBarColor','basicHighlightColor','statusHeadingColor','statusBodyColor','statusBorderColor','bodyColor','dialogueColor','barColor','aColor','bColor','cColor','rColor','aHighlightColor','bHighlightColor','cHighlightColor','rHighlightColor','bgColor','autoHighlightCustomColor','footerColor','titleColor','titleHighlightColor','headerColor','pageNumberColor'];
const paletteKeys=['aColor','bColor','cColor','rColor','aHighlightColor','bHighlightColor','cHighlightColor','rHighlightColor'];
const selectKeys=['statusMode','statusStyle','font','bgFit','ratio','highlightStyle','pair','emphasisStyle','autoHighlightMode','wrapMode','dialogueStyle','avatarShape','verticalAlign','titleAlign','titlePages','pageNumberPosition','footerAlign'];
const limits={statusLine:[1,3],statusBarWidth:[1,12],statusBarGap:[0,60],statusLabelGap:[0,40],statusRuleGap:[0,60],statusBefore:[0,100],statusAfter:[0,100],statusGap:[0,70],statusPad:[0,40],statusPadX:[0,80],statusOuterX:[0,100],statusSize:[8,30],statusNameSize:[8,28],size:[8,40],line:[1,3],gap:[0,70],tracking:[-1,5],overlay:[0,100],bgFocusX:[0,100],bgFocusY:[0,100],bgZoom:[100,250],width:[240,1200],height:[280,3000],padX:[8,140],padY:[8,140],scale:[1,4],avatarSize:[24,96],nameSize:[8,32],photoGap:[0,100],portraitTextSize:[8,40],titleSize:[10,48],headerSize:[8,28],pageNumberSize:[8,28],footerSize:[8,28],footerBottom:[0,140]};
cfg=validSettings(saved.cfg||{});
function clamp(n,a,b){return Math.max(a,Math.min(b,n))}
function validSettings(v){let c={...defaults};for(const k of Object.keys(defaults)){if(v[k]===undefined)continue;if(typeof defaults[k]==='number'){const n=Number(v[k]);if(Number.isFinite(n))c[k]=clamp(n,...limits[k]);}else if(typeof defaults[k]==='boolean'){c[k]=!!v[k]}else if(typeof v[k]==='string'){if(k.endsWith('Color')||k==='highlight'){if(/^#[0-9a-f]{6}$/i.test(v[k]))c[k]=v[k]}else c[k]=v[k]}};if(!['none',...Object.keys(presets).filter(k=>k!=='default')].includes(c.pair))c.pair='none';if(v.preset==='default'&&v.pair==='auto'){c.pair='none';c.dialogueStyle='plain';c.autoSpeaker=false;c.autoHighlightMode='default';c.manualPalette='';}if(v.pair===undefined&&c.preset!=='default'&&presets[c.preset])c.pair=c.preset;if(!['highlight','bold','both'].includes(c.emphasisStyle))c.emphasisStyle='highlight';if(!['A','B','C','R','default','auto','custom'].includes(c.autoHighlightMode))c.autoHighlightMode='A';if(!['word','char'].includes(c.wrapMode))c.wrapMode='word';if(!['plain','bar','color','name','heart','profile'].includes(c.dialogueStyle))c.dialogueStyle='plain';if(v.dialogueStyle===undefined)c.dialogueStyle=v.dialogueBar?'bar':defaults.dialogueStyle;if(!['circle','rounded'].includes(c.avatarShape))c.avatarShape='circle';c.footerText=c.footerText.slice(0,80);if(!['underline','thin','full'].includes(c.highlightStyle))c.highlightStyle='thin';if(!['pretendard','sans','serif','system','nanum','gowun'].includes(c.font))c.font=defaults.font;if(v.verticalAlign===undefined&&c.font==='system')c.font=defaults.font;for(const [k,values] of Object.entries({verticalAlign:['top','center'],titleAlign:['left','center','right'],titlePages:['first','all'],pageNumberPosition:['top','bottom'],footerAlign:['left','center','right']}))if(!values.includes(c[k]))c[k]=defaults[k];c.titleText=c.titleText.slice(0,120);c.headerText=c.headerText.slice(0,100);if(!['auto','9:16','3:4','1:1','4:3','custom'].includes(c.ratio))c.ratio='9:16';if(!['cover','contain','stretch'].includes(c.bgFit))c.bgFit='cover';if(!['left','center','right'].includes(c.align))c.align='left';if(v.dialogueBar===undefined){if(v.padX===30)c.padX=defaults.padX;if(v.padY===34)c.padY=defaults.padY;if(v.barColor===undefined&&presets[c.preset])c.barColor=presets[c.preset].barColor}if(v.aHighlightColor===undefined&&v.bHighlightColor===undefined){
 const key=presets[c.preset]&&c.preset!=='default'?c.preset:Object.keys(previousPalettes).find(k=>k!=='default'&&['aColor','bColor'].every(f=>c[f].toLowerCase()===previousPalettes[k][f].toLowerCase()));
 if(key&&previousPalettes[key]){const old=previousPalettes[key],next=presets[key];for(const field of ['barColor','aColor','bColor','highlight']){if(v[field]===undefined||c[field].toLowerCase()===old[field].toLowerCase())c[field]=next[field]}c.aHighlightColor=next.aHighlightColor;c.bHighlightColor=next.bHighlightColor;}
 }
 // Named presets were previously 440px and Noto Sans. Update only
 // unmodified preset values; custom settings and the raw log stay intact.
 if(presets[c.preset]){
   // Migrate the previous built-in typography only when unchanged.
   // Custom and manually edited settings remain untouched.
   const oldTypography={size:13.5,line:1.85,gap:20,tracking:0,width:500,padX:50,padY:48};
   if(Object.entries(oldTypography).every(([key,val])=>v[key]===val)){
     for(const key of Object.keys(oldTypography))c[key]=defaults[key];
     if(!['custom','auto'].includes(c.ratio)){const [w,h]=c.ratio.split(':').map(Number);c.height=Math.round(c.width*h/w);}
   }
   if(v.footerBottom===undefined){
     if(v.size===14)c.size=defaults.size;
     if(v.line===1.75)c.line=defaults.line;
     if(v.gap===18)c.gap=defaults.gap;
     if(v.padX===44)c.padX=defaults.padX;
     if(v.dialogueStyle==='plain'||v.dialogueStyle==='bar')c.dialogueStyle=defaults.dialogueStyle;
   }
   if(v.width===440){c.width=defaults.width;if(c.ratio!=='custom')c.height=defaults.height;}

   if(c.preset!=='default'&&v.barColor&&v.barColor.toLowerCase()===presets[c.preset].aColor.toLowerCase())c.barColor=defaults.barColor;
   c.dialogueBar=c.dialogueStyle==='bar';
 }
 if(v.footerBottom===undefined&&Number(v.footerLift)>0)c.footerBottom=clamp(c.padY-Number(v.footerLift),0,140);
 // Update the previous default once, preserving every other custom value.
 if(v.footerBottomDefaultV2===undefined&&Number(v.footerBottom)===14)c.footerBottom=defaults.footerBottom;
 // New settings track each manual palette override independently. Legacy
 // values matching a built-in palette were not explicit custom colors.
 if(v.preset==='default'&&v.pair==='auto')c.manualPalette='';else if(v.manualPalette===undefined){
   c.manualPalette=paletteKeys.filter(k=>v[k]!==undefined&&!Object.values(presets).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousPalettes).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousHighlightPalettes).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousPaletteV20).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousPaletteV21).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousPaletteV22).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())&&!Object.values(previousPaletteV24).some(p=>p[k]?.toLowerCase()===c[k].toLowerCase())).join(',');
 }else c.manualPalette=paletteKeys.filter(k=>c.manualPalette.split(',').includes(k)).join(',');
 // Preserve old manually assigned character colors when these two named
 // pairs swap slots. Existing custom portraits are keyed by the original slots.
 if(v.roleOrderV17===undefined&&reversePairs.includes(c.pair)){
  const fields=[['aColor','bColor'],['aHighlightColor','bHighlightColor']];
  let keys=c.manualPalette.split(',').filter(Boolean);
  for(const [a,b] of fields){[c[a],c[b]]=[c[b],c[a]];keys=keys.map(k=>k===a?b:k===b?a:k);}
  c.manualPalette=keys.join(',');
 }
 // Older versions used one value for padding on all four sides.
 if(v.statusPadX===undefined&&v.statusPad!==undefined)c.statusPadX=c.statusPad;
 c.highlight=c.basicHighlightColor;
 if(!['include','exclude','only'].includes(c.statusMode))c.statusMode='include';
 if(!['bar','border','rule'].includes(c.statusStyle))c.statusStyle=defaults.statusStyle;
 // Switch the old, unmodified default once; keep deliberately styled boxes.
 if(v.statusBarDefaultV23===undefined&&c.statusStyle==='border'&&
   (v.statusPad===undefined||c.statusPad===16)&&(v.statusPadX===undefined||c.statusPadX===16)&&
   (v.statusOuterX===undefined||c.statusOuterX===0)&&
   (v.statusBorderColor===undefined||['#E0E0E0','#D6DFE3'].includes(c.statusBorderColor.toUpperCase()))){
   c.statusStyle='bar';if(v.statusGap===18)c.statusGap=defaults.statusGap;
 }
 // Compact the previous default once, retaining customized item gaps.
 if(v.statusLineDefaultV24===undefined&&v.statusGap===16)c.statusGap=defaults.statusGap;
 // Update the previous standard spacing once; retain other custom spacing.
 if(v.statusSpacingDefaultV25===undefined){
   if(v.statusBarGap===12)c.statusBarGap=defaults.statusBarGap;
   if(v.statusGap===12)c.statusGap=defaults.statusGap;
 }
 // Match the revised status typography, preserving custom spacing.
 if(v.statusSpacingDefaultV26===undefined){
   if(v.statusLine===1.5)c.statusLine=defaults.statusLine;
   if(v.statusGap===15)c.statusGap=defaults.statusGap;
 }
 // Update the old defaults once; custom non-default gaps are retained.
 if(v.photoLayoutDefaultV30===undefined){
   if(v.photoGap===18)c.photoGap=defaults.photoGap;
   if(v.verticalAlign==='top')c.verticalAlign=defaults.verticalAlign;
 }
 // Migrate the old default page ratio once; retain alternative ratios.
 if(v.autoLengthDefaultV29===undefined&&v.ratio==='9:16')c.ratio=defaults.ratio;
 // Use the thicker standard bar once, leaving other custom widths intact.
 if(v.statusBarWidthDefaultV27===undefined&&v.statusBarWidth===2)c.statusBarWidth=defaults.statusBarWidth;
 // Replace only the previous blue-gray default, preserving custom colors.
 if(v.neutralStatusBorderV19===undefined&&typeof v.statusBorderColor==='string'&&v.statusBorderColor.toUpperCase()==='#D6DFE3')c.statusBorderColor=defaults.statusBorderColor;
 c.statusFields=STATUS_FIELDS.filter(f=>c.statusFields.split(',').includes(f[0])).map(f=>f[0]).join(',');
 try{const hidden=JSON.parse(c.statusHidden);c.statusHidden=JSON.stringify(Array.isArray(hidden)?hidden.filter(x=>typeof x==='string'):[])}catch{c.statusHidden='[]'}
 if(v.statusHidden===undefined)c.statusHidden=JSON.stringify(STATUS_FIELDS.filter(f=>!c.statusFields.split(',').includes(f[0])).map(f=>'legacy:'+f[0]));
 // Migrate the prior title defaults once; preserve custom choices thereafter.
 if(v.titleDefaultV2===undefined){
   if(Number(v.titleSize)===22)c.titleSize=defaults.titleSize;
   if(v.titleAlign==='center')c.titleAlign=defaults.titleAlign;
 }
 if(v.titleHighlightUseA===undefined&&v.titleHighlightColor&&v.titleHighlightColor.toLowerCase()!==defaults.titleHighlightColor.toLowerCase())c.titleHighlightUseA=false;
 return c}
function safeStore(){try{localStorage.setItem(KEY,JSON.stringify({cfg,source:$('source').value,statusSource:$('statusSource').value,statusOpen:$('statusEditor').open,bgURL,bgName}));$('saved').textContent='자동 저장됨'}catch{try{localStorage.setItem(KEY,JSON.stringify({cfg,source:$('source').value,statusSource:$('statusSource').value,statusOpen:$('statusEditor').open}));$('saved').textContent='텍스트·설정 저장됨'}catch{$('saved').textContent='자동 저장 공간 부족'}}}
function updatePaletteControls(){
 for(const k of paletteKeys)$(k).value=paletteColor(k);
 document.documentElement.style.setProperty('--a',paletteColor('aColor'));
 document.documentElement.style.setProperty('--b',paletteColor('bColor'));
 document.documentElement.style.setProperty('--hl',cfg.basicHighlightColor);
 document.documentElement.style.setProperty('--hl-a',paletteColor('aHighlightColor'));
 document.documentElement.style.setProperty('--hl-b',paletteColor('bHighlightColor'));
 $('titleHighlightColor').value=titleHighlightColor();
 $('statusBarColor').value=statusBarColor();
 document.documentElement.style.setProperty('--c',paletteColor('cColor'));document.documentElement.style.setProperty('--hl-c',paletteColor('cHighlightColor'));document.documentElement.style.setProperty('--r',paletteColor('rColor'));document.documentElement.style.setProperty('--hl-r',paletteColor('rHighlightColor'));
 const pair=activePair(),manual=cfg.manualPalette.split(',').filter(Boolean).length;
 $('paletteStatus').textContent=(characters[pair]?characters[pair].label+' 색상 적용 중':'기본 색상 적용 중')+(manual?' · 직접 지정 '+manual+'개':'');
 $('resetPalette').disabled=!manual;const basic=cfg.pair==='none',third=!!characters[pair]?.C,fourth=!!characters[pair]?.R;document.querySelectorAll('[data-character-only]').forEach(e=>e.hidden=basic);document.querySelectorAll('[data-third-only]').forEach(e=>e.hidden=!third);document.querySelectorAll('[data-fourth-only]').forEach(e=>e.hidden=!fourth);const thirdName=petName(characters[pair],'C')||'반려동물';
 document.querySelectorAll('[data-dog-label]').forEach(e=>{e.textContent=fourth||isCat(characters[pair])?'🐾 '+thirdName:'🐾';const type=e.dataset.dialogue?'대사':'형광펜';e.title=thirdName+' '+type;e.setAttribute('aria-label',e.title);});
 $('cColorLabel').textContent=thirdName+' 색';$('cHighlightLabel').textContent=thirdName+' 형광펜';
 $('autoHighlightMode').querySelector('option[value=C]').textContent=thirdName+' 색상';$('aHighlightLabel').textContent='A 형광펜';$('autoHighlightMode').querySelectorAll('option[data-character-only]').forEach(e=>e.disabled=basic);$('autoHighlightMode').querySelector('option[value=C]').disabled=!third;$('autoHighlightMode').querySelector('option[value=R]').disabled=!fourth;if((cfg.autoHighlightMode==='R'&&!fourth)||(cfg.autoHighlightMode==='C'&&!third)){cfg.autoHighlightMode=basic?'default':'A';$('autoHighlightMode').value=cfg.autoHighlightMode;}
 updateAutoHighlightControls();
}
function updateAutoHighlightControls(){const noHighlight=!cfg.autoEmphasis||cfg.emphasisStyle==='bold';$('autoHighlightMode').disabled=noHighlight;$('autoHighlightCustomRow').hidden=cfg.autoHighlightMode!=='custom';$('autoHighlightCustomColor').disabled=noHighlight;const color=autoHighlightColor(''),pair=characters[activePair()],people=['A','B',...(pair?.C?['C']:[]),...(pair?.R?['R']:[])],stops=people.map((p,i)=>personHighlightColor(p)+' '+(i*100/people.length)+'% '+((i+1)*100/people.length)+'%').join(', ');$('autoHighlightSwatch').style.background=cfg.autoHighlightMode==='auto'?'linear-gradient(90deg, '+stops+')':color;$('autoHighlightSwatch').title=cfg.autoHighlightMode==='auto'?'등장인물별 색상':color;$('autoHighlightSwatch').hidden=noHighlight;}
function updateBgControls(){
 $('bgPositionSettings').hidden=!bg;
 for(const [key,out] of [['bgFocusX','bgFocusXVal'],['bgFocusY','bgFocusYVal'],['bgZoom','bgZoomVal']])$(out).value=cfg[key]+'%';
}
function updateStatusControls(){
 $('statusDesign').hidden=cfg.statusMode==='exclude'; $('statusPadRow').hidden=$('statusPadXRow').hidden=$('statusOuterXRow').hidden=cfg.statusStyle!=='border'; $('statusRuleGapRow').hidden=cfg.statusStyle!=='rule'; $('statusHeadingColor').disabled=cfg.statusHeadingAuto;
 const bar=cfg.statusStyle==='bar';
 for(const id of ['statusBarWidthRow','statusBarGapRow','statusBarAutoRow','statusBarColorRow'])$(id).hidden=!bar;
 $('statusBorderColorRow').hidden=bar;
 $('statusBarColor').disabled=cfg.statusBarAuto;
 $('statusQuickOnly').textContent=cfg.statusMode==='only'?'본문과 함께 보기':'상태창만 보기';
 const hidden=new Set(JSON.parse(cfg.statusHidden));
 for(const cb of document.querySelectorAll('[data-status-field]'))cb.checked=!hidden.has(cb.dataset.statusField)&&!hidden.has('legacy:'+cb.dataset.statusKind);
}
function updateControls(){updateStatusControls(); for(const k of ['footerText','titleText','headerText'])$(k).value=cfg[k];updatePresentationControls();for(const k of [...numKeys,...colorKeys,...selectKeys])$(k).value=cfg[k];$('titleHighlightColor').value=titleHighlightColor();for(const k of boolKeys)$(k).checked=cfg[k];$('height').disabled=cfg.ratio!=='custom';$('overlayVal').value=cfg.overlay+'%';document.querySelectorAll('[data-align]').forEach(el=>el.classList.toggle('active',el.dataset.align===cfg.align));document.querySelectorAll('[data-preset]').forEach(el=>el.classList.toggle('active',el.dataset.preset===cfg.preset));$('bgName').textContent=bgName||'선택한 이미지 없음';$('removeBg').disabled=!bg;updateBgControls();updatePaletteControls()}
function notify(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function schedule(){clearTimeout(renderTimer);renderTimer=setTimeout(render,100);safeStore()}
function change(){cfg.preset='custom';updateControls();schedule()}
function readControl(k){let v=$(k).value;if(numKeys.includes(k)){if(v==='')return;v=clamp(+v,...limits[k]);if(!Number.isFinite(v))return}else if(boolKeys.includes(k))v=$(k).checked;cfg[k]=v;if(k==='pair'){cfg.autoSpeaker=v!=='none';if(v!=='none'&&cfg.dialogueStyle==='plain')cfg.dialogueStyle='heart';if(v==='none'){cfg.dialogueStyle='plain';cfg.autoHighlightMode='default'}else cfg.autoHighlightMode='A';cfg.manualPalette='';}if(paletteKeys.includes(k))cfg.manualPalette=[...new Set([...cfg.manualPalette.split(',').filter(Boolean),k])].join(',');cfg.highlight=cfg.basicHighlightColor;if(k==='aHighlightColor'||k==='titleHighlightUseA')$('titleHighlightColor').value=titleHighlightColor();cfg.preset='custom';if(k==='ratio'||k==='width'||k==='height'){syncHeight()}$('overlayVal').value=cfg.overlay+'%';updateBgControls();document.querySelectorAll('[data-preset]').forEach(el=>el.classList.remove('active'));updatePaletteControls();updatePresentationControls();schedule()}
for(const [k,max] of [['footerText',80],['titleText',120],['headerText',100]])$(k).addEventListener('input',e=>{cfg[k]=e.target.value.slice(0,max);cfg.preset='custom';schedule()});
function syncHeight(){if(!['custom','auto'].includes(cfg.ratio)){let [w,h]=cfg.ratio.split(':').map(Number);cfg.height=Math.round(cfg.width*h/w);$('height').value=cfg.height}$('height').disabled=cfg.ratio!=='custom'}
for(const k of [...numKeys,...colorKeys,...selectKeys,...boolKeys]){$(k).addEventListener('input',()=>readControl(k));$(k).addEventListener('change',()=>{readControl(k);updateControls()})}
document.querySelectorAll('[data-align]').forEach(el=>el.onclick=()=>{cfg.align=el.dataset.align;change()});
document.querySelectorAll('[data-preset]').forEach(el=>el.onclick=()=>{let p=el.dataset.preset;cfg={...defaults,...presets[p],pair:p==='default'?'none':p,preset:p};updateControls();schedule();notify(p==='default'?'기본 프리셋 적용':p==='auto'?'자동 감지 프리셋 적용':'커플 프리셋 적용')});
$('statusFieldList').onchange=e=>{const cb=e.target;if(!cb.matches('[data-status-field]'))return;const hidden=new Set(JSON.parse(cfg.statusHidden));hidden.delete('legacy:'+cb.dataset.statusKind);if(cb.checked)hidden.delete(cb.dataset.statusField);else hidden.add(cb.dataset.statusField);cfg.statusHidden=JSON.stringify([...hidden]);change()};
$('statusAll').onclick=()=>{cfg.statusHidden='[]';change()};
$('statusNone').onclick=()=>{cfg.statusHidden=JSON.stringify([...document.querySelectorAll('[data-status-field]')].map(x=>x.dataset.statusField));change()};
$('resetPalette').onclick=()=>{cfg.manualPalette='';updatePaletteControls();schedule();notify('캐릭터 페어 색상으로 돌아왔습니다.');};
$('reset').onclick=()=>{cfg={...defaults};bg=null;bgURL='';bgName='';updateControls();schedule();notify('기본 설정으로 돌아왔습니다.')};
$('source').value=typeof saved.source==='string'?saved.source:SAMPLE;
$('statusSource').value=typeof saved.statusSource==='string'?saved.statusSource:'';
$('statusEditor').open=!!saved.statusOpen;
let clearedStatus=null;
$('statusEditor').addEventListener('toggle',safeStore);
$('statusSource').addEventListener('input',()=>{if($('statusSource').value){clearedStatus=null;$('undoStatusClear').hidden=true;}schedule()});
$('statusClear').onclick=()=>{const ta=$('statusSource');if(!ta.value)return;clearedStatus=ta.value;ta.value='';$('undoStatusClear').hidden=false;schedule();notify('상태창 입력을 지웠습니다. 되돌릴 수 있어요.');};
$('undoStatusClear').onclick=()=>{if(clearedStatus===null)return;$('statusSource').value=clearedStatus;clearedStatus=null;$('undoStatusClear').hidden=true;schedule();};
$('statusQuickOnly').onclick=()=>{cfg.statusMode=cfg.statusMode==='only'?'include':'only';active=0;change();};
$('statusMarkTitle').addEventListener('mousedown',e=>e.preventDefault());
$('statusMarkTitle').onclick=()=>{const ta=$('statusSource'),v=ta.value,a=ta.selectionStart,b=ta.selectionEnd,start=v.lastIndexOf('\n',a-1)+1,endPos=v.indexOf('\n',b),end=endPos<0?v.length:endPos;
 const part=v.slice(start,end);if(!part.trim())return notify('소제목으로 만들 줄을 선택하세요.');
 if(part.includes('\n'))return notify('한 줄씩 소제목으로 지정해 주세요.');
 const title=part.trim().replace(/^#{1,6}\s+/,'').replace(/^\*\*([\s\S]+)\*\*$/,'$1');ta.setRangeText('## '+title,start,end,'select');ta.focus();schedule();};
let clearedSource=null;
$('source').addEventListener('input',()=>{if($('source').value){clearedSource=null;$('undoClear').hidden=true;}schedule()});
$('example').onclick=()=>{if($('source').value.trim()&&$('source').value!==SAMPLE&&!confirm('현재 원문을 예시로 바꿀까요?'))return;$('source').value=SAMPLE;active=0;schedule()};
$('clear').onclick=()=>{const ta=$('source');if(!ta.value)return;clearedSource=ta.value;ta.value='';active=0;$('undoClear').hidden=false;schedule();notify('원문을 지웠습니다. 되돌리기로 복구할 수 있어요.');};
$('undoClear').onclick=()=>{if(clearedSource===null)return;$('source').value=clearedSource;clearedSource=null;$('undoClear').hidden=true;active=0;schedule();notify('이전 원문을 복구했습니다.');};
function insert(open,close){const ta=$('source'),a=ta.selectionStart,b=ta.selectionEnd,t=ta.value.slice(a,b);ta.setRangeText(open+t+close,a,b,'select');ta.focus();ta.setSelectionRange(a+open.length,a+open.length+t.length);schedule()}
document.querySelectorAll('[data-wrap]').forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault());b.onclick=()=>insert(...b.dataset.wrap.split('|'))});
// The status parser recognizes headings before inline markup, and parses each
// body line separately. Apply formatting to each selected body line without
// changing heading syntax, blank lines, or markdown hard-break backslashes.
function formatStatus(open,close){
 const ta=$('statusSource'),v=ta.value,a=ta.selectionStart,b=ta.selectionEnd;
 if(a===b){
  const start=a===0?0:v.lastIndexOf('\n',a-1)+1,end=v.indexOf('\n',a);
  if(separateHeading(v.slice(start,end<0?v.length:end)))return notify('소제목은 상태창 색상·크기 설정에서 꾸며주세요.');
  ta.setRangeText(open+close,a,b,'end');ta.focus();ta.setSelectionRange(a+open.length,a+open.length);schedule();return;
 }
 const edits=[];let lineStart=0,skipped=false;
 for(const line of v.split('\n')){
  const lineEnd=lineStart+line.length;
  let start=Math.max(a,lineStart),end=Math.min(b,lineEnd);
  if(start<end){
   if(separateHeading(line)){skipped=true;}
   else{
    if(end===lineEnd&&/\\$/.test(line))end--;
    const selected=v.slice(start,end);
    if(start<end&&selected.trim()){
     let replacement=selected,innerStart=0,innerEnd=selected.length;
     // Clicking the same button again removes the immediately surrounding
     // markup; a selection including both markers can also be unwrapped.
     if(selected.startsWith(open)&&selected.endsWith(close)&&selected.length>=open.length+close.length){
      replacement=selected.slice(open.length,-close.length);innerEnd=replacement.length;
     }else if(start-open.length>=lineStart&&end+close.length<=lineEnd&&v.slice(start-open.length,start)===open&&v.slice(end,end+close.length)===close){
      start-=open.length;end+=close.length;replacement=selected;
     }else{replacement=open+selected+close;innerStart=open.length;innerEnd=open.length+selected.length;}
     edits.push({start,end,replacement,innerStart,innerEnd});
    }
   }
  }
  lineStart=lineEnd+1;
  if(lineStart>b)break;
 }
 if(!edits.length)return notify(skipped?'소제목은 그대로 유지돼요. 꾸밀 내용을 선택해 주세요.':'꾸밀 내용을 선택해 주세요.');
 const first=edits[0],last=edits.at(-1);let result='',cursor=first.start;
 for(const edit of edits){result+=v.slice(cursor,edit.start)+edit.replacement;cursor=edit.end;}
 ta.setRangeText(result,first.start,last.end,'select');ta.focus();
 if(edits.length===1)ta.setSelectionRange(first.start+first.innerStart,first.start+first.innerEnd);
 else ta.setSelectionRange(first.start,first.start+result.length);
 if(skipped)notify('소제목은 그대로 두고 내용만 꾸몄어요.');
 schedule();
}
document.querySelectorAll('[data-status-wrap]').forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault());b.onclick=()=>formatStatus(...b.dataset.statusWrap.split('|'))});

function markDialogue(person){
 const ta=$('source'),v=ta.value,a=ta.selectionStart,b=ta.selectionEnd;
 const left=v.slice(0,a),matches=[...left.matchAll(/\n[ \t]*\n+/g)],start=matches.length?matches.at(-1).index+matches.at(-1)[0].length:0;
 const tail=v.slice(b),endMatch=tail.match(/\n[ \t]*\n+/),end=endMatch?b+endMatch.index:v.length;
 const selected=v.slice(start,end);
 if(!selected.trim()){insert('['+person+']','[/'+person+']');return}
 const formatted=selected.split(/(\n[ \t]*\n+)/).map(part=>{
   if(!part.trim()||/^(?:===|---)$/.test(part.trim()))return part;
   const matched=part.match(/^([ \t]*)\[([ABCDNR])\]([\s\S]*?)\[\/\2\]([ \t]*)$/);
   if(matched&&matched[2]===person)return matched[1]+matched[3]+matched[4];
   const core=matched?matched[3]:part;
   return (matched?matched[1]:'')+'['+person+']'+core+'[/'+person+']'+(matched?matched[4]:'');
 }).join('');
 ta.setRangeText(formatted,start,end,'select');ta.focus();ta.setSelectionRange(start,start+formatted.length);schedule();
}
document.querySelectorAll('[data-dialogue]').forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault());b.onclick=()=>markDialogue(b.dataset.dialogue)});
$('pageBreak').onclick=()=>insert('\n\n===\n\n','');
$('saveSettings').onclick=()=>{try{localStorage.setItem(KEY+'-preset',JSON.stringify(cfg));notify('내 설정을 저장했습니다.')}catch{notify('저장 공간이 부족합니다.')}};
$('loadSettings').onclick=()=>{try{let p=localStorage.getItem(KEY+'-preset');if(!p)return notify('먼저 내 설정을 저장하세요.');cfg=validSettings(JSON.parse(p));updateControls();schedule();notify('내 설정 불러오기 완료')}catch{notify('저장된 설정을 읽을 수 없습니다.')}};
function download(blob,name){let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
$('downloadSettings').onclick=()=>download(new Blob([JSON.stringify(cfg,null,2)],{type:'application/json'}),'maengi-log-settings.json');
$('importSettings').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;cfg=validSettings(JSON.parse(await f.text()));updateControls();schedule();notify('설정 불러오기 완료')}catch{notify('올바른 설정 JSON 파일을 선택하세요.')}e.target.value=''};
function readBg(url,name){return new Promise((resolve,reject)=>{let img=new Image();img.onload=()=>{bg=img;bgURL=url;bgName=name;updateControls();schedule();resolve()};img.onerror=reject;img.src=url})}
$('bgFile').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>readBg(r.result,f.name).catch(()=>notify('이미지를 열 수 없습니다.'));r.onerror=()=>notify('파일을 읽을 수 없습니다.');r.readAsDataURL(f);e.target.value=''};
$('bgPositionReset').onclick=()=>{cfg.bgFocusX=50;cfg.bgFocusY=50;cfg.bgZoom=100;change()};
$('removeBg').onclick=()=>{bg=null;bgURL='';bgName='';updateControls();schedule()};
if(saved.bgURL)readBg(saved.bgURL,saved.bgName||'저장된 배경').catch(()=>{});

// A separate local database keeps page photos out of the text/settings quota.
// Photos are never uploaded or included in preset files.
function openPhotoDB(){
 if(!photoDBPromise)photoDBPromise=new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(Error('사진 저장소를 사용할 수 없습니다.'));
  const req=indexedDB.open('maengi-log-photos-v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('pages',{keyPath:'index'});
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 return photoDBPromise;
}
async function photoTransaction(mode,action){
 const db=await openPhotoDB();
 return new Promise((resolve,reject)=>{const tx=db.transaction('pages',mode),store=tx.objectStore('pages'),req=action(store);
 tx.oncomplete=()=>resolve(req?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});
}
function decodePhoto(blob){
 return new Promise((resolve,reject)=>{const url=URL.createObjectURL(blob),img=new Image();
 img.onload=()=>resolve({img,url});img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('이미지를 열 수 없습니다.'))};img.src=url;});
}
const photoFor=index=>sharedPhoto||pagePhotos.get(index)||null;
const photoKey=()=>sharedPhoto?-1:active;
const photoAt=key=>key===-1?sharedPhoto:pagePhotos.get(key);
const hasPhotos=()=>!!sharedPhoto||pagePhotos.size>0;
const photoScale=v=>v==null||!Number.isFinite(Number(v))?100:clamp(Number(v),25,150);
const photoRatio=v=>v==null||!Number.isFinite(Number(v))?4:clamp(Number(v),1,6);
const isSplit=place=>place==='split-left'||place==='split-right';
const isSide=place=>place==='left'||place==='right'||isSplit(place);
const splitWidth=v=>v==null||!Number.isFinite(Number(v))?33.3:clamp(Number(v),15,60);
const splitCenter=p=>p?.splitCenter!==false;
const photoRatioText=p=>isSide(p.placement)?'1:'+photoRatio(p.ratio):photoRatio(p.ratio)+':1';
const validPlacement=v=>['top','bottom','left','right','split-left','split-right'].includes(v)?v:'top';
async function savePhoto(index){
 const p=photoAt(index);if(!p)return;
 try{await photoTransaction('readwrite',store=>store.put({index,blob:p.blob,name:p.name,placement:p.placement,focusX:p.focusX,focusY:p.focusY,sizePct:photoScale(p.sizePct),ratio:photoRatio(p.ratio),splitWidth:splitWidth(p.splitWidth),splitCenter:splitCenter(p)}));}
 catch{notify('사진이 현재 화면에만 저장됩니다. PNG로 저장해 주세요.')}
}
async function restorePhotos(){
 try{
  const records=await photoTransaction('readonly',store=>store.getAll());
  await Promise.all(records.map(async r=>{try{const decoded=await decodePhoto(r.blob);const item={...r,...decoded,placement:validPlacement(r.placement),focusX:clamp(Number(r.focusX??50),0,100),focusY:clamp(Number(r.focusY??50),0,100),sizePct:photoScale(r.sizePct),ratio:photoRatio(r.ratio),splitWidth:splitWidth(r.splitWidth),splitCenter:splitCenter(r)};if(r.index===-1)sharedPhoto=item;else if(typeof r.index==='string'&&r.index.startsWith('avatar:'))avatars.set(r.index,item);else if(Number.isInteger(r.index)&&r.index>=0&&r.index<2000)pagePhotos.set(r.index,item);else URL.revokeObjectURL(decoded.url)}catch{}}));
 }catch{}finally{photoReady=true;updatePhotoControls();schedule();}
}
function updatePhotoControls(){
 const p=photoFor(active),geom=pages[active]?.photoRect,split=!!p&&isSplit(p.placement);
 $('squarePhotoRow').hidden=!p||!isSide(p.placement);$('squarePortrait').checked=cfg.squarePortrait;
 $('photoAdd').textContent=sharedPhoto?'전체 사진 교체':p?'사진 교체':'사진 추가';$('photoAll').hidden=!!sharedPhoto;$('photoAll').disabled=!photoReady;$('photoAll').textContent=p?'전체 페이지에 적용':'전체 사진 추가';$('photoRemove').textContent=sharedPhoto?'전체 해제':'삭제';$('photoRemove').setAttribute('aria-label',sharedPhoto?'전체 페이지 사진 해제':'현재 페이지 사진 삭제');
 $('photoAdd').disabled=!photoReady;
 $('photoOptions').hidden=!p;$('photoCrop').hidden=!p;$('photoSizeRow').hidden=!p||split;$('photoSplitRow').hidden=!split;
 $('photoInfo').textContent=p?(geom?Math.round(geom.w)+' × '+Math.round(geom.h)+'px · '+((split?'꽉 찬 분할형 · '+Math.round(geom.w/cfg.width*100)+'%':photoRatioText(p))+(isSide(p.placement)&&cfg.squarePortrait?' · 정사각형':'')):'사진 배치 중'):(active+1)+'페이지에 사진 넣기';
 if(sharedPhoto)$('photoInfo').textContent='전체 페이지 · '+$('photoInfo').textContent;
 $('photoInfo').title=p?p.name:'';
 if(p){$('photoPlacement').value=p.placement;$('photoFocusX').value=p.focusX;$('photoFocusY').value=p.focusY;$('focusXVal').value=p.focusX+'%';$('focusYVal').value=p.focusY+'%';$('photoSize').value=photoScale(p.sizePct);$('photoSizeVal').value=photoScale(p.sizePct)+'%';$('photoRatio').value=photoRatio(p.ratio);$('photoRatioVal').value=photoRatioText(p);$('splitWidth').value=splitWidth(p.splitWidth);$('splitWidthVal').value=splitWidth(p.splitWidth)+'%';$('splitCenter').checked=splitCenter(p);}
}
let photoTarget=0;
$('photoAdd').onclick=()=>{photoTarget=photoKey();$('pagePhotoFile').click()};
$('photoAll').onclick=async()=>{const p=pagePhotos.get(active);if(!p){photoTarget=-1;$('pagePhotoFile').click();return}try{const decoded=await decodePhoto(p.blob);sharedPhoto={...p,...decoded};updatePhotoControls();schedule();await savePhoto(-1);notify('모든 페이지에 사진을 적용했습니다.')}catch{notify('사진을 적용하지 못했습니다.')}};
$('pagePhotoFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 const index=photoTarget;
 try{
  const decoded=await decodePhoto(file),old=photoAt(index);
  if(old)URL.revokeObjectURL(old.url);
  const p={...decoded,blob:file,name:file.name,placement:old?.placement||(decoded.img.naturalWidth>=decoded.img.naturalHeight?'top':'left'),focusX:50,focusY:50,sizePct:photoScale(old?.sizePct),ratio:photoRatio(old?.ratio),splitWidth:splitWidth(old?.splitWidth),splitCenter:splitCenter(old)};if(index===-1)sharedPhoto=p;else{pagePhotos.set(index,p);active=index;}updatePhotoControls();schedule();await savePhoto(index);notify(index===-1?'모든 페이지에 사진 적용':(index+1)+'페이지 사진 적용');
 }catch{notify('이미지를 열 수 없습니다. PNG, JPG, WebP 파일을 선택해 주세요.')}
};
$('photoPlacement').onchange=e=>{const p=photoFor(active);if(!p)return;p.placement=validPlacement(e.target.value);updatePhotoControls();savePhoto(photoKey());schedule()};
$('splitWidth').oninput=e=>{const p=photoFor(active);if(!p)return;p.splitWidth=splitWidth(e.target.value);$('splitWidthVal').value=p.splitWidth+'%';schedule()};
$('splitWidth').onchange=()=>savePhoto(photoKey());
$('splitCenter').onchange=e=>{const p=photoFor(active);if(!p)return;p.splitCenter=e.target.checked;savePhoto(photoKey());schedule()};
$('splitReset').onclick=()=>{const p=photoFor(active);if(!p)return;p.splitWidth=33.3;p.splitCenter=true;updatePhotoControls();savePhoto(photoKey());schedule()};
for(const [key,id,normalize,out] of [['sizePct','photoSize',photoScale,'photoSizeVal'],['ratio','photoRatio',photoRatio,'photoRatioVal']]){
 $(id).oninput=e=>{const p=photoFor(active);if(!p)return;p[key]=normalize(e.target.value);$(out).value=key==='ratio'?photoRatioText(p):p[key]+'%';schedule();};
 $(id).onchange=()=>savePhoto(photoKey());
}
$('photoSizeReset').onclick=()=>{const p=photoFor(active);if(!p)return;p.sizePct=100;p.ratio=4;updatePhotoControls();schedule();savePhoto(photoKey())};
for(const [key,id,out] of [['focusX','photoFocusX','focusXVal'],['focusY','photoFocusY','focusYVal']]){
 $(id).oninput=e=>{const p=photoFor(active);if(!p)return;p[key]=+e.target.value;$(out).value=p[key]+'%';if(pages.length)showPage()};
 $(id).onchange=()=>savePhoto(photoKey());
}
$('photoRemove').onclick=async()=>{
 const index=photoKey(),p=photoAt(index);if(!p)return;URL.revokeObjectURL(p.url);if(index===-1)sharedPhoto=null;else pagePhotos.delete(index);
 updatePhotoControls();schedule();
 try{await photoTransaction('readwrite',store=>store.delete(index))}catch{notify('사진 저장소를 변경하지 못했습니다.')}
};
const tistoryFamily="'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
const fontFamilies={pretendard:'LogPretendard, Pretendard, LogSans, sans-serif',sans:'LogSans, "Noto Sans KR", sans-serif',serif:'LogSerif, "Noto Serif KR", serif',system:'"Malgun Gothic", "Apple SD Gothic Neo", LogSans, sans-serif',nanum:'LogNanum, "Nanum Gothic", LogSans, sans-serif',gowun:'LogGowun, "Gowun Dodum", LogSans, sans-serif'};
const htmlFamilies={pretendard:"Pretendard, 'Noto Sans KR', sans-serif",sans:"'Noto Sans KR', sans-serif",serif:"'Noto Serif KR', serif",system:tistoryFamily,nanum:"'Nanum Gothic', sans-serif",gowun:"'Gowun Dodum', sans-serif"};
const measure=document.createElement('canvas').getContext('2d'),family=()=>fontFamilies[cfg.font]||fontFamilies.pretendard;
function font(style,bodySize=cfg.size){return (style.italic?'italic ':'')+(style.bold?'700 ':'400 ')+(style.status?cfg.statusSize:bodySize)+'px '+family()}
const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ko',{granularity:'grapheme'}):null;
function graphemes(t){return segment?[...segment.segment(t)].map(x=>x.segment):Array.from(t)}
// Dialogue formatting never changes the saved raw text. The renderer hides
// a matched pair of outside quotation marks only, preserving inner quotations.
const quotePairs={'"':'"','“':'”','「':'」','『':'』'};
const characters={"eden":{"label":"에블","A":["에덴","홍예준","예준","EDEN"],"B":["블룸","도연홍","연홍","BLOOM"]},"smolder":{"label":"태설","A":["스몰더","한태온","태온","SMOLDER"],"B":["아스트리드","류설영","설영","ASTRID"]},"liam":{"label":"코슬","A":["리암","니콜라이","코냐","LIAM"],"B":["미스티","하윤슬","윤슬","MISTY"]},"hugo":{"label":"휴랄","A":["휴고","혜성","HUGO"],"B":["코랄","해슬","해솔","CORAL"]},"lumiere":{"label":"루테","A":["줄리안","Julian","루미에르","LUMIERE","LUMIÈRE"],"B":["다이아나","Diana","아르테미스","ARTEMIS"]},"luca":{"label":"루프","A":["루카","LUCA"],"B":["프란체스카","Francesca","에프","F"]},"enzo":{"label":"엔비","A":["엔조","ENZO"],"B":["비비안","VIVIAN"]},"zero":{"label":"로우","A":["제로","ZERO"],"B":["채연우","연우","YEONWOO"]},"eli":{"label":"라야","A":["일라이","엘리","에이트","Eli","EIGHT"],"B":["프레야","FREJA"],"C":["쉐리","SHERRY"]},"lucas":{"label":"카야","A":["루카스","LUCAS"],"B":["프레야","FREJA"],"C":["쉐리","SHERRY"],"R":["루키","ROOKIE"]},"vance":{"label":"밴프","A":["밴스","VANCE","DR.VANCE"],"B":["프레야","FREJA"],"C":["쉐리","SHERRY"]},"code":{"label":"코야","A":["코드","CODE"],"B":["프레야","FREJA"],"C":["쉐리","SHERRY"]},"karma":{"label":"카플","A":["카르마","렌","Ren","KARMA"],"B":["애플","카논","Kanon","APPLE"]},"syndrome":{"label":"롬렌","A":["신드롬","SYNDROME"],"B":["로렌","LAUREN"]},"heimdall":{"label":"헤임","A":["라임","RIME"],"B":["헤임달","HEIMDALL"]},"teddy":{"label":"테비","A":["루비","RUBY"],"B":["테디","TEDDY"]},"catch":{"label":"캐티","A":["캐치","CATCH"],"B":["헤스티아","HESTIA"]},"magnum":{"label":"매렛","A":["매그넘","MAGNUM"],"B":["바이올렛","VIOLET"],"C":["올리버","OLIVER"]},"phantom":{"label":"팬엘","A":["팬텀","PHANTOM"],"B":["노엘","NOEL"]},"judas":{"label":"쥬미","A":["쥬다스","JUDAS"],"B":["에르미","ERMIE"]}};
const portraitPaths={"eden":{"A":"portraits/eden.png","B":"portraits/bloom.png"},"smolder":{"A":"portraits/smolder.png","B":"portraits/astrid.png"},"liam":{"A":"portraits/liam.png","B":"portraits/misty.png"},"hugo":{"A":"portraits/hugo.png","B":"portraits/coral.png"},"lumiere":{"A":"portraits/lumi-re.png","B":"portraits/artemis.png"},"luca":{"A":"portraits/luca.png","B":"portraits/f.png"},"enzo":{"A":"portraits/enzo.png","B":"portraits/vivian.png"},"zero":{"A":"portraits/zero.png","B":"portraits/yeonwoo.png"},"eli":{"A":"portraits/eli.png","B":"portraits/freja-pink.png","C":"portraits/sherry.png"},"lucas":{"B":"portraits/freja-pink.png","C":"portraits/sherry.png"},"vance":{"A":"portraits/dr-vance.png","B":"portraits/freja-muted.png","C":"portraits/sherry.png"},"code":{"A":"portraits/code.png","B":"portraits/freja-muted.png","C":"portraits/sherry.png"},"karma":{"A":"portraits/karma.png","B":"portraits/apple.png"}};
const isPet=p=>p==='C'||p==='R';
const isCat=c=>c?.C?.includes('OLIVER')||false;
const petName=(c,p)=>c?.[p]?.[0]||'';

const opposite=p=>p==='A'?'B':p==='B'?'A':'';
const rxEscape=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function nameRegex(name,pattern=''){
 const latin=/^[A-Za-zÀ-ÖØ-öø-ÿ]/.test(name);
 const tail=latin?'(?![A-Za-zÀ-ÖØ-öø-ÿ])':name==='루카'?'(?!스)':'';
 const flags=name==='F'?'g':'gi';
 const boundary=latin?'(?<![A-Za-zÀ-ÖØ-öø-ÿ])':name==='렌'?'(?<![가-힣])':'';
 return new RegExp(boundary+'(?:'+rxEscape(name)+')'+tail+pattern,flags);
}
const nameEnding='(?=$|[\\s,.!?。！？…，:：;“”"「」『』()\\[\\]<>·/—–-]|(?:은|는|이|가|을|를|의|에|와|과|도|만|께|아|야|님|씨|에게|한테|처럼|보다|마다|으로|로|였|였던|이었다))';
function nameCount(t,name,pattern=''){return (t.match(nameRegex(name,pattern))||[]).length}
function findPair(source){
 if(cfg.pair==='none')return '';
 if(characters[cfg.pair])return cfg.pair;
 // Shared names (FREJA/SHERRY) are not enough to choose one of four pairs.
 // Count aliases once per character, prioritize evidence for both human partners.
 const scores=Object.entries(characters).map(([id,c])=>{
  const per=['A','B'].map(p=>Math.max(0,...c[p].map(name=>nameCount(source,name,nameEnding))));
  const uniquePet=c.R|| (isCat(c)?c.C:null);const petScore=uniquePet?Math.max(0,...uniquePet.map(name=>nameCount(source,name,nameEnding))):0;return [id,per[0]+per[1]+(per[0]&&per[1]?3:0)+(petScore?3+petScore:0)];
 }).sort((a,b)=>b[1]-a[1]);
 return scores[0][1]>0&&scores[0][1]>scores[1][1]?scores[0][0]:'';
}
function matchName(t,c,pattern){
 if(!c)return '';
 let scores=['A','B','C','R'].filter(p=>c[p]).map(p=>[p,Math.max(0,...c[p].map(name=>nameCount(t,name,pattern)))]).sort((a,b)=>b[1]-a[1]);
 return scores[0]?.[1]>0&&scores[0][1]>(scores[1]?.[1]||0)?scores[0][0]:'';
}
const subjectEnding='(?:은|는|이가|이|가)(?=\\s|[,，])';
const speechVerbs='(?:말(?:했|하|을|을 꺼|을 이|을 건)|물(?:었|어|으)|대답|속삭|중얼|외쳤|외치|덧붙|되물|대꾸|입을\\s*열|입술을\\s*떼|입술을\\s*열|읊조|짖|으르렁|낑낑|울부짖|울음소리|짧게\\s*울)';
const speechPattern='(?:의\\s*(?:말|질문|목소리|속삭임|대답|농담|고백|부탁|제안|선언|울음|짖는\\s*소리)|'+subjectEnding+'[^.!?。！？…\\n]{0,85}?'+speechVerbs+')';
function speechName(t,c){return matchName(t,c,speechPattern)}
function nearbyActor(t,c,reverse=false){
 const parts=t.split(/(?<=[.!?。！？…])\s+|\n+/).filter(Boolean);
 if(reverse)parts.reverse();
 for(const part of parts){const hits=['A','B','C','R'].filter(p=>c[p]&&c[p].some(n=>nameCount(part,n,subjectEnding)>0));if(hits.length===1)return hits[0];if(hits.length>1)return '';}
 return '';
}
const dogSound=/^(?:[“"「『(（]?\s*)?(?:(?:멍+|왈+|컹+|왕왕|낑낑|깨갱|으르렁|꺙+)[!！?？~….,，\s]*)+(?:[”"」』)）])?$/;
const catSound=/^(?:[“"「『(（]?\s*)?(?:(?:미야옹+|야옹+|냐옹+|애옹+|먀옹+|냥+|냐앙+|냐아+|미유+|하악+|골골+|갸르릉+|그르릉+)[!！?？~….,，\s]*)+(?:[”"」』)）])?$/i;
function inspectBlock(raw,markedLog){
 let t=raw,person='',manual=false,isD=false;
 const tagged=t.match(/^([ \t]*)\[([ABCDNR])\]([\s\S]*?)\[\/\2\]([ \t]*)$/);
 if(tagged){manual=true;person=tagged[2]==='N'?'':tagged[2];isD=tagged[2]!=='N';t=tagged[1]+tagged[3]+tagged[4]}
 const narration=t.match(/^(\s*)(\*{1,2})(?!\*)([\s\S]*?[^*])\2(\s*)$/);
 if(narration)t=narration[1]+narration[3]+narration[4];
 const trimmed=t.trim(),first=trimmed[0],last=trimmed.at(-1),paired=(!narration||isD)&&trimmed.length>=2&&quotePairs[first]===last;
 if(!manual&&cfg.autoDialogue&&!narration){
   isD=paired||Object.values(characters).some(c=>matchName(trimmed.split(/[:：]/)[0].trim(),c,'(?=$)')&&/^[^:：]{1,35}[:：]/.test(trimmed))||dogSound.test(trimmed)||catSound.test(trimmed)||/^[-—–]\s+\S/.test(trimmed)||(
     !/^\s*(?:\[|#{1,6}\s|\d+[.)]\s|[•※])/.test(trimmed)&&
     (/[?!！？]\s*$/.test(trimmed)&&trimmed.length<180||
       /(?:해요|했어요|이에요|예요|네[요]?|잖아|거야|할게|할래|하지 마|하지마|줄게|싶어|좋아|있어|없어|했어|왔어|떠나|말해|맞아|그래|알아|몰라|같아|겠지|거든|인데|어때|아니야)[.!?…~\s]*$/.test(trimmed)||
       (markedLog&&trimmed.length<280&&!/(?:였다|었다|았다|했다|있었다|없었다|인다|는다|었다고|했다는|였다가|하며|했고|이고|것이다)[.!…\s]*$/.test(trimmed)))
   );
 }
 if(isD&&paired&&cfg.hideQuotes){const left=t.indexOf(first),right=t.lastIndexOf(last);t=t.slice(0,left)+t.slice(left+1,right)+t.slice(right+1)}
 return {kind:'text',dialogue:isD,person,manual,t};
}
function inferSpeaker(block,prev,next,c){
 if(!c||!block.dialogue||block.manual)return block.person;
 const prefix=block.t.trim().match(/^([^:：\n]{1,35})[:：]/);
 if(prefix){const direct=matchName(prefix[1].trim(),c,'(?=$)');if(direct)return direct;}
 if(catSound.test(block.t.trim()))return isCat(c)?'C':'';
 if(c.C&&!c.R&&!isCat(c)&&dogSound.test(block.t.trim()))return 'C';
 if(isCat(c)&&dogSound.test(block.t.trim()))return '';

 // Nearby speech attribution outranks a vocative; explicit quoted address
 // is a human-to-human clue, not a reason to mistake the dog for a speaker.
 const after=next&&!next.dialogue?matchName(next.t.slice(0,180),c,'(?:의\\s*(?:말|질문|목소리|속삭임|대답|농담|고백|부탁|제안|선언)|'+subjectEnding+'(?:그렇게|라고|하고)\\s*'+speechVerbs+')'):'';
 if(after&&(!c.R||!dogSound.test(block.t.trim())||isPet(after)))return after;
 const before=prev&&!prev.dialogue?speechName(prev.t.slice(-320),c):'';
 if(before&&(!c.R||!dogSound.test(block.t.trim())||isPet(before)))return before;
 const vocative=matchName(block.t,c,'(?:아|야|\\s*씨|님)(?=[,，.?!…~\\s]|$)');
 if(c.R&&dogSound.test(block.t.trim())){const actor=prev&&!prev.dialogue?nearbyActor(prev.t.slice(-420),c,true):'';const nextDog=next&&!next.dialogue?nearbyActor(next.t.slice(0,200),c):'';return isPet(actor)?actor:isPet(nextDog)?nextDog:'';}
 if(vocative&&!isPet(vocative))return opposite(vocative);
 if(prev&&!prev.dialogue){const actor=nearbyActor(prev.t.slice(-420),c,true);if(actor)return actor;}
 if(next&&!next.dialogue){const spoken=speechName(next.t.slice(0,160),c);if(spoken)return spoken;}
 return '';
}
function parseBlock(raw,markedLog=false){const b=inspectBlock(raw,markedLog);return {...b,runs:parse(b.t,b.dialogue,b.person)}}
// Suggest at most one emotionally significant sentence in a narration paragraph.
// Keep dialogue unmodified, retain manually marked spans, and never rewrite text.
function narrativeEmphasis(runs,characterPair){
 if(!runs.length)return runs;
 const text=runs.map(r=>r.t).join('');
 const candidates=[...text.matchAll(/[^.!?。！？…\n]+(?:[.!?。！？…]+|$)/g)];
 const salient=/(?:유일한|그것으로 충분|그저.{0,30}것만으로도 충분|더 이상.{0,25}(?:의미|두려|필요|상관)|함께.{0,30}(?:영원|평생|끝까지)|마침내.{0,35}(?:깨달|알았|이해|정했|선택)|(?:사랑|그리움|애정|진심|온기|다정함).{0,30}(?:담겨|묻어났|느껴|깃들|번져|내려앉|사라|전해|기억|충분)|(?:세상에서|무엇보다).{0,35}(?:소중|따뜻|편안|사랑)|(?:놓지|보내지|잃지).{0,20}(?:않|못)|(?:행복|구원|안식처|영원한 정적|평온한 일상)|(?:그녀|그|두 사람).{0,40}(?:전부였|의미였|충분했|기댈|평생|영원))/g;
 const supporting=/(?:그저|오직|결국|이제|그 순간|비로소|마지막|기억|마음|온기|사랑|다정|미소|눈동자|서늘|따뜻|품|손|선택|영원|충분|평온|그리워|잃|절박|파멸|구원)/g;
 const scored=candidates.map((m,i)=>{
  const t=m[0].trim(),strong=[...t.matchAll(salient)].length,soft=[...t.matchAll(supporting)].length;
  // Avoid highlighting quoted speech embedded in a narrative sentence.
  const score=t.length<13||t.length>175||/["“「『]/.test(t)?-1:strong*4+Math.min(soft,4)+(i===candidates.length-1?1:0);
  return {start:m.index+m[0].indexOf(t),end:m.index+m[0].indexOf(t)+t.length,score,t,strong};
 }).filter(x=>x.score>=5&&x.strong>0).sort((a,b)=>b.score-a.score||b.start-a.start);
 if(!scored.length)return runs;
 const selected=scored[0];
 // Explicit human formatting has priority over auto suggestions.
 let offset=0;for(const r of runs){const end=offset+r.t.length;if(end>selected.start&&offset<selected.end&&(r.st.hl||r.st.hlPerson||r.st.bold||r.st.italic||r.st.strike))return runs;offset=end;}
 const actor=matchName(selected.t,characterPair,'(?:은|는|이|가)(?=\\s)');
 const person=actor||matchName(text,characterPair,'(?:은|는|이|가)(?=\\s)');
 const result=[];offset=0;
 for(const r of runs){
  const end=offset+r.t.length,a=Math.max(0,selected.start-offset),b=Math.min(r.t.length,selected.end-offset);
  if(end<=selected.start||offset>=selected.end)result.push(r);
  else{
   if(a>0)result.push({t:r.t.slice(0,a),st:r.st});
   let st={...r.st};if(cfg.emphasisStyle!=='bold'){st.hl=true;st.autoHighlight=true;if(person)st.hlPerson=person;}
   if(cfg.emphasisStyle!=='highlight')st.bold=true;
   result.push({t:r.t.slice(a,b),st});
   if(b<r.t.length)result.push({t:r.t.slice(b),st:r.st});
  }
  offset=end;
 }
 return result;
}
function parse(t,isD,speaker){
 let st={bold:false,italic:false,strike:false,hl:false,hlPerson:'',speaker,person:'',dialogue:isD},out=[],buf='',tokens=/\[\/?(?:BOLD|ITALIC|H[ABCR]|[ABCDR])\]|\*\*|~~|==|\*/g,m,last=0;
 function flush(){if(buf){out.push({t:buf,st:{...st,bold:st.bold||(isD&&cfg.dialogueBold)}});buf=''}}
 while((m=tokens.exec(t))){buf+=t.slice(last,m.index);const a=m[0];let close=a.startsWith('[')&&!a.startsWith('[/')?'[/'+a[1]+']':a;
 if(/^\[\/?(?:BOLD|ITALIC)\]$/.test(a)){
 const closing=a.startsWith('[/'),tag=a.replace(/[\[\]\/]/g,''),key=tag==='BOLD'?'bold':'italic';
 if(closing?!st[key]:!t.includes('[/'+tag+']',m.index+a.length)){buf+=a;last=tokens.lastIndex;continue}
 flush();st[key]=!closing;last=tokens.lastIndex;continue;
 }
 if(/^\[\/?H[ABCR]\]$/.test(a)){
 const p=a[a.length-2],closing=a.startsWith('[/');
 if(closing?st.hlPerson!==p:!t.includes('[/H'+p+']',m.index+a.length)){buf+=a;last=tokens.lastIndex;continue}
 flush();st.hlPerson=closing?'':p;last=tokens.lastIndex;continue;
 }
 let key={'**':'bold','*':'italic','~~':'strike','==':'hl'}[a];
 let ok=key?(st[key]||t.indexOf(a,m.index+a.length)>=0):a.startsWith('[/')?st.person===a[2]:t.indexOf(close,m.index+a.length)>=0;
 if(!ok){buf+=a;last=tokens.lastIndex;continue}
 flush();if(key)st[key]=!st[key];else st.person=a.startsWith('[/')?'':a[1];last=tokens.lastIndex}
 buf+=t.slice(last);flush();return out
}
function paletteColor(key){return cfg.manualPalette.split(',').includes(key)?cfg[key]:(presets[activePair()]||presets.default)[key]||cfg[key]}
function personHighlightColor(p){return paletteColor(p==='B'?'bHighlightColor':p==='C'?'cHighlightColor':p==='R'?'rHighlightColor':'aHighlightColor')}
function autoHighlightColor(person){const m=cfg.autoHighlightMode;if(isPet(person)&&characters[activePair()]?.[person]&&['A','auto'].includes(m))return personHighlightColor(person);return m==='custom'?cfg.autoHighlightCustomColor:m==='default'?cfg.basicHighlightColor:m==='auto'?personHighlightColor(person):personHighlightColor(m)}
function highlightColor(st){const p=st.hlPerson||st.person||st.speaker;return st.autoHighlight?autoHighlightColor(p):st.hlPerson?personHighlightColor(st.hlPerson):cfg.basicHighlightColor}
function textColor(st){if(st.status)return cfg.statusBodyColor;if(st.translation)return '#555555';const p=st.person||st.speaker;if(st.dialogue&&!characters[activePair()]?.[p])return '#000000';return st.dialogue||st.person?(cfg.dialogueStyle==='color'&&characters[activePair()]?.[p]?barColor(p):cfg.dialogueColor):cfg.bodyColor}
function highlightBounds(){return cfg.highlightStyle==='full'?[-.57,1.14]:cfg.highlightStyle==='underline'?[.44,.11]:[.02,.46]}
function titleHighlightColor(){return cfg.titleHighlightUseA?(cfg.pair==='none'?cfg.basicHighlightColor:personHighlightColor('A')):cfg.titleHighlightColor}
function highlightCSS(st){const col=highlightColor(st);return cfg.highlightStyle==='full'?'background-color:'+col+';':cfg.highlightStyle==='underline'?'background:linear-gradient(transparent 91%, '+col+' 91%, '+col+' 100%);':'background:linear-gradient(transparent 54%, '+col+' 54%, '+col+' 92%, transparent 92%);'}
function barColor(person){return characters[activePair()]?.[person]?paletteColor(person.toLowerCase()+'Color'):cfg.barColor}
// Cache the detected pair: the canvas asks for a color for each character.
let cachedPairSource,cachedPairMode,cachedPair;
function activePair(){const main=$('source').value,extra=$('statusSource').value,source=cfg.statusMode==='only'||!main.trim()?extra+'\n'+main:main+'\n'+extra;if(source!==cachedPairSource||cfg.pair!==cachedPairMode){cachedPairSource=source;cachedPairMode=cfg.pair;cachedPair=findPair(source)||'default';}return cachedPair}
function nameFor(pair,person){return characters[pair]?.[person]?.at(-1)?.toUpperCase()||person}
function defaultPairTitle(pair){return characters[pair]?(reversePairs.includes(pair)?nameFor(pair,'B')+' × '+nameFor(pair,'A'):nameFor(pair,'A')+' × '+nameFor(pair,'B')):''}
function pairTitle(pair=activePair()){return cfg.footerText.trim()||defaultPairTitle(pair)}
function avatarKey(pair,p){return 'avatar:'+pair+':'+(reversePairs.includes(pair)&&(p==='A'||p==='B')?opposite(p):p)}
const defaultAvatars=new Map();
function avatarFor(pair,person){return avatars.get(avatarKey(pair,person))||defaultAvatars.get(portraitPaths[pair]?.[person]);}
async function restorePortraits(){const paths=[...new Set(Object.values(portraitPaths).flatMap(x=>Object.values(x)))];await Promise.all(paths.map(url=>new Promise(resolve=>{const img=new Image();img.onload=()=>{defaultAvatars.set(url,{img,url});resolve()};img.onerror=resolve;img.src=url})));updatePresentationControls();schedule();}
function speakerNameSize(){return cfg.nameSize}
function heartSize(fs){return Math.max(6,Math.round(fs*.76*10)/10)}
function speakerHeader(b,pair,textW,bodySize=cfg.size){if(!b.dialogue||!characters[pair]?.[b.person]||!['name','heart','profile'].includes(cfg.dialogueStyle))return null;const person=b.person,name=nameFor(pair,person),profile=cfg.dialogueStyle==='profile',size=Math.min(cfg.avatarSize,Math.max(20,textW*.3));return {person,name,color:barColor(person),heart:cfg.dialogueStyle==='heart',profile,avatar:avatarFor(pair,person),size,indent:profile?size+10:cfg.dialogueStyle==='heart'?heartSize(speakerNameSize())+6:0,height:Math.max(18,speakerNameSize()+10,profile?size-bodySize*cfg.line:0)};}
function updatePresentationControls(){updateStatusControls();const profile=cfg.dialogueStyle==='profile',pair=activePair();$('avatarSettings').hidden=!profile;$('footerOptions').hidden=!cfg.coupleFooter;$('nameSizeRow').hidden=!['name','heart','profile'].includes(cfg.dialogueStyle);$('titleOptions').hidden=!cfg.showTitle;$('titleHighlightColor').disabled=cfg.titleHighlightUseA;$('headerOptions').hidden=!cfg.showHeader;$('pageNumberOptions').hidden=!cfg.pageNumbers;$('footerText').placeholder=defaultPairTitle(pair)||'영문 커플명 직접 입력';for(const person of ['A','B','C','R']){const pic=avatarFor(pair,person),img=$('avatarPreview'+person),label=$('avatarName'+person);label.textContent=nameFor(pair,person);label.style.color=barColor(person);img.style.borderRadius=cfg.avatarShape==='circle'?'50%':'27%';img.style.backgroundColor=personHighlightColor(person);if(pic){img.style.backgroundImage='url("'+pic.url+'")';img.textContent=''}else{img.style.backgroundImage='';img.textContent=isPet(person)?'🐾':person} $('avatarRemove'+person).disabled=!avatars.has(avatarKey(pair,person));$('avatarRemove'+person).textContent=portraitPaths[pair]?.[person]?'기본으로':'삭제'; $('avatarUpload'+person).disabled=!photoReady;}}
let avatarTarget;for(const person of ['A','B','C','R']){$('avatarUpload'+person).onclick=()=>{avatarTarget=avatarKey(activePair(),person);$('avatarFile').click()};$('avatarRemove'+person).onclick=async()=>{const key=avatarKey(activePair(),person),p=avatars.get(key);if(!p)return;URL.revokeObjectURL(p.url);avatars.delete(key);schedule();try{await photoTransaction('readwrite',store=>store.delete(key))}catch{notify('프로필 삭제 상태를 저장하지 못했습니다.')}}}
$('avatarFile').onchange=async e=>{const file=e.target.files[0],key=avatarTarget;e.target.value='';if(!file||!key)return;try{const decoded=await decodePhoto(file),old=avatars.get(key);if(old)URL.revokeObjectURL(old.url);avatars.set(key,{...decoded,blob:file,name:file.name});schedule();await photoTransaction('readwrite',store=>store.put({index:key,blob:file,name:file.name}));notify('프로필 사진을 적용했습니다.')}catch{notify('프로필 사진을 저장하지 못했습니다.')}};
function statusHeading(line){
 const clean=line.trim().replace(/^>\s*/, '').replace(/\\+$/, '').replace(/\*\*|__/g,'').replace(/^#{1,6}\s+/,'').trim();
 for(const [id,emoji,label] of STATUS_FIELDS){
  const alias=label==='TO-DO LIST'?'TO[ -]?DO LIST':label==='DO YOU LOVE ME?'?'DO YOU LOVE ME\\??':label;
  const m=clean.match(new RegExp('^([^\\p{L}\\p{N}]*?)\\s*('+alias+')\\s*(?::|：)?\\s*(.*)$','iu'));
  if(m&&(!m[3]||/[:：]/.test(clean.slice(0,m.index+m[0].length))||line.includes('**')&&line.trim().indexOf('**',line.trim().indexOf('**')+2)>=0)){
   // Require an exact heading boundary; allow inline content only after a colon or a closed bold label.
   const tail=m[3].trim();if(tail&&!/[:：]/.test(clean.slice(0,clean.length-tail.length))&&!/\*\*\s*[^*]+$/.test(line))continue;
   return {id,heading:(m[1].trim()||emoji)+' '+label,body:tail};
  }
 }
 return null;
}
function splitStatus(source){
 if(!cfg.statusDetect)return [{kind:'rawSource',t:source}];
 const lines=source.split('\n'),out=[];let ordinary=[],group=[],current=null;
 const flushOrd=()=>{if(ordinary.length){out.push({kind:'rawSource',t:ordinary.join('\n')});ordinary=[];}};
 const flushSection=()=>{if(current){current.body=current.body.join('\n').trim();group.push(current);current=null;}};
 const flushGroup=()=>{flushSection();if(group.length){out.push({kind:'statusGroup',sections:group});group=[];}};
 const hasUpcomingHeading=i=>lines.slice(i+1,i+7).some(x=>statusHeading(x));
 for(let i=0;i<lines.length;i++){
  const line=lines[i],t=line.trim(),h=statusHeading(line);
  if(h){flushOrd();flushSection();current={id:h.id,heading:h.heading,body:h.body?[h.body]:[]};continue;}
  // A status wrapper and its short subtitle are omitted only when a known field follows.
  if(/^\s*(?:>\s*)?\*{0,2}AGENT\s+STATUS\b/i.test(t)&&hasUpcomingHeading(i)){
   flushGroup();while(ordinary.length&&(!ordinary.at(-1).trim()||/^[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D\s]+$/u.test(ordinary.at(-1).trim())))ordinary.pop();flushOrd();
   while(i+1<lines.length&&!statusHeading(lines[i+1])&&(!lines[i+1].trim()||/^[A-Z][A-Z0-9\s:·×&!?.,–—-]{0,65}$/.test(lines[i+1].trim().replace(/\*\*/g,''))))i++;
   continue;
  }
  if(current){
   const blank=current.body.length&&current.body.at(-1).trim()==='';
   const continuation=(current.id==='todo'&&/^\d+[.)]\s|^[-•]\s/.test(t))||(current.id==='interview'&&/^[QA][.：:]\s*/i.test(t));
   const hasBody=current.body.some(x=>x.trim());
   const markedNarration=/^\s*(?:\[[ABCDNR]\]|["“「『]|\*(?!\*))/u.test(line);
   const boundary=t==='==='||t==='---'||(hasBody&&markedNarration&&!continuation)||(blank&&t&&!continuation&&hasBody);
   if(boundary){flushGroup();ordinary.push(line);continue;}
   current.body.push(line);continue;
  }
  ordinary.push(line);
 }
 flushGroup();flushOrd();return out;
}
function separateHeading(line){
 const t=line.trim().replace(/^>\s*/, '').replace(/\\$/,'').trim();
 const marked=t.match(/^#{1,6}\s+(.+)$/),bold=t.match(/^\*\*(.+?)\*\*\s*(?:(?:[:：])\s*(.*))?$/);
 if(!marked&&!bold){const k=statusHeading(t);return k&&(!k.body||/[:：]/.test(t))?k:null;}
 const heading=(marked?marked[1]:bold[1]).trim();
 if(!heading)return null;
 // Q/A is body text even if each question and answer is separately bolded.
 if(!marked&&/^[QA][.：:]\s*/i.test(heading))return null;
 // A short standalone bold line is normally a field label. Do not treat a
 // bold sentence ending in punctuation as a label; known headings and
 // all-caps English labels (including DO YOU LOVE ME?) are still valid.
 const k=statusHeading('**'+heading+'**'),plain=heading.replace(/^[^\p{L}\p{N}]+/u,'');
 if(!marked&&!k&&(heading.length>80||(!/^[A-Z0-9][A-Z0-9\s'’&/?!:·–—().-]*$/.test(plain)&&/[.!?。！？…]$/u.test(heading))))return null;
 return {id:k?.id||'custom',heading,body:bold?.[2]||''};
}
function separateStatus(source){
 const lines=source.replace(/\r\n?/g,'\n').split('\n'),sections=[];let current=null;
 const flush=()=>{if(current){current.body=current.body.join('\n').trim();if(current.heading||current.body)sections.push(current);current=null;}};
 const wrapper=/^\s*(?:>\s*)?\*{0,2}AGENT\s+STATUS\b/i;
 const emojiOnly=/^[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D\s]+$/u;
 for(let i=0;i<lines.length;i++){
  const line=lines[i],t=line.trim();
  if(wrapper.test(t)&&lines.slice(i+1,i+7).some(x=>separateHeading(x))){
   if(current&&!current.heading&&current.body.every(x=>!x.trim()||emojiOnly.test(x.trim())))current=null;else flush();
   while(i+1<lines.length&&!separateHeading(lines[i+1])&&(!lines[i+1].trim()||/^[A-Z][A-Z0-9\s:·×&!?.,–—-]{0,65}$/.test(lines[i+1].trim().replace(/\*\*/g,''))))i++;
   continue;
  }
  const h=separateHeading(line);
  if(h){flush();current={id:h.id,heading:h.heading,body:h.body?[h.body]:[]};continue;}
  if(!current)current={id:'custom',heading:'',body:[]};
  // Markdown trailing backslash denotes a hard line break, not a visible glyph.
  current.body.push(line.replace(/\\\s*$/,''));
 }
 flush();return sections.length?[{kind:'statusGroup',sections,origin:'separate'}]:[];
}
let statusListSignature='';
function refreshStatusFieldList(fields){
 const sig=JSON.stringify(fields.map(f=>[f.key,f.heading,f.id]));
 if(sig!==statusListSignature){statusListSignature=sig;const box=$('statusFieldList');box.replaceChildren();
  if(!fields.length){const note=document.createElement('p');note.className='muted smallnote';note.textContent='상태창을 입력하면 항목이 나타나요.';box.append(note);}
  for(const field of fields){const label=document.createElement('label');label.className='check';const cb=document.createElement('input');cb.type='checkbox';cb.dataset.statusField=field.key;cb.dataset.statusKind=field.id;label.append(cb,document.createTextNode(' '+(field.heading||'제목 없는 내용')));box.append(label);}
 }
 $('statusAll').disabled=$('statusNone').disabled=fields.length===0;updateStatusControls();
}
function statusRuns(section){
 const result=[];let answer=section.id==='love';
 const lines=section.body.split('\n');lines.forEach((line,i)=>{
  const plain=line.trim().replace(/^(?:(?:\*{1,2}|~~|==|\[(?:BOLD|ITALIC|H[ABCR])\])\s*)+/,'');if(/^A[.：:]\s*/i.test(plain))answer=true;else if(/^Q[.：:]\s*/i.test(plain))answer=false;
  if(i)result.push({t:'\n',st:{status:true,statusAnswer:answer}});
  for(const r of parse(line,false,''))result.push({t:r.t,st:{...r.st,status:true,statusAnswer:answer}});
 });return result;
}
function paragraphList(){
 let source=$('source').value.replace(/\r\n?/g,'\n'),raw=[],detected=0,selected=0;
 const hidden=new Set(JSON.parse(cfg.statusHidden)),fields=[],occurrences=new Map();
 const separate=separateStatus($('statusSource').value);
 const separateCount=separate.reduce((n,g)=>n+g.sections.length,0);
 $('statusEditorCount').textContent=separateCount?separateCount+'개 항목 · '+$('statusSource').value.length.toLocaleString()+'자':'선택 사항';
 for(const segment of [...splitStatus(source),...separate]){
  if(segment.kind==='statusGroup'){
   detected+=segment.sections.length;
   const keyed=segment.sections.map(s=>{const base=(segment.origin||'main')+'|'+s.heading.normalize('NFC').toLowerCase();const n=(occurrences.get(base)||0)+1;occurrences.set(base,n);return {...s,key:base+'|'+n};});fields.push(...keyed);
   const sections=keyed.filter(s=>!hidden.has(s.key)&&!hidden.has('legacy:'+s.id));
   if(cfg.statusMode!=='exclude'&&sections.length){selected+=sections.length;raw.push({kind:'statusGroup',sections:sections.map(s=>({...s,runs:statusRuns(s)}))});}
   continue;
  }
  if(cfg.statusMode==='only')continue;
  const rawSource=segment.t;
 for(let part of rawSource.split(/\n[ \t]*\n+/)){
  if(!part.trim())continue;
  for(let item of part.split(/(^|\n)(===|---)(?=\n|$)/).filter(Boolean)){
   if(item==='\n')continue;
   if(item==='==='||item==='---')raw.push({kind:item==='==='?'break':'rule'});
   else if(item.trim()){
     // Also support logs with no blank line between explicitly marked paragraphs.
     let ls=item.trim().split('\n');
     if(ls.length>1&&ls.every(x=>/^\s*(?:\*{1,2}|["“「『]|\[[ABCDNR]\])/.test(x)))for(let line of ls)raw.push({kind:'raw',t:line});
     else raw.push({kind:'raw',t:item.replace(/^\n|\n$/g,'')});
   }
  }
 }
 }
 refreshStatusFieldList(fields);
 $('statusDetected').textContent=detected?'상태창 '+detected+'개 감지 · '+selected+'개 포함':'상태창 항목이 감지되면 여기 표시돼요.';
 const markedLog=raw.filter(b=>b.kind==='raw'&&/^\s*\*{1,2}[^*][\s\S]*\*{1,2}\s*$/.test(b.t)).length>=2;
 let blocks=raw.map(b=>b.kind==='raw'?inspectBlock(b.t,markedLog):b),pair=activePair(),c=characters[pair];
 let counts={A:0,B:0,C:0,R:0,unknown:0,narration:0};
 blocks.forEach((b,i)=>{
   if(b.kind!=='text')return;
   if(b.dialogue){if(cfg.autoSpeaker)b.person=inferSpeaker(b,blocks[i-1]?.kind==='text'?blocks[i-1]:null,blocks[i+1]?.kind==='text'?blocks[i+1]:null,c);
      if(!c?.[b.person])b.person='';counts[b.person||'unknown']++;
   }else counts.narration++;
   b.runs=parse(b.t,b.dialogue,b.person);if(b.dialogue&&cfg.translationGray)b.runs=grayTranslations(b.runs);
   if(!b.dialogue&&cfg.autoEmphasis)b.runs=narrativeEmphasis(b.runs,c);
 });
 $('detectStatus').textContent='지문 '+counts.narration+' · 대사 '+(counts.A+counts.B+counts.C+counts.R+counts.unknown)+(c&&cfg.autoSpeaker?' · '+c.label+' A '+counts.A+' / B '+counts.B+(c.C?' / '+petName(c,'C')+' '+counts.C:'')+(c.R?' / '+petName(c,'R')+' '+counts.R:'')+' / 미분류 '+counts.unknown:'');
 return blocks;
}
// Mark only matching parentheses, preserving all original text and styles.
function grayTranslations(runs){
 const flat=runs.flatMap(r=>graphemes(r.t).map(ch=>({ch,st:r.st}))),stack=[],marked=new Set();
 for(let i=0;i<flat.length;i++){const ch=flat[i].ch;if(ch==='('||ch==='（')stack.push({i,close:ch==='('?')':'）'});else if(stack.length&&ch===stack.at(-1).close){const {i:start}=stack.pop();for(let j=start;j<=i;j++)marked.add(j);}}
 let out=[];for(let i=0;i<flat.length;i++){const {ch,st}=flat[i],next=marked.has(i)?{...st,translation:true}:st,key=JSON.stringify(next);if(out.length&&out.at(-1).key===key)out.at(-1).t+=ch;else out.push({t:ch,st:next,key});}return out;
}
function suggestTitle(){
 const blocks=paragraphList().filter(b=>b.kind==='text'),plain=blocks.map(b=>b.runs.map(r=>r.t).join('')).join(' ');
 if(!plain.trim())return notify('먼저 로그를 입력하세요.');
 // Local keyword scoring. This does not upload the log.
 const themes=[['눈 내리는 날',['눈발','눈송이','눈보라','겨울','눈이']],['우리의 크리스마스',['크리스마스','캐럴','트리','홀리데이','스노우볼']],['함께 걷는 시간',['보폭','발걸음','데이트','거리','손 잡','깍지']],['한 잔의 온기',['커피','차 한 잔','핫초코','코코아','찻잔']],['다시, 너에게',['다시','돌아온','재회','돌아왔','그리워']],['두 사람만의 아침',['아침','잠에서','일어났','햇살','침대']],['떠나지 않는 마음',['장례','부고','영원','떠나','기억']],['품 안의 온기',['품에','품 안','체온','안아','온기']],['별이 내리는 밤',['밤하늘','별빛','달빛','새벽','밤']],['우리의 약속',['약속','결혼','반지','평생','청혼']]];
 const best=themes.map(([title,keys])=>({title,score:keys.reduce((n,k)=>n+(plain.split(k).length-1)*Math.min(k.length,4),0)})).sort((a,b)=>b.score-a.score)[0];
 let candidate=best.score>=4?best.title:'';
 if(!candidate){const dialogue=blocks.filter(b=>b.dialogue).map(b=>b.runs.map(r=>r.t).join('').replace(/^[….,!?\s]+|[….,!?\s]+$/g,'')).find(t=>t.length>=4&&t.length<=32);candidate=dialogue||plain.split(/[.!?。\n]/)[0].trim().slice(0,32)||'둘만의 이야기';}
 cfg.titleText=candidate;cfg.showTitle=true;change();notify('본문 기반 제목을 추천했습니다. 수정할 수 있어요.');
}
$('autoTitle').onclick=suggestTitle;
const BAR_WIDTH=2.5,BAR_GAP=14;
function charWidth(ch,st,bodySize=cfg.size){measure.font=font(st,bodySize);return measure.measureText(ch).width+cfg.tracking}

function measuredChars(runs,bodySize=cfg.size){const chars=[];for(const r of runs)for(const ch of graphemes(r.t))chars.push({ch,st:r.st,w:ch==='\n'?0:charWidth(ch,r.st,bodySize)});return chars}
const breakSpace=ch=>ch===' '||ch==='\t'||ch==='\u3000'||ch==='\u00a0';
const noLineStart=ch=>!!ch&&/^[,.;:!?%…‥，。！？、；：％℃°‰)\]\}〉》」』】〕〗〙’”]/u.test(ch);
const noLineEnd=ch=>!!ch&&/^[([{〈《「『【〔〖〘‘“]/u.test(ch);
function wrapMeasured(chars,start,maxWidth,firstIndent){
 const lines=[];let i=start;
 while(i<chars.length){
  while(i<chars.length&&breakSpace(chars[i].ch))i++;
  if(i>=chars.length)break;
  const begin=i,indent=lines.length===0?firstIndent:0,limit=Math.max(1,maxWidth-indent);
  let width=0,j=i,lastLegal=-1,lastWord=-1,hardBreak=false;
  while(j<chars.length&&chars[j].ch!=='\n'){
   if(j>begin&&width+chars[j].w>limit)break;
   width+=chars[j].w;j++;
   if(j===chars.length||chars[j].ch==='\n'){lastLegal=j;break;}
   let next=j;while(next<chars.length&&breakSpace(chars[next].ch))next++;
   if(!noLineEnd(chars[j-1].ch)&&!noLineStart(chars[next]?.ch)){
    lastLegal=j;
    if(breakSpace(chars[j-1].ch)||breakSpace(chars[j].ch))lastWord=j;
   }
  }
  if(j<chars.length&&chars[j].ch==='\n'){hardBreak=true;}
  else if(j<chars.length){
   const cut=cfg.wrapMode==='word'&&lastWord>begin?lastWord:lastLegal>begin?lastLegal:j;
   j=Math.max(begin+1,cut);
   // A punctuation cluster remains attached even in an unusually narrow column.
   while(j<chars.length&&noLineStart(chars[j].ch))j++;
  }
  let end=j;while(end>begin&&breakSpace(chars[end-1].ch))end--;
  let next=j;while(next<chars.length&&breakSpace(chars[next].ch))next++;
  const joinSpace=next>end;
  if(hardBreak)next=j+1;
  const selected=chars.slice(begin,end);
  lines.push({chars:selected,w:selected.reduce((n,c)=>n+c.w,0),indent,end:next,hardBreak,joinSpace:joinSpace&&!hardBreak});i=next;
 }
 return lines;
}
function fixedHeight(){if(cfg.ratio==='auto')return 12000;if(cfg.ratio==='custom')return cfg.height;let [w,h]=cfg.ratio.split(':').map(Number);return Math.round(cfg.width*h/w)}

function pageDecor(index,innerW,lh,py=cfg.padY){
 const header=cfg.showHeader?cfg.headerText.trim():'',topNumber=cfg.pageNumbers&&cfg.pageNumberPosition==='top',bottomNumber=cfg.pageNumbers&&cfg.pageNumberPosition==='bottom';
 const title=cfg.showTitle&&(cfg.titlePages==='all'||index===0)?cfg.titleText.trim():'';
 const footer=cfg.coupleFooter?pairTitle():'';
 const topRow=header||topNumber?Math.max(header?cfg.headerSize+6:0,topNumber?cfg.pageNumberSize+6:0):0;
 const titleRow=title?cfg.titleSize*1.35+12:0;
 const footerRow=footer?cfg.footerSize+7:0,numberRow=bottomNumber?cfg.pageNumberSize+6:0;
 const footerBottom=footer?cfg.footerBottom:0;
 let numberBottom=py;
 // Each label is anchored independently. If their rows collide, keep
 // the requested footer position and place the page number above it.
 if(footer&&bottomNumber&&numberBottom< footerBottom+footerRow+2&&numberBottom+numberRow+2>footerBottom)numberBottom=footerBottom+footerRow+2;
 const bottomExtent=Math.max(footer?footerBottom+footerRow:0,bottomNumber?numberBottom+numberRow:0);
 return {header,topNumber,bottomNumber,title,footer,footerBottom,footerRow,numberBottom,numberRow,topRow,titleRow,bottomExtent,topReserve:topRow+(topRow?8:0)+titleRow+(titleRow?8:0),bottomReserve:Math.max(0,bottomExtent+(bottomExtent?8:0)-py)};
}
function pageGeometry(index,px,py,fh){
 const photo=photoFor(index),split=!!photo&&isSplit(photo.placement),sidePhoto=photo&&isSide(photo.placement),square=!!(sidePhoto&&cfg.squarePortrait);
 const bodySize=sidePhoto?Math.min(cfg.size,cfg.portraitTextSize):cfg.size,lh=bodySize*cfg.line;
 if(square){fh=cfg.width;if(!split&&cfg.padY===48)py=cfg.width*.1;}
 const innerW=cfg.width-px*2;let d=pageDecor(index,innerW,lh,py);
 if(square&&!split&&cfg.padY===48){
  // Shrink the default top/bottom margins only if necessary to keep 1:4
  // photo size at one fifth of page width.
  const avail=fh-cfg.width*.8-d.topReserve;
  py=Math.min(py,Math.max(8,Math.min(avail/2,avail-d.bottomExtent-(d.bottomExtent?8:0))));
 }
 d=pageDecor(index,innerW,lh,py);
 // When a portrait on a square page is enlarged, reclaim only the vertical
 // whitespace needed for it. Keep decoration and a small outer margin intact.
 if(square&&!split&&photoScale(photo.sizePct)>100){
  const ratio=photoRatio(photo.ratio),gap=Math.min(cfg.photoGap,Math.max(0,innerW-70));
  const desiredH=Math.min(cfg.width*.8*photoScale(photo.sizePct)/100,Math.max(1,innerW-gap-48)*ratio);
  py=Math.min(py,Math.max(8,(fh-d.topReserve-d.bottomReserve-desiredH)/2));
  d=pageDecor(index,innerW,lh,py);
 }
 py=Math.max(0,Math.min(py,(fh-d.topReserve-d.bottomReserve-lh)/2));
 d=pageDecor(index,innerW,lh,py);
 const innerH=Math.max(lh,fh-py*2-d.topReserve-d.bottomReserve),top=py+d.topReserve;
 const page={items:[],used:0,bodySize,lh,padX:px,padY:py,textX:px,textW:innerW,textTop:top,capacity:innerH,contentTop:top,innerH,decor:d,photo,photoRect:null,photoReserve:0,footerReserve:d.bottomReserve,square,split,fixedHeight:fh,autoHeight:cfg.ratio==='auto'&&!square};
 if(!photo)return page;
 // Full-bleed photo spans the page height, and the text/decorations share
 // the remaining column. Reserve a readable text width before applying gap.
 if(split){
  const minText=Math.min(100,cfg.width*.4);
  const w=Math.min(cfg.width*splitWidth(photo.splitWidth)/100,Math.max(1,cfg.width-px-minText));
  const gap=Math.min(cfg.photoGap,Math.max(0,cfg.width-px-w-minText));
  page.photoRect={x:photo.placement==='split-left'?0:cfg.width-w,y:0,w,h:fh};
  page.textW=cfg.width-w-gap-px;
  page.textX=photo.placement==='split-left'?w+gap:px;
  return page;
 }
 const place=photo.placement,side=place==='left'||place==='right',ratio=photoRatio(photo.ratio),factor=photoScale(photo.sizePct)/100;
 if(side){
  const gap=Math.min(cfg.photoGap,Math.max(0,innerW-70)),maxW=Math.min(innerH/ratio,Math.max(1,innerW-gap-48)),base=Math.min(cfg.width*.8/ratio,maxW),w=Math.min(base*factor,maxW),h=w*ratio;
  page.photoRect={x:place==='left'?px:cfg.width-px-w,y:top,w,h};
  page.textW=innerW-w-gap;if(place==='left')page.textX=px+w+gap;
 }else{
  const gap=Math.min(cfg.photoGap,Math.max(0,innerH-lh-4)),maxW=Math.min(cfg.width,Math.max(1,(innerH-lh-gap)*ratio)),base=Math.min(cfg.width*.8,innerW,maxW),w=Math.min(base*factor,maxW),h=w/ratio;
  page.photoRect={x:px+(innerW-w)/2,y:top,w,h};
  page.photoReserve=h+gap;page.capacity=Math.max(lh,innerH-page.photoReserve);
  if(place==='top')page.textTop=top+page.photoReserve;
 }
 return page;
}
function layout(){
 const fh=fixedHeight(),pair=activePair(),
 px=Math.min(cfg.padX,(cfg.width-80)/2),py=cfg.padY;
 let all=[],page=pageGeometry(0,px,py,fh),afterStatus=false;
 const newPage=()=>{if(page.items.length||page.photo&&!sharedPhoto){all.push(page);page=pageGeometry(all.length,px,py,fh)}};
 const blocks=paragraphList();
 for(let bi=0;bi<blocks.length;bi++){
  const b=blocks[bi];if(b.kind==='break'){newPage();afterStatus=false;continue}
  if(b.kind==='statusGroup'){
   let frame=null;
   const sh=cfg.statusSize*cfg.statusLine;let head=0;
   // Keep the same padding and measured text width throughout each page's frame.
   // Narrow photo layouts and short pages are clamped to leave room for text.
   const frameGeometry=()=>{
    const room=Math.max(0,page.capacity-cfg.statusNameSize*1.5-cfg.statusLabelGap-sh);
    if(cfg.statusStyle==='rule')return {padX:0,padY:0,outer:0,ruleGap:Math.min(cfg.statusRuleGap,room)};
    if(cfg.statusStyle==='bar'){
     const barWidth=Math.min(cfg.statusBarWidth,Math.max(1,page.textW-48));
     const barGap=Math.min(cfg.statusBarGap,Math.max(0,(page.textW-barWidth-48)/2));
     return {padX:0,padY:0,outer:0,ruleGap:0,barWidth,barGap,rightGap:barGap};
    }
    const padX=Math.min(cfg.statusPadX,Math.max(0,(page.textW-48)/2));
    const outer=Math.min(cfg.statusOuterX,Math.max(0,(page.textW-2*padX-48)/2));
    return {padX,padY:Math.min(cfg.statusPad,room/2),outer,ruleGap:0};
   };
   const finishFrame=()=>{if(frame){page.used+=frame.padY;frame.h=page.textTop+page.used-frame.y;frame=null;}};
   const fresh=()=>{finishFrame();newPage();};
   for(const section of b.sections){
    head=section.heading?cfg.statusNameSize*1.5+cfg.statusLabelGap:0;
    const chars=measuredChars(section.runs);let offset=0,done=false;
    do{
     const geometry=frame||frameGeometry(),{padX,padY,outer,ruleGap}=geometry;
     const width=Math.max(1,page.textW-2*(padX+outer)-(geometry.barWidth||0)-(geometry.barGap||0)-(geometry.rightGap||0)),lines=wrapMeasured(chars,offset,width,0);
     const before=frame?cfg.statusGap:(page.items.length?cfg.statusBefore:0)+padY+ruleGap;
     const available=page.capacity-page.used-before-head-padY;
     const total=lines.length*sh;
     // Keep a short field whole, and keep its label with at least one line.
     if(page.items.length&&(available<Math.min(sh,total)||(total>available&&total+head+2*padY+ruleGap<=page.capacity))){fresh();continue;}
     if(!frame){
      if(page.items.length)page.used+=cfg.statusBefore;
      frame={id:bi,y:page.textTop+page.used,h:0,...geometry,style:cfg.statusStyle};
      (page.statusFrames??=[]).push(frame);page.used+=padY+ruleGap;
     }else page.used+=cfg.statusGap;
     const y=page.textTop+page.used;
     const count=Math.min(lines.length,Math.max(1,Math.floor((page.capacity-page.used-head-padY)/sh)));
     const picked=lines.slice(0,count);page.items.push({y,line:{status:true,frame,section:section.heading,rows:picked,head,lh:sh,block:bi}});
     page.used+=head+picked.length*sh;offset=picked.at(-1)?.end??chars.length;done=offset>=chars.length||!picked.length;
     if(!done)fresh();
    }while(!done);
   }
   finishFrame();afterStatus=true;continue;
  }
  const bar=b.dialogue&&cfg.dialogueStyle==='bar'&&characters[activePair()]?.[b.person]?barColor(b.person):null,metrics=new Map();
  let offset=0,first=true,done=false;
  do{
   // Re-measure when a paragraph flows from a normal page to a side-photo page, or vice versa.
   const {bodySize,lh}=page;
   if(b.kind==='text'&&!metrics.has(bodySize))metrics.set(bodySize,measuredChars(b.runs,bodySize));
   const chars=metrics.get(bodySize);
   const indent=first&&cfg.indent&&!b.dialogue?bodySize:0;
   const header=speakerHeader(b,pair,page.textW,bodySize),extra=header?.indent||(bar?BAR_GAP:0),showHeader=!!header&&(first||!page.items.length),head=showHeader?header.height:0;
   let lines=b.kind==='rule'?[{rule:true,end:1}]:wrapMeasured(chars,offset,Math.max(1,page.textW-extra),indent);
   if(!lines.length){done=true;break}
   let gap=first&&page.items.length?(afterStatus?cfg.statusAfter:cfg.gap):0;
   // Keep whole paragraphs together if possible, but split long paragraphs
   // and reflow the remainder to the following page's actual text width.
   if(page.items.length&&page.used+gap+head+lh*(lines.length>1?2:1)>page.capacity){
    newPage();continue;
   }
   let count=0;
   for(let line of lines){
    const before=count===0?gap+head:0;
    if(page.items.length&&page.used+before+lh>page.capacity)break;
    page.used+=before;
    const last=b.kind==='rule'||line.end>=chars.length;
    page.items.push({line:{...line,bar,extra,header:count===0&&showHeader?header:null,headerY:page.textTop+page.used-head,first:(first&&count===0)||page.items.length===0,last,block:bi,dialogue:!!b.dialogue,person:b.person||''},y:page.textTop+page.used});
    page.used+=lh;offset=line.end;count++;first=false;if(last){done=true;break;}
   }
   if(!done){newPage();}
  }while(!done);
  afterStatus=false;
 }
 if(page.items.length||page.photo&&!sharedPhoto||!all.length)all.push(page);
 const highestPhoto=!sharedPhoto&&pagePhotos.size?Math.max(...pagePhotos.keys()):-1;
 while(all.length<=highestPhoto)all.push(pageGeometry(all.length,px,py,fh));
 for(const p of all){
  const side=p.photo&&isSide(p.photo.placement);
  const content=p.split?p.used:p.photoRect?(side?Math.max(p.used,p.photoRect.h):p.used+p.photoReserve):p.used;
  if(p.photoRect&&p.photo.placement==='bottom')p.photoRect.y=p.contentTop+p.used+(p.used?Math.max(0,p.photoReserve-p.photoRect.h):0);
  p.h=p.autoHeight?Math.max(160,Math.ceil(content+p.padY*2+p.decor.topReserve+p.footerReserve)):p.fixedHeight;
  if(p.split)p.photoRect.h=p.h;
  if(p.split?splitCenter(p.photo):cfg.verticalAlign==='center'){
   const spare=Math.max(0,p.h-2*p.padY-p.decor.topReserve-p.footerReserve-content),shift=spare/2;
   p.titleShift=shift;let textShift=shift,photoShift=shift;
   if(side&&!p.split){const group=Math.max(p.used,p.photoRect.h);textShift+=(group-p.used)/2;photoShift+=(group-p.photoRect.h)/2;}
   for(const item of p.items){item.y+=textShift;if(!item.line.status)item.line.headerY+=textShift;}
   for(const frame of p.statusFrames||[])frame.y+=textShift;
   p.textTop+=textShift;if(p.photoRect&&!p.split)p.photoRect.y+=photoShift;
  }
 }
 return all;
}
function drawPhoto(ctx,p){
 if(!p.photoRect||!p.photo?.img)return;
 const {x,y,w,h}=p.photoRect,img=p.photo.img,iw=img.naturalWidth,ih=img.naturalHeight;
 if(!iw||!ih||w<=0||h<=0)return;
 const ratio=w/h,sw=Math.min(iw,ih*ratio),sh=sw/ratio,sx=(iw-sw)*p.photo.focusX/100,sy=(ih-sh)*p.photo.focusY/100;
 ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
}
function backgroundRect(w,h){
 let dw=w,dh=h;
 if(cfg.bgFit!=='stretch'){const factor=cfg.bgFit==='cover'?Math.max(w/bg.width,h/bg.height):Math.min(w/bg.width,h/bg.height);dw=bg.width*factor;dh=bg.height*factor;}
 const z=cfg.bgZoom/100;dw*=z;dh*=z;
 return {x:(w-dw)*cfg.bgFocusX/100,y:(h-dh)*cfg.bgFocusY/100,w:dw,h:dh};
}
function drawBackground(ctx,w,h){if(!cfg.transparent){ctx.fillStyle=cfg.bgColor;ctx.fillRect(0,0,w,h)}if(bg){const r=backgroundRect(w,h);ctx.drawImage(bg,r.x,r.y,r.w,r.h);if(cfg.overlay){ctx.fillStyle='rgba(255,255,255,'+cfg.overlay/100+')';ctx.fillRect(0,0,w,h)}}}
function backgroundStyle(p){
 const color=cfg.transparent?'transparent':cfg.bgColor;
 if(!bg||!/^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+$/i.test(bgURL))return 'background-color:'+color+';';
 const r=backgroundRect(cfg.width,p.h),overlay='rgba(255,255,255,'+cfg.overlay/100+')';
 return 'background-color:'+color+';background-image:linear-gradient('+overlay+','+overlay+'),url('+bgURL+');background-repeat:no-repeat;background-size:100% 100%,'+(r.w/cfg.width*100)+'% '+(r.h/p.h*100)+'%;background-position:center,'+cfg.bgFocusX+'% '+cfg.bgFocusY+'%;';
}
function drawAvatar(ctx,header,x,y){const {size,avatar,color,person}=header,r=cfg.avatarShape==='circle'?size/2:size*.27;ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,size,size,r);else{ctx.moveTo(x+r,y);ctx.arcTo(x+size,y,x+size,y+size,r);ctx.arcTo(x+size,y+size,x,y+size,r);ctx.arcTo(x,y+size,x,y,r);ctx.arcTo(x,y,x+size,y,r);ctx.closePath()}ctx.clip();if(avatar?.img){const im=avatar.img,side=Math.min(im.naturalWidth,im.naturalHeight);ctx.drawImage(im,(im.naturalWidth-side)/2,(im.naturalHeight-side)/2,side,side,x,y,size,size)}else{ctx.fillStyle=personHighlightColor(person);ctx.fillRect(x,y,size,size);ctx.fillStyle=color;ctx.font='700 '+Math.round(size*.4)+'px '+family();ctx.textAlign='center';ctx.textBaseline='middle';if(isPet(person))drawPaw(ctx,x+size*.27,y+size*.27,size*.46,color);else ctx.fillText(person,x+size/2,y+size/2)}ctx.restore()}
// A small filled heart is drawn as a shape, independent of the selected typeface.
function drawFilledHeart(ctx,x,y,size,color){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.beginPath();
 ctx.moveTo(.5,.94);ctx.bezierCurveTo(.39,.83,.04,.60,.02,.34);
 ctx.bezierCurveTo(0,.07,.29,-.01,.5,.22);
 ctx.bezierCurveTo(.71,-.01,1,.07,.98,.34);
 ctx.bezierCurveTo(.96,.60,.61,.83,.5,.94);
 ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.restore();
}
function drawPaw(ctx,x,y,size,color){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.fillStyle=color;
 for(const [cx,cy,rx,ry,a] of [[.12,.36,.11,.16,-.4],[.36,.19,.12,.18,-.15],[.64,.19,.12,.18,.15],[.88,.36,.11,.16,.4]]){
 ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,a,0,Math.PI*2);ctx.fill();}
 ctx.beginPath();ctx.moveTo(.5,.40);ctx.bezierCurveTo(.30,.40,.20,.68,.20,.78);ctx.bezierCurveTo(.20,.97,.39,.94,.50,.88);ctx.bezierCurveTo(.61,.94,.80,.97,.80,.78);ctx.bezierCurveTo(.80,.68,.70,.40,.5,.40);ctx.fill();ctx.restore();
}
function pawDataURL(size,color){const c=document.createElement('canvas');c.width=c.height=Math.ceil(size*4);drawPaw(c.getContext('2d'),0,0,c.width,color);return c.toDataURL('image/png');}
function drawSpeakerHeader(ctx,header,x,y,width){
 if(header.profile)drawAvatar(ctx,header,x,y);
 const fs=speakerNameSize();ctx.font='700 '+fs+'px '+family();ctx.textBaseline='middle';ctx.fillStyle=header.color;
 const tx=x+header.indent,ty=y+fs/2+2;
 if(header.heart){const hs=heartSize(fs);(isPet(header.person)?drawPaw:drawFilledHeart)(ctx,x,ty-hs/2,hs,header.color);}
 ctx.fillText(header.name,tx,ty,Math.max(1,width-header.indent));
}
function statusHeadingColor(){return cfg.statusHeadingAuto?paletteColor('aColor'):cfg.statusHeadingColor}
// The status rail uses the midpoint of A's accent and pastel highlight.
function statusBarColor(){
 if(!cfg.statusBarAuto)return cfg.statusBarColor;
 const accent=paletteColor('aColor'),pastel=personHighlightColor('A');
 return '#'+[1,3,5].map(i=>Math.round((parseInt(accent.slice(i,i+2),16)+parseInt(pastel.slice(i,i+2),16))/2).toString(16).padStart(2,'0')).join('').toUpperCase();
}
function drawStatusFrames(ctx,p){for(const f of p.statusFrames||[]){ctx.save();if(f.style==='bar'){ctx.fillStyle=statusBarColor();ctx.fillRect(p.textX,f.y,f.barWidth,f.h);ctx.restore();continue;}ctx.lineWidth=1;ctx.strokeStyle=cfg.statusBorderColor;ctx.beginPath();if(f.style==='border'){const x=p.textX+f.outer+.5,w=Math.max(0,p.textW-2*f.outer-1),h=Math.max(0,f.h-1);if(ctx.roundRect)ctx.roundRect(x,f.y+.5,w,h,7);else ctx.rect(x,f.y+.5,w,h);}else{ctx.moveTo(p.textX,f.y+.5);ctx.lineTo(p.textX+p.textW,f.y+.5);}ctx.stroke();ctx.restore();}}
function drawStatusSection(ctx,p,line,y){
 const inset=line.frame.outer+line.frame.padX,barInset=(line.frame.barWidth||0)+(line.frame.barGap||0),x=p.textX+inset+barInset,w=Math.max(1,p.textW-2*inset-barInset-(line.frame.rightGap||0));ctx.save();ctx.textAlign='left';ctx.textBaseline='middle';
 ctx.font='700 '+cfg.statusNameSize+'px '+family();ctx.fillStyle=statusHeadingColor();if(line.section)ctx.fillText(line.section,x,y+cfg.statusNameSize*.75,w);
 for(let i=0;i<line.rows.length;i++){let dx=x;const row=line.rows[i],baseline=y+line.head+(i+.5)*line.lh;
  for(const c of row.chars){ctx.font=font(c.st);ctx.fillStyle=textColor(c.st);if(c.st.hl||c.st.hlPerson){const [a,b]=highlightBounds();ctx.fillStyle=highlightColor(c.st);ctx.fillRect(dx,baseline+cfg.statusSize*a,c.w,cfg.statusSize*b);ctx.fillStyle=textColor(c.st);}ctx.fillText(c.ch,dx,baseline);if(c.st.strike)ctx.fillRect(dx,baseline,c.w,Math.max(.7,cfg.statusSize*.065));dx+=c.w;}
 }ctx.restore();
}
function drawPage(can,p,index,scale){const w=cfg.width,h=p.h;can.width=Math.round(w*scale);can.height=Math.round(h*scale);let ctx=can.getContext('2d');ctx.scale(scale,scale);drawBackground(ctx,w,h);drawPhoto(ctx,p);drawStatusFrames(ctx,p);const {bodySize,lh}=p;for(let {line,y} of p.items){if(line.status){drawStatusSection(ctx,p,line,y);continue;}if(line.rule){ctx.strokeStyle=cfg.bodyColor;ctx.globalAlpha=.45;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.textX,y+lh/2);ctx.lineTo(p.textX+p.textW,y+lh/2);ctx.stroke();ctx.globalAlpha=1;continue}if(line.header)drawSpeakerHeader(ctx,line.header,p.textX,line.headerY,p.textW);let extra=line.extra||0;if(line.bar){ctx.fillStyle=line.bar;const top=line.first?2:0,bottom=line.last?2:0;ctx.fillRect(p.textX,y+top,BAR_WIDTH,lh-top-bottom)}let x=p.textX+extra+line.indent;if(cfg.align==='center')x+=(p.textW-extra-line.indent-line.w)/2;if(cfg.align==='right')x+=p.textW-extra-line.indent-line.w;let baseline=y+lh/2;ctx.textBaseline='middle';for(let c of line.chars){ctx.font=font(c.st,bodySize);if(c.st.hl||c.st.hlPerson){ctx.fillStyle=highlightColor(c.st);const [offset,thickness]=highlightBounds();ctx.fillRect(x,baseline+bodySize*offset,c.w,bodySize*thickness)}ctx.fillStyle=textColor(c.st);if(c.ch==='…'||c.ch==='‥')ctx.fillText(c.ch==='…'?'...':'..',x,baseline,Math.max(1,c.w-cfg.tracking));else ctx.fillText(c.ch,x,baseline);if(c.st.strike){ctx.fillRect(x,baseline,c.w,Math.max(.7,bodySize*.065))}x+=c.w}}
drawDecor(ctx,p,index);return can}
function drawDecor(ctx,p,index){
 const d=p.decor,w=cfg.width,px=p.padX,left=p.split?p.textX:px,span=p.split?p.textW:w-2*px,right=left+span,center=left+span/2;let y=p.padY;ctx.textBaseline='middle';ctx.textAlign='left';
 if(d.topRow){
  if(d.header){ctx.font='400 '+cfg.headerSize+'px '+family();ctx.fillStyle=cfg.headerColor;ctx.fillText(d.header,left,y+d.topRow/2,Math.max(1,span-(d.topNumber?70:0)));}
  if(d.topNumber){ctx.textAlign='right';ctx.font='400 '+cfg.pageNumberSize+'px '+family();ctx.fillStyle=cfg.pageNumberColor;ctx.fillText((index+1)+' / '+pages.length,right,y+d.topRow/2);}
  y+=d.topRow+8;
 }
 if(d.title){y+=p.titleShift||0;ctx.font='700 '+cfg.titleSize+'px '+family();const tw=Math.min(span,ctx.measureText(d.title).width),tx=cfg.titleAlign==='center'?center-tw/2:cfg.titleAlign==='right'?right-tw:left;const cy=y+d.titleRow/2;
  if(cfg.titleHighlight){ctx.fillStyle=titleHighlightColor();const h=cfg.titleSize;let a=cfg.highlightStyle==='full'?-.55:cfg.highlightStyle==='underline'?.43:.05,b=cfg.highlightStyle==='full'?1.1:cfg.highlightStyle==='underline'?.10:.46;ctx.fillRect(tx,cy+h*a,tw,h*b);}
  ctx.textAlign='left';ctx.fillStyle=cfg.titleColor;ctx.fillText(d.title,tx,cy,span);
 }
 ctx.textAlign='center';
 if(d.footer){ctx.font='500 '+cfg.footerSize+'px '+family();ctx.fillStyle=cfg.footerColor;ctx.textAlign=cfg.footerAlign;ctx.fillText(d.footer,cfg.footerAlign==='left'?left:cfg.footerAlign==='right'?right:center,p.h-d.footerBottom-d.footerRow/2,span);ctx.textAlign='center';}
 if(d.bottomNumber){ctx.font='400 '+cfg.pageNumberSize+'px '+family();ctx.fillStyle=cfg.pageNumberColor;ctx.fillText((index+1)+' / '+pages.length,center,p.h-d.numberBottom-d.numberRow/2);}
 ctx.textAlign='left';
}
async function loadFonts(){const fam=({pretendard:'LogPretendard',serif:'LogSerif',sans:'LogSans',system:'LogSans',nanum:'LogNanum',gowun:'LogGowun'})[cfg.font]||'LogPretendard';try{await Promise.all([document.fonts.load('400 14px '+fam,'가나다 ABC'),document.fonts.load('700 14px '+fam,'가나다 ABC')])}catch{notify('일부 글꼴을 불러오지 못해 기기 글꼴을 사용합니다.')} }
async function render(){let v=++renderVersion;$('charCount').textContent=$('source').value.length.toLocaleString()+'자';await loadFonts();if(v!==renderVersion)return;updatePaletteControls();pages=layout();active=clamp(active,0,pages.length-1);showPage()}
function showPage(){if(!pages.length)return;let p=pages[active];let div=document.createElement('div');div.className='page-item';let c=document.createElement('canvas');c.setAttribute('aria-label','발췌 이미지 '+(active+1)+'페이지');let previewScale=Math.min(2,Math.sqrt(10000000/(cfg.width*p.h)));drawPage(c,p,active,previewScale);let outer=$('pages'),available=Math.max(160,outer.clientWidth-36);let fitWidth=Math.min(cfg.width,available);c.style.width=(zoom?cfg.width*zoom:fitWidth)+'px';let cap=document.createElement('div');cap.className='page-caption';cap.textContent=(active+1)+'페이지 · '+cfg.width+' × '+p.h+' px';div.append(c,cap);outer.replaceChildren(div);$('pageStatus').textContent='/ '+pages.length;const jump=$('pageJump');if(jump.options.length!==pages.length)jump.replaceChildren(...pages.map((_,i)=>new Option(String(i+1),String(i))));jump.value=String(active);$('dimensions').textContent=pages.length+'장 · '+p.bodySize+'px / '+cfg.line;$('prev').disabled=active===0;$('next').disabled=active===pages.length-1;$('zoomLabel').textContent=zoom?Math.round(zoom*100)+'%':'맞춤';updatePhotoControls();updatePresentationControls()}
$('pageJump').onchange=e=>{active=clamp(+e.target.value,0,pages.length-1);showPage();$('pages').scrollTop=0};
$('prev').onclick=()=>{if(active>0){active--;showPage();$('pages').scrollTop=0}};
$('next').onclick=()=>{if(active<pages.length-1){active++;showPage();$('pages').scrollTop=0}};
$('zoomIn').onclick=()=>{zoom=clamp((zoom||1)+.15,.4,2);showPage()};
$('zoomOut').onclick=()=>{zoom=clamp((zoom||1)-.15,.4,2);showPage()};
$('fit').onclick=()=>{zoom=0;showPage()};window.addEventListener('resize',()=>{if(pages.length)showPage()});
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function makeHTML(){if(paragraphList().some(b=>b.kind==='statusGroup')||bg||hasPhotos()||cfg.coupleFooter||cfg.pageNumbers||cfg.showHeader||cfg.showTitle||cfg.verticalAlign==='center'||['name','heart','profile'].includes(cfg.dialogueStyle))return makePhotoHTML();const blocks=paragraphList();let h='<div style="max-width:'+cfg.width+'px; box-sizing:border-box; padding:'+cfg.padY+'px '+cfg.padX+'px; margin:0 auto; font-family:'+ htmlFamilies[cfg.font]+'; font-size:'+cfg.size+'px; line-height:'+cfg.line+'; color:'+cfg.bodyColor+'; letter-spacing:'+cfg.tracking+'px; text-align:'+cfg.align+'; word-break:'+(cfg.wrapMode==='char'?'break-all':'keep-all')+'; overflow-wrap:break-word;">\n';for(const b of blocks){if(b.kind==='break'||b.kind==='rule'){h+='<hr style="border:0; border-top:1px solid #ddd; margin:36px 0;">\n';continue}h+='<p style="margin:0 0 '+cfg.gap+'px;'+(cfg.indent&&!b.dialogue?' text-indent:1em;':'')+(b.dialogue&&cfg.dialogueStyle==='bar'&&characters[activePair()]?.[b.person]?' border-left:'+BAR_WIDTH+'px solid '+barColor(b.person)+'; padding-left:'+(BAR_GAP-BAR_WIDTH)+'px;':'')+'">';for(const r of b.runs){let st=r.st,content=htmlText(r.t);let css='color:'+textColor(st)+';'+(st.bold?'font-weight:bold;':'')+(st.italic?'font-style:italic;':'')+(st.strike?'text-decoration:line-through;':'')+((st.hl||st.hlPerson)?highlightCSS(st):'');h+='<span style="'+css+'">'+content+'</span>'}h+='</p>\n'}return h+'</div>'}

function htmlText(t){return escape(t).replace(/\n/g,'<br>').replace(/[…‥]/g,m=>'<span style="vertical-align:-0.20em;">'+m+'</span>')}
function spanHTML(t,st){let css='color:'+textColor(st)+';'+(st.bold?'font-weight:bold;':'')+(st.italic?'font-style:italic;':'')+(st.strike?'text-decoration:line-through;':'')+((st.hl||st.hlPerson)?highlightCSS(st):'');return '<span style="'+css+'">'+htmlText(t)+'</span>'}
function avatarDataURL(header){if(!header.avatar?.img)return '';const c=document.createElement('canvas');c.width=c.height=160;const im=header.avatar.img,side=Math.min(im.naturalWidth,im.naturalHeight);c.getContext('2d').drawImage(im,(im.naturalWidth-side)/2,(im.naturalHeight-side)/2,side,side,0,0,160,160);return c.toDataURL('image/png')}
function speakerHTML(header){
 const fs=speakerNameSize(),hs=heartSize(fs),heart=header.heart&&isPet(header.person)?'<img alt="🐾" src="'+pawDataURL(hs,header.color)+'" style="width:'+hs+'px;height:'+hs+'px;position:absolute;left:0;top:'+((fs+4-hs)/2)+'px;">':header.heart?'<span aria-hidden="true" style="display:inline-block;width:'+hs+'px;height:'+hs+'px;background:'+header.color+';position:absolute;left:0;top:'+((fs+4-hs)/2)+'px;clip-path:polygon(50% 94%,37% 82%,21% 68%,9% 53%,3% 40%,2% 29%,5% 18%,12% 11%,21% 8%,30% 8%,40% 13%,50% 23%,60% 13%,70% 8%,79% 8%,88% 11%,95% 18%,98% 29%,97% 40%,91% 53%,79% 68%,63% 82%);"></span>':'';
 const name='<div style="font-size:'+fs+'px;font-weight:700;letter-spacing:0px;color:'+header.color+';line-height:'+(fs+4)+'px;padding-bottom:'+Math.max(0,header.height-fs-4)+'px;'+(header.heart?'position:relative;padding-left:'+header.indent+'px;':'')+'">'+heart+escape(header.name)+'</div>';if(!header.profile)return {start:name,end:''};const image=avatarDataURL(header),radius=cfg.avatarShape==='circle'?'50%':'27%',box='width:'+header.size+'px;height:'+header.size+'px;flex:0 0 '+header.size+'px;border-radius:'+radius+';';const icon=image?'<img alt="" src="'+image+'" style="'+box+'object-fit:cover;">':'<div style="'+box+'background:'+personHighlightColor(header.person)+';color:'+header.color+';display:flex;align-items:center;justify-content:center;font-weight:700;">'+(isPet(header.person)?'<img alt="🐾" src="'+pawDataURL(header.size*.46,header.color)+'" style="width:'+header.size*.46+'px;height:'+header.size*.46+'px;">':header.person)+'</div>';return {start:'<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:'+cfg.gap+'px;">'+icon+'<div style="flex:1;min-width:0;">'+name,end:'</div></div>'}}
function statusSectionHTML(line){
 let body='',run='',style=null,key='';const flush=()=>{if(run)body+=spanHTML(run,style);run='';style=null;key='';};
 for(const row of line.rows){for(const c of row.chars){const k=JSON.stringify(c.st);if(k!==key){flush();style=c.st;key=k;}run+=c.ch;}if(row.hardBreak){flush();body+='<br>';}else if(row.joinSpace){run+=' ';}}
 flush();return (line.section?'<div style="font-size:'+cfg.statusNameSize+'px;font-weight:700;color:'+statusHeadingColor()+';line-height:1.5;margin:0 0 '+cfg.statusLabelGap+'px;text-align:left;">'+escape(line.section)+'</div>':'')+'<div style="font-size:'+cfg.statusSize+'px;line-height:'+cfg.statusLine+';text-align:left;">'+body+'</div>';
}
function pageTextHTML(p){
 let out='',current=-1,run='',style=null,styleKey='',open=false,after='';
 const flush=()=>{if(run&&style)out+=spanHTML(run,style);run='';style=null;styleKey=''};
 const finish=()=>{flush();if(open)out+='</p>'+after+'\n';after='';open=false};
 for(let j=0;j<p.items.length;j++){
  const {line,y}=p.items[j];
  if(line.status){
   finish();current=-1;
   const f=line.frame,prev=p.items[j-1]?.line,same=prev?.status&&prev.frame===f;
   if(!same){const margin=j?cfg.statusBefore:0;out+='<div style="box-sizing:border-box;'+(f.style==='border'?'border:1px solid '+cfg.statusBorderColor+';border-radius:7px;padding:'+f.padY+'px '+f.padX+'px;margin-left:'+f.outer+'px;margin-right:'+f.outer+'px;':f.style==='bar'?'border-left:'+f.barWidth+'px solid '+statusBarColor()+';padding-left:'+f.barGap+'px;padding-right:'+f.rightGap+'px;':'border-top:1px solid '+cfg.statusBorderColor+';padding-top:'+f.ruleGap+'px;')+'margin-top:'+margin+'px;margin-bottom:0;">';}
   out+='<div style="'+(same?'margin-top:'+cfg.statusGap+'px;':'')+'">'+statusSectionHTML(line)+'</div>';
   if(p.items[j+1]?.line.frame!==f){out+='</div>';if(p.items[j+1])out+='<div style="height:'+cfg.statusAfter+'px;"></div>';}
   continue;
  }
  if(line.rule){finish();out+='<hr style="border:0;border-top:1px solid #ddd;margin:18px 0;">';current=-1;continue;}
  if(current!==line.block){
   finish();current=line.block;open=true;let prof=false;if(line.header){const h=speakerHTML(line.header);out+=h.start;after=h.end;prof=line.header.profile;}
   const next=p.items.slice(j+1).find(item=>item.line.block!==line.block);
   out+='<p style="margin:0 0 '+(prof||next?.line.status?0:cfg.gap)+'px;'+(!prof&&!line.bar&&line.extra?'margin-left:'+line.extra+'px;':'')+(line.indent?'text-indent:1em;':'')+(line.bar?'border-left:'+BAR_WIDTH+'px solid '+line.bar+';padding-left:'+(BAR_GAP-BAR_WIDTH)+'px;':'')+'">';
  }
  for(const char of line.chars){const k=JSON.stringify(char.st);if(styleKey!==k){flush();style=char.st;styleKey=k}run+=char.ch;}
  if(line.hardBreak){flush();out+='<br>'}else if(line.joinSpace&&!line.last){run+=' ';}
 }
 finish();return out;
}
function croppedPhotoURL(p){
 const {w,h}=p.photoRect,scale=Math.min(3,1800/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 const ctx=c.getContext('2d');ctx.scale(c.width/w,c.height/h);drawPhoto(ctx,{...p,photoRect:{x:0,y:0,w,h}});return c.toDataURL('image/png');
}
function makePhotoHTML(){
 let h='<div style="max-width:'+cfg.width+'px;box-sizing:border-box;margin:0 auto;font-family:'+htmlFamilies[cfg.font]+';font-size:'+cfg.size+'px;line-height:'+cfg.line+';color:'+cfg.bodyColor+';letter-spacing:'+cfg.tracking+'px;text-align:'+cfg.align+';word-break:'+(cfg.wrapMode==='char'?'break-all':'keep-all')+';overflow-wrap:break-word;">\n';
 const layoutPages=layout();
 layoutPages.forEach((p,i)=>{
  const body=pageTextHTML(p),gap=p.photoRect?p.photoReserve-p.photoRect.h:0;
  let section=body,splitImage='';
  if(p.photoRect){
   const {w,h:height}=p.photoRect,place=p.photo.placement;
   const photoURL=croppedPhotoURL(p),img='<img alt="" src="'+photoURL+'" width="'+Math.round(w)+'" height="'+Math.round(height)+'" style="display:block;width:'+Math.round(w)+'px;height:auto;max-width:100%;flex-shrink:0;">';
   if(p.split){splitImage='<img alt="" src="'+photoURL+'" style="display:block;position:absolute;top:0;'+(place==='split-left'?'left:0;':'right:0;')+'width:'+(w/cfg.width*100)+'%;height:100%;object-fit:cover;object-position:center;">';}
   else if(place==='left'||place==='right'){const col='<div style="min-width:0;flex:1;">'+body+'</div>';section='<div style="display:flex;align-items:'+(cfg.verticalAlign==='center'?'center':'flex-start')+';gap:'+Math.max(0,cfg.width-2*p.padX-w-p.textW)+'px;">'+(place==='left'?img+col:col+img)+'</div>';}
   else {const wide=Math.round(w)>cfg.width-2*p.padX,center=wide?'width:'+Math.round(w)+'px;max-width:calc(100% + '+(2*p.padX)+'px);margin-left:50%;transform:translateX(-50%);':'width:'+Math.round(w)+'px;max-width:100%;margin-left:auto;margin-right:auto;';const frame='<div style="'+center+(place==='top'?'margin-bottom:':'margin-top:')+Math.max(0,gap)+'px;">'+img+'</div>';section=place==='top'?frame+body:body+frame;}
  }
  const d=p.decor,number=(i+1)+' / '+layoutPages.length;
  const top=d.topRow?'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;min-height:'+d.topRow+'px;"><span style="color:'+cfg.headerColor+';font-size:'+cfg.headerSize+'px;text-align:left;">'+escape(d.header)+'</span>'+(d.topNumber?'<span style="color:'+cfg.pageNumberColor+';font-size:'+cfg.pageNumberSize+'px;text-align:right;white-space:nowrap;">'+number+'</span>':'')+'</div>':'';
  const title=d.title?'<div style="text-align:'+cfg.titleAlign+';font-size:'+cfg.titleSize+'px;font-weight:700;color:'+cfg.titleColor+';line-height:1.35;margin:6px 0 14px;"><span style="'+(cfg.titleHighlight?'background:linear-gradient(transparent 54%,'+titleHighlightColor()+' 54%,'+titleHighlightColor()+' 92%,transparent 92%);':'')+'">'+escape(d.title)+'</span></div>':'';
  const leftPad=p.split?(p.textX/cfg.width*100)+'%':p.padX+'px',rightPad=p.split?((cfg.width-p.textX-p.textW)/cfg.width*100)+'%':p.padX+'px';
  const anchor='position:absolute;left:'+leftPad+';right:'+rightPad+';';
  const foot=(d.footer?'<div style="'+anchor+'bottom:'+d.footerBottom+'px;font-size:'+cfg.footerSize+'px;font-weight:500;line-height:'+d.footerRow+'px;color:'+cfg.footerColor+';text-align:'+cfg.footerAlign+';">'+escape(d.footer)+'</div>':'')+(d.bottomNumber?'<div style="'+anchor+'bottom:'+d.numberBottom+'px;font-size:'+cfg.pageNumberSize+'px;line-height:'+d.numberRow+'px;color:'+cfg.pageNumberColor+';text-align:center;">'+number+'</div>':'');
  const fixed=cfg.verticalAlign==='center'||foot||top||title||p.photoRect||bg;h+='<div style="box-sizing:border-box;position:relative;font-size:'+p.bodySize+'px;'+(bg||p.split?backgroundStyle(p):'')+(p.split?'overflow:hidden;':'')+'padding:'+p.padY+'px '+rightPad+' '+(p.padY+p.footerReserve)+'px '+leftPad+';margin:0 0 '+(i===layoutPages.length-1?0:cfg.gap)+'px;'+(fixed?'min-height:'+p.h+'px;display:flex;flex-direction:column;':'')+'">'+splitImage+top+(fixed?'<div style="flex:1;display:flex;flex-direction:column;justify-content:'+((p.split?splitCenter(p.photo):cfg.verticalAlign==='center')?'center':'flex-start')+';">'+title+section+'</div>':title+section)+foot+'</div>\n';
 });
 return h+'</div>';
}
$('copyHTML').onclick=async()=>{try{await navigator.clipboard.writeText(makeHTML());notify(bg||hasPhotos()||cfg.dialogueStyle==='profile'?'사진이 포함된 HTML 복사 완료 · 티스토리에서 이미지 표시를 확인하세요.':'티스토리 HTML을 복사했습니다.')}catch{let ta=document.createElement('textarea');ta.value=makeHTML();document.body.append(ta);ta.select();let ok=document.execCommand('copy');ta.remove();notify(ok?'티스토리 HTML을 복사했습니다.':'복사할 수 없습니다.')}};
function canvasBlob(index){return new Promise((resolve,reject)=>{let p=pages[index],scale=cfg.scale;if(cfg.width*p.h*scale*scale>30000000||p.h*scale>16000){scale=Math.min(scale,Math.sqrt(30000000/(cfg.width*p.h)),16000/p.h);notify('긴 페이지의 저장 배율을 브라우저 한도에 맞췄습니다.')}let c=document.createElement('canvas');drawPage(c,p,index,scale);c.toBlob(b=>{c.width=1;c.height=1;b?resolve(b):reject(Error('PNG 생성 실패'))},'image/png')})}
function name(i){return 'log-'+String(i+1).padStart(2,'0')+'.png'}
function setWorking(b){working=b;$('exportAll').disabled=b;$('exportPage').disabled=b;$('copyImage').disabled=b;$('exportAll').textContent=b?'저장 준비 중…':'전체 PNG 저장'}
// Uncompressed ZIP: PNGs are already compressed.
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function crc32(b){let c=0xffffffff;for(let x of b)c=crcTable[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0}
function zipHeader(n,sig){let b=new Uint8Array(n);let v=new DataView(b.buffer);v.setUint32(0,sig,true);return [b,v]}
async function makeZip(files){let parts=[],central=[],offset=0,centralLength=0;for(let f of files){let data=new Uint8Array(await f.blob.arrayBuffer()),fname=new TextEncoder().encode(f.name),crc=crc32(data),[l,lv]=zipHeader(30,0x04034b50);lv.setUint16(4,20,true);lv.setUint16(6,0x800,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,fname.length,true);parts.push(l,fname,data);let [c,cv]=zipHeader(46,0x02014b50);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,fname.length,true);cv.setUint32(42,offset,true);central.push(c,fname);centralLength+=c.length+fname.length;offset+=l.length+fname.length+data.length}
let [e,ev]=zipHeader(22,0x06054b50);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,centralLength,true);ev.setUint32(16,offset,true);return new Blob([...parts,...central,e],{type:'application/zip'})}
let prepared=null,preparedURL='';
function showPrepared(blob,filename,isImage){
 if(preparedURL)URL.revokeObjectURL(preparedURL);
 prepared={blob,filename,isImage};preparedURL=URL.createObjectURL(blob);
 const link=$('saveLink');link.href=preparedURL;link.download=filename;
 $('savePreview').replaceChildren();
 if(isImage){const im=new Image();im.src=preparedURL;im.alt='완성된 발췌 이미지';$('savePreview').append(im);}
 $('copyPrepared').hidden=!isImage;
 let canShare=false;try{canShare=!!navigator.canShare?.({files:[new File([blob],filename,{type:blob.type})]})}catch{}
 $('shareFile').hidden=!canShare;
 $('saveHelp').textContent=isImage?'다운로드 버튼으로 저장하거나, 휴대폰에서는 공유 메뉴의 사진에 저장을 선택하세요. 미리보기 이미지를 길게 눌러 저장할 수도 있어요.':'전체 페이지를 ZIP 파일로 준비했습니다. 다운로드해 압축을 풀면 PNG 이미지가 들어 있습니다.';
 const dialog=$('saveDialog');if(!dialog.open)dialog.showModal();
}
$('closeSave').onclick=()=>$('saveDialog').close();
$('shareFile').onclick=async()=>{if(!prepared)return;try{await navigator.share({files:[new File([prepared.blob],prepared.filename,{type:prepared.blob.type})]});notify('공유 메뉴를 열었습니다.')}catch(e){if(e.name!=='AbortError')notify('공유할 수 없어요. 다운로드 또는 길게 눌러 저장해 주세요.')}};
function copyPng(blobPromise){
 if(!navigator.clipboard?.write||!window.ClipboardItem)return Promise.reject(Error('clipboard unsupported'));
 return navigator.clipboard.write([new ClipboardItem({'image/png':blobPromise})]);
}
$('copyPrepared').onclick=async()=>{if(!prepared?.isImage)return;try{await copyPng(Promise.resolve(prepared.blob));notify('완성 이미지를 복사했습니다.')}catch{notify('이 브라우저에서는 이미지 복사가 제한됩니다. 공유 또는 다운로드를 이용하세요.')}};
async function freshBlob(){clearTimeout(renderTimer);await render();return canvasBlob(active)}
function validExport(){if(!$('source').value.trim()&&!$('statusSource').value.trim()&&!hasPhotos()&&!cfg.titleText.trim()) {notify('먼저 원문이나 사진을 입력해 주세요.');return false;}return true;}
$('copyImage').onclick=async()=>{if(working||!validExport())return;setWorking(true);const promise=freshBlob();try{await copyPng(promise);notify('완성 이미지를 복사했습니다.')}catch{try{showPrepared(await promise,name(active),true);notify('직접 복사가 제한되어 저장 화면을 열었습니다.')}catch{notify('이미지를 만들 수 없습니다.')}}finally{setWorking(false)}};
$('exportPage').onclick=async()=>{if(working||!validExport())return;setWorking(true);try{const blob=await freshBlob();showPrepared(blob,name(active),true);notify('PNG 저장 준비 완료');}catch(e){notify('이미지 저장에 실패했습니다. 배율이나 페이지 크기를 줄여 보세요.')}finally{setWorking(false)}};
$('exportAll').onclick=async()=>{if(working||!validExport())return;setWorking(true);try{clearTimeout(renderTimer);await render();let files=[];for(let i=0;i<pages.length;i++){files.push({name:name(i),blob:await canvasBlob(i)})}if(files.length===1)showPrepared(files[0].blob,files[0].name,true);else showPrepared(await makeZip(files),'maengi-log-pages.zip',false);notify(files.length+'장의 PNG 저장 준비 완료');}catch(e){notify('저장에 실패했습니다. 페이지 크기나 배율을 줄여 보세요.')}finally{setWorking(false)}};
updateControls();syncHeight();render();restorePhotos();restorePortraits();
