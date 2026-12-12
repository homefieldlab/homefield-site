/* Homefield site behavior: catalog rendering, filters, menu, and the email forms. */
(function(){
  // Only what's live. Planned tools live in the Content Map's Idea bank until they're built.
  var items=[
    {k:'Skill',t:'Roster social check',d:'Give it your roster. Get each athlete’s real accounts, the fakes flagged, and what changed since last time.',href:'/resources/keep-roster-accounts-straight',foot:'Get the free skill →'},
    {k:'Template',t:'The problem brief',d:'Six questions to answer before you buy or build anything.',href:'/resources/problem-brief',foot:'Get the template →'},
    {k:'Note',t:'Every feature request is a problem in disguise',d:'Teams asked us to tell them when athletes posted. The data showed athletes working around us.',href:'/writing/every-feature-request-is-a-problem-in-disguise',foot:'Read the field note →'},
    {k:'Note',t:'The hidden cost of sports SaaS',d:'SaaS is cheap to start and quietly expensive to live in. Why the build-versus-buy math flipped.',href:'/writing/hidden-cost-of-sports-saas',foot:'Read the article →'}
  ];
  var catalog=[
    {id:'building',name:'Building and buying',intro:'Decide what to buy, what to build, and what problem you’re really solving.',guides:[
      {t:'Write down the problem first',p:'The six questions I asked every time a customer brought me a feature request. Answer them before you look for a tool or build anything.',href:'/resources/problem-brief',pieces:[
        ['Template','The problem brief','Six questions on one page.']]}
    ]},
    {id:'athletes',name:'Athletes',intro:'Rosters, accounts, and the details that change mid-season.',guides:[
      {t:'Keep your roster’s accounts straight',p:'The right handle for every athlete, the fake accounts flagged, and a tagging list you can paste on game day.',href:'/resources/keep-roster-accounts-straight',pieces:[
        ['Skill','Roster social check','Matches your current roster to each athlete’s real accounts and tells you what changed since last time.']]}
    ]}
  ];
  function gcard(g){
    var st=g.href?'<span class="first">Free now</span>':(g.first?'<span class="first">First up</span>':'<span class="soon">Coming soon</span>');
    var li=g.pieces.map(function(x){return '<li><span class="pill '+x[0]+'">'+x[0]+'</span><div><b>'+x[1]+'</b><span class="w">'+x[2]+'</span></div></li>';}).join('');
    var foot=g.href?'<a class="foot" href="'+g.href+'">Get the free guide →</a>':'<a class="foot" href="#notify" data-notify>Get it when it launches →</a>';
    return '<div class="gcard"><div class="top"><span class="pill Guide">Guide</span>'+st+'</div><h3>'+g.t+'</h3><p>'+g.p+'</p><div class="cw">Comes with</div><ul>'+li+'</ul>'+foot+'</div>';
  }
  function card(i){
    var tag=i.href?'a':'div';
    return '<'+tag+' class="card"'+(i.href?' href="'+i.href+'"':'')+'>'+
      '<div class="top"><span class="pill '+i.k+'">'+(i.k==='Note'?'Article':i.k)+'</span>'+(i.soon?'<span class="soon">Coming soon</span>':'')+'</div>'+
      '<h3>'+i.t+'</h3><p>'+i.d+'</p><div class="foot">'+i.foot+'</div></'+tag+'>';
  }
  var homeList=document.querySelector('[data-list="home"]');
  if(homeList)homeList.innerHTML=[items[0],items[1],items[2]].map(card).join('');
  var moreList=document.querySelector('[data-list="more"]');
  if(moreList)moreList.innerHTML=items.slice(0,3).map(card).join('');
  var pbList=document.querySelector('[data-list="catalog"]');
  function renderPB(f){
    var html=catalog.filter(function(d){return f==='all'||d.id===f;}).map(function(d){
      return '<div class="dom"><div class="dh"><h2>'+d.name+'</h2><div class="di">'+d.intro+'</div></div><div class="gcards">'+d.guides.map(gcard).join('')+'</div></div>';
    }).join('');
    if(f==='all'||f==='articles'){
      html+='<div class="dom"><div class="dh"><h2>Articles</h2><div class="di">How we think about tools, data, and AI in sports.</div></div><div class="cards">'+items.filter(function(i){return i.k==='Note';}).map(card).join('')+'</div></div>';
    }
    pbList.innerHTML=html;
    document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.f===f));});
  }
  if(pbList){
    var areas=['building','athletes','articles'];
    var fromHash=function(){var h=location.hash.slice(1);return areas.indexOf(h)>-1?h:'all';};
    renderPB(fromHash());
    window.addEventListener('hashchange',function(){renderPB(fromHash());});
    document.querySelectorAll('.chip').forEach(function(c){
      c.addEventListener('click',function(){
        var f=c.dataset.f;renderPB(f);
        try{history.replaceState(null,'',f==='all'?location.pathname:'#'+f);}catch(e){}
      });
    });
  }
  // Email forms: add the address to the newsletter list in Loops.
  document.querySelectorAll('form.lead').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var inp=f.querySelector('input[type=email]'),em=inp?inp.value.trim():'';
      if(!em||em.indexOf('@')<1){if(inp){inp.focus();inp.setAttribute('aria-invalid','true');}return;}
      var src=f.closest('#notify')?'Free tools page':'Audit guide';
      var ok=f.querySelector('.ok');
      (window.hfSubscribe?window.hfSubscribe(em,src):Promise.resolve(false)).then(function(done){
        if(ok){ok.textContent=done?"Thanks. You're on the list.":'Something went wrong. Please try again, or email hello@homefieldlab.com.';ok.hidden=false;}
        if(done&&inp)inp.value='';
      });
    });
  });
  // Guide landing: sign-up dialog
  var dlg=document.getElementById('gate');
  if(dlg){
    document.querySelectorAll('[data-gate]').forEach(function(b){b.addEventListener('click',function(){
      if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');
      var i=dlg.querySelector('input');if(i)i.focus();});});
    dlg.querySelector('[data-close]').addEventListener('click',function(){dlg.close();});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    var gf=dlg.querySelector('form');
    gf.addEventListener('submit',function(e){
      e.preventDefault();
      var inp=gf.querySelector('input[type=email]'),em=inp.value.trim();
      if(!em||em.indexOf('@')<1){inp.focus();inp.setAttribute('aria-invalid','true');return;}
      // Add them to the list, then open the guide.
      var go=function(){location.href=gf.dataset.next;};
      if(window.hfSubscribe){window.hfSubscribe(em,'Roster accounts guide').then(go,go);}else{go();}
    });
  }
  // Guide page: copy buttons and table-of-contents highlight
  document.querySelectorAll('[data-copy-box]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.parentNode.querySelector('.txt').textContent;
      var done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy';},1600);};
      if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){});}
    });
  });
  var tocLinks=document.querySelectorAll('.toc a[href^="#"]');
  if(tocLinks.length&&'IntersectionObserver' in window){
    var byId={};tocLinks.forEach(function(a){byId[a.getAttribute('href').slice(1)]=a;});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&byId[en.target.id]){tocLinks.forEach(function(a){a.classList.remove('on');});byId[en.target.id].classList.add('on');}
    });},{rootMargin:'-20% 0px -70% 0px'});
    Object.keys(byId).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s);});
  }
  // Free tools menu
  var drop=document.querySelector('.hf-drop');
  if(drop){
    var dropBtn=drop.querySelector('button');
    var closeDrop=function(){drop.classList.remove('open');dropBtn.setAttribute('aria-expanded','false');};
    dropBtn.addEventListener('click',function(e){e.stopPropagation();var o=drop.classList.toggle('open');dropBtn.setAttribute('aria-expanded',String(o));});
    document.addEventListener('click',function(e){if(!drop.contains(e.target)||e.target.closest('.hf-menu a'))closeDrop();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDrop();});
  }
})();
