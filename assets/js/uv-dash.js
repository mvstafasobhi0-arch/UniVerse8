/* UniVerse student dashboard . Everything is stored in this browser (localStorage). No account, no server. */
(function(){
var EN=document.documentElement.lang==='en',K='uv_dash',D=window.UV_DATA;
var $=function(s){return document.querySelector(s)};
var ST=EN?['Application submitted','Documents reviewed','Placement test','Admission decision','Fees paid']:['تقديم الطلب','مراجعة المستندات','اختبار القبول','قرار القبول','سداد المصروفات'];
var DATES=[['2026-11-01',EN?'Applications open':'فتح باب التقديم'],['2026-12-15',EN?'Application deadline':'آخر موعد للتقديم'],['2026-12-20',EN?'Placement test':'اختبار القبول'],['2027-02-08',EN?'Classes start':'بدء الدراسة']];
var DAYS=EN?['Sun','Mon','Tue','Wed','Thu']:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
var SLOTS=[['09:00','10:30'],['10:45','12:15'],['12:30','14:00']];
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{name:'',prog:0,step:1,hours:15,paid:0};
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function fmt(n){return n.toLocaleString(EN?'en-US':'ar-EG-u-nu-latn')}
function nm(p){return EN?p[3]:p[2]}
function render(){
 var p=D.progs[S.prog],rate=D.fees.filter(function(x){return x[0]===2026})[0][1];
 var svc=3500,total=S.hours*rate+svc,paid=Math.min(S.paid,total);
 $('#dbHello').textContent=(S.name?S.name:(EN?'Student':'طالب'))+(EN?' · ':' · ')+nm(p);
 $('#dbSteps').innerHTML=ST.map(function(s,i){var c=i<S.step?'done':(i===S.step?'cur':'');return '<li class="'+c+'"><i>'+(i<S.step?'✓':(i+1))+'</i><span>'+s+'</span></li>'}).join('');
 var now=new Date(),nx=null;
 $('#dbDates').innerHTML=DATES.map(function(d){var dt=new Date(d[0]+'T00:00:00'),left=Math.ceil((dt-now)/864e5),past=left<0;if(!past&&!nx)nx=d;
  var tag=past?(EN?'passed':'انتهى'):(EN?(left===1?'1 day left':left+' days left'):(left===1?'باقي يوم واحد':left===2?'باقي يومان':((left>=3&&left<=10)?'باقي '+fmt(left)+' أيام':'باقي '+fmt(left)+' يومًا')));
  return '<li class="'+(past?'past':'')+'"><b class="latin">'+d[0]+'</b><span>'+d[1]+'</span><em>'+tag+'</em></li>'}).join('');
 $('#dbFee').innerHTML='<div class="db-fr"><span>'+(EN?'Credit hours':'الساعات المسجلة')+'</span><b>'+S.hours+'</b></div><div class="db-fr"><span>'+(EN?'Hour rate 2026':'سعر الساعة 2026')+'</span><b>'+fmt(rate)+(EN?' EGP':' ج.م')+'</b></div><div class="db-fr"><span>'+(EN?'Services':'الخدمات')+'</span><b>'+fmt(svc)+(EN?' EGP':' ج.م')+'</b></div><div class="db-fr tot"><span>'+(EN?'Estimated term total':'إجمالي الترم التقديري')+'</span><b>'+fmt(total)+(EN?' EGP':' ج.م')+'</b></div><div class="db-bar"><i style="width:'+Math.round(paid/total*100)+'%"></i></div><p class="db-s">'+(EN?'Paid ':'المسدد ')+fmt(paid)+(EN?' of ':' من ')+fmt(total)+(EN?' EGP (your entry)':' ج.م (إدخالك)')+'</p>';
 var seed=S.prog,rows=SLOTS.map(function(sl,i){return '<tr><th class="latin">'+sl[0]+' - '+sl[1]+'</th>'+DAYS.map(function(d,j){var v=(i*2+j+seed)%5;var C=window.UV_COURSES||[];return '<td data-l="'+d+'">'+(v<2?'<b class="latin">'+C[(i*5+j*3+seed)%C.length].c+'</b>':'')+'</td>'}).join('')+'</tr>'}).join('');
 $('#dbSched').innerHTML='<thead><tr><th></th>'+DAYS.map(function(d){return '<th>'+d+'</th>'}).join('')+'</tr></thead><tbody>'+rows+'</tbody>';
 $('#dbNext').textContent=nx?(EN?'Next date: ':'الموعد القادم: ')+nx[0]+' · '+nx[1]:(EN?'All listed dates have passed.':'مرت كل المواعيد المعروضة.');
}
function init(){
 if(!$('#dbHello'))return;
 $('#fName').value=S.name;$('#fHours').value=S.hours;$('#fPaid').value=S.paid;$('#fStep').value=S.step;
 var sel=$('#fProg');D.progs.forEach(function(p,i){var o=document.createElement('option');o.value=i;o.textContent=nm(p);sel.appendChild(o)});sel.value=S.prog;
 $('#dbForm').addEventListener('input',function(){S.name=$('#fName').value.slice(0,40);S.prog=+sel.value;S.hours=Math.max(1,Math.min(21,+$('#fHours').value||1));S.paid=Math.max(0,+$('#fPaid').value||0);S.step=+$('#fStep').value;save();render()});
 $('#dbReset').addEventListener('click',function(){localStorage.removeItem(K);location.reload()});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
