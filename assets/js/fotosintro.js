(function(){
  var intro=document.getElementById('h3i-intro');
  if(!intro) return;
  try{
    if(document.referrer && new URL(document.referrer).origin===location.origin){ intro.remove(); return; }
  }catch(e){}
  document.body.classList.add('fotos-direct');
  intro.style.display='flex';
  var $=function(id){return intro.querySelector('#'+id)};
  var t=[];
  function p(x,y){ $('car').style.transform='translateX('+x+'px)'; $('carga').style.transform='translateY('+y+'px)'; $('cabo').style.transform='scaleY('+y+')'; }
  function fechar(){
    if(!intro||intro.__closing) return; intro.__closing=true;
    t.forEach(clearTimeout);
    intro.style.opacity='0';
    setTimeout(function(){ if(intro && intro.parentNode) intro.remove(); }, 550);
  }
  function tocar(){
    t.forEach(clearTimeout);
    intro.classList.remove('go','fim');
    p(330,150);
    t=[setTimeout(function(){intro.classList.add('go');p(232,40)},100),
       setTimeout(function(){p(232,97)},1500),
       setTimeout(function(){intro.classList.add('fim')},2700),
       setTimeout(fechar,4000)];
  }
  intro.addEventListener('click', fechar);
  intro.addEventListener('touchstart', fechar, {passive:true});
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tocar);
  else tocar();
})();