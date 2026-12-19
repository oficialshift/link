(function(){
  var t=document.getElementById('toast'),h;
  function aviso(m){t.textContent=m;t.classList.add('on');clearTimeout(h);h=setTimeout(function(){t.classList.remove('on')},1800)}
  document.querySelectorAll('[data-copiar]').forEach(function(b){
    b.addEventListener('click',function(){
      var c=b.getAttribute('data-copiar');
      var ok=function(){aviso('Copiado: '+c)};
      if(navigator.clipboard){navigator.clipboard.writeText(c).then(ok,function(){prompt('Copie:',c)})}else{prompt('Copie:',c)}
      if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:'viagens-copiar-'+c.toLowerCase(),title:'Copiar '+c,event:true})}
    });
  });
})();

(function(){
  function gc(p){if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:p,event:true})}}
  var tg=document.getElementById('cot-toggle'),w=document.getElementById('cot-wrap'),f=document.getElementById('cot-form'),b=document.getElementById('cot-enviar'),m=document.getElementById('cot-msg');
  if(!tg)return;
  tg.addEventListener('click',function(){
    var ab=!w.classList.contains('aberto');
    w.classList.toggle('aberto',ab);tg.setAttribute('aria-expanded',ab);
    tg.textContent=ab?'FECHAR FORMULÁRIO':'FAZER COTAÇÃO';
    if(ab){gc('viagens-cotacao-abre');setTimeout(function(){f.querySelector('input[name=nome]').focus({preventScroll:true})},350)}
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();m.className='cot-msg';m.textContent='';
    if(!f.checkValidity()){m.className='cot-msg erro';m.textContent='Preencha todos os campos, por favor.';f.reportValidity();return}
    var d={};new FormData(f).forEach(function(v,k){d[k]=v});
    b.disabled=true;b.textContent='Enviando...';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)})
    .then(function(r){return r.json()}).then(function(j){
      if(!j||!j.success)throw 0;
      m.className='cot-msg ok';m.textContent='Pedido enviado! Vou analisar sua rota e te chamar no WhatsApp.';f.reset();gc('viagens-cotacao-envia');
      b.textContent='ENVIAR PEDIDO DE COTAÇÃO';b.disabled=false;
    }).catch(function(){
      m.className='cot-msg erro';m.textContent='Não consegui enviar agora. Tente de novo em instantes ou me chame no Instagram @eufelipe.de.';
      b.disabled=false;b.textContent='ENVIAR PEDIDO DE COTAÇÃO';
    });
  });
})();
