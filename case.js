'use strict';
(() => {
  const projects = [
  [
    "hisense-c3.html",
    "海信 C3 系列"
  ],
  [
    "hisense.html",
    "海信社媒制作"
  ],
  [
    "hisense-store.html",
    "海信门店大屏"
  ],
  [
    "imagegen.html",
    "商业海报与主视觉"
  ],
  [
    "ad.html",
    "心力价签"
  ],
  [
    "prism.html",
    "AI 点亮创意棱镜"
  ],
  [
    "skip-launch/",
    "跳格 SKIP"
  ],
  [
    "worry.html",
    "烦恼收容所"
  ],
  [
    "shanhai.html",
    "山海志"
  ],
  [
    "motion.html",
    "山海志 · 动态演绎"
  ],
  [
    "bkb.html",
    "Black King Bar"
  ],
  [
    "deadlock/#city",
    "Deadlock 城市图鉴"
  ],
  [
    "silent-altitude.html",
    "静默海拔"
  ],
  [
    "ui-design.html",
    "灵屿、观星与 Nebula"
  ],
  [
    "subtext.html",
    "话里有话"
  ],
  [
    "chisuanbian.html",
    "吃随便"
  ],
  [
    "sound-between/",
    "声隙 Sound Between"
  ],
  [
    "personal.html",
    "个人短片集"
  ],
  [
    "music.html",
    "人声与配乐"
  ]
];
  const index = projects.findIndex(([path]) => path === location.pathname.split('/').pop());
  const next = projects[(index+1)%projects.length];
  const back = document.querySelector('.nav__back');
  if (back) {
    const target = new URL('index.html#projects', location.href);
    if (document.referrer) {
      const from = new URL(document.referrer);
      if (from.origin === location.origin && (from.pathname === '/' || from.pathname === '/index.html')) {
        for (const key of ['type','view']) {
          if (from.searchParams.has(key)) target.searchParams.set(key,from.searchParams.get(key));
        }
      }
    }
    back.href = target.href;
    back.textContent = '← 作品索引';
  }
  const link = document.createElement('a');
  link.className = 'case-next';
  link.href = next[0];
  const text = document.createElement('div');
  const label = document.createElement('small');
  label.textContent = '下一个项目  /  NEXT PROJECT';
  const title = document.createElement('strong');
  title.textContent = next[1];
  text.append(label,title);
  const arrow = document.createElement('span');
  arrow.textContent = '↗';
  link.append(text,arrow);
  const footer = document.querySelector('body > footer');
  if (footer) footer.before(link); else document.body.append(link);

  const progress=document.createElement('div');progress.className='case-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);


  let ticking=false;const onScroll=()=>{if(!ticking){requestAnimationFrame(()=>{const length=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${length>0?scrollY/length:0})`;ticking=false;});ticking=true;}};


  addEventListener('scroll',onScroll,{passive:true});onScroll();


  const dialog=document.createElement('dialog');dialog.className='lightbox';dialog.setAttribute('aria-label','查看作品大图');


  dialog.innerHTML='<header><span id="lightbox-title"></span><button type="button" autofocus>关闭 ×</button></header><img alt="">';document.body.append(dialog);


  const image=dialog.querySelector('img'),caption=dialog.querySelector('span');let opener;


  const close=()=>dialog.close();dialog.querySelector('button').addEventListener('click',close);


  dialog.addEventListener('click',e=>{if(e.target===dialog)close();});


  dialog.addEventListener('close',()=>{document.body.style.overflow='';if(opener)opener.focus();});


  document.querySelectorAll('main img, section img').forEach(img=>{


    if(img.closest('a,button,.lb,.lightbox'))return;


    // Existing gallery scripts keep their own interactions.


    if(img.hasAttribute('onclick')||img.closest('[onclick]'))return;


    const button=document.createElement('button');button.className='media-open';button.type='button';button.setAttribute('aria-label','放大查看：'+(img.alt||'项目图片'));img.before(button);button.append(img);


    button.addEventListener('click',()=>{opener=button;image.src=img.currentSrc||img.src;image.alt=img.alt||'项目作品';caption.textContent=img.alt||'PROJECT DETAIL';dialog.showModal();document.body.style.overflow='hidden';});


  });


})();


