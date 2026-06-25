/* CURSOR */
(function(){
  const dot=document.getElementById('cursor-dot');
  const ring=document.getElementById('cursor-ring');
  const trailWrap=document.getElementById('cursor-trail-wrap');
  if(!dot||!ring)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    dot.style.left=mx+'px';dot.style.top=my+'px';
    const s=document.createElement('div');
    s.className='ct-spark';
    const sz=Math.random()*5+2;
    const cols=['#2D7EFF','#7B5FFF','#00C8FF','#FF3CAC'];
    s.style.cssText=`width:${sz}px;height:${sz}px;left:${mx}px;top:${my}px;transform:translate(-50%,-50%);background:${cols[Math.floor(Math.random()*cols.length)]};`;
    trailWrap.appendChild(s);
    setTimeout(()=>s.remove(),600);
  });
  function animRing(){rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animRing);}
  animRing();
  document.querySelectorAll('a,button,.sk,.hst,.info-card,.cert-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{ring.style.width='56px';ring.style.height='56px';ring.style.borderColor='#00C8FF';dot.style.transform='translate(-50%,-50%) scale(0.6)';});
    el.addEventListener('mouseleave',()=>{ring.style.width='38px';ring.style.height='38px';ring.style.borderColor='rgba(45,126,255,0.6)';dot.style.transform='translate(-50%,-50%) scale(1)';});
  });
  document.addEventListener('mouseleave',()=>{dot.style.opacity='0';ring.style.opacity='0';});
  document.addEventListener('mouseenter',()=>{dot.style.opacity='1';ring.style.opacity='1';});
})();

/* TYPED */
(function(){
  const el=document.getElementById('typed');if(!el)return;
  const words=['Data Analyst','Power BI Developer','ETL Engineer','BI Consultant','AI & ML Enthusiast','Power Apps Developer'];
  let wi=0,ci=0,del=false;
  function type(){
    const w=words[wi];
    el.textContent=del?w.slice(0,ci--):w.slice(0,ci++);
    if(!del&&ci>w.length){setTimeout(()=>{del=true;},1400);setTimeout(type,80);return;}
    if(del&&ci<0){del=false;wi=(wi+1)%words.length;ci=0;}
    setTimeout(type,del?45:90);
  }
  type();
})();

/* PARTICLES */
(function(){
  const cols=['#2D7EFF','#7B5FFF','#00C8FF','#FF3CAC','#4B9FFF'];
  for(let i=0;i<22;i++){
    const p=document.createElement('div');p.className='particle';
    const sz=Math.random()*4+2;
    p.style.cssText=`width:${sz}px;height:${sz}px;background:${cols[Math.floor(Math.random()*cols.length)]};left:${(Math.random()*100).toFixed(1)}%;--dur:${(Math.random()*14+8).toFixed(1)}s;--delay:${(Math.random()*10).toFixed(1)}s;--drift:${((Math.random()-0.5)*120).toFixed(0)}px;opacity:0.5;`;
    document.body.appendChild(p);
  }
})();

/* SPARKLINE */
(function(){
  const svg=document.getElementById('sparklineSvg');if(!svg)return;
  const pts=[10,35,20,50,30,15,45,25,55,35,20,50];
  const w=70,h=30,step=w/(pts.length-1);
  const mn=Math.min(...pts),mx2=Math.max(...pts),range=mx2-mn||1;
  const coords=pts.map((p,i)=>[i*step,h-((p-mn)/range)*(h-4)+2]);
  const d='M'+coords.map(c=>c.join(',')).join(' L');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke','#00C8FF');
  path.setAttribute('stroke-width','2');path.setAttribute('stroke-linecap','round');
  path.style.cssText='stroke-dasharray:200;stroke-dashoffset:200;animation:drawLine 2s ease forwards 1s;';
  svg.appendChild(path);
  const st=document.createElement('style');st.textContent='@keyframes drawLine{to{stroke-dashoffset:0}}';
  document.head.appendChild(st);
})();

/* SCROLL REVEAL */
(function(){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target);}
  }),{threshold:0.07});
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.stagger').forEach(el=>obs.observe(el));
})();

/* PROJECT ACCORDION */
function tp(el){const was=el.classList.contains('open');document.querySelectorAll('.pi').forEach(p=>p.classList.remove('open'));if(!was)el.classList.add('open');}

/* FILTER */
function fp(cat,btn){
  document.querySelectorAll('.pf').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
  document.querySelectorAll('.pi').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat.includes(cat))?'':'none';});
}

/* CERT TABS */
function switchTab(id,btn){
  document.querySelectorAll('.ct-btn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
  document.querySelectorAll('.cert-tab-panel').forEach(p=>p.classList.remove('active'));
  const panel=document.getElementById('tab-'+id);panel.classList.add('active');
  panel.querySelectorAll('.stagger').forEach(s=>{s.classList.remove('vis');setTimeout(()=>s.classList.add('vis'),50);});
}

/* ACTIVE NAV + SCROLL TOP */
(function(){
  const secs=document.querySelectorAll('section[id]');
  window.addEventListener('scroll',()=>{
    let cur='';secs.forEach(s=>{if(window.scrollY>=s.offsetTop-130)cur=s.id;});
    document.querySelectorAll('.nav-links a').forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+cur);});
    const btn=document.getElementById('scrollTopBtn');if(btn)btn.classList.toggle('show',window.scrollY>400);
  });
})();

/* NAV CLOSE */
document.querySelectorAll('.nav-links a').forEach(a=>{a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open'));});

/* MOUSE ORB */
document.addEventListener('mousemove',e=>{const o=document.querySelector('.go3');if(o){o.style.left=(e.clientX-175)+'px';o.style.top=(e.clientY-175)+'px';}});

/* TILT */
document.querySelectorAll('.sk').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;card.style.transform=`translateY(-8px) rotateX(${(-y/r.height*10).toFixed(1)}deg) rotateY(${(x/r.width*10).toFixed(1)}deg)`;});
  card.addEventListener('mouseleave',()=>{card.style.transform='';});
});

/* ===== EMAILJS CONTACT FORM =====
   PASTE YOUR CREDENTIALS BELOW (get these from https://dashboard.emailjs.com/admin)
   1. EMAILJS_PUBLIC_KEY  -> Account > General > Public Key
   2. EMAILJS_SERVICE_ID  -> Email Services > your Gmail service ID
   3. EMAILJS_TEMPLATE_ID -> Email Templates > your template ID
   Your EmailJS template should have variables: {{from_name}}, {{from_email}}, {{message}}
*/
const EMAILJS_PUBLIC_KEY  = "UgGZK4ccu0WNziqpW";
const EMAILJS_SERVICE_ID  = "service_vm2wgbl";
const EMAILJS_TEMPLATE_ID = "template_bdw16nv";

(function(){
  if(window.emailjs){emailjs.init(EMAILJS_PUBLIC_KEY);}
  const form=document.getElementById('contactForm');if(!form)return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=form.querySelector('.cf-submit');
    const name=form.querySelector('#cf-name').value.trim();
    const email=form.querySelector('#cf-email').value.trim();
    const msg=form.querySelector('#cf-msg').value.trim();
    if(!name||!email||!msg){alert('Please fill all fields!');return;}

    const originalText=btn.innerHTML;
    btn.innerHTML='⏳ Sending...';btn.disabled=true;

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: name,
      from_email: email,
      message: msg,
      to_email: 'sridharanparthiban28@gmail.com'
    }).then(()=>{
      btn.innerHTML='✅ Message Sent!';btn.style.background='#10b981';btn.disabled=false;
      setTimeout(()=>{btn.innerHTML=originalText;btn.style.background='';form.reset();},3000);
    }).catch((err)=>{
      console.error('EmailJS error:', err);
      btn.innerHTML='❌ Failed — Try Again';btn.style.background='#ef4444';btn.disabled=false;
      setTimeout(()=>{btn.innerHTML=originalText;btn.style.background='';},3000);
    });
  });
})();

function scrollTop(){window.scrollTo({top:0,behavior:'smooth'});}
