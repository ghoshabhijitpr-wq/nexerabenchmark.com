/* Nexera Benchmark. No animation library: the motion is CSS (css/style.css). */
(function(){
  'use strict';
  /* ===== Enquiries go to this address ===== */
  var CONFIG={email:'nexerabenchmark.office@gmail.com'};
  var d=document,root=d.documentElement,$=function(s){return d.querySelector(s);},$$=function(s){return [].slice.call(d.querySelectorAll(s));};
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Browsers without scroll-driven CSS (older iPhones, Firefox) get the same hero from this one line of progress */
  if(!still&&!(window.CSS&&CSS.supports('animation-timeline:view()'))){
    var hero=$('#home'),stage=$('#stage'),busy=false;
    var tick=function(){busy=false;var r=hero.getBoundingClientRect(),n=hero.offsetHeight-stage.offsetHeight,p=Math.min(1,Math.max(0,(72-r.top)/n));if(r.bottom>-200)stage.style.setProperty('--p',p.toFixed(4));};
    addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(tick);}},{passive:true});tick();
  }

  /* ---------- Practices: one photo shows at a time ---------- */
  var panels=$$('.panel'),wide=matchMedia('(min-width:981px)');
  function openPanel(i){panels.forEach(function(p,j){p.classList.toggle('on',i===j);p.querySelector('.tab').setAttribute('aria-expanded',i===j);});}
  panels.forEach(function(p,i){
    var t=p.querySelector('.tab');
    t.addEventListener('click',function(){
      var y=t.getBoundingClientRect().top;openPanel(i);
      if(!wide.matches)scrollBy({top:t.getBoundingClientRect().top-y,behavior:'instant'});  /* keep the tapped name under the finger */
    });
    t.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){var m=p.querySelector('img');m.loading='eager';}});
  });

  /* ---------- Quiet download: once the first screen is ready, fetch the other photos two at a time, so none is empty when you reach it ---------- */
  function rest(){
    if(navigator.connection&&navigator.connection.saveData)return;
    var q=$$('img[loading=lazy]');
    function run(){
      var m=q.shift();if(!m)return;
      if(m.complete&&m.naturalWidth){run();return;}
      m.addEventListener('load',run,{once:true});m.addEventListener('error',run,{once:true});m.loading='eager';
    }
    run();run();
  }
  if(d.readyState==='complete')rest();else addEventListener('load',rest);

  /* ---------- 360 ---------- */
  var segs=$$('.seg'),caps=$$('#caps li'),arc=$('.arc'),act=0,turn=0;
  function pick(i){turn+=(((i-act)%8+12)%8-4)*45;act=i;arc.style.transform='rotate('+turn+'deg)';
    segs.forEach(function(s,j){s.classList.toggle('on',j===i);});caps.forEach(function(s,j){s.classList.toggle('on',j===i);s.firstChild.setAttribute('aria-expanded',j===i);});}
  segs.forEach(function(s,i){s.addEventListener('click',function(){pick(i);});});
  caps.forEach(function(s,i){s.firstChild.addEventListener('click',function(){pick(i);});});
  pick(0);

  /* ---------- Videos: names come from js/videos.js; the photo stays until the video can play ---------- */
  var VID=window.NEXERA_VIDEOS||{};
  $$('[data-video]').forEach(function(box){
    var name=VID[box.getAttribute('data-video')],img=box.querySelector('img');if(!name||still)return;
    new IntersectionObserver(function(es){es.forEach(function(e){
      var v=box.querySelector('video');
      if(e.isIntersecting&&!v&&!box.vbad){v=d.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');
        v.poster=img.currentSrc;v.setAttribute('aria-label',img.alt);v.addEventListener('error',function(){box.vbad=1;v.remove();});v.src='videos/'+name;img.closest('picture').insertAdjacentElement('afterend',v);}
      if(v){if(e.isIntersecting){var q=v.play();if(q)q.catch(function(){});}else v.pause();}
    });},{rootMargin:'200px'}).observe(box);
  });

  /* ---------- Navigation ---------- */
  var hdr=$('#hdr'),burger=$('#burger');
  function menu(o){hdr.classList.toggle('open-menu',o);burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu';}
  burger.addEventListener('click',function(){menu(!hdr.classList.contains('open-menu'));});
  $$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu(false);});});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&hdr.classList.contains('open-menu')){menu(false);burger.focus();}});
  d.addEventListener('click',function(e){if(!hdr.contains(e.target))menu(false);});
  if('IntersectionObserver' in window){
    var no=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      var k='#'+e.target.getAttribute('data-nav');
      $$('#menu a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===k);});}});},{rootMargin:'-45% 0px -50% 0px'});
    $$('[data-nav]').forEach(function(s){no.observe(s);});
  }

  /* ---------- Nexi's wave: about every nine seconds, never while scrolling ---------- */
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){(function(){
    var k=d.getElementById('dock'),t,u;
    function later(ms){clearTimeout(t);clearTimeout(u);t=setTimeout(function(){
      if(!d.hidden&&!k.classList.contains('talking')){k.classList.add('wave');u=setTimeout(function(){k.classList.remove('wave');},2000);}
      t=setTimeout(function(){later(0);},9000);},ms);}
    addEventListener('scroll',function(){if(k.classList.contains('wave'))k.classList.remove('wave');later(2500);},{passive:true});later(3000);
  })();}

  /* ---------- Enquiry form ---------- */
  $$('[data-svc]').forEach(function(a){a.addEventListener('click',function(){$('#fs').value=a.getAttribute('data-svc');});});
  var form=$('#form'),el=form.elements;
  function compose(){return 'Name: '+el.name.value+'\nPhone: '+el.phone.value+'\nEmail: '+el.email.value+'\nService: '+(el.service.value||'-')+'\n\nMessage:\n'+el.message.value;}
  /* Posts to FormSubmit, which emails each enquiry to CONFIG.email. The first enquiry from the live site triggers a one-time confirmation email to that inbox. */
  var stat=$('#fstat'),send=$('#send');
  function failed(){
    stat.className='full bad';stat.textContent='Your enquiry was not sent. Your details are still here. Please use Send on WhatsApp, or ';
    var m=d.createElement('a');m.textContent='send it from your email app';
    m.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Website enquiry: '+el.service.value)+'&body='+encodeURIComponent(compose());
    stat.appendChild(m);stat.scrollIntoView({block:'center'});
  }
  /* the form gives way to a clear thank-you */
  function sent(n){
    var b=d.createElement('div'),h=d.createElement('h3'),p=d.createElement('p'),a=d.createElement('button');
    b.className='sent';b.tabIndex=-1;b.setAttribute('role','status');h.textContent='Thank you, '+n+'.';
    p.textContent='We have received your enquiry. Our team will reach out to you soon.';
    a.type='button';a.className='btn sec';a.textContent='Send another enquiry';
    a.addEventListener('click',function(){b.remove();form.hidden=false;el.name.focus();});
    b.appendChild(h);b.appendChild(p);b.appendChild(a);form.hidden=true;form.parentNode.insertBefore(b,form.nextSibling);
    b.focus({preventScroll:true});b.scrollIntoView({block:'center'});
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();if(el._honey.value||send.disabled)return;
    send.disabled=true;send.textContent='Sending';stat.className='full';stat.textContent='';
    var stop=new AbortController(),tm=setTimeout(function(){stop.abort();},20000);
    fetch('https://formsubmit.co/ajax/'+CONFIG.email,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name:el.name.value,phone:el.phone.value,email:el.email.value,service:el.service.value,message:el.message.value,
        _subject:'Website enquiry: '+el.service.value+' from '+el.name.value,_replyto:el.email.value,_template:'table'})})
    .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)!=='true')throw 0;});})
    .then(function(){var n=el.name.value.trim().split(' ')[0];form.reset();sent(n);})
    .catch(failed).then(function(){clearTimeout(tm);send.disabled=false;send.textContent='Send enquiry';});
  });
  $('#wa').addEventListener('click',function(){
    var any=el.name.value||el.phone.value||el.email.value||el.service.value||el.message.value;
    this.href='https://wa.me/919051818191?text='+encodeURIComponent('Hello Nexera Benchmark, I would like to make an enquiry.'+(any?'\n\n'+compose():''));
  });
  /* ---------- Nexi: answers from the list below. Edit or add entries here. ----------
     k = words that lead to the answer, q = suggested question, a = answer, n = follow-up ids, s = service for the form */
  var KB={
    services:{k:'service services offer offerings expertise help consultancy consulting provide work',q:'What do you do?',a:'Nexera Benchmark helps people plan, build and run institutions and businesses. There are seven practices: healthcare, education, corporate, legal, finance, infrastructure and operations.',n:['health','edu','corp','process']},
    health:{k:'hospital hospitals healthcare health medical clinic nursing diagnostic doctor nabh accreditation equipment lab pharmacy',q:'I want to open a hospital',a:'Our healthcare practice covers hospitals, medical colleges and diagnostic centres, including accreditation and equipment. Tell the team your location and planned size and they can advise on where to start.',s:'Healthcare Consultancy',n:['process','fin','legal']},
    edu:{k:'school schools college colleges university education educational institute affiliation academy training centre campus student',q:'I want to start a college',a:'Our education practice supports schools, colleges and universities, including the approvals and affiliations they need.',s:'Education Consultancy',n:['legal','infra','process']},
    corp:{k:'company business corporate startup register registration formation incorporation expansion governance private limited llp entrepreneur',q:'Can you help me set up a company?',a:'Yes. Our corporate practice handles business planning, company formation, governance and expansion, for new and existing businesses.',s:'Corporate & Business Advisory',n:['fin','legal','cost']},
    legal:{k:'legal law lawyer advocate compliance licence license licences licenses regulatory due diligence documentation document documents approval approvals permission contract agreement',q:'Do you handle legal approvals?',a:'Yes. Our legal practice covers documentation, due diligence, compliance and approvals.',s:'Legal & Regulatory Advisory',n:['process','corp','contact']},
    fin:{k:'finance financial funding fund funds loan loans investment invest investor investors bank dpr feasibility project report money capital budget',q:'Can you help with funding?',a:'Our finance practice prepares feasibility studies and project reports, and advises on financing and investment. The team would need to look at your project before saying what funding may suit it.',s:'Finance & Investment Advisory',n:['cost','process','contact']},
    infra:{k:'infrastructure construction construct engineering engineer architecture architect building design land site civil',q:'Do you handle construction?',a:'Our infrastructure practice covers planning, architecture, engineering and project monitoring.',s:'Infrastructure & Engineering Consultancy',n:['process','fin','contact']},
    ops:{k:'operations operation operational management manage hr recruitment recruit staff staffing hiring admin administration branding brand marketing digital website software',q:'Can you help run my organisation?',a:'Yes. Our operations practice covers HR, training, administration, branding and digital solutions.',s:'Operations & Management Consultancy',n:['adv','process','contact']},
    adv:{k:'360 support full complete end to end everything advantage',q:'What is 360° support?',a:'It means one team covers every side of your institution: setup and planning, operations, accreditation, finance, legal and compliance, HR, data and branding.',n:['services','process','contact']},
    process:{k:'process steps step approach method how does it work begin procedure stages next',q:'How does it work?',a:'There are six steps. We understand your needs, validate the idea, agree clear terms, plan, implement and then review progress with you. After handover we stay for support and long-term growth.',n:['cost','time','contact']},
    cost:{k:'cost costs price prices pricing fee fees charge charges rate quote quotation expensive free kitna koto taka rupees payment',q:'What does it cost?',a:'It depends on the project, so I can’t quote a figure. Terms are agreed clearly before planning starts. Send the team a few details and ask for a quote.',n:['process','time']},
    time:{k:'time long duration timeline weeks months days deadline fast quickly',q:'How long does it take?',a:'That depends on the size of the project and the approvals it needs. A timeline is worked out in the validation step, before you agree terms.',n:['process','cost']},
    existing:{k:'existing already running improve turnaround struggling grow growth strengthen',q:'Do you help existing businesses?',a:'Yes. We work with existing businesses and organisations as well as new ones, from strengthening operations to planning growth.',n:['ops','fin','contact']},
    founder:{k:'founder owner director ceo sohini dey boss leader md',q:'Who is the founder?',a:'Sohini Dey is the Founder and Managing Director, with an LL.B. and an M.B.A. from IISWBM. Her belief: every dream deserves a chance.',n:['services','contact']},
    logo:{k:'logo crown ladder meaning symbol cap arrow',q:'What does your logo mean?',a:'The ladder is progress step by step, the cap is education, the cross is healthcare, the arrow is growth and the crown is leadership.',n:['founder','services']},
    where:{k:'where address location located office visit map kothay kahan barrackpore',q:'Where is your office?',a:'Holding No. 381/1, 5 Government Scheme, Bengal Enamel, North Barrackpore, North 24 Parganas, West Bengal 743122. Please message or call before you visit.',n:['area','hours']},
    area:{k:'outside state states india abroad other cities remote online area cover travel',q:'Do you work in my area?',a:'Our office is in North Barrackpore, West Bengal. Tell the team where your project is and they will confirm whether they can take it on.',n:['where','contact']},
    hours:{k:'hours timing timings closed sunday weekend available when',q:'When are you open?',a:'I don’t have the office hours. A WhatsApp message is the easiest way to reach the team, or you can send an enquiry at any time.',n:['where','contact']},
    contact:{k:'contact call phone number email mail whatsapp talk speak person human reach meeting appointment book consultation someone team connect enquiry inquiry',q:'How do I contact the team?',a:'You can WhatsApp or call +91 90518 18191, write to info@nexerabenchmark.com, or use the enquiry form.',n:['where','services']},
    job:{k:'job jobs career careers vacancy internship intern resume cv apply',q:'Are you hiring?',a:'I don’t have a list of openings. Email the team to ask, and attach your CV.',mail:1,n:['contact']},
    you:{k:'nexi your name who are you robot bot ai real chatbot',q:'Who are you?',a:'I’m Nexi, Nexera’s automated assistant. I answer common questions from a prepared list, and I can connect you with a person for anything else.',n:['services','contact']},
    hi:{k:'hi hello hey namaste nomoskar namaskar good morning evening afternoon',a:'Hello! What are you planning to build or improve?',n:['health','edu','corp','services'],quiet:1},
    thanks:{k:'thanks thank great ok okay nice dhonnobad dhanyavad bye',a:'You’re welcome. Whenever you’re ready, the team is one message away.',n:['contact']}
  };
  var STOP=' a an the i me my to of for in on is are am be can could you your we do does did it and or with this that have has want need please tell about would like get any some there will what who how when build start open getting ';
  var ids=Object.keys(KB),df={};
  ids.forEach(function(id){KB[id].w=KB[id].k.split(' ').filter(function(w){return STOP.indexOf(' '+w+' ')<0;});KB[id].w.forEach(function(w){df[w]=(df[w]||0)+1;});});
  function close1(a,b){                                     /* one typing slip apart */
    if(Math.abs(a.length-b.length)>1)return false;var i=0;while(i<a.length&&a[i]===b[i])i++;
    var x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2));
  }
  function answer(text){
    var t=text.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean),best=null,top=0;
    if(/\bwho are you\b|\byour name\b|\bare you (a |an )?(real|human|robot|bot|ai|person)\b/i.test(text))return 'you';
    if(/\b(outside|other (city|cities|state|states))\b/i.test(text))return 'area';
    if(/\b(timings?|opening hours|office hours|(are|is|when).*\b(open|closed)\b)/i.test(text)&&!/\bto open\b/i.test(text))return 'hours';
    if(/\bhow long\b/i.test(text))return 'time';
    if(/\bhow (do|can) (i|we) (start|begin)\W*$/i.test(text))return 'process';
    if(/\bhow much\b/i.test(text))return 'cost';
    if(/\bwhat (do|can) (you|nexera)\b.*\b(do|offer)\b/i.test(text))return 'services';
    if(/\bhow (do|does|will) (it|this|you) work\b/i.test(text))return 'process';
    var q=t.filter(function(w){return STOP.indexOf(' '+w+' ')<0;});
    ids.forEach(function(id){
      var n=0;q.forEach(function(w){var m=0;KB[id].w.forEach(function(k){
        var v=w===k?1:k.length>4&&w.length>4&&(w.indexOf(k)===0||k.indexOf(w)===0)?.8:w.length>4&&close1(w,k)?.7:0;m=Math.max(m,v/Math.sqrt(df[k]));});n+=m;});
      if((id==='hi'||id==='thanks')&&q.length>2)n*=.3;
      if(id==='contact'||id==='services')n*=.9;
      if(n>top){top=n;best=id;}
    });
    return top>=.6?best:null;
  }
  var dock=$('#dock'),chat=$('#chat'),log=$('#log'),ask=$('#ask'),aq=$('#aq'),nx=$('#nx'),tip=$('#tip'),begun=false,tips=0,hov=matchMedia('(hover:hover)').matches;
  function add(tag,cls,txt){var n=d.createElement(tag);n.className=cls;if(txt)n.textContent=txt;log.appendChild(n);return n;}
  function down(n){log.scrollTo({top:n?n.offsetTop-log.offsetTop-12:log.scrollHeight,behavior:still?'auto':'smooth'});}
  function link(box,label,href,icon,fn){
    var a=d.createElement('a');a.href=href;if(/^https/.test(href)){a.target='_blank';a.rel='noopener';}
    if(icon)a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
    a.appendChild(d.createTextNode(label));if(fn)a.addEventListener('click',fn);box.appendChild(a);
  }
  function reply(id,said){
    var e=KB[id],txt,bn=/[\u0980-\u09FF]/.test(said||'');
    var wait=add('p','her dots');wait.innerHTML='<i></i><i></i><i></i>';wait.setAttribute('aria-hidden','true');down();
    setTimeout(function(){
      wait.remove();
      txt=e?e.a:bn?'আমি এখন ইংরেজিতে উত্তর দিতে পারি। বাংলায় কথা বলতে আমাদের হোয়াটসঅ্যাপে লিখুন।':'I don’t have an answer for that one, but the team can help. Send them your question here:';
      var first=add('p','her',txt);if(!e&&bn)first.lang='bn';
      if(!e||!e.quiet){
        var box=add('div','acts'),msg='Hello Nexera Benchmark, '+(e&&e.s?'I am interested in '+e.s+'.':'I have a question.')+(said?' '+said:'');
        if(e&&e.mail)link(box,'Email','mailto:'+CONFIG.email+'?subject=Careers');
        link(box,'WhatsApp','https://wa.me/919051818191?text='+encodeURIComponent(msg),1);
        link(box,'Call','tel:+919051818191');
        link(box,'Enquiry form','#contact',0,function(){if(e&&e.s)el.service.value=e.s;if(said&&!el.message.value)el.message.value=said;shut();});
      }
      var c=add('div','asks');(e?e.n:['services','process','cost']).forEach(function(k){
        var b=d.createElement('button');b.type='button';b.textContent=KB[k].q;b.addEventListener('click',function(){say(KB[k].q,k);if(hov)aq.focus({preventScroll:true});});c.appendChild(b);});
      down(first);
    },still?0:650);
  }
  function say(text,id){$$('#log .asks').forEach(function(x){x.remove();});add('p','me',text);reply(id||answer(text),text);}
  function show(){
    tips=1;tip.hidden=true;chat.hidden=false;dock.classList.add('talking');nx.setAttribute('aria-expanded','true');
    if(!begun){begun=true;add('p','her','Hi, I’m Nexi. I can tell you about our services, how we work and how to reach the team.');
      var c=add('div','asks');['services','health','edu','process','cost','contact'].forEach(function(k){var b=d.createElement('button');b.type='button';b.textContent=KB[k].q;b.addEventListener('click',function(){say(KB[k].q,k);if(hov)aq.focus({preventScroll:true});});c.appendChild(b);});}
    if(hov)aq.focus({preventScroll:true});else $('#cx').focus({preventScroll:true});
  }
  function shut(){chat.hidden=true;dock.classList.remove('talking');nx.setAttribute('aria-expanded','false');}
  nx.addEventListener('click',show);
  $('#cx').addEventListener('click',function(){shut();nx.focus({preventScroll:true});});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!chat.hidden){shut();nx.focus({preventScroll:true});}});
  ask.addEventListener('submit',function(e){e.preventDefault();var v=aq.value.trim();if(!v)return;aq.value='';say(v);});
  tip.querySelector('button').addEventListener('click',function(){tip.hidden=true;});
  setTimeout(function(){if(!tips){tips=1;tip.hidden=false;setTimeout(function(){tip.hidden=true;},6000);}},6000);

  $('#yr').textContent=new Date().getFullYear();
})();
