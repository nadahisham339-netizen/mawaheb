// بيانات الكورسات. عشان تضيف كورس: انسخ سطر وغيّر العنوان (t) والمجال (c) والساعات (h) والسعر (p)
var C=[
{t:"أساسيات البرمجة بلغة Python",c:"برمجة",h:24,p:900,i:"🐍",v:0},
{t:"تطوير مواقع HTML وCSS",c:"برمجة",h:30,p:1100,i:"🌐",v:2},
{t:"المحاسبة المالية من الصفر",c:"محاسبة",h:28,p:800,i:"📒",v:0},
{t:"Excel للمحاسبين",c:"محاسبة",h:16,p:600,i:"📊",v:1},
{t:"أساسيات التسويق الرقمي",c:"تسويق",h:20,p:750,i:"📣",v:1},
{t:"إعلانات فيسبوك وإنستجرام",c:"تسويق",h:14,p:650,i:"🎯",v:2},
{t:"تصميم جرافيك بـ Photoshop",c:"تصميم",h:26,p:850,i:"🎨",v:1},
{t:"تصميم واجهات UI/UX",c:"تصميم",h:22,p:950,i:"📱",v:0},
{t:"الإنجليزية للعمل والمقابلات",c:"لغات",h:18,p:500,i:"💬",v:2}
];
// بيانات فريق التدريس: الاسم والتخصص
var T=[["أحمد سمير","برمجة وتطوير الويب"],["منى عادل","محاسبة وتحليل مالي"],["كريم حسن","تسويق رقمي"],["سارة يوسف","تصميم UI/UX"]];
// اختصار: $("id") بدل document.getElementById("id")
var $=function(i){return document.getElementById(i)};
var cats=["الكل"].concat(C.map(function(x){return x.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
var cur="الكل",cour=null;
// بتبني كارت كورس واحد من بياناته، وبتربط زر سجّل بفتح النافذة
function card(x){var d=document.createElement("article");d.className="card";
 d.innerHTML='<div class="cover v'+x.v+'">'+x.i+'</div><div class="body"><h3></h3><div class="meta">'+x.c+' • '+x.h+' ساعة</div><div class="foot"><span class="price">'+x.p+' جنيه</span><button class="btn" type="button">سجّل</button></div></div>';
 d.querySelector("h3").textContent=x.t;d.querySelector("button").onclick=function(){cour=x;$("dn").textContent=x.t+" - "+x.p+" جنيه";$("rf").hidden=false;$("ok").hidden=true;$("rf").reset();$("dlg").showModal()};return d}
// بترسم الكروت في صفحة الكورسات حسب المجال المختار
function draw(){var g=$("grid");g.innerHTML="";C.filter(function(x){return cur==="الكل"||x.c===cur}).forEach(function(x){g.appendChild(card(x))})}
// بترسم أزرار الفلترة وبتعمل لها حدث الضغط
function chips(){var b=$("chips");b.innerHTML="";cats.forEach(function(c){var e=document.createElement("button");e.type="button";e.className="chip";e.textContent=c;e.setAttribute("aria-pressed",c===cur);e.onclick=function(){cur=c;chips();draw()};b.appendChild(e)})}
[0,2,4].forEach(function(i){$("featured").appendChild(card(C[i]))});
var cols=["var(--blue)","var(--rose)","var(--blue)","var(--rose)"];
T.forEach(function(m,i){var d=document.createElement("div");d.className="card";d.innerHTML='<div class="av" style="background:'+cols[i]+'">'+m[0].charAt(0)+'</div><h3></h3><div class="meta"></div>';d.querySelector("h3").textContent=m[0];d.querySelector(".meta").textContent=m[1];$("team").appendChild(d)});
chips();draw();
// التنقل بين الصفحات: بتقرأ الجزء بعد # في الرابط وتظهر القسم المطابق وتخفي الباقي
function route(){var h=(location.hash||"#home").slice(1);if(!$(h)||!$(h).classList.contains("page"))h="home";
 document.querySelectorAll(".page").forEach(function(p){p.classList.toggle("on",p.id===h)});
 document.querySelectorAll("#nav a").forEach(function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
// لما تبعت نموذج التسجيل: بنخفيه ونظهر رسالة تأكيد. (تجريبي، مفيش حفظ بيانات)
$("rf").onsubmit=function(e){e.preventDefault();$("rf").hidden=true;$("ok").hidden=false;$("ok").textContent="تم استلام طلبك يا "+$("nm").value+" للتسجيل في كورس "+cour.t+". سنتواصل معك على الواتساب قريباً. (نموذج تجريبي ولا يتم حفظ أي بيانات)"};
$("cl").onclick=function(){$("dlg").close()};
$("dlg").addEventListener("click",function(e){if(e.target===$("dlg"))$("dlg").close()});
// نفس الفكرة لنموذج تواصل معنا
$("cf").onsubmit=function(e){e.preventDefault();$("cf").hidden=true;$("cok").hidden=false;$("cok").textContent="شكراً "+$("cn").value+"، وصلتنا رسالتك وسنرد عليك خلال يوم عمل. (نموذج تجريبي ولا يتم حفظ أي بيانات)"};
