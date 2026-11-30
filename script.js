var menu=document.querySelector('.menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){
var t=b.previousElementSibling.textContent;
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied!'},function(){b.textContent='Select and copy the text'});
setTimeout(function(){b.textContent='Copy prompt'},2000)})});
