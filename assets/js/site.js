// Mobile menu
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  // Enquiry form -> WhatsApp (no server needed)
  var f=document.getElementById('enquiry');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f),t='Enquiry from website%0A';
    ['name','company','phone','product','qty','message'].forEach(function(k){var v=d.get(k);if(v){t+=k.charAt(0).toUpperCase()+k.slice(1)+': '+encodeURIComponent(v)+'%0A'}});
    if(window.gtag){gtag('event','generate_lead',{method:'whatsapp_form'})}
    window.open('https://wa.me/918158966014?text='+t,'_blank','noopener');
  })}
  // Track key clicks in GA4 (only works once GA4 is added)
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a||!window.gtag)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me')>-1)gtag('event','whatsapp_click');
    else if(h.indexOf('tel:')===0)gtag('event','phone_click');
    else if(h.indexOf('mailto:')===0)gtag('event','email_click');
    else if(h.indexOf('.pdf')>-1)gtag('event','file_download',{file_name:h.split('/').pop()});
  });
})();
