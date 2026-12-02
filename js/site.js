(function(){
var h=document.querySelector('header.site'),b=document.querySelector('.burger');
if(b&&h){b.addEventListener('click',function(){var o=h.classList.toggle('menu-open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'✕':'☰';});}
document.querySelectorAll('.dd-btn').forEach(function(x){x.addEventListener('click',function(){var li=x.parentNode,o=li.classList.toggle('open');x.setAttribute('aria-expanded',o?'true':'false');});});
var f=document.querySelector('.floatcall'),ft=document.querySelector('footer.site');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){f.classList.toggle('hide',e[0].isIntersecting);}).observe(ft);}
})();
