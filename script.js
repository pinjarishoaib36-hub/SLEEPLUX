(function(){
 var PHONE='917972717722';
 var BASE='https://api.whatsapp.com/send?phone='+PHONE;
 var $=function(id){return document.getElementById(id);};

 /* Menu */
 $('menuBtn').addEventListener('click',function(){$('navLinks').classList.toggle('show');});
 document.querySelectorAll('#navLinks a').forEach(function(a){a.addEventListener('click',function(){$('navLinks').classList.remove('show');});});

 function getStyle(){
  var s=document.querySelector('input[name="style"]:checked');
  return s?s.value:'';
 }
 function getFabrics(){
  var out=[];
  document.querySelectorAll('input[name="fabric"]:checked').forEach(function(c){out.push(c.value);});
  return out;
 }
 function getData(){
  return {
   style:getStyle(),
   fabrics:getFabrics(),
   weight:$('weight').value,
   size:$('size').value,
   cotton:$('cotton').value,
   thickness:$('thickness').value,
   date:$('deliveryDate').value
  };
 }
 function buildMessage(d){
  return 'Hello SLEEPLUX, I would like to enquire:\n\n'+
   'Mattress Style: '+d.style+'\n'+
   'Size: '+d.size+'\n'+
   'Weight: '+d.weight+'\n'+
   'Fabrics: '+d.fabrics.join(', ')+'\n'+
   'Cotton: '+d.cotton+'\n'+
   'Thickness: '+d.thickness+'\n'+
   'Preferred Delivery Date: '+d.date;
 }
 function missingList(d){
  var m=[];
  if(!d.style)m.push('Mattress Style (tap a mattress card above)');
  if(!d.size)m.push('Mattress Size');
  if(!d.weight)m.push('Mattress Weight');
  if(!d.fabrics.length)m.push('Fabric (tap a fabric photo above)');
  if(!d.cotton)m.push('Cotton Type');
  if(!d.thickness)m.push('Mattress Thickness');
  if(!d.date)m.push('Preferred Delivery Date');
  return m;
 }
 function buildUrl(d){
  return BASE+'&text='+encodeURIComponent(buildMessage(d));
 }

 /* Keep the summary box and the WhatsApp link up to date */
 function updateSummary(){
  var d=getData(),NS='Not selected';
  $('selectionSummary').textContent=
   'Mattress Style: '+(d.style||NS)+'\n'+
   'Size: '+(d.size||NS)+'\n'+
   'Weight: '+(d.weight||NS)+'\n'+
   'Fabrics: '+(d.fabrics.length?d.fabrics.join(', '):NS)+'\n'+
   'Cotton: '+(d.cotton||NS)+'\n'+
   'Thickness: '+(d.thickness||NS)+'\n'+
   'Delivery Date: '+(d.date||NS);
  $('selectedFabricDisplay').textContent=d.fabrics.length?d.fabrics.join(', '):'No fabrics selected yet. Choose one or more from the Fabric Collection above.';
  $('selectedStyleDisplay').textContent=d.style||'Choose one of the three mattress cards above.';
  $('sendBtn').href=missingList(d).length?BASE:buildUrl(d);
 }
 document.addEventListener('change',updateSummary);
 document.addEventListener('input',updateSummary);
 document.addEventListener('click',function(){setTimeout(updateSummary,0);});
 $('deliveryDate').min=new Date().toISOString().split('T')[0];

 /* Image zoom: tapping the photo zooms, tapping the rest of the card selects it */
 var modal=$('imageModal'),modalImg=$('modalImage');
 document.querySelectorAll('.zoomable').forEach(function(img){
  img.addEventListener('click',function(e){
   e.preventDefault();
   e.stopPropagation();
   modalImg.src=img.src;
   modal.classList.add('open');
  });
 });
 function closeModal(){modal.classList.remove('open');modalImg.removeAttribute('src');}
 $('modalClose').addEventListener('click',closeModal);
 modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});

 /* SEND: build the full message at the moment of the tap, then WhatsApp opens with it */
 $('sendBtn').addEventListener('click',function(e){
  var d=getData(),m=missingList(d),err=$('formError');
  if(m.length){
   e.preventDefault();
   err.textContent='Please select: '+m.join(', ')+'.';
   err.scrollIntoView({behavior:'smooth',block:'center'});
   return;
  }
  err.textContent='';
  this.href=buildUrl(d);
 });

 updateSummary();
})();
