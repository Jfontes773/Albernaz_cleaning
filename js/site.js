(function(){
  var KEY='lang', lang='nl';
  try{var q=new URLSearchParams(location.search).get('lang');lang=(q==='en'||q==='nl')?q:(localStorage.getItem(KEY)||'nl');}catch(e){}
  function swap(el,attr,en){
    if(!el.hasAttribute('data-nl-'+attr)) el.setAttribute('data-nl-'+attr, attr==='text'?el.textContent:el.getAttribute(attr));
    var v=lang==='en'?en:el.getAttribute('data-nl-'+attr);
    if(attr==='text') el.textContent=v; else el.setAttribute(attr,v);
  }
  function apply(){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-en]').forEach(function(e){swap(e,'text',e.getAttribute('data-en'))});
    document.querySelectorAll('[data-en-alt]').forEach(function(e){swap(e,'alt',e.getAttribute('data-en-alt'))});
    document.querySelectorAll('[data-en-content]').forEach(function(e){swap(e,'content',e.getAttribute('data-en-content'))});
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===lang)});
    try{localStorage.setItem(KEY,lang)}catch(e){}
  }
  document.addEventListener('DOMContentLoaded',function(){
    apply();
    document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){lang=b.dataset.lang;apply()}});
    var n=document.querySelector('nav.main'),bg=document.querySelector('.burger');
    if(bg)bg.onclick=function(){var o=n.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
    document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
    var f=document.getElementById('cf');
    if(f)f.addEventListener('submit',function(ev){
      ev.preventDefault(); var d=new FormData(f);
      if(d.get('_honey'))return;
      var btn=f.querySelector('button[type=submit]');btn.disabled=true;
      fetch('https://formsubmit.co/ajax/cleaningalbernaz@gmail.com',{method:'POST',headers:{'Accept':'application/json'},body:d})
        .then(function(r){return r.json().then(function(j){if(!r.ok||!(j&&(j.success===true||j.success==='true')))throw 0;return j})}).then(function(){f.style.display='none';document.getElementById('ok').style.display='block';window.scrollTo({top:f.parentNode.offsetTop-100,behavior:'smooth'})})
        .catch(function(){btn.disabled=false;alert(lang==='en'?'Sending failed. Please email or WhatsApp us.':'Verzenden mislukt. Stuur ons een e-mail of WhatsApp-bericht.')});
    });
  });
})();
