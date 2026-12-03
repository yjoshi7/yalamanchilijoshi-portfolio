document.getElementById('y').textContent=new Date().getFullYear();
var b=document.getElementById('mb'),n=document.getElementById('nv');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});