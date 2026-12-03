/* CALCLIFE */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
function n(id){return parseFloat($(id).value)||0}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){
  document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
  document.querySelectorAll('.view').forEach(function(x){x.classList.remove('active')});
  t.classList.add('active');$('#v-'+t.getAttribute('data-c')).classList.add('active');
})});
function fmt(v){return '¥ '+v.toLocaleString('zh-CN',{maximumFractionDigits:2,minimumFractionDigits:2})}

function loan(){
  var p=n('#loanP')*10000,r=n('#loanR')/100/12,y=n('#loanY'),m=n('#loanM')||y*12;
  // 修正：读取下拉需要单独取
  m=parseInt($('#loanM').value)==='equal'?y*12:y*12;
  var months=y*12;
  if($('#loanM').value==='equal'){
    var pay=r===0?p/months:p*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);
    $('#loanMonth').textContent=fmt(pay);
    $('#loanInterest').textContent=fmt(pay*months-p);
  }else{
    var d=p/months,first=p/months+p*r,total=0;
    for(var i=0;i<months;i++)total+=d+(p-d*i)*r;
    $('#loanMonth').textContent=fmt(first)+' 起';
    $('#loanInterest').textContent=fmt(total);
  }
}
function tax(){
  var s=n('#taxS'),ins=n('#taxIns'),ded=n('#taxDed');
  var taxable=s-ins-ded-5000;
  var t=0;
  if(taxable>0){
    if(taxable<=3000)t=taxable*.03;
    else if(taxable<=12000)t=taxable*.1-210;
    else if(taxable<=25000)t=taxable*.2-1410;
    else if(taxable<=35000)t=taxable*.25-2660;
    else if(taxable<=55000)t=taxable*.3-4410;
    else if(taxable<=80000)t=taxable*.35-7160;
    else t=taxable*.45-15160;
  }
  $('#taxPay').textContent=fmt(Math.max(0,t));
  $('#taxNet').textContent=fmt(s-ins-Math.max(0,t));
}
function salary(){
  var m=n('#salM'),months=n('#salMonths'),fund=n('#salFund')/100;
  $('#salYear').textContent=fmt(m*months);
  $('#salGjj').textContent=fmt(m*fund*2);
}
function interest(){
  var p=n('#intP'),r=n('#intR')/100,y=n('#intY');
  var val=$('#intM').value==='compound'?(p*Math.pow(1+r,y)-p):(p*r*y);
  $('#intVal').textContent=fmt(val);
  $('#intTotal').textContent=fmt(p+val);
}
function all(){loan();tax();salary();interest()}
['#loanP','#loanR','#loanY','#loanM','#taxS','#taxIns','#taxDed','#salM','#salMonths','#salFund','#intP','#intR','#intY','#intM'].forEach(function(id){
  $(id).addEventListener('input',all);$(id).addEventListener('change',all);
});
all();
})();
