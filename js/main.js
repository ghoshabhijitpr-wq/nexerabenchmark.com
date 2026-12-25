/* Nexera Benchmark. Motion runs on GSAP (js/vendor). */
(function(){
  'use strict';
  /* ===== Enquiries go to this address ===== */
  var CONFIG={email:'info@nexerabenchmark.com'};
  var d=document,root=d.documentElement,$=function(s){return d.querySelector(s);},$$=function(s){return [].slice.call(d.querySelectorAll(s));};
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap;
  var small=matchMedia('(max-width:760px),(max-width:980px) and (orientation:portrait)');

  /* ---------- Shapes, all drawn in a 1000 x 1000 box ---------- */
  var SH={
    blob:'M505 70C700 40 905 175 935 395C962 600 850 770 690 880C540 975 300 965 170 820C45 680 35 470 110 310C185 150 330 95 505 70Z',
    cap:'M500 150C512 150 522 152 534 157L955 335C988 350 988 386 955 400L926 412L926 640C950 665 955 700 948 760L862 760C855 700 860 665 884 640L884 430L534 578C522 583 512 585 500 585C488 585 478 583 466 578L45 400C12 386 12 350 45 335L466 157C478 152 488 150 500 150ZM215 520L455 622C485 635 515 635 545 622L785 520L785 735C785 760 775 772 755 782C680 825 590 845 500 845C410 845 320 825 245 782C225 772 215 760 215 735Z',
    cross:'M390 60L610 60C645 60 670 85 670 120L670 330L880 330C915 330 940 355 940 390L940 610C940 645 915 670 880 670L670 670L670 880C670 915 645 940 610 940L390 940C355 940 330 915 330 880L330 670L120 670C85 670 60 645 60 610L60 390C60 355 85 330 120 330L330 330L330 120C330 85 355 60 390 60Z',
    arrow:'M40 640C290 610 480 500 610 330L505 255C480 236 486 208 514 200L905 78C935 69 955 86 955 116L945 560C944 590 918 604 893 586L805 520C640 760 380 900 70 925C52 926 40 915 40 895Z',
    tower:'M70 930L70 500C70 485 80 475 95 475L235 475L235 285C235 268 246 258 262 258L382 258L382 560L430 560L430 170L540 60L650 170L650 420L690 420L690 235C690 220 700 210 716 210L850 210C866 210 876 220 876 235L876 540L930 540L930 930Z',
    crown:'M160 860C130 860 118 846 112 820L38 370C30 325 70 305 105 335L300 500L460 150C480 105 520 105 540 150L700 500L895 335C930 305 970 325 962 370L888 820C882 846 870 860 840 860Z',
    square:'M60 0L940 0C973 0 1000 27 1000 60L1000 940C1000 973 973 1000 940 1000L60 1000C27 1000 0 973 0 940L0 60C0 27 27 0 60 0Z',
    arch:'M500 0C776 0 1000 180 1000 400L1000 940C1000 973 973 1000 940 1000L60 1000C27 1000 0 973 0 940L0 400C0 180 224 0 500 0Z',
    shield:'M500 60C620 150 760 185 890 190L890 500C890 720 720 870 500 945C280 870 110 720 110 500L110 190C240 185 380 150 500 60Z',
    bars:'M80 900L80 640L280 640L280 480L390 480L390 420L520 420L520 270L620 270L620 90L900 90L900 900Z',
    brief:'M340 240L340 170C340 125 370 100 410 100L590 100C630 100 660 125 660 170L660 240L870 240C910 240 935 265 935 305L935 835C935 875 910 900 870 900L130 900C90 900 65 875 65 835L65 305C65 265 90 240 130 240Z'
  };
  SH.gear=(function(){var s='',n=8,i,k,a,o=[[-.16,335],[-.105,455],[.105,455],[.16,335]];for(i=0;i<n;i++)for(k=0;k<4;k++){a=(i/n)*Math.PI*2+o[k][0]*1.25;s+=(s?'L':'M')+(500+o[k][1]*Math.cos(a)).toFixed(1)+' '+(500+o[k][1]*Math.sin(a)).toFixed(1);}return s+'ZM500 355C420 355 355 420 355 500C355 580 420 645 500 645C580 645 645 580 645 500C645 420 580 355 500 355Z';})();
  /* warp a raw path like liquid, scale it into the box and return path text */
  function flow(raw,b,t,amp){
    var o='',i,j,s,x,y,f=function(k){
      x=s[k];y=s[k+1];
      var wx=amp*(Math.sin(y*.0062+t)+.5*Math.sin(x*.009-t*1.3)),wy=amp*(Math.cos(x*.0058+t*1.15)+.5*Math.sin(y*.008+t*.8));
      return (b.x+(x+wx-500)*b.kx).toFixed(1)+' '+(b.y+(y+wy-500)*b.ky).toFixed(1);};
    for(i=0;i<raw.length;i++){s=raw[i];o+='M'+f(0);for(j=2;j<s.length;j+=6)o+='C'+f(j)+' '+f(j+2)+' '+f(j+4);o+='Z';}
    return o;
  }
  function copy(raw){return raw.map(function(s){return s.slice();});}

  if(!still){
    root.classList.add('anim');
    gsap.registerPlugin(ScrollTrigger,MorphSVGPlugin,SplitText,DrawSVGPlugin);
    ScrollTrigger.config({ignoreMobileResize:true});
    var raws={};Object.keys(SH).forEach(function(k){raws[k]=MorphSVGPlugin.stringToRawPath(SH[k]);});

    /* ---------- Hero ---------- */
    var hero=$('#home'),stage=$('#stage'),mask=$('#mask'),phs=$$('#mask .ph'),full=$('#mask .full'),rim=$('.rim'),lip=$('.lip'),e1=$('.e1'),e2=$('.e2');
    var ghost=d.createElementNS('http://www.w3.org/2000/svg','path'),tile=$('#tile'),floats=$$('.float'),beats=$$('#beats li');
    var B={x:0,y:0,k:1,amp:15,spin:0},P={x:0,y:0},cur=raws.blob,lag1,lag2,seen=true,w=0,h=0,intro={k:0},wasOpen=false,ran=false,sw=innerWidth,sh=innerHeight,rz;
    ghost.setAttribute('d',SH.blob);
    var px=gsap.quickTo(P,'x',{duration:.9,ease:'power3'}),py=gsap.quickTo(P,'y',{duration:.9,ease:'power3'});
    if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){if(seen){px(e.clientX/innerWidth-.5);py(e.clientY/innerHeight-.5);}},{passive:true});
    function chase(l,to,n){if(!l||l.length!==to.length||l.some(function(s,i){return s.length!==to[i].length;}))return copy(to);
      l.forEach(function(s,i){for(var j=0;j<s.length;j++)s[j]+=(to[i][j]-s[j])*n;});return l;}
    function paint(){
      if(!seen)return;var t=gsap.ticker.time*.9,k=B.k*intro.k,par=1-gsap.utils.clamp(0,1,(B.k-1)*1);
      var b={x:B.x+P.x*34*par,y:B.y+P.y*26*par,kx:k,ky:k};
      if(B.open){if(!wasOpen){mask.style.clipPath='none';wasOpen=true;}}
      else{wasOpen=false;var q=flow(cur,b,t,B.amp);mask.style.clipPath='path("'+q+'")';lip.setAttribute('d',q);}
      lag1=chase(lag1,cur,.13);lag2=chase(lag2,cur,.07);
      rim.setAttribute('d',flow(lag1,{x:b.x-P.x*16,y:b.y+10,kx:k*1.07,ky:k*1.07},t-.25,B.amp*1.3));
      e1.setAttribute('d',flow(lag1,{x:b.x-P.x*30,y:b.y,kx:k*1.14,ky:k*1.14},t-.6,B.amp*1.8+4));
      e2.setAttribute('d',flow(lag2,{x:b.x-P.x*48,y:b.y,kx:k*1.23,ky:k*1.23},t-1.1,B.amp*2.2+7));
      phs.forEach(function(x){if(x.style.visibility!=='hidden')x.style.transform='translate('+(-P.x*26)+'px,'+(-P.y*20)+'px) scale(1.1)';});
      floats.forEach(function(x,i){var z=.5+(i%3)*.45;x.firstElementChild.style.transform='';x.style.translate=(P.x*-70*z+Math.sin(t*.7+i*1.7)*9)+'px '+(P.y*-50*z+Math.cos(t*.6+i*2.1)*12)+'px';});
    }
    gsap.ticker.add(paint);
    ScrollTrigger.create({trigger:hero,start:'top bottom',end:'bottom top',onToggle:function(s){seen=s.isActive;root.classList.toggle('in-hero',seen);}});

    addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(innerWidth!==sw||Math.abs(innerHeight-sh)>140){sw=innerWidth;sh=innerHeight;gsap.matchMediaRefresh();}},260);});
    var mm=gsap.matchMedia();
    mm.add({m:'(max-width:760px),(max-width:980px) and (orientation:portrait)',l:'(min-width:981px),(min-width:761px) and (orientation:landscape)'},function(ctx){
      var m=ctx.conditions.m,S;
      function size(){
        w=stage.clientWidth;h=stage.clientHeight;
        S=m?Math.min(w*.8,h*(h<720?.35:.42)):Math.min(h*.72,w*.41);
        B.x=m?w*.5:w*.735;B.y=m?h*(h<720?.68:.635):h*.54;B.k=S/1000;
        phs.forEach(function(x){gsap.set(x,{left:B.x-S*.53,top:B.y-S*.53,width:S*1.06,height:S*1.06});});
      }
      size();
      var T=tile.offsetWidth,ts=m?.27:.33,home=function(){return {x:m?w-T*.27-20:Math.max(parseFloat(getComputedStyle($('#open')).left),0),y:m?72+16:h-T*ts-30};};
      /* where each photo card floats, as an offset from the shape centre */
      var F=m?[[-.5,-.2],[.46,-.38],[-.42,.40],[.47,.20],[.05,.56]]:[[-.44,-.48],[.46,-.46],[-.56,.40],[.45,.29],[.56,-.09]];
      gsap.set(mask,{autoAlpha:1});gsap.set(phs.slice(1),{autoAlpha:0});gsap.set(phs[0],{autoAlpha:1});gsap.set(full,{autoAlpha:0});
      floats.forEach(function(x,i){gsap.set(x,{left:B.x+F[i][0]*S,top:B.y+F[i][1]*S,xPercent:-50,yPercent:-50,rotationY:F[i][0]*-34,rotationX:F[i][1]*22,rotation:F[i][0]*8});});

      /* opening */
      var h1=SplitText.create('#open h1',{type:'lines,words',mask:'lines',linesClass:'ln'});
      var it=gsap.timeline({defaults:{ease:'power4.out'}});
      it.fromTo(intro,{k:0},{k:1,duration:1.7,ease:'elastic.out(1,.72)'},0)
        .fromTo(phs[0],{opacity:0},{opacity:1,duration:.5},0)
        .from(h1.words,{yPercent:115,rotation:6,duration:1.1,stagger:.07},.15)
        .from('#open p,#open .cta',{y:36,autoAlpha:0,duration:.9,stagger:.1},.65)
        .from(floats.map(function(x){return x.firstElementChild;}),{scale:0,rotation:-40,autoAlpha:0,duration:1.2,stagger:.1,ease:'back.out(1.7)'},.45)
        .from('#cue',{autoAlpha:0,duration:.6},1.4);

      if(ran)it.progress(1);ran=true;

      /* scroll */
      var tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:.7}});
      var order=['cap','cross','arrow','tower','crown'],bring={0:['cap'],1:['cross'],2:['arrow'],3:['ladder','n','e'],4:['crown']};
      tl.to('#open',{autoAlpha:0,x:m?0:-90,y:m?-40:0,duration:4,ease:'power2.in'},1).to('#cue',{autoAlpha:0,duration:1},.4)
        .to('.sky',{yPercent:-12,duration:78,ease:'none'},0)
        .to(B,{amp:3.2,duration:5},4);
      var hm=home();gsap.set(tile,{x:hm.x,y:hm.y,scale:ts,autoAlpha:0});gsap.set('#lock img',{autoAlpha:0});
      tl.to(tile,{autoAlpha:1,duration:2},7);
      beats.forEach(function(li,i){
        var t=5+i*14,b=li.firstElementChild,ch=SplitText.create(b,{type:'chars'}).chars,sub=li.lastElementChild;
        tl.to(floats[i],{x:-F[i][0]*S,y:-F[i][1]*S,rotationY:0,rotationX:0,rotation:0,scale:1.9,duration:4,ease:'power3.in'},t)
          .to(floats[i],{autoAlpha:0,duration:.8,ease:'none'},t+3.4)
          .to(ghost,{duration:5,ease:'power3.inOut',morphSVG:{shape:SH[order[i]],type:'linear',map:'size',render:function(r){cur=r;}}},t+2)
          .to(B,{spin:0,k:S/1000*.82,duration:1.6,ease:'power2.in'},t+1.6).to(B,{k:S/1000*(m?1:1.04),duration:3.4,ease:'back.out(2)'},t+3.6)
          .to(phs[i+1],{autoAlpha:1,duration:2,ease:'none'},t+3.4).set(phs[i],{autoAlpha:0},t+5.6)
          .set(li,{autoAlpha:1},t+4)
          .fromTo(ch,{yPercent:90,rotationX:-80,autoAlpha:0},{yPercent:0,rotationX:0,autoAlpha:1,duration:3,stagger:.12,ease:'back.out(1.6)'},t+4)
          .fromTo(sub,{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:2,ease:'power2.out'},t+6)
          .to(ch,{yPercent:-90,autoAlpha:0,duration:1.6,stagger:.06,ease:'power2.in'},t+13.4).to(sub,{autoAlpha:0,y:-24,duration:1.4},t+13.2).set(li,{autoAlpha:0},t+16);
        bring[i].forEach(function(n,j){tl.fromTo('#lock [data-p='+n+']',{autoAlpha:0,scale:3.4,rotation:-35,x:T*.5},{autoAlpha:1,scale:1,rotation:0,x:0,duration:2.6,ease:'back.out(1.5)'},t+7+j*.9);});
      });
      /* the crown opens until the photo fills the screen; the finished logo comes forward */
      tl.to(ghost,{duration:6,ease:'power2.inOut',morphSVG:{shape:SH.square,type:'linear',render:function(r){cur=r;}}},76)
        .to(B,{x:w/2,y:h/2,k:Math.max(w,h)/1000*1.12,amp:0,duration:10,ease:'power3.inOut'},76)
        .to(full,{autoAlpha:1,duration:1.6,ease:'none'},76).set(phs[5],{autoAlpha:0},77.8).fromTo(full.firstElementChild,{scale:1.5},{scale:1,duration:20,ease:'power2.out'},77)
        .set(B,{open:1},86.5)
        .to(tile,{x:(w-T)/2,y:h*(m?.40:.435)-T/2,scale:1,rotation:360,duration:8,ease:'power3.inOut'},79)
        .fromTo('#lock [data-p=word]',{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:3,ease:'power2.out'},87)
        .set('#finale',{autoAlpha:1},88)
        .fromTo(SplitText.create('#finale strong',{type:'chars'}).chars,{yPercent:120,autoAlpha:0,rotation:14},{yPercent:0,autoAlpha:1,rotation:0,duration:3,stagger:.14,ease:'back.out(1.8)'},88)
        .fromTo('#finale span',{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:2},93)
        .to({},{duration:6},96);
      return function(){cur=raws.blob;ghost.setAttribute('d',SH.blob);B.amp=15;B.open=0;};
    });

    /* ---------- One morphing window, used by the boardroom and the founder ---------- */
    var windowed=function(box,from,to,o){
      var g=d.createElementNS('http://www.w3.org/2000/svg','path'),raw=raws[from],st={amp:24,k:.55},on=false,edge=o.edge&&$(o.edge);g.setAttribute('d',SH[from]);
      gsap.ticker.add(function(){if(!on)return;var W=box.clientWidth,H=box.clientHeight,t=gsap.ticker.time*.9;
        box.style.clipPath='path("'+flow(raw,{x:W/2,y:H/2,kx:W/1000*st.k,ky:H/1000*st.k},t,st.amp)+'")';
        if(edge)edge.setAttribute('d',flow(raw,{x:500,y:500,kx:.95*st.k,ky:.95*st.k},t-.7,st.amp*1.5+9));});
      ScrollTrigger.create({trigger:box,start:'top bottom+=200',end:'bottom top-=200',onToggle:function(s){on=s.isActive;}});
      var tl=gsap.timeline({scrollTrigger:{trigger:box,start:o.start,end:o.end,scrub:.8}});
      tl.to(g,{morphSVG:{shape:SH[to],render:function(r){raw=r;}},ease:'power2.inOut',duration:1},0).to(st,{amp:o.amp||0,k:1,ease:'power2.inOut',duration:1},0)
        .fromTo(box.firstElementChild,{scale:1.45},{scale:1.04,ease:'none',duration:1},0);
    };
    var words=function(sel,tr,o){var s=SplitText.create(sel,{type:'words,lines',mask:'lines',linesClass:'ln'});gsap.from(s.words,Object.assign({yPercent:110,rotation:5,duration:1,stagger:.06,ease:'power4.out',scrollTrigger:{trigger:tr||sel,start:'top 82%'}},o||{}));};
    d.fonts.ready.then(function(){
      words('#about h2');words('#approach h2');words('#advantage h2');words('blockquote');words('#contact h2');words('.say');
      var lead=SplitText.create('#about .lead',{type:'words'});
      gsap.fromTo(lead.words,{opacity:.18},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#about .lead',start:'top 85%',end:'top 45%',scrub:true}});
      windowed($('.reveal'),'blob','square',{start:'top 92%',end:'top 22%'});
      gsap.from('.verbs li',{y:120,rotation:function(i){return (i-1)*7;},autoAlpha:0,duration:1.1,stagger:.13,ease:'back.out(1.5)',scrollTrigger:{trigger:'.verbs',start:'top 88%'}});

      /* six steps: the arrow draws itself and drops a card at each step */
      gsap.matchMedia().add('(min-width:981px)',function(){
        var t=gsap.timeline({scrollTrigger:{trigger:'.climb',start:'top 68%',end:'bottom 96%',scrub:.7}});
        t.fromTo('.run',{drawSVG:'0%'},{drawSVG:'100%',duration:10,ease:'none'},0)
          .from('.climb .head',{scale:0,transformOrigin:'50% 50%',duration:1,ease:'back.out(2)'},9.4).from('.climb img',{y:-170,rotation:40,autoAlpha:0,duration:1.6,ease:'bounce.out'},9.8);
        $$('.step').forEach(function(s,i){t.from(s.firstElementChild,{scale:.3,autoAlpha:0,y:s.classList.contains('up')?70:-70,rotation:i%2?9:-9,duration:1.5,ease:'back.out(1.9)'},.7+i*1.72);t.from('.dotn:nth-of-type('+(i+1)+')',{scale:0,transformOrigin:'50% 50%',duration:.7,ease:'back.out(3)'},.6+i*1.72);});
      });
      gsap.matchMedia().add('(max-width:980px)',function(){
        gsap.fromTo('.climb',{'--run':0},{'--run':1,ease:'none',scrollTrigger:{trigger:'.climb',start:'top 70%',end:'bottom 70%',scrub:true}});
        $$('.step').forEach(function(s,i){gsap.from(s.firstElementChild,{x:i%2?70:110,rotation:4,autoAlpha:0,duration:.9,ease:'back.out(1.5)',scrollTrigger:{trigger:s,start:'top 88%'}});});
      });
      gsap.from('.dial',{scale:.5,rotation:-120,autoAlpha:0,duration:1.6,ease:'power4.out',scrollTrigger:{trigger:'.dial',start:'top 85%'}});
      gsap.from('.caps li',{x:70,autoAlpha:0,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.caps',start:'top 85%'}});
      windowed($('.cut'),'blob','arch',{start:'top 90%',end:'top 28%',edge:'.port svg path',amp:5});
      gsap.fromTo('.contact>img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
      gsap.from('#form',{y:120,rotationX:-24,transformPerspective:1100,transformOrigin:'50% 100%',autoAlpha:0,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'#form',start:'top 88%'}});
      gsap.from('.ft img',{scale:.4,rotation:-20,autoAlpha:0,duration:1.2,ease:'back.out(1.6)',scrollTrigger:{trigger:'.ft',start:'top 85%'}});
      ScrollTrigger.sort();ScrollTrigger.refresh();
    });
  }

  /* ---------- Practices: panels open one by one, the badge morphs with them ---------- */
  var prac=$('#expertise'),panels=$$('.panel'),badge=$('#badge'),ICON=['cross','cap','brief','shield','bars','tower','gear'],pact=0,pt;
  function openPanel(i){
    if(i===pact)return;pact=i;panels.forEach(function(p,j){p.classList.toggle('on',i===j);p.querySelector('.tab').setAttribute('aria-expanded',i===j);});
    if(still)badge.setAttribute('d',SH[ICON[i]]);
    else{gsap.to(badge,{morphSVG:{shape:SH[ICON[i]],type:'rotational'},duration:.8,ease:'power3.inOut',overwrite:true});gsap.fromTo('.badge',{scale:.86},{scale:1,duration:.9,ease:'elastic.out(1,.5)',overwrite:true});}
  }
  badge.setAttribute('d',SH.cross);
  function goPanel(i){if(pt)scrollTo({top:pt.start+(pt.end-pt.start)*(i+.5)/7,behavior:still?'auto':'smooth'});else openPanel(i);}
  panels.forEach(function(p,i){
    p.querySelector('.tab').addEventListener('click',function(){goPanel(i);});
    p.addEventListener('focusin',function(){if(pt&&i!==pact)goPanel(i);else openPanel(i);});
  });
  if(!still)gsap.matchMedia().add('(min-width:981px) and (min-height:560px)',function(){
    prac.classList.add('pinned');prac.style.height='520vh';
    pt=ScrollTrigger.create({trigger:prac,start:'top top',end:'bottom bottom',onUpdate:function(s){openPanel(Math.min(6,Math.floor(s.progress*7)));}});
    return function(){prac.classList.remove('pinned');prac.style.height='';pt=null;};
  });

  /* ---------- 360 dial ---------- */
  var ring=$('#ring'),segs=$$('.seg'),caps=$$('#caps li'),adv=$('#advantage'),act=-1,D={a:0},goal=0,held=false;
  function drawWheel(){ring.setAttribute('transform','rotate('+D.a.toFixed(2)+' 300 300)');segs.forEach(function(s){var x=s.lastChild;x.setAttribute('transform','rotate('+(-D.a).toFixed(2)+' '+x.getAttribute('x')+' '+x.getAttribute('y')+')');});}
  function pick(i){
    if(i===act)return;var step=((i-(act<0?0:act))%8+12)%8-4;goal-=(act<0?i:step)*45;act=i;
    segs.forEach(function(s,j){s.classList.toggle('on',j===i);});caps.forEach(function(s,j){s.classList.toggle('on',j===i);s.firstChild.setAttribute('aria-expanded',j===i);});
    if(still){D.a=goal;drawWheel();}else gsap.to(D,{a:goal,duration:1.1,ease:'back.out(1.3)',overwrite:true,onUpdate:drawWheel});
  }
  segs.forEach(function(s,i){s.addEventListener('click',function(){held=true;pick(i);});});
  caps.forEach(function(s,i){s.firstChild.addEventListener('click',function(){held=true;pick(i);});});
  pick(0);
  if(!still)ScrollTrigger.create({trigger:adv,start:'top 28%',end:'bottom 58%',onUpdate:function(s){if(!held)pick(Math.min(7,Math.floor(s.progress*8)));},onToggle:function(s){if(!s.isActive)held=false;}});

  /* ---------- Videos: names come from js/videos.js; the photo stays until the video can play ---------- */
  var VID=window.NEXERA_VIDEOS||{};
  $$('[data-video]').forEach(function(box){
    var name=VID[box.getAttribute('data-video')],img=box.querySelector('img');if(!name||still)return;
    var v=d.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');
    v.preload='none';v.poster=img.src;v.setAttribute('aria-label',img.alt);v.style.cssText=img.style.cssText;
    v.addEventListener('error',function(){v.remove();});v.src='videos/'+name;img.insertAdjacentElement('afterend',v);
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
