(function(){
  'use strict';
  /* ===== Enquiries go to this address ===== */
  var CONFIG={email:'info@nexerabenchmark.com'};
  var d=document,root=d.documentElement,$=function(s){return d.querySelector(s);},$$=function(s){return [].slice.call(d.querySelectorAll(s));};
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small=matchMedia('(max-width:760px),(max-width:980px) and (orientation:portrait)');
  var clamp=function(x){return x<0?0:x>1?1:x;},seg=function(p,a,b){return clamp((p-a)/(b-a));};
  var out=function(t){return 1-Math.pow(1-t,3);},io=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};
  var back=function(t){var c=1.25,u=t-1;return 1+(c+1)*u*u*u+c*u*u;};

  /* ---------- Hero: the logo assembles, then the view passes through the A ---------- */
  var hero=$('#home'),stage=$('#stage'),open=$('#open'),lock=$('#lock'),gate=$('#gate'),gimg=gate.querySelector('img'),fin=gate.querySelector('.fin'),cue=$('#cue'),mand=$('#mand'),rings=$$('#mand>g').map(function(g){return{p:[].slice.call(g.querySelectorAll('path')),c:[].slice.call(g.querySelectorAll('circle')),v:-1};});
  var beats=$$('#beats li'),word=lock.querySelector('[data-p=word]');
  var START=[.13,.27,.40,.53,.66],END=.77;
  /* start pose per piece: x, y (in lockup widths), rotation, scale, landing window, drift */
  var POSE={
    n:[.03,.10,-10,1.1,.03,.15,.05],ladder:[-.06,.20,-22,1.15,.05,.17,.1],e:[.15,.18,14,1.1,.04,.16,.08],
    cap:[.03,-.06,-13,1.12,.24,.33,.03],cross:[.05,.15,20,1.3,.37,.46,.06],arrow:[.15,.03,14,1.1,.50,.60,.05],crown:[-.06,.03,-14,1.35,.63,.72,.08]};
  var POSE_M={
    n:[0,.07,-9,1,.03,.15,.03],ladder:[-.06,.09,-18,1.05,.05,.17,.04],e:[.05,.11,11,1,.04,.16,.04],
    cap:[-.02,-.01,-12,1,.24,.33,.02],cross:[.03,.09,18,1.1,.37,.46,.03],arrow:[.06,.02,11,1,.50,.60,.03],crown:[-.03,.03,-12,1.1,.63,.72,.03]};
  var pcs=$$('#lock [data-p]').filter(function(x){return x!==word;}),G={};
  function measure(){
    var w=stage.clientWidth,h=stage.clientHeight,L=lock.offsetWidth,m=small.matches;
    G={w:w,h:h,L:L,m:m,
      gain:m?Math.min(1.22,w*.86/(L*.69),h*.42/(L*.68)):1.18, mx:m?w/2:w*.735, my:m?h*.635:h*.5,   /* beside the words */
      cx:(w-L)/2, cy:(h-L)/2,
      top:hero.offsetTop,len:hero.offsetHeight-h};
    G.D=m?Math.min(w*1.32,h*.86):h*1.22;mand.style.width=mand.style.height=G.D+'px';
    G.tx=G.cx+L*.912;G.ty=G.cy+L*.801;                           /* the gold triangle */
    var far=Math.hypot(Math.max(G.tx,w-G.tx),Math.max(G.ty,h-G.ty));
    G.F=far/(L*15.8/915)*1.04;
  }
  function drawHero(p,t){
    var o=1-seg(p,.05,.11);
    open.style.opacity=o;open.style.visibility=o?'visible':'hidden';open.style.transform='translateY('+(-(1-o)*60)+'px)';
    var set=G.m?POSE_M:POSE;
    pcs.forEach(function(el,i){
      var k=el.getAttribute('data-p'),q=set[k],e=back(seg(p,q[4],q[5])),r=1-e,sw=Math.max(0,r)*G.L*.012;
      var x=q[0]*G.L*r+Math.sin(t/1700+i*1.9)*sw, y=(q[1]-p*q[6]*4)*G.L*r+Math.cos(t/1400+i*2.3)*sw;
      el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+(q[2]*r).toFixed(3)+'deg) scale('+(1+(q[3]-1)*r).toFixed(4)+')';
    });
    beats.forEach(function(b,i){
      var n=START[i+1]||END,a=out(seg(p,START[i],START[i]+.03)),z=seg(p,n-.025,n);
      b.style.opacity=(a*(1-z)).toFixed(3);b.style.transform='translateY('+((1-a)*48-z*48).toFixed(1)+'px)';
    });
    var c=io(seg(p,.76,.84)),w=out(seg(p,.79,.86)),z=seg(p,.875,.975);z=z*z*(3-2*z);
    word.style.opacity=w;word.style.transform='translateY('+((1-w)*24)+'px)';
    var f=Math.exp(Math.log(G.F)*z);
    var w2=G.w/2,h2=G.h/2,s0=G.gain,ax=G.mx-G.L*(.912-.415*s0),ay=G.my-G.L*(.801-.466*s0);
    lock.style.transform='translate3d('+(ax+(G.cx-ax)*c)+'px,'+(ay+(G.cy-ay)*c)+'px,0) scale('+(z>0?Math.min(f,40):s0+(1-s0)*c)+')';
    var mx=G.mx+(w2-G.mx)*c,my=G.my+(h2-G.my)*c,gone=seg(z,0,.3);
    mand.style.visibility=gone<1?'visible':'hidden';mand.style.opacity=1-gone;
    mand.style.transform='translate3d('+(mx-G.D/2).toFixed(1)+'px,'+(my-G.D/2).toFixed(1)+'px,0) rotate('+(p*70).toFixed(2)+'deg) scale('+(1+gone*.8+c*.3).toFixed(4)+')';
    rings.forEach(function(r,i){
      var v=i?+seg(p,START[i-1]-.02,START[i-1]+.10).toFixed(3):1;if(v===r.v)return;r.v=v;
      r.p.forEach(function(x){x.style.strokeDashoffset=1-v;x.style.opacity=v?1:0;});r.c.forEach(function(x,j){x.style.opacity=v*r.c.length>j?1:0;});
    });
    cue.style.opacity=1-seg(p,.005,.03);
    if(z>0){
      var u=G.L/915*f,x=G.tx,y=G.ty;
      gate.style.visibility='visible';
      gate.style.clipPath=z<1?'polygon('+x+'px '+(y-31.2*u)+'px,'+(x+27.6*u)+'px '+(y+15.8*u)+'px,'+(x-27.6*u)+'px '+(y+15.8*u)+'px)':'none';
      gimg.style.transform='scale('+(1.35-.35*z).toFixed(4)+')';
      var g=out(seg(p,.955,.99));fin.style.opacity=g;fin.style.transform='translateY('+((1-g)*40)+'px)';
    }else gate.style.visibility='hidden';
  }

  /* ---------- Practices: walk down the street ---------- */
  var walk=$('#expertise'),strip=$('#strip'),far=$('#far'),plots=$$('.plot'),W={};
  function measureWalk(){
    var on=!still&&!small.matches;
    walk.classList.toggle('pinned',on);walk.style.height='';strip.style.transform='';W={on:on};
    if(!on)return;
    W.run=strip.scrollWidth-innerWidth;W.pw=plots[0].offsetWidth;W.pad=plots[0].offsetLeft;
    walk.style.height=(W.run*.95+innerHeight)+'px';
    W.top=walk.offsetTop-stageTop();W.len=walk.offsetHeight-innerHeight;
  }
  function stageTop(){return $('#hdr').offsetHeight;}
  function near(i){plots.forEach(function(x,j){x.classList.toggle('near',i===j);});}
  function drawWalk(p){
    var x=p*W.run;strip.style.transform='translate3d('+(-x)+'px,0,0)';far.style.transform='translate3d('+(-x*.35)+'px,0,0)';
    var c=x+W.pad+p*(innerWidth-2*W.pad);near(Math.min(6,Math.floor((c-W.pad)/W.pw)));
    plots.forEach(function(o,i){var l=(W.pad+i*W.pw-x)/innerWidth;o.style.setProperty('--g',out(clamp((1.02-l)/.4)).toFixed(3));o.style.setProperty('--x',Math.max(-1,Math.min(1,l-.25)).toFixed(3));});
  }
  strip.addEventListener('scroll',function(){if(!W.on)near(Math.min(6,Math.round(strip.scrollLeft/plots[0].offsetWidth)));},{passive:true});
  strip.addEventListener('focusin',function(e){
    if(!W.on)return;var i=plots.indexOf(e.target.closest('.plot'));walk.querySelector('.pin').scrollLeft=0;
    scrollTo({top:W.top+W.len*(i+.5)/7,behavior:'instant'});
  });

  /* ---------- 360 wheel ---------- */
  var ring=$('#ring'),segs=$$('.seg'),caps=$$('#caps li'),adv=$('#advantage'),act=-1,ang=0,goal=0,held=false;
  function pick(i){
    if(i===act)return;var step=((i-(act<0?0:act))%8+12)%8-4;goal-=(act<0?i:step)*45;act=i;
    segs.forEach(function(s,j){s.classList.toggle('on',j===i);});
    caps.forEach(function(s,j){s.classList.toggle('on',j===i);s.firstChild.setAttribute('aria-expanded',j===i);});
    if(still){ang=goal;drawWheel();}
  }
  function drawWheel(){
    ring.setAttribute('transform','rotate('+ang.toFixed(2)+' 300 300)');
    segs.forEach(function(s){var x=s.lastChild;x.setAttribute('transform','rotate('+(-ang).toFixed(2)+' '+x.getAttribute('x')+' '+x.getAttribute('y')+')');});
  }
  segs.forEach(function(s,i){s.addEventListener('click',function(){held=true;pick(i);kick();});});
  caps.forEach(function(s,i){s.firstChild.addEventListener('click',function(){held=true;pick(i);kick();});});
  pick(0);

  /* ---------- One loop drives everything; it sleeps when nothing moves ---------- */
  var rise=$('#rise'),steps=$$('#rise li'),crown=rise.querySelector('img'),views=$$('[data-v]').map(function(e){return{e:e,v:-1};});
  var hp=-1,wp=-1,live=false;
  function loop(t){
    live=false;var y=scrollY,vh=innerHeight,busy=false;
    var a=clamp((y-G.top)/G.len);
    if(hp<0||Math.abs(a-hp)>.25)hp=a;
    if(y<G.top+G.len+vh){hp+=(a-hp)*.14;if(Math.abs(a-hp)<.0002)hp=a;drawHero(hp,t);busy=hp!==a||hp<.72;}
    if(W.on&&y>W.top-vh&&y<W.top+W.len+vh){
      var b=clamp((y-W.top)/W.len);if(wp<0||Math.abs(b-wp)>.4)wp=b;wp+=(b-wp)*.16;if(Math.abs(b-wp)<.0002)wp=b;drawWalk(wp);busy=busy||wp!==b;
    }
    views.forEach(function(o){
      var r=o.e.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
      var v=clamp((vh-r.top)/(Math.min(r.height,vh)*.55+vh*.35));if(v===o.v)return;o.v=v;
      if(o.e===rise){
        steps.forEach(function(s,i){var q=out(seg(v,.12+i*.11,.4+i*.11));s.style.transform='translateY('+((1-q)*(s.offsetHeight+140))+'px)';});
        crown.style.transform='translateY('+((1-out(seg(v,.86,1)))*-60)+'px)';crown.style.opacity=seg(v,.84,.94);
      }else o.e.style.setProperty('--v',out(v).toFixed(4));
    });
    var r=adv.getBoundingClientRect();
    if(r.bottom<0||r.top>vh)held=false;
    else if(!held)pick(Math.min(7,Math.floor(clamp((vh*.55-r.top)/(r.height*.8))*8)));
    if(Math.abs(goal-ang)>.05){ang+=(goal-ang)*.12;drawWheel();busy=true;}
    if(busy&&!d.hidden)kick();
  }
  function kick(){if(!live&&!still){live=true;requestAnimationFrame(loop);}}
  function fit(){measure();measureWalk();hp=wp=-1;views.forEach(function(o){o.v=-1;});kick();}
  if(!still){
    root.classList.add('anim');fit();
    addEventListener('scroll',kick,{passive:true});addEventListener('load',fit);d.addEventListener('visibilitychange',kick);
    var ww=innerWidth,wh=innerHeight;
    addEventListener('resize',function(){if(innerWidth!==ww||Math.abs(innerHeight-wh)>140){ww=innerWidth;wh=innerHeight;fit();}});
    if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);
  }

  /* ---------- Videos: names come from js/videos.js; the photo stays until the video can play ---------- */
  var VID=window.NEXERA_VIDEOS||{};
  $$('[data-video]').forEach(function(box){
    var name=VID[box.getAttribute('data-video')],img=box.querySelector('img');if(!name||still)return;
    var v=d.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');
    v.preload='none';v.poster=img.src;v.setAttribute('aria-label',img.alt);
    v.addEventListener('error',function(){v.remove();});v.src='videos/'+name;
    img.insertAdjacentElement('afterend',v);
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var q=v.play();if(q)q.catch(function(){});}else v.pause();});},{rootMargin:'200px'}).observe(box);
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

  /* ---------- Enquiry form ---------- */
  $$('[data-svc]').forEach(function(a){a.addEventListener('click',function(){$('#fs').value=a.getAttribute('data-svc');});});
  var form=$('#form'),el=form.elements;
  function compose(){return 'Name: '+el.name.value+'\nPhone: '+el.phone.value+'\nEmail: '+el.email.value+'\nService: '+(el.service.value||'-')+'\n\nMessage:\n'+el.message.value;}
  /* Posts to FormSubmit, which emails each enquiry to CONFIG.email. The first enquiry from the live site triggers a one-time confirmation email to that inbox. */
  var stat=$('#fstat'),send=$('#send');
  function failed(){
    stat.textContent='We could not send that just now. Your details are still here. ';
    var m=d.createElement('a');m.textContent='Send it from your email app';
    m.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Website enquiry: '+el.service.value)+'&body='+encodeURIComponent(compose());
    stat.appendChild(m);
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();if(el._honey.value||send.disabled)return;
    send.disabled=true;send.textContent='Sending';stat.textContent='';
    var stop=new AbortController(),tm=setTimeout(function(){stop.abort();},20000);
    fetch('https://formsubmit.co/ajax/'+CONFIG.email,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name:el.name.value,phone:el.phone.value,email:el.email.value,service:el.service.value,message:el.message.value,
        _subject:'Website enquiry: '+el.service.value+' from '+el.name.value,_replyto:el.email.value,_template:'table'})})
    .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)!=='true')throw 0;});})
    .then(function(){var n=el.name.value.trim().split(' ')[0];form.reset();stat.textContent='Thank you, '+n+'. Your enquiry has been sent.';})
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
  function down(n){log.scrollTo({top:n?n.offsetTop-log.offsetTop-24:log.scrollHeight,behavior:still?'auto':'smooth'});}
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
