
(function(){
  const works=[...document.querySelectorAll('.a-proj')];
  works.forEach((el,i)=>{
    const name=el.querySelector('h3').textContent;
    const button=document.createElement('button');
    button.className='study';button.type='button';
    button.setAttribute('aria-label','View '+name+' study');
    button.innerHTML='<svg viewBox="0 0 36 22" aria-hidden="true"><path d="M1 11Q18 -8 35 11Q18 30 1 11Z"/><circle cx="18" cy="11" r="5"/><circle cx="20" cy="9" r="1.2"/></svg><span>View study</span>';
    button.addEventListener('click',()=>openProject(i,button));
    el.querySelector('.a-info').append(button);
    const tick=document.querySelectorAll('.a-index span')[i];
    tick.tabIndex=0;tick.setAttribute('role','button');tick.setAttribute('aria-label','Go to '+name);
    tick.addEventListener('click',()=>{if(window.__atP)window.scrollTo(0,__atP(i+.47))});
    tick.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();tick.click()}});
  });
  const notes=[
    ['maison-verre','Glass you can weigh by eye.',
      'In the workshop, you can pick up a vase and feel its weight. On a phone, you have its shadow.',
      'I kept the light still and moved the vase. The thick foot cast a darker orange. A flash on the rim kept pulling my eye away from the price, so I softened it and let the vase settle sooner.'],
    ['fieldnotes','One sentence before the numbers.',
      'On the beach, I want to know what the water is doing before I read a table of measurements.',
      'I wrote two mornings for the same stretch of coast. Change the day and the sentence, the readings and the shape of the sea change together.'],
    ['halden','A bevel you can feel.',
      'A straight photograph showed every mark on the dial and hid the depth of the case.',
      'Turn the watch under the window. The narrow band of light tells you where the steel curves. The reference, size and price stay still while you look.'],
    ['stillness-atlas','What does a quiet place sound like?',
      'I wanted a map you could explore with your ears. I chose one hollow in the Scottish hills and drew the contours around the listening point.',
      'This sound sketch layers running water, wind and two bird calls. The ten seconds play once, leaving the silence at the end intact.'],
    ['mistral','A room that remembers a gust.',
      'I imagined stepping out of the mistral in Marseille and seeing the last gust follow me indoors.',
      'The wind carries light across three walls. The threads on the far wall respond a little later, like a curtain catching a draught. Move the wind and watch it pass the visitor.']
  ];
  const pane=document.createElement('dialog');
  pane.className='case-panel';
  pane.setAttribute('aria-labelledby','case-title');
  pane.innerHTML=`<div class="case-inner">
    <header class="case-header">
      <span class="mono case-kicker"></span>
      <button type="button" class="share-study">Copy link</button>
      <button type="button" class="dismiss">Close <span aria-hidden="true">×</span></button>
    </header>
    <h2 id="case-title"></h2>
    <div class="case-main">
      <figure><div class="demonstration"></div><figcaption></figcaption></figure>
      <section><h3></h3><p></p><p></p>
        <button type="button" class="next-case"></button>
      </section>
    </div>
  </div>`;
  document.body.append(pane);
  const get=s=>pane.querySelector(s), demo=get('.demonstration');
  const share=get('.share-study'), close=get('.dismiss'), marker='projectStudy';
  const hash=i=>'#study-'+notes[i][0], readHash=()=>notes.findIndex((n,i)=>hash(i)===location.hash);
  let index=-1, origin=null, dispose=null, copyTimer=0;
  function release(){
    clearTimeout(copyTimer);share.textContent='Copy link';
    if(dispose)dispose();
    dispose=null;
    demo.replaceChildren();
  }
  function show(i){
    release();
    index=i;
    const el=works[i];
    get('.case-kicker').textContent=el.dataset.pigment;
    pane.style.setProperty('--sw',el.style.getPropertyValue('--sw'));
    get('h2').textContent=el.querySelector('h3').textContent;
    get('h3').textContent=notes[i][1];
    pane.querySelectorAll('section p').forEach((p,k)=>p.textContent=notes[i][2+k]);
    get('figcaption').textContent='Concept study  ·  '+el.querySelector('.ptype').textContent;
    get('.next-case').textContent='Next study  ·  '+works[(i+1)%works.length].querySelector('h3').textContent+'  →';
    if(!pane.open){
      document.documentElement.classList.add('reading-case');
      pane.showModal();
    }
    pane.scrollTop=0;
    close.focus({preventScroll:true});
    dispose=ProjectStudies.mount(i,demo);
  }
  let returnY=null;
  function openProject(i,button){
    // Preserve the actual reading position on the static page too. A
    // previous URL fragment can otherwise pull focus back to that anchor.
    returnY=document.documentElement.classList.contains('has-gl')?null:window.scrollY;
    origin=button;
    history.pushState({...history.state,[marker]:true},'',hash(i));
    show(i);
  }
  function leave(){
    release();index=-1;
    document.documentElement.classList.remove('reading-case');
    if(pane.open)pane.close();
    // Wait for the first gallery frame to restore the active article after
    // hash navigation. The dialog suspends that frame while it is open.
    const returnTo=origin, y=returnY;
    returnY=null;
    if(returnTo?.isConnected)requestAnimationFrame(()=>{
      if(pane.open)return;
      if(y!==null)window.scrollTo({top:y,behavior:'instant'});
      returnTo.focus({preventScroll:true});
    });
    origin=null;
  }
  function dismiss(){
    if(history.state?.[marker])history.back();
    else{
      history.replaceState(history.state,'',location.href.split('#')[0]);
      leave();
    }
  }
  function route(){
    const i=readHash();
    if(i===index)return;
    if(i<0){leave();return;}
    if(!pane.open){
      origin=document.activeElement;
      if(!origin||origin===document.body){
        if(window.__atP&&window.__probe){
          window.__probe(__atP(i+.47));
        }else works[i].scrollIntoView({block:'center'});
        origin=works[i].querySelector('.study');
      }
    }
    show(i);
  }
  document.querySelectorAll('[data-study]').forEach(b=>{
    b.addEventListener('click',()=>openProject(Number(b.dataset.study),b));
  });
  get('.next-case').onclick=()=>{
    const i=(index+1)%works.length;
    history.replaceState(history.state,'',hash(i));show(i);
  };
  share.addEventListener('click',async()=>{
    const url=new URL(location.href);
    let copied=false;
    try{await navigator.clipboard.writeText(url.href);copied=true}catch{}
    if(!pane.open||url.hash!==location.hash)return;
    share.textContent=copied?'Link copied':'Select link';
    if(!copied){
      const input=document.createElement('input');
      input.className='manual-link';input.readOnly=true;input.value=url.href;
      input.setAttribute('aria-label','Project link');
      share.after(input);input.focus();input.select();
      input.onblur=()=>input.remove();
    }
    clearTimeout(copyTimer);
    copyTimer=setTimeout(()=>share.textContent='Copy link',2100);
  });
  share.setAttribute('aria-live','polite');
  close.onclick=dismiss;
  pane.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  window.addEventListener('popstate',route);
  window.addEventListener('hashchange',route);
  window.addEventListener('studio-ready',route,{once:true});
  if(document.documentElement.classList.contains('ready'))route();
  const copy=document.getElementById('copy-email');
  copy.setAttribute('aria-live','polite');
  copy.onclick=async()=>{
    const link=document.querySelector('.mail');
    try {await navigator.clipboard.writeText(link.textContent);copy.textContent='Email copied';}
    catch {const sel=getSelection(),r=document.createRange();r.selectNodeContents(link);sel.removeAllRanges();sel.addRange(r);copy.textContent='Email selected';}
    setTimeout(()=>copy.textContent='Copy email',2300);
  };
})();

