(()=>{
 const scope=document.getElementById('blick'), steps=[...scope.querySelectorAll('button')],label=scope.querySelector('.idea');
 const questions=['Wie weit können wir mit dem Preis runtergehen?','Welche Leistung braucht der Kunde für sein Budget?','Was wäre dem Kunden so wertvoll, dass er dafür sogar mehr bezahlen würde?'];
 steps.forEach((button,i)=>button.onclick=()=>{
  steps.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
  scope.dataset.step=i;
  scope.querySelector('.subject text').textContent=['Preis','Leistung','Nutzen'][i];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   label.animate([{opacity:.1,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:420});
  }
  label.textContent=questions[i];
 });
})();
(()=>{
 const reveal=()=>{
   const area=document.getElementById(location.hash.slice(1));
   if(area?.matches('details.impuls')){
     area.open=true;
     area.scrollIntoView({block:'start'});
   }
 };
 window.addEventListener('hashchange',reveal);
 reveal();
})();
(()=>{
 const button=document.querySelector('#chatstart'), chat=document.querySelector('#assistent');
 const answer=chat.querySelector('.antwort'), options=chat.querySelectorAll('button');
 const topics={
  beteiligungen:['Für wen löst Ihre Idee welches Problem? Im Gründungsworkshop entwickeln Sie daraus Ihr erstes Angebot. Sie können uns auch Ihre Idee für eine Beteiligung vorstellen.', 'Zur Gründungsberatung', 'Meine Geschäftsidee ist'],
  fuehrung:['Welcher Satz eines Mitarbeiters beschäftigt Sie gerade? An einem Gespräch aus Ihrem Alltag lässt sich zeigen, was Ihre nächste Frage bewirken kann.', 'Zum Führungsbeispiel','Im nächsten Mitarbeitergespräch möchte ich'],
  beratung:['Welche Verhandlung steht an? Probieren Sie aus, was sich verändert, wenn Sie den Blick vom Preis auf den Nutzen für Ihren Kunden richten.', 'Zum Preisbeispiel','Ich möchte eine Verhandlung vorbereiten. Dabei geht es um'],
  peak:['Sie können ein Training für sich oder Ihr Team zusammenstellen. Wählen Sie aus, was Sie im nächsten Gespräch anders machen möchten.', 'Zum PEAK®-Programm','Für mein Training interessiert mich'],
  software:['Welcher Arbeitsschritt kostet Sie immer wieder Zeit? Beschreiben Sie uns den Ablauf. So können wir gemeinsam prüfen, wo Software oder KI helfen kann.', 'Zu Software und KI','Diesen Ablauf möchte ich vereinfachen'],
  zeithaus:['Haben Sie ein bestimmtes Werk im Blick oder möchten Sie die Galerie besuchen? Schreiben Sie uns gern Ihren Wunschtermin und die Zahl der Gäste.', 'Zur Galerie','Wir möchten die Galerie besuchen. Unser Wunschtermin ist']
 };
 button.addEventListener('click',()=>{
   chat.hidden=!chat.hidden;
   button.setAttribute('aria-expanded',String(!chat.hidden));
   button.textContent=chat.hidden?'Wegweiser öffnen':'Wegweiser schließen';
   if(!chat.hidden) chat.scrollIntoView({block:'nearest'});
 });
 options.forEach(item=>item.addEventListener('click',()=>{
   const key=item.dataset.ziel, [tip,title,start]=topics[key];
   options.forEach(opt=>opt.setAttribute('aria-pressed',String(item===opt)));
   answer.querySelector('p').textContent=tip;
   const link=answer.querySelector('.zumThema');
   link.href='#'+(key==='beratung'?'blick':key);
   link.textContent=title;
   answer.querySelector('.zumBrief').href='mailto:info@wertschafter.de?subject='+encodeURIComponent(item.textContent)+'&body='+encodeURIComponent('Guten Tag Frau Roth,\n\n'+start+' …\n');
   answer.hidden=false;
   answer.scrollIntoView({block:'nearest'});
 }));
})();
;(()=>{
 if(!('IntersectionObserver' in window))return;
 const photo=document.querySelector('#fuehrung .tiePhoto'), img=photo.querySelector('img');
 const replay=photo.querySelector('.replayTie'), map=photo.querySelector('feDisplacementMap');
 const writer=document.querySelector('.typewriter'), line=writer.querySelector('span');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let frame,typing;
 function tighten(){
   if(motion.matches || !map || !img.naturalWidth)return;
   cancelAnimationFrame(frame);
   const started=performance.now(), size=img.clientWidth;
   img.style.filter='url(#tighten)';
   const draw=now=>{
     const t=Math.max(0,Math.min(1,(now-started)/2050));
     const wave=t<.36 ? t/.36 : (1-t)/.64;
     map.setAttribute('scale',size*.104*(1-Math.cos(Math.PI*wave))/2);
     if(t<1 && !motion.matches) frame=requestAnimationFrame(draw);
     else{img.style.removeProperty('filter');replay.hidden=false}
   };
   draw(started);
 }
 function typeAmount(){
   clearTimeout(typing);
   const phrase='3 % kosten '+document.getElementById('rabatt').value+'.';
   writer.classList.add('writing');
   let i=0;
   function step(){
     if(motion.matches)i=phrase.length;
     line.textContent=phrase.slice(0,++i);
     if(i<phrase.length)typing=setTimeout(step,phrase[i-1]===' '?117:73);
     else writer.classList.remove('writing');
   }
   step();
 }
 writer.addEventListener('click',typeAmount);
 document.getElementById('auftrag').addEventListener('input',()=>{
   clearTimeout(typing);
   typing=setTimeout(typeAmount,240);
 });
 replay.addEventListener('click',tighten);
 const watcher=new window.IntersectionObserver(entries=>{
   for(const entry of entries){
     if(!entry.isIntersecting || entry.intersectionRatio<.3) continue;
     const el=entry.target;
     watcher.unobserve(el);
     if(el===writer)typeAmount();
     else if(el===photo)tighten();
     else el.classList.add('inView');
   }
 },{threshold:.3});
 if(img.complete)watcher.observe(photo);
 else img.addEventListener('load',()=>watcher.observe(photo),{once:true});
 watcher.observe(writer);
 watcher.observe(document.querySelector('#blick .viewfield'));
})();
;(()=>{
 const slider=document.getElementById('auftrag');
 if(!slider)return;
 const euro=new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0});
 const update=()=>{
   const price=Number(slider.value),amount=euro.format(price);
   document.getElementById('wert').textContent=amount;
   slider.setAttribute('aria-valuetext',amount);
   document.getElementById('rabatt').value=euro.format(price*3/100);
 };
 slider.addEventListener('input',update);
 window.addEventListener('pageshow',update);
 update();
 document.getElementById('nachlass').hidden=false;
})();
;(()=>{
 // The entire illustration is the target. Keep its hit area fixed while the artwork moves.
 function illustration(control,render){
   let hovered=false;
   const show=active=>{
     control.setAttribute('aria-pressed',String(active));
     render(active);
   };
   const toggle=()=>show(control.getAttribute('aria-pressed')!=='true');
   control.addEventListener('pointerenter',event=>{
     if(event.pointerType!=='mouse')return;
     hovered=true;
     show(true);
   });
   control.addEventListener('pointerleave',event=>{
     if(event.pointerType!=='mouse')return;
     hovered=false;
     show(false);
   });
   control.addEventListener('click',event=>{
     if(!hovered || event.detail===0)toggle();
   });
   control.addEventListener('keydown',event=>{
     if(event.key==='Escape')show(false);
   });
   control.addEventListener('blur',()=>{if(!hovered)show(false)});
   return show;
 }
 const cup=document.querySelector('#kaffee .pour');
 const result=document.getElementById('coffeeResult');
 if(cup && result)illustration(cup,active=>{
   result.textContent=active?'Billige Kalendersprüche.':'Schwarz, weiß, wert.';
 });
 const exercise=document.getElementById('winwin');
 if(!exercise)return;
 const demo=exercise.querySelector('.goalDemo'), panels=[...demo.querySelectorAll('[data-panel]')];
 const description=demo.querySelector('#goaldesc'), initial=description.textContent;
 const conclusion=exercise.querySelector('.goalConclusion');
 const explore=demo.querySelector('.goalExplore');
 const showMap=illustration(explore,expanded=>{
   description.textContent=expanded
     ? 'Das neue Feld reicht über Win-win hinaus. Die Gäste starten ausgeruht und das Hotel belegt zwölf freie Zimmer.'
     : demo.dataset.scene==='signed' ? 'Der Tagungsraum ist für 600 Euro gebucht. Beide Seiten erreichen ihr ursprüngliches Ziel.' : initial;
 });
 demo.querySelectorAll('[data-next]').forEach(button=>{
   button.addEventListener('click',()=>{
     const scene=button.dataset.next;
     const active=panels.find(panel=>panel.dataset.panel===scene);
     if(!active)return;
     demo.dataset.scene=scene;
     panels.forEach(panel=>panel.hidden=panel!==active);
     conclusion.hidden=scene!=='start';
     showMap(scene==='start');
     active.tabIndex=-1;
     active.focus({preventScroll:true});
     const box=demo.getBoundingClientRect();
     const destination=box.height<=window.innerHeight-110 ? demo : active;
     destination.scrollIntoView({block:'nearest'});
   });
 });
})();
