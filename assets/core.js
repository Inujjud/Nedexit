/* مخرج نجد — محرك القراءات (مشترك بين صفحة العميل وصفحة الإدخال) */
(function(){
"use strict";
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const PLAT={instagram:'إنستقرام',linkedin:'لينكدإن',x:'إكس',tiktok:'تيك توك',snapchat:'سناب شات',facebook:'فيسبوك',youtube:'يوتيوب'};
const SRC={google:'قوقل ادز',meta:'ميتا',x:'إكس',linkedin:'لينكدإن',tiktok:'تيك توك',snapchat:'سناب شات',other:'أخرى'};
const SER=['var(--e)','var(--p)','var(--sys)'];
const SECS=[['exec','الملخص التنفيذي'],['kpi','المؤشرات الرئيسية'],['insights','قراءة الشهر'],['analysis','التحليل المقارن'],['social','حسابات التواصل'],['content','أداء المحتوى'],['seo','محركات البحث'],['camp','الحملات الإعلانية'],['recos','التوصيات للشهر القادم']];
const BT={'':'غير محدد',post:'منشور',reel:'ريلز',carousel:'كاروسيل',story:'ستوري',video:'فيديو',text:'نصي'};

function el(t,p,...k){const e=document.createElement(t);if(p)for(const a in p){const v=p[a];if(v==null||v===false)continue;if(a==='class')e.className=v;else if(a==='text')e.textContent=v;else if(a.slice(0,2)==='on')e.addEventListener(a.slice(2),v);else if(a==='style')e.style.cssText=v;else if(a==='value')e.value=v;else if(a==='checked')e.checked=!!v;else e.setAttribute(a,v===true?'':v)}for(const c of k.flat(3))if(c!=null&&c!==false)e.append(c);return e}
function rep(n,...k){n.replaceChildren(...k.flat(3).filter(c=>c!=null&&c!==false))}
function sv(t,a){const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);return e}
const fmt=(n,d=1)=>n==null||isNaN(n)||!isFinite(n)?'—':Number(n).toLocaleString('en-US',{maximumFractionDigits:d});
const num=v=>{if(v===''||v==null)return null;let s=String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[^0-9.\-]/g,'');if(s===''||s==='-')return null;const n=Number(s);return isNaN(n)?null:n};
const pct=(a,b)=>a==null||b==null||b<=0?null:(a-b)/b*100;
const div=(a,b)=>a==null||!b?null:a/b;
const sgn=n=>n==null?'—':(n>0?'+':n<0?'−':'')+fmt(Math.abs(n));
const sgp=n=>n==null?'—':(n>=0?'+':'−')+fmt(Math.abs(n))+'٪';
const ml=m=>{if(!m)return'';const[y,mo]=m.split('-');return MN[+mo-1]+' '+y};
const ms=m=>MN[+m.split('-')[1]-1];
const med=a=>{const s=a.slice().sort((x,y)=>x-y),h=s.length>>1;return s.length%2?s[h]:(s[h-1]+s[h])/2};
const avg=a=>{a=a.filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null};
const hex=v=>/^#[0-9a-fA-F]{6}$/.test(v||'')?v:null;

function pst(list,i,p,c){const s=(list[i].social||{})[p]||{};let prev=null;for(let j=i-1;j>=0;j--){const f=((list[j].social||{})[p]||{}).followers;if(f!=null){prev=f;break}}if(prev==null)prev=(c.baseline||{})[p]??null;
  const parts=[s.likes,s.comments,s.shares,s.saves].filter(v=>v!=null);const inter=parts.length?parts.reduce((a,b)=>a+b,0):null;const base=s.reach||s.impressions||null;
  let er=null,man=false;if(inter!=null&&base){er=inter/base*100}else if(s.erManual!=null){er=s.erManual;man=true}
  return{s,f:s.followers??null,prev,d:s.followers!=null&&prev!=null?s.followers-prev:null,imp:s.impressions??null,reach:s.reach??null,inter,base,er,man,posts:s.posts??null,stories:s.stories??null,inq:s.inquiries??null}}
function tot(list,i,c){const st=(c.platforms||[]).map(p=>pst(list,i,p,c));const sum=k=>{const a=st.map(s=>s[k]).filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0):null};
  const calc=st.filter(s=>s.inter!=null&&s.base);let er=null,man=false;if(calc.length)er=calc.reduce((a,s)=>a+s.inter,0)/calc.reduce((a,s)=>a+s.base,0)*100;else{const m=st.filter(s=>s.er!=null);if(m.length){er=m.reduce((a,s)=>a+s.er,0)/m.length;man=true}}
  const fa=st.map(s=>s.f??s.prev).filter(v=>v!=null);
  return{st,f:fa.length?fa.reduce((x,y)=>x+y,0):null,d:sum('d'),imp:sum('imp'),reach:sum('reach'),inq:sum('inq'),posts:sum('posts'),inter:sum('inter'),er,man}}
function cm(k){return{ctr:k.clicks!=null&&k.impressions?k.clicks/k.impressions*100:null,cpc:div(k.spend,k.clicks),cpm:k.spend!=null&&k.impressions?k.spend/k.impressions*1000:null,cr:k.conversions!=null&&k.clicks?k.conversions/k.clicks*100:null,cpa:div(k.spend,k.conversions)}}
function camp(m){const a=m.campaigns||[];if(!a.length)return null;const s=k=>{const v=a.map(c=>c[k]).filter(x=>x!=null);return v.length?v.reduce((x,y)=>x+y,0):null};const t={n:a.length,spend:s('spend'),impressions:s('impressions'),clicks:s('clicks'),conversions:s('conversions'),reach:s('reach')};return Object.assign(t,cm(t))}
function pcalc(p){const parts=[p.likes,p.comments,p.shares,p.saves].filter(v=>v!=null);const inter=parts.length?parts.reduce((a,b)=>a+b,0):null,base=p.reach||p.impressions||null;return{inter,er:inter!=null&&base?inter/base*100:null}}
function typePerf(list,i){const g={};for(let k=0;k<=i;k++)(list[k].posts||[]).forEach(p=>{if(p.impressions==null)return;const t=p.type||'';(g[t]=g[t]||[]).push(p)});
  return Object.keys(g).map(t=>({type:t,n:g[t].length,imp:avg(g[t].map(p=>p.impressions)),er:avg(g[t].map(p=>pcalc(p).er))})).sort((a,b)=>b.imp-a.imp)}

function insightsRaw(list,i,c){const o=[],m=list[i],T=tot(list,i,c),P=i>0?tot(list,i-1,c):null,ps=c.platforms||[];
  const wf=T.st.map((s,j)=>({...s,p:ps[j]})).filter(s=>s.d!=null);
  if(wf.length){const d=T.d;if(d>0)o.push(['fol','up','ارتفع إجمالي المتابعين بمقدار '+fmt(d)+' ليصل إلى '+fmt(T.f)+'.']);else if(d<0)o.push(['fol','down','انخفض إجمالي المتابعين بمقدار '+fmt(-d)+' ليصل إلى '+fmt(T.f)+'.']);else o.push(['fol','note','استقر إجمالي المتابعين عند '+fmt(T.f)+' دون تغيّر عن الشهر السابق.']);
    const b=wf.filter(s=>s.d>0).sort((a,b)=>b.d-a.d)[0];if(b&&wf.length>1)o.push(['folbest','up','أعلى نمو في المتابعين على '+PLAT[b.p]+' بزيادة '+fmt(b.d)+(b.prev?' ('+sgp(pct(b.f,b.prev))+')':'')+'.']);
    wf.filter(s=>s.d<0).forEach(s=>o.push(['foldrop:'+s.p+'','down','سجّل حساب '+PLAT[s.p]+' انخفاضاً بمقدار '+fmt(-s.d)+' في المتابعين.']))}
  const base0=ps.map(p=>(c.baseline||{})[p]).filter(v=>v!=null);if(base0.length===ps.length&&T.f!=null){const b0=base0.reduce((a,b)=>a+b,0);if(b0>0&&i>0)o.push(['since','note','منذ بداية القياس ارتفع إجمالي المتابعين من '+fmt(b0)+' إلى '+fmt(T.f)+' ('+sgp(pct(T.f,b0))+').'])}
  if(T.imp!=null){const g=P?pct(T.imp,P.imp):null;if(g==null)o.push(['imp','note','إجمالي الظهور خلال الشهر '+fmt(T.imp)+'.']);else o.push(['imp',g>=0?'up':'down','إجمالي الظهور '+fmt(T.imp)+'، '+(g>=0?'بارتفاع ':'بانخفاض ')+fmt(Math.abs(g))+'٪ عن الشهر السابق.']);
    const a3=avg([1,2,3].map(k=>i-k>=0?tot(list,i-k,c).imp:null));if(i>=3&&a3)o.push(['imp3',T.imp>=a3?'up':'down','الظهور '+(T.imp>=a3?'أعلى':'أقل')+' من متوسط الأشهر الثلاثة السابقة ('+fmt(a3,0)+') بنسبة '+fmt(Math.abs(pct(T.imp,a3)))+'٪.']);
    const sh=T.st.map((s,j)=>({p:ps[j],v:s.imp||0})).sort((a,b)=>b.v-a.v)[0];if(sh&&ps.length>1&&T.imp>0)o.push(['share','note',PLAT[sh.p]+' مصدر '+fmt(sh.v/T.imp*100,0)+'٪ من إجمالي الظهور.'])}
  ps.forEach((p,j)=>{const s=T.st[j];if(s.imp==null)return;const pr=list.slice(0,i).map(x=>((x.social||{})[p]||{}).impressions).filter(v=>v!=null);if(pr.length<3)return;const md=med(pr);if(md<=0)return;if(s.imp>=3*md)o.push(['anom:'+p+'','up','ظهور '+PLAT[p]+' بلغ '+fmt(s.imp)+'، أي نحو '+fmt(s.imp/md)+' أضعاف مستواه المعتاد ('+fmt(md)+').']);else if(s.imp<=md/3)o.push(['anom:'+p+'','down','ظهور '+PLAT[p]+' ('+fmt(s.imp)+') أقل بوضوح من مستواه المعتاد ('+fmt(md)+').'])});
  if(T.reach!=null&&T.f)o.push(['reachrate','note','الوصول يعادل '+fmt(T.reach/T.f*100,0)+'٪ من عدد المتابعين'+(T.reach>T.f?'، أي أن المحتوى يصل إلى جمهور خارج المتابعين.':'.')]);
  const er=T.st.map((s,j)=>({...s,p:ps[j]})).filter(s=>s.er!=null).sort((a,b)=>b.er-a.er)[0];if(er&&ps.length>1)o.push(['ertop','note','أعلى نسبة تفاعل على '+PLAT[er.p]+' ('+fmt(er.er)+'٪).']);
  if(T.inter!=null&&T.posts)o.push(['perpost','note','متوسط التفاعل للمنشور الواحد '+fmt(T.inter/T.posts)+'، ومتوسط الظهور للمنشور '+fmt(div(T.imp,T.posts),0)+'.']);
  else if(T.imp!=null&&T.posts)o.push(['perpost','note','متوسط الظهور للمنشور الواحد '+fmt(T.imp/T.posts,0)+'.']);
  const tp=(m.posts||[]).filter(p=>p.impressions!=null).sort((a,b)=>b.impressions-a.impressions)[0];if(tp)o.push(['toppost','up','أعلى محتوى هذا الشهر «'+(tp.title||BT[tp.type||''])+'» على '+(PLAT[tp.platform]||'')+' بـ '+fmt(tp.impressions)+' ظهور.']);
  if(T.inq!=null)o.push(['inq',T.inq>0?'up':'note','عدد الاستفسارات الواردة عبر الحسابات: '+fmt(T.inq)+(P&&P.inq!=null?' (الشهر السابق '+fmt(P.inq)+')':'')+'.']);
  const se=m.seo||{},pse=i>0?(list[i-1].seo||{}):{};
  if(se.clicks!=null){const g=pct(se.clicks,pse.clicks);o.push(['seoclk',g==null||g>=0?'up':'down','نقرات محركات البحث '+fmt(se.clicks)+(g==null?'':'، '+(g>=0?'بارتفاع ':'بانخفاض ')+fmt(Math.abs(g))+'٪ عن الشهر السابق')+'.'])}
  if(se.position!=null&&pse.position!=null&&se.position!==pse.position)o.push(['seopos',se.position<pse.position?'up':'down','متوسط الترتيب في نتائج البحث '+(se.position<pse.position?'تحسّن':'تراجع')+' من '+fmt(pse.position)+' إلى '+fmt(se.position)+'.']);
  const cp=camp(m),pc=i>0?camp(list[i-1]):null;
  if(cp){o.push(['camp','note','نُفّذت '+fmt(cp.n)+' حملة بإنفاق '+fmt(cp.spend)+' ريال حققت '+fmt(cp.impressions)+' ظهوراً و'+fmt(cp.clicks)+' نقرة'+(cp.conversions?' و'+fmt(cp.conversions)+' تحويلاً بتكلفة '+fmt(cp.cpa,2)+' ريال للتحويل':'')+'.']);
    if(pc&&pc.cpc&&cp.cpc)o.push(['cpc',cp.cpc<=pc.cpc?'up':'down','تكلفة النقرة '+fmt(cp.cpc,2)+' ريال، '+(cp.cpc<=pc.cpc?'أقل':'أعلى')+' من الشهر السابق ('+fmt(pc.cpc,2)+').'])}
  return o.map(x=>({k:x[0],tone:x[1],t:x[2]}))}

function insights(list,i,c){const m=list[i];if(m.insOff)return[];const h=m.insHide||[],e=m.insEdit||{};return insightsRaw(list,i,c).filter(r=>!h.includes(r.k)).map(r=>[r.tone,e[r.k]||r.t])}

function recosRaw(list,i,c){const o=[],m=list[i],T=tot(list,i,c),ps=c.platforms||[],add=(k,t)=>o.push({k,t});
  const tp=typePerf(list,i).filter(t=>t.n>=2);if(tp.length>=2&&tp[0].imp>=1.5*tp[1].imp)add('type','محتوى «'+BT[tp[0].type]+'» يحقق متوسط ظهور '+fmt(tp[0].imp,0)+' مقابل '+fmt(tp[1].imp,0)+' لمحتوى «'+BT[tp[1].type]+'»: يُوصى برفع حصته في خطة الشهر القادم.');
  ps.forEach((p,j)=>{const s=T.st[j];if(s.d!=null&&s.d<0&&s.imp!=null){const pr=list.slice(0,i).map(x=>((x.social||{})[p]||{}).impressions).filter(v=>v!=null);if(pr.length&&s.imp>=med(pr))add('follow:'+p,'ظهور '+PLAT[p]+' جيد لكن عدد المتابعين انخفض: يُوصى بإضافة دعوة صريحة للمتابعة ومراجعة ملاءمة المحتوى للجمهور المستهدف.')}
    if(i>=2){const f=[i-2,i-1,i].map(k=>((list[k].social||{})[p]||{}).followers);if(f.every(v=>v!=null&&v===f[0]))add('stag:'+p,'حساب '+PLAT[p]+' لم يسجّل نمواً منذ ثلاثة أشهر: يُوصى بتغيير نوع المحتوى المنشور عليه أو إعادة تقييم الجهد المخصص له.')}
    if(i>=2){const e=[i-2,i-1,i].map(k=>pst(list,k,p,c));if(e.every(v=>v.er!=null&&!v.man)&&e[2].er<e[1].er&&e[1].er<e[0].er)add('er:'+p,'نسبة التفاعل على '+PLAT[p]+' في انخفاض للشهر الثاني على التوالي: يُوصى بتجربة صيغ محتوى مختلفة ومراجعة أوقات النشر.')}
    if((p==='instagram'||p==='snapchat')&&s.stories===0)add('story:'+p,'لم تُنشر ستوري على '+PLAT[p]+' هذا الشهر: الستوري تحافظ على حضور الحساب بين المنشورات.')});
  const g=(c.goals||{}).posts;if(g&&T.posts!=null&&T.posts<g*ps.length)add('posts','عدد المنشورات ('+fmt(T.posts)+') أقل من المستهدف ('+fmt(g*ps.length)+'): رفع وتيرة النشر يتطلب توفير مواد بصرية كافية.');
  if(T.inq==null)add('inq','الاستفسارات غير مقيسة: يُوصى باعتماد قناة واحدة للاستفسار (رقم أو رابط) وتسجيل عددها شهرياً لربط المحتوى بالنتائج التجارية.');else if(T.inq===0)add('inq','لم ترد استفسارات عبر الحسابات هذا الشهر: يُوصى بإضافة دعوة واضحة للتواصل في كل منشور تجاري.');
  const se=m.seo||{};if(se.position!=null&&se.position>10)add('seopos','متوسط الترتيب في البحث ('+fmt(se.position)+') خارج الصفحة الأولى: يُوصى بتحسين عناوين الصفحات ومحتواها للكلمات الأعلى ظهوراً.');
  if(se.clicks!=null&&se.impressions){const r=se.clicks/se.impressions*100;if(r<1)add('seoctr','نسبة النقر في نتائج البحث ('+fmt(r,2)+'٪) منخفضة: يُوصى بمراجعة العناوين والأوصاف التعريفية للصفحات.')}
  const cp=camp(m),pc=i>0?camp(list[i-1]):null;
  if(!cp)add('nocamp','لا توجد حملات مدفوعة هذا الشهر، والنتائج المسجّلة عضوية بالكامل: تخصيص ميزانية إعلانية يرفع الوصول إلى جمهور جديد.');
  else{if(cp.ctr!=null&&cp.ctr<1)add('campctr','نسبة النقر في الحملات ('+fmt(cp.ctr,2)+'٪) منخفضة: يُوصى بتجديد المواد الإعلانية ومراجعة الاستهداف.');
    if(cp.spend>0&&cp.clicks>0&&!cp.conversions)add('campconv','الحملات جلبت نقرات دون تحويلات مسجّلة: يُوصى بمراجعة صفحة الهبوط وإعداد تتبّع التحويلات.');
    if(pc&&pc.cpa&&cp.cpa&&cp.cpa>pc.cpa*1.2)add('campcpa','تكلفة التحويل ارتفعت من '+fmt(pc.cpa,2)+' إلى '+fmt(cp.cpa,2)+' ريال: يُوصى بإيقاف الحملات الأعلى تكلفة وتحويل ميزانيتها للأفضل أداءً.');
    const best=(m.campaigns||[]).map(k=>({k,x:cm(k)})).filter(z=>z.x.cpa!=null).sort((a,b)=>a.x.cpa-b.x.cpa);if(best.length>1)add('campbest','أفضل حملة من حيث تكلفة التحويل «'+(best[0].k.name||'—')+'» ('+fmt(best[0].x.cpa,2)+' ريال): يُوصى بزيادة ميزانيتها.')}
  return o}
/* التوصيات كما تظهر للعميل: بعد إخفاء ما أخفاه الفريق وتطبيق تعديلاته على الصياغة */
function recos(list,i,c){const m=list[i];if(m.recoOff)return[];const h=m.recoHide||[],e=m.recoEdit||{};return recosRaw(list,i,c).filter(r=>!h.includes(r.k)).map(r=>e[r.k]||r.t)}

function execRaw(list,i,c){const m=list[i],T=tot(list,i,c),P=i>0?tot(list,i-1,c):null,ps=c.platforms||[],gi=P?pct(T.imp,P.imp):null;let up=0,dn=0;
  if(T.d>0)up++;if(T.d<0)dn++;if(gi!=null&&gi>5)up++;if(gi!=null&&gi<-5)dn++;if(P&&T.inq!=null&&P.inq!=null){if(T.inq>P.inq)up++;if(T.inq<P.inq)dn++}
  const verdict=up&&!dn?'شهر نمو':dn&&!up?'شهر تراجع':up&&dn?'شهر متباين':'شهر مستقر';
  const result='المتابعون '+fmt(T.f)+' ('+sgn(T.d)+')، الظهور '+fmt(T.imp)+(gi!=null?' ('+sgp(gi)+')':'')+(T.inq!=null?'، الاستفسارات '+fmt(T.inq):'')+'.';
  let cause='أول شهر مُسجّل، ولا توجد مقارنة سابقة.';
  if(P){const ch=ps.map((p,j)=>({p,a:P.st[j].imp,b:T.st[j].imp})).filter(z=>z.a!=null&&z.b!=null).sort((x,y)=>Math.abs(y.b-y.a)-Math.abs(x.b-x.a))[0];cause=ch?'أكبر تغيّر في الظهور مصدره '+PLAT[ch.p]+' ('+fmt(ch.a)+' ← '+fmt(ch.b)+').':'لا تتوفر بيانات كافية لتحديد السبب.';
    const tp=(m.posts||[]).filter(p=>p.impressions!=null).sort((a,b)=>b.impressions-a.impressions)[0];if(tp)cause+=' أعلى محتوى: «'+(tp.title||BT[tp.type||''])+'» بـ '+fmt(tp.impressions)+' ظهور.';
    const cp=camp(m);if(cp&&cp.spend)cause+=' الحملات المدفوعة أسهمت بـ '+fmt(cp.impressions)+' ظهوراً.'}
  return{verdict,result,cause}}
function exec(list,i,c){const r=execRaw(list,i,c),e=list[i].execEdit||{};return{verdict:e.verdict||r.verdict,result:e.result||r.result,cause:e.cause||r.cause}}

function chart(vals,sel,color,type){const W=300,H=70,p=type==='bar'?14:7,n=vals.length,s=sv('svg',{viewBox:'0 0 '+W+' '+H,class:'ch','aria-hidden':'true'});const nums=vals.filter(v=>v!=null);if(!nums.length)return s;
  const mx=Math.max(...nums),mn=type==='bar'?0:Math.min(...nums),rg=(mx-mn)||1,step=n>1?(W-2*p)/(n-1):0,X=i=>n>1?W-p-i*step:W/2,Y=v=>H-p-((v-mn)/rg)*(H-2*p);
  if(type==='bar'){const bw=Math.max(3,Math.min(16,(W-2*p)/n*.55));vals.forEach((v,i)=>{if(v==null)return;const y=Y(v);s.append(sv('rect',{x:X(i)-bw/2,y:y,width:bw,height:Math.max(1,H-p-y),fill:color,opacity:i===sel?1:.3}))})}
  else{let d='';vals.forEach((v,i)=>{if(v==null)return;d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)});s.append(sv('path',{d:d,fill:'none',stroke:color,'stroke-width':1.6,'stroke-linejoin':'round','stroke-linecap':'round',class:'ln',pathLength:1}));if(sel>=0&&vals[sel]!=null)s.append(sv('circle',{cx:X(sel),cy:Y(vals[sel]),r:3.2,fill:color}))}
  return s}
function delta(d,suffix){if(d==null)return el('span',{class:'dl fl',text:'—'});return el('span',{class:'dl '+(d>0?'up':d<0?'dn':'fl'),text:(d>0?'▲ ':d<0?'▼ ':'● ')+fmt(Math.abs(d))+(suffix||'')})}
function sec(i,title,side,...k){return el('section',{class:'sec rv',style:'animation-delay:'+(Math.min(i,6)*.08)+'s'},el('div',{class:'sh'},el('i',{text:String(i).padStart(2,'0')}),el('h2',{text:title}),side?el('span',{text:side}):null),...k)}
function tbl(heads,rows,min){return el('div',{class:'tw'},el('table',{style:min?'min-width:'+min+'px':null},el('thead',null,el('tr',null,heads.map(h=>el('th',{text:h})))),el('tbody',null,rows)))}
const row=(a,b)=>el('div',{class:'row'},el('span',null,a),el('b',null,b));
function animate(root){root.querySelectorAll('[data-n]').forEach(e=>{const to=+e.dataset.n,d=+e.dataset.d||0,suf=e.dataset.s||'',t0=performance.now();if(matchMedia('(prefers-reduced-motion:reduce)').matches){e.textContent=fmt(to,d)+suf;return}(function f(t){const k=Math.min(1,(t-t0)/1100),v=to*(1-Math.pow(1-k,3));e.textContent=fmt(v,k<1?0:d)+suf;if(k<1)requestAnimationFrame(f)})(t0)});
  requestAnimationFrame(()=>root.querySelectorAll('.bar s').forEach(b=>b.style.width=b.dataset.w+'%'))}

/* صفحة القراءة الكاملة: c العميل، list الأشهر الظاهرة مرتبة، month الشهر المختار */
function report(c,list,month,onMonth){if(!list.length)return el('p',{class:'empty',style:'margin-top:60px',text:'لا توجد بيانات منشورة بعد.'});
  let i=list.findIndex(m=>m.month===month);if(i<0)i=list.length-1;
  const m=list[i],TS=list.map((_,k)=>tot(list,k,c)),T=TS[i],P=i>0?TS[i-1]:null,ps=c.platforms||[],f=document.createDocumentFragment(),se=m.seo||{},cp=camp(m);let n=0;
  f.append(el('header',{class:'hero rv'},el('div',{class:'ey',text:'تقرير الأداء الرقمي'}),el('h1',{text:c.name}),
    el('div',{style:'display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px'},el('span',{class:'lb',text:'الشهر:'}),el('select',{style:'width:auto','aria-label':'الشهر',onchange:e=>onMonth(e.target.value)},list.slice().reverse().map(x=>el('option',{value:x.month,text:ml(x.month),selected:x.month===m.month})))),
    el('span',{class:'out','aria-hidden':'true',text:ml(m.month)}),el('div',{class:'rule'})));
  const ex=exec(list,i,c),rc=recos(list,i,c);
  f.append(sec(++n,'الملخص التنفيذي','للإدارة',el('div',{class:'ex'},el('div',{class:'v',text:ex.verdict}),el('dl',null,el('dt',{text:'النتيجة'}),el('dd',{text:ex.result}),el('dt',{text:'السبب'}),el('dd',{text:ex.cause}),m.summary?[el('dt',{text:'ملخص الفريق'}),el('dd',{text:m.summary})]:null,el('dt',{text:'المطلوب'}),el('dd',{text:m.asks||(rc[0]||'لا توجد إجراءات مطلوبة هذا الشهر.')})))));
  const tile=(lb,v,d,suf,extra)=>el('div',{class:'card'},el('div',{class:'lb',text:lb}),el('div',{class:'big'},v==null?'—':el('span',{'data-n':v,'data-d':d||0,'data-s':suf||'',text:'0'})),extra),kp=[];
  kp.push(tile('إجمالي المتابعين',T.f,0,'',delta(T.d)));kp.push(tile('إجمالي الظهور',T.imp,0,'',delta(P?pct(T.imp,P.imp):null,'%')));
  if(T.reach!=null)kp.push(tile('إجمالي الوصول',T.reach,0,'',delta(P?pct(T.reach,P.reach):null,'%')));
  kp.push(tile('متوسط نسبة التفاعل',T.er,1,'%',T.man?el('span',{class:'tag',text:'مُدخلة يدوياً'}):delta(P&&P.er!=null&&T.er!=null&&!P.man?T.er-P.er:null,' نقطة')));
  if(T.inter!=null)kp.push(tile('إجمالي التفاعلات',T.inter,0,'',delta(P&&P.inter!=null?pct(T.inter,P.inter):null,'%')));
  kp.push(tile('الاستفسارات',T.inq,0,'',T.inq==null?el('span',{class:'lb',text:'لم تُسجَّل'}):delta(P&&P.inq!=null?T.inq-P.inq:null)));
  kp.push(tile('عدد المنشورات',T.posts,0,''));
  if(se.clicks!=null)kp.push(tile('نقرات البحث',se.clicks,0,''));
  if(cp){kp.push(tile('إنفاق الحملات (ريال)',cp.spend,0,''));if(cp.conversions!=null)kp.push(tile('تحويلات الحملات',cp.conversions,0,''))}
  f.append(sec(++n,'المؤشرات الرئيسية','مقارنةً بالشهر السابق',el('div',{class:'grid k'},kp)));
  const ins=insights(list,i,c);
  f.append(sec(++n,'قراءة الشهر','تُستخرج آلياً من الأرقام',ins.length?el('ul',{class:'rd'},ins.map(x=>el('li',{class:x[0]},el('b',{text:x[0]==='up'?'▲':x[0]==='down'?'▼':'●'}),el('span',{text:x[1]})))):el('p',{class:'empty',text:'لا توجد بيانات كافية لاستخراج قراءة.'})));
  /* التحليل المقارن */
  const SE=list.map(x=>x.seo||{}),CP=list.map(x=>camp(x)),MET=[['إجمالي المتابعين',k=>TS[k].f,0],['الظهور',k=>TS[k].imp,0],['الوصول',k=>TS[k].reach,0],['التفاعلات',k=>TS[k].inter,0],['نسبة التفاعل ٪',k=>TS[k].er,1],['عدد المنشورات',k=>TS[k].posts,0],['الظهور للمنشور',k=>div(TS[k].imp,TS[k].posts),0],['الاستفسارات',k=>TS[k].inq,0],['نقرات البحث',k=>SE[k].clicks??null,0],['ظهور البحث',k=>SE[k].impressions??null,0],['إنفاق الحملات',k=>CP[k]?CP[k].spend:null,0],['تحويلات الحملات',k=>CP[k]?CP[k].conversions:null,0]];
  const arows=MET.map(([lb,fn,d])=>{const all=list.map((_,k)=>fn(k)),cur=all[i];if(all.every(v=>v==null))return null;const pv=i>0?all[i-1]:null,a3=avg([1,2,3].map(k=>i-k>=0?all[i-k]:null)),g=pct(cur,pv);let bi=-1;all.forEach((v,k)=>{if(v!=null&&(bi<0||v>all[bi]))bi=k});
    return el('tr',null,el('td',{text:lb}),el('td',null,el('b',{text:fmt(cur,d)})),el('td',{text:fmt(pv,d)}),el('td',{text:g==null?(cur!=null&&pv!=null?sgn(cur-pv):'—'):sgp(g)}),el('td',{text:fmt(a3,d)}),el('td',{text:bi<0?'—':fmt(all[bi],d)+' ('+ms(list[bi].month)+')'}))}).filter(Boolean);
  const shares=ps.map((p,j)=>({p,v:T.st[j].imp||0,col:SER[j%3]})),sht=shares.reduce((a,s)=>a+s.v,0);
  f.append(sec(++n,'التحليل المقارن','الشهر مقابل السابق ومتوسط 3 أشهر وأعلى شهر',el('div',{class:'card'},tbl(['المؤشر',ms(m.month),'الشهر السابق','التغيّر','متوسط 3 أشهر','أعلى شهر'],arows)),
    sht>0&&ps.length>1?el('div',{class:'card',style:'margin-top:14px'},el('div',{class:'lb',text:'توزيع الظهور بين المنصات'}),el('div',{class:'sharebar'},shares.map(s=>el('i',{style:'width:'+(s.v/sht*100)+'%;background:'+s.col}))),el('div',{class:'lg'},shares.map(s=>el('span',null,el('span',{class:'dot',style:'background:'+s.col}),PLAT[s.p]+' '+fmt(s.v/sht*100,0)+'%')))):null));
  /* المنصات */
  f.append(sec(++n,'حسابات التواصل',list.length+' شهراً من البيانات',el('div',{class:'grid c3'},ps.map((p,j)=>{const s=T.st[j],col=SER[j%3],x=s.s,fv=list.map(y=>((y.social||{})[p]||{}).followers??null),iv=list.map(y=>((y.social||{})[p]||{}).impressions??null),g=((c.goals||{}).followers||{})[p],b0=(c.baseline||{})[p];
    return el('div',{class:'card'},el('div',{class:'ph'},el('span',{class:'dot',style:'background:'+col}),el('h3',{text:PLAT[p]||p})),
      el('div',{class:'row'},el('span',{text:'المتابعون'}),el('span',null,el('b',{text:fmt(s.f)}),' ',delta(s.d))),chart(fv,i,col,'line'),
      row('الظهور',fmt(s.imp)),chart(iv,i,col,'bar'),el('div',{class:'cap'},el('span',{text:ms(list[0].month)}),el('span',{text:ms(list[list.length-1].month)})),
      b0!=null&&s.f!=null&&b0>0?row('النمو منذ البداية',sgp(pct(s.f,b0))):null,
      s.reach!=null?row('الوصول',fmt(s.reach)):null,s.reach!=null&&s.f?row('الوصول ÷ المتابعين',fmt(s.reach/s.f*100,0)+'%'):null,
      el('div',{class:'row'},el('span',null,'نسبة التفاعل',s.man?el('span',{class:'tag',text:'يدوية'}):null),el('b',{text:s.er==null?'—':fmt(s.er)+'%'})),
      s.inter!=null?[row('الإعجابات',fmt(x.likes)),row('التعليقات',fmt(x.comments)),row('المشاركات',fmt(x.shares)),row('الحفظ',fmt(x.saves)),row('إجمالي التفاعلات',fmt(s.inter))]:null,
      row('المنشورات',fmt(s.posts)),x.reels!=null?row('الريلز / الفيديو',fmt(x.reels)):null,row('الستوري',fmt(s.stories)),
      s.imp!=null&&s.posts?row('الظهور للمنشور',fmt(s.imp/s.posts,0)):null,
      x.profileVisits!=null?row('زيارات الملف',fmt(x.profileVisits)):null,x.linkClicks!=null?row('نقرات الرابط',fmt(x.linkClicks)):null,s.inq!=null?row('الاستفسارات',fmt(s.inq)):null,
      g?el('div',null,el('div',{class:'row',style:'border:0;padding-bottom:0'},el('span',{text:'الهدف: '+fmt(g)+' متابع'}),el('b',{text:fmt(Math.min(100,(s.f||0)/g*100),0)+'%'})),el('div',{class:'bar'},el('s',{'data-w':Math.min(100,(s.f||0)/g*100)}))):null,
      el('details',{open:true},el('summary',{text:'سجل الأشهر'}),tbl(['الشهر','المتابعون','التغيّر','الظهور','الوصول','التفاعل','منشورات','ستوري'],list.map((y,k)=>{const r=pst(list,k,p,c);return el('tr',{class:k===i?'cur':''},el('td',{text:ms(y.month)}),el('td',{text:fmt(r.f)}),el('td',{text:sgn(r.d)}),el('td',{text:fmt(r.imp)}),el('td',{text:fmt(r.reach)}),el('td',{text:r.er==null?'—':fmt(r.er)+'%'}),el('td',{text:fmt(r.posts)}),el('td',{text:fmt(r.stories)}))}),480)))}))));
  /* المحتوى */
  const posts=(m.posts||[]).slice().sort((a,b)=>(b.impressions??-1)-(a.impressions??-1)),tp=typePerf(list,i);
  f.append(sec(++n,'أداء المحتوى',posts.length?fmt(posts.length)+' محتوى مسجّل':'',posts.length?el('div',{class:'card'},el('div',{class:'ph'},el('h3',{text:'أفضل محتوى الشهر'})),tbl(['#','المحتوى','المنصة','النوع','الوصول','الظهور','إعجاب','تعليق','مشاركة','حفظ','نسبة التفاعل'],posts.map((p,k)=>{const q=pcalc(p);return el('tr',null,el('td',{text:k+1}),el('td',{style:'white-space:normal;min-width:160px',text:p.title||'—'}),el('td',{text:PLAT[p.platform]||'—'}),el('td',{text:BT[p.type||'']}),el('td',{text:fmt(p.reach)}),el('td',{text:fmt(p.impressions)}),el('td',{text:fmt(p.likes)}),el('td',{text:fmt(p.comments)}),el('td',{text:fmt(p.shares)}),el('td',{text:fmt(p.saves)}),el('td',{text:q.er==null?'—':fmt(q.er)+'%'}))}),760)):el('p',{class:'empty',text:'لم يُسجَّل محتوى لهذا الشهر.'}),
    tp.length?el('div',{class:'card',style:'margin-top:14px'},el('div',{class:'ph'},el('h3',{text:'الأداء حسب نوع المحتوى'}),el('span',{class:'muted',text:'تراكمي حتى '+ms(m.month)})),(()=>{const mx=Math.max(...tp.map(t=>t.imp||0))||1;return tp.map(t=>el('div',{style:'margin-bottom:12px'},el('div',{class:'row',style:'border:0;padding-bottom:0'},el('span',null,BT[t.type]+' — عدد '+fmt(t.n),t.er!=null?el('span',{class:'tag num',text:'تفاعل '+fmt(t.er)+'%'}):null),el('b',{text:fmt(t.imp,0)})),el('div',{class:'bar'},el('s',{'data-w':(t.imp||0)/mx*100}))))})(),el('p',{class:'muted',text:'الرقم: متوسط الظهور للمحتوى الواحد من كل نوع.'})):null));
  /* البحث */
  const sl=list.map(x=>(x.seo||{}).clicks??null),hasSeo=se.clicks!=null||se.impressions!=null||se.position!=null;
  f.append(sec(++n,'محركات البحث','بيانات Google Search Console',hasSeo?el('div',{class:'grid c3'},
    el('div',{class:'card'},row('النقرات',fmt(se.clicks)),chart(sl,i,'var(--e)','bar'),row('الظهور في البحث',fmt(se.impressions)),row('نسبة النقر',se.clicks!=null&&se.impressions?fmt(se.clicks/se.impressions*100,2)+'%':'—'),row('متوسط الترتيب',fmt(se.position)),se.indexed!=null?row('الصفحات المفهرسة',fmt(se.indexed)):null),
    el('div',{class:'card'},el('div',{class:'ph'},el('h3',{text:'أبرز كلمات البحث'})),(se.queries||[]).length?tbl(['الكلمة','النقرات','الظهور','الترتيب'],se.queries.map(q=>el('tr',null,el('td',{text:q.q||'—'}),el('td',{text:fmt(q.clicks)}),el('td',{text:fmt(q.impressions)}),el('td',{text:fmt(q.position)}))),0):el('p',{class:'lb',text:'لم تُسجَّل كلمات لهذا الشهر.'})),
    (se.pages||[]).length?el('div',{class:'card'},el('div',{class:'ph'},el('h3',{text:'أبرز الصفحات'})),tbl(['الصفحة','النقرات','الظهور'],se.pages.map(q=>el('tr',null,el('td',{style:'direction:ltr;text-align:left',text:q.q||'—'}),el('td',{text:fmt(q.clicks)}),el('td',{text:fmt(q.impressions)}))),0)):null):el('p',{class:'empty',text:'لم تُدخل بيانات محركات البحث لهذا الشهر.'})));
  /* الحملات */
  const bysrc={};(m.campaigns||[]).forEach(k=>{(bysrc[k.source||'other']=bysrc[k.source||'other']||[]).push(k)});
  f.append(sec(++n,'الحملات الإعلانية',cp?fmt(cp.n)+' حملة':'',cp?[el('div',{class:'grid k'},[['الإنفاق (ريال)',fmt(cp.spend)],['الظهور',fmt(cp.impressions)],['النقرات',fmt(cp.clicks)],['نسبة النقر',cp.ctr==null?'—':fmt(cp.ctr,2)+'%'],['تكلفة النقرة',fmt(cp.cpc,2)],['تكلفة الألف ظهور',fmt(cp.cpm,2)],['التحويلات',fmt(cp.conversions)],['معدل التحويل',cp.cr==null?'—':fmt(cp.cr,2)+'%'],['تكلفة التحويل',fmt(cp.cpa,2)]].map(z=>el('div',{class:'card'},el('div',{class:'lb',text:z[0]}),el('div',{class:'big',style:'font-size:24px',text:z[1]})))),
    Object.keys(bysrc).map(sr=>el('div',{class:'card',style:'margin-top:14px'},el('div',{class:'ph'},el('h3',{text:SRC[sr]||sr})),tbl(['الحملة','النوع','الإنفاق','الظهور','النقرات','نسبة النقر','تكلفة النقرة','تكلفة الألف','التحويلات','معدل التحويل','تكلفة التحويل','حصة الإنفاق'],bysrc[sr].map(k=>{const x=cm(k);return el('tr',null,el('td',{style:'white-space:normal;min-width:150px',text:k.name||'—'}),el('td',{text:k.type||'—'}),el('td',{text:fmt(k.spend,2)}),el('td',{text:fmt(k.impressions)}),el('td',{text:fmt(k.clicks)}),el('td',{text:x.ctr==null?'—':fmt(x.ctr,2)+'%'}),el('td',{text:fmt(x.cpc,2)}),el('td',{text:fmt(x.cpm,2)}),el('td',{text:fmt(k.conversions)}),el('td',{text:x.cr==null?'—':fmt(x.cr,2)+'%'}),el('td',{text:fmt(x.cpa,2)}),el('td',{text:cp.spend?fmt((k.spend||0)/cp.spend*100,0)+'%':'—'}))}),860)))]:el('p',{class:'empty',text:'لا توجد حملات مسجّلة لهذا الشهر.'})));
  /* التوصيات */
  f.append(sec(++n,'التوصيات للشهر القادم','',m.recommendation?el('div',{class:'note',style:'margin-bottom:14px'},el('h3',{text:'توصيات الفريق'}),m.recommendation):null,rc.length?el('ol',{class:'rc'},rc.map(t=>el('li',null,el('span',{text:t})))):(!m.recommendation?el('p',{class:'empty',text:'لا توجد توصيات لهذا الشهر.'}):null)));
  const hs=m.hideSec||[];let q=0;Array.from(f.querySelectorAll('section.sec')).forEach((x,k)=>{if(hs.includes(SECS[k][0]))x.remove();else{q++;x.querySelector('.sh i').textContent=String(q).padStart(2,'0')}});
  f.append(el('p',{class:'foot',text:'نسبة التفاعل = (الإعجابات + التعليقات + المشاركات + الحفظ) ÷ الوصول × 100، وعند غياب الوصول تُحسب على الظهور. القيم الموسومة «يدوية» أُدخلت كنسبة جاهزة دون تفاصيلها. إعداد: مخرج نجد.'}));
  return f}

function flat(r){return Object.assign({month:r.month,visible:r.visible!==false},JSON.parse(JSON.stringify(r.data||{})))}
window.RP={MN,PLAT,SRC,SER,BT,el,rep,fmt,num,pct,sgn,ml,ms,hex,pst,tot,camp,cm,recosRaw,insightsRaw,execRaw,SECS,report,animate,flat};
})();
