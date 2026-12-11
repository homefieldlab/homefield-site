/* Homefield site behavior: catalog rendering, filters, menu, and the email forms. */
(function(){
  var items=[
    {k:'Guide',t:'How to audit your social tech stack and find what to cut',d:'Find what your stack really costs, run the landlord test, and pick the first thing worth building.',href:'/resources/audit-your-social-tech-stack',foot:'Get the guide →'},
    {k:'Skill',t:'Roster social check',d:'Give it your roster. Get each athlete’s real accounts, the fakes flagged, and what changed since last time.',href:'/resources/keep-roster-accounts-straight',foot:'Get the free skill →'},
    {k:'Note',t:'The hidden cost of sports SaaS',d:'SaaS is cheap to start and quietly expensive to live in. Why the build-versus-buy math flipped.',href:'/writing/hidden-cost-of-sports-saas',foot:'Read the article →'},
    {k:'Guide',t:'Plan your season',d:'Every date that matters this season in one place, with a calendar builder and seasonal kits.',soon:true,foot:'Free guide'},
    {k:'Guide',t:'Run sponsor recaps that hold up',d:'Know what you owe each partner, and show what you delivered.',soon:true,foot:'Free guide'}
  ];
  var catalog=[
    {id:'social',name:'Social and content',intro:'The calendar, game day, and everything around it.',guides:[
      {t:'Plan your season',p:'Every date that matters this season in one place: the schedule, league dates, birthdays, milestones, and the moments worth posting about.',first:true,pieces:[
        ['Tool','Season calendar builder','Any team, any sport. Exports to your calendar or a spreadsheet.'],
        ['Skill','Milestone watch','Know who is close to a record before the game, not after.'],
        ['Prompts','Seasonal kits','Ready for draft day, signing day, the trade deadline, playoffs, and kickoff.']]},
      {t:'Run game day content',p:'A plan for before, during, and after the game, with sponsor moments built in and the rights questions answered before you hit post.',pieces:[
        ['Skill','Game day run of show','Your schedule, roster, and sponsor commitments, turned into a full game day plan.'],
        ['Skill','Postgame pack','Notes, milestone flags, and graphic copy from the box score.'],
        ['Skill','Can we post this?','A rights checklist for photos, clips, and drafts.'],
        ['Prompts','Caption and tag fixer','Fill in missing names, numbers, and game details in your photo library.']]}
    ]},
    {id:'athletes',name:'Athletes',intro:'Rosters, accounts, and the details that change mid-season.',guides:[
      {t:'Keep your roster’s accounts straight',p:'The right handle for every athlete, the fake accounts flagged, and a tagging list you can paste on game day.',href:'/resources/keep-roster-accounts-straight',pieces:[
        ['Skill','Roster social check','Matches your current roster to each athlete’s real accounts and tells you what changed since last time.']]}
    ]},
    {id:'partnerships',name:'Partnerships',intro:'What you owe sponsors, and proof you delivered it.',guides:[
      {t:'Run sponsor recaps that hold up',p:'Know everything you owe each partner, show what you delivered, and catch make-goods before your partner does.',pieces:[
        ['Skill','Sponsor deliverables tracker','Every deliverable, deadline, approval, and exclusivity pulled from the agreement.'],
        ['Skill','Partner recap writer','A recap that checks what was sold against what was delivered.'],
        ['Tool','Make-good calculator','Sold versus delivered, and what is owed.'],
        ['Prompts','Sponsor slot check','Make sure your content calendar covers what you promised.'],
        ['Template','Deliverables calendar','Dates, owners, and approval steps for every partner.']]}
    ]},
    {id:'fans',name:'Fans',intro:'Get more from the fan data already in your systems.',guides:[
      {t:'Use the fan data you already have',p:'Answer fan questions faster, know which renewal calls to make first, and find the segments hiding in the lists you already collect.',pieces:[
        ['Skill','Fan answer kit','Your ticketing FAQ and venue policies, turned into answers your team can trust.'],
        ['Skill','Renewal call sheet','A prioritized call list with the context for each account.'],
        ['Prompts','Segment starter','Segments to try, from the data you already have.']]}
    ]},
    {id:'operations',name:'Operations',intro:'The tools, rules, and people behind the work.',guides:[
      {t:'Audit your tool stack: rent or own',p:'Find out what your tools really cost, how much of them you use, and which ones are worth owning instead of renting.',href:'/resources/audit-your-social-tech-stack',pieces:[
        ['Tool','Spend calculator','What you pay for each tool, each month and each year.'],
        ['Tool','Renewal tracker','Every renewal date and notice window, with reminders before you’re locked in again.'],
        ['Template','Vendor renewal questions','Who owns your data, and what you get back when you leave.']]},
      {t:'Show leadership what’s working',p:'Turn the exports your platforms already give you into the one page leadership actually reads.',pieces:[
        ['Skill','Leadership one-pager','Your platform exports in, a clear summary out.']]},
      {t:'Set AI rules for your team',p:'A plain, practical AI policy sized to your team, that protects your brand voice and the rights to your content.',pieces:[
        ['Template','AI policy','On-brand and rights-aware, ready to adapt.'],
        ['Prompts','Policy builder','Fills in the template for your team size and what you publish.']]},
      {t:'Hire your interns',p:'Write an honest posting, sort a flood of applicants fairly, and reply to every candidate, without a recruiting department.',pieces:[
        ['Prompts','Posting writer','Honest about game day nights and weekends.'],
        ['Skill','Screening rubric','Summarizes each applicant against your criteria. You make every call.'],
        ['Template','Interview kit','Questions and a scorecard.'],
        ['Template','Candidate replies','Acknowledgments, next steps, and kind declines.']]}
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
  if(moreList)moreList.innerHTML=items.slice(1,4).map(card).join('');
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
    var areas=['social','athletes','partnerships','fans','operations','articles'];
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
