/* ========== DESIGN TOKENS (monochrome light) ========== */
:root{
  color-scheme:light; --nav-bg:rgba(250,250,250,.92); --glass:rgba(255,255,255,.5); --glass-line:rgba(255,255,255,.75);
  --bg:#FAFAFA; --surface:#FFFFFF; --line:#E4E4E7;
  --ink:#09090B; --ink-2:#52525B;
  --chip:#F4F4F5; --chip-line:#D4D4D8;
  --r:3px;
  --sans:'Inter','Plus Jakarta Sans',system-ui,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,Menlo,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:92px}
body{font-family:var(--sans);background:var(--bg);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.mono{font-family:var(--mono)}
.muted{color:var(--ink-2)}
.sm{font-size:.8rem}
.body{max-width:60ch}

/* Blueprint grid backdrop for the hero */
.hero{border-bottom:1px solid var(--line)}
.hero-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;padding-top:140px;padding-bottom:96px;align-items:center}
h1{font-size:clamp(2.4rem,6vw,4.4rem);font-weight:800;letter-spacing:-.035em;line-height:1.02;margin:12px 0 16px}
.lead{font-size:1.2rem;font-weight:600;margin-bottom:12px}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 20px}
.links{display:flex;gap:20px;list-style:none;font-size:.85rem}
.links a{text-underline-offset:4px}

/* Spec sheet panel (title-block style) */
.spec{background:var(--surface);border:1px solid var(--ink);border-radius:var(--r)}
.spec-row{display:flex;justify-content:space-between;gap:16px;padding:12px 16px;border-bottom:1px solid var(--line);font-size:.9rem}
.spec-row:last-child{border-bottom:0}
.spec-row span:last-child{text-align:right;word-break:break-word}

/* Buttons */
.btn{display:inline-block;font:600 .9rem var(--sans);padding:12px 20px;border-radius:var(--r);border:1px solid var(--ink);text-decoration:none;cursor:pointer;transition:transform .15s,background .15s,color .15s}
.btn-dark{background:var(--ink);color:var(--bg)}
.btn-line{background:transparent;color:var(--ink)}
.btn:hover{transform:translateY(-2px)}
.btn-line:hover{background:var(--ink);color:var(--bg)}
.sm-btn{padding:9px 14px;font-size:.82rem;margin-top:auto}

/* Nav */
.nav{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:50;width:min(980px,calc(100% - 24px));background:var(--nav-bg);backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);border:1px solid var(--line);border-radius:99px;box-shadow:0 8px 30px rgba(9,9,11,.08);transition:box-shadow .3s}
.nav.scrolled{box-shadow:0 14px 44px rgba(9,9,11,.18)}
[data-theme="dark"] .nav{box-shadow:0 8px 30px rgba(0,0,0,.55)}
.nav .wrap{max-width:none;padding:0 10px 0 22px}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:54px}
.brand{font:800 1.1rem var(--mono);text-decoration:none;letter-spacing:.04em}
nav{display:flex;gap:28px}
nav a{font-size:.88rem;font-weight:500;color:var(--ink-2);text-decoration:none}
nav a:hover{color:var(--ink)}
.burger{display:none;background:none;border:0;width:40px;height:40px;cursor:pointer;position:relative}
.burger span{position:absolute;left:9px;right:9px;height:2px;background:var(--ink);transition:.2s}
.burger span:first-child{top:15px}.burger span:last-child{top:23px}
.burger[aria-expanded="true"] span:first-child{top:19px;transform:rotate(45deg)}
.burger[aria-expanded="true"] span:last-child{top:19px;transform:rotate(-45deg)}

/* Sections */
.sec{padding:96px 0}
.alt{background:color-mix(in srgb,var(--surface) 58%,transparent);border-block:1px solid var(--line)}
h2{font-size:clamp(1.6rem,3.4vw,2.3rem);font-weight:700;letter-spacing:-.025em;margin-bottom:40px}
h3{font-size:1.05rem;font-weight:600;line-height:1.35}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:24px;transition:box-shadow .2s,transform .2s,border-color .2s}
.alt .card{background:var(--bg)}
.card:hover{border-color:var(--chip-line);box-shadow:0 8px 24px rgba(9,9,11,.07);transform:translateY(-2px)}
.tag{display:inline-block;width:fit-content;background:var(--chip);border:1px solid var(--chip-line);border-radius:var(--r);padding:2px 8px;font-size:.72rem}

/* Timeline */

/* Projects */
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:32px}
.chip{font:500 .82rem var(--mono);background:var(--chip);color:var(--ink);border:1px solid var(--chip-line);border-radius:var(--r);padding:8px 14px;cursor:pointer;transition:.15s}
.chip:hover{border-color:var(--ink)}
.chip.active{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.project{padding:0;display:flex;flex-direction:column;overflow:hidden}
.project.hide{display:none}
.project.fade{animation:pop .3s ease}
@keyframes pop{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}
.frame{aspect-ratio:4/3;background:var(--chip) repeating-linear-gradient(45deg,transparent 0 10px,rgba(9,9,11,.03) 10px 11px);border-bottom:1px solid var(--line);display:grid;place-items:center;overflow:hidden}
.frame img{width:100%;height:100%;object-fit:cover}
.frame.noimg::after{content:"Drop CAD export here";font:.8rem var(--mono);color:var(--ink-2)}
.p-body{padding:20px;display:flex;flex-direction:column;gap:8px;flex:1}
.p-body .muted:last-of-type{margin-bottom:12px}
.empty{margin-top:8px}

/* Skills + certs + contact */
.skills,.certs,.contacts{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
.s-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:4px}
.gauge{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:16px}
.gauge i{height:10px;background:var(--chip);border:1px solid var(--chip-line)}
.gauge i.on{background:var(--ink);border-color:var(--ink)}
.cert{display:grid;gap:10px;align-content:start}
.copy{display:flex;flex-direction:column;gap:6px;text-align:left;cursor:pointer;font:inherit;color:inherit;width:100%}
.copy:hover{border-color:var(--ink)}
.contacts{margin-top:24px}
.foot{border-top:1px solid var(--line);padding:28px 0;text-align:center}

/* Modal */
.modal{position:fixed;inset:0;z-index:100;background:rgba(9,9,11,.72);display:grid;place-items:center;padding:20px;animation:pop .2s}
.modal[hidden]{display:none}
.modal-box{position:relative;background:var(--surface);border-radius:var(--r);max-width:1000px;width:100%;max-height:92vh;overflow:auto;display:grid;grid-template-columns:1.6fr 1fr}
.m-img{background:var(--chip);display:grid;place-items:center;min-height:260px}
.m-img img{width:100%;height:100%;object-fit:contain;max-height:80vh}
.m-info{padding:32px 28px;display:grid;gap:14px;align-content:start}
.m-info dl{display:grid;gap:2px}
.m-info dd{margin-bottom:10px}
.m-close{position:absolute;top:8px;right:12px;z-index:2;background:var(--surface);border:1px solid var(--ink);border-radius:var(--r);width:36px;height:36px;font-size:1.4rem;line-height:1;cursor:pointer}

/* Toast */
.toast{position:fixed;left:50%;bottom:32px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:10px 18px;border-radius:var(--r);font-size:.85rem;opacity:0;pointer-events:none;transition:.25s;z-index:200}
.toast.show{opacity:1;transform:translate(-50%,0)}

/* Scroll reveal */
.js .reveal{opacity:0;transform:translateY(14px);transition:opacity .6s,transform .6s}
.js .reveal.in{opacity:1;transform:none}

/* Responsive */
@media (max-width:860px){
  .hero-grid{grid-template-columns:1fr;padding-top:112px;gap:48px}
  .skills,.certs,.contacts{grid-template-columns:1fr}
  .modal-box{grid-template-columns:1fr}
  .burger{display:block}
  nav{position:absolute;top:calc(100% + 10px);left:0;right:0;flex-direction:column;gap:0;background:var(--surface);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 14px 40px rgba(9,9,11,.14);display:none}
  nav.open{display:flex}
  nav a{padding:16px 24px;border-top:1px solid var(--line)}
}
@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .js .reveal{opacity:1;transform:none}
}

/* ========== DARK MODE ========== */
[data-theme="dark"]{
  color-scheme:dark;
  --bg:#09090B; --surface:#141416; --line:#27272A;
  --ink:#FAFAFA; --ink-2:#A1A1AA;
  --chip:#1F1F23; --chip-line:#3F3F46;
  --nav-bg:rgba(9,9,11,.9);
  --glass:rgba(255,255,255,.07); --glass-line:rgba(255,255,255,.16);
}
[data-theme="dark"] .card:hover{box-shadow:0 8px 24px rgba(0,0,0,.5)}
.tools{display:flex;align-items:center;gap:4px}
/* Pill-shaped theme switch: knob shows a sun in light mode and a moon in dark mode */
.theme-btn{position:relative;width:60px;height:32px;padding:0;border-radius:99px;border:1px solid var(--chip-line);background:var(--chip);cursor:pointer;transition:background .25s,border-color .25s}
.theme-btn:hover{border-color:var(--ink)}
.theme-btn .knob{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;transition:transform .3s cubic-bezier(.4,0,.2,1)}
.theme-btn .knob svg{grid-area:1/1;transition:opacity .2s,transform .3s}
.theme-btn .i-moon{opacity:0;transform:rotate(-60deg) scale(.4)}
[data-theme="dark"] .theme-btn .knob{transform:translateX(28px)}
[data-theme="dark"] .theme-btn .i-sun{opacity:0;transform:rotate(60deg) scale(.4)}
[data-theme="dark"] .theme-btn .i-moon{opacity:1;transform:none}
nav a.nav-cta{color:var(--bg);background:var(--ink);padding:6px 14px;border-radius:var(--r);font-weight:600}
nav a.nav-cta:hover{color:var(--bg);opacity:.85}

/* ========== WORKS CAROUSEL (infinite swipe loop, soft edges) ========== */
.carousel{position:relative;margin-inline:-24px}
.grid{position:relative;overflow:hidden;height:420px;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;outline:none;perspective:1400px}
.grid.drag{cursor:grabbing}
.grid .project{position:absolute;top:12px;left:0;width:min(340px,80vw);border-radius:20px;box-shadow:0 2px 12px rgba(9,9,11,.06);transition:box-shadow .2s,border-color .2s;will-change:transform}
.grid img{-webkit-user-drag:none;pointer-events:none}
.project .btn,.project .sm-btn{border-radius:99px}
.car-ctrl{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 24px}
.car-btns{display:flex;gap:10px}
.car-btns button{width:44px;height:44px;border-radius:50%;border:1px solid var(--ink);background:transparent;color:var(--ink);font:1.1rem var(--mono);cursor:pointer;transition:.15s}
.car-btns button:hover:not(:disabled){background:var(--ink);color:var(--bg)}

/* ========== HIRE ME ========== */
.hire{background-color:var(--ink);color:var(--bg);border-radius:24px;padding:clamp(28px,6vw,64px);
  background-image:linear-gradient(rgba(128,128,128,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(128,128,128,.16) 1px,transparent 1px);background-size:40px 40px}
.hire .eyebrow{display:flex;align-items:center;gap:10px;font-size:.8rem;opacity:.8}
.hire .eyebrow::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--bg);animation:pulse 1.8s infinite}
@keyframes pulse{50%{opacity:.25}}
.hire h2{font-size:clamp(1.9rem,5vw,3.2rem);letter-spacing:-.03em;line-height:1.08;margin:16px 0;max-width:20ch}
.hire-text{max-width:56ch;opacity:.82}
.hire-points{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 0}
.hire-points li{border:1px solid rgba(128,128,128,.55);border-radius:99px;padding:5px 12px;font-size:.78rem}
.hire .btn-hire{background:var(--bg);color:var(--ink);border-color:var(--bg);font-size:1rem;padding:15px 30px}
.hire .btn-ghost{background:transparent;color:var(--bg);border-color:rgba(128,128,128,.75)}
.hire .btn-ghost:hover{background:var(--bg);color:var(--ink)}
.hire-or{margin:28px 0 10px;opacity:.65}
.hire .contacts{margin-top:0}
.hire .copy{background:transparent;color:var(--bg);border-color:rgba(128,128,128,.55)}
.hire .copy:hover{border-color:var(--bg);box-shadow:none}
.hire .copy .muted{color:inherit;opacity:.65}
@media (max-width:860px){
  nav a.nav-cta{background:none;color:var(--ink);border-radius:0;padding:16px 24px;font-weight:700}
  nav a.nav-cta:hover{color:var(--ink)}
}


/* ========== 3D MOSAIC BACKGROUND ========== */
#bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}

/* ========== INTERACTIVE PORTRAIT (big, right side) ========== */
.stage{position:relative;width:min(440px,100%);aspect-ratio:1;margin-left:auto;perspective:900px;touch-action:pan-y}
.orbit{position:absolute;inset:0;border-radius:50%;border:1px dashed var(--chip-line);animation:spin 50s linear infinite}
.orbit::after{content:"";position:absolute;top:-4px;left:50%;width:8px;height:8px;border-radius:50%;background:var(--ink)}
@keyframes spin{to{transform:rotate(360deg)}}
.photo-wrap{position:absolute;inset:6%;border-radius:50%;overflow:hidden;background:var(--chip);border:1px solid var(--ink);box-shadow:0 28px 60px rgba(9,9,11,.2);
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s ease-out}
.photo-wrap::after{content:"";position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--gx,50%) var(--gy,25%),rgba(255,255,255,.45),transparent 55%)}
.portrait{display:block;width:100%;height:100%;object-fit:cover;object-position:center top;filter:grayscale(1) contrast(1.05);
  transform:scale(1.08) translate(calc(var(--px,0)*-10px),calc(var(--py,0)*-10px));transition:filter .5s,transform .3s ease-out}
.stage:hover .portrait{filter:grayscale(0) contrast(1)}
.fact{position:absolute;z-index:2;display:flex;flex-direction:column;gap:2px;padding:10px 14px;border-radius:12px;font-size:.82rem;font-weight:600;
  background:var(--nav-bg);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid var(--line);box-shadow:0 10px 30px rgba(9,9,11,.12);
  transform:translate3d(calc(var(--px,0)*var(--d)*1px),calc(var(--py,0)*var(--d)*1px),0);transition:transform .3s ease-out;animation:floaty 6s ease-in-out infinite}
.fact small{font:400 .64rem var(--mono);color:var(--ink-2);text-transform:uppercase;letter-spacing:.08em}
@keyframes floaty{50%{translate:0 -8px}}
.f1{left:-4%;top:10%}
.f2{right:-6%;top:34%;animation-delay:-2s}
.f3{left:0;bottom:8%;animation-delay:-4s}
.f4{right:2%;bottom:0;animation-delay:-1s}
@media (max-width:860px){
  .stage{width:min(330px,84vw);margin:0 auto}
  .fact{padding:8px 11px;font-size:.74rem}
  .f1{left:-6%}.f2{right:-8%}
}


/* ========== GLASS CAROUSEL CARDS ========== */
.grid .project{background:linear-gradient(145deg,var(--glass),color-mix(in srgb,var(--glass) 40%,transparent));
  backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);
  border:1px solid var(--glass-line);box-shadow:0 16px 44px rgba(9,9,11,.14),inset 0 1px 0 rgba(255,255,255,.55)}
.grid .project::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.32) 0,transparent 40%)}
[data-theme="dark"] .grid .project{box-shadow:0 16px 44px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12)}
[data-theme="dark"] .grid .project::after{background:linear-gradient(115deg,rgba(255,255,255,.1) 0,transparent 40%)}
.grid .project .frame{background-color:rgba(128,128,128,.14);border-bottom-color:var(--glass-line)}

/* ========== SKILLS: bento grid + sweeping beam border ========== */
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.s3{grid-column:span 2}.s2{grid-column:span 3}
.beam{position:relative;overflow:hidden;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:24px;transition:transform .3s,box-shadow .3s}
.beam > *{position:relative;z-index:1}
.beam::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;
  background:conic-gradient(from var(--a),transparent 0deg 240deg,color-mix(in srgb,var(--ink) 30%,transparent) 310deg,var(--ink) 352deg,transparent 360deg);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  animation:beam 6s linear infinite;animation-delay:calc(var(--i,0) * -1.3s)}
.beam::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;
  background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--ink) 9%,transparent),transparent 65%)}
.beam:hover{transform:translateY(-4px);box-shadow:0 14px 34px rgba(9,9,11,.12)}
.beam:hover::before{animation-duration:2.6s}
.beam:hover::after{opacity:1}
[data-theme="dark"] .beam:hover{box-shadow:0 14px 34px rgba(0,0,0,.5)}
@keyframes beam{to{--a:360deg}}
.logo{width:48px;height:48px;border-radius:12px;background:var(--chip);border:1px solid var(--chip-line);display:grid;place-items:center;margin-bottom:16px;color:var(--ink)}
.logo img{width:26px;height:26px;object-fit:contain;filter:brightness(0)}            /* any logo becomes a one-colour silhouette */
[data-theme="dark"] .logo img{filter:brightness(0) invert(1)}
.logo svg{width:24px;height:24px}
.logo.nologo img{display:none}
.logo.nologo::after{content:attr(data-abbr);font:600 .85rem var(--mono)}
.gauge{margin-top:16px}

/* certificate popup */
.cert-box{position:relative;background:var(--surface);border-radius:var(--r);max-width:920px;width:100%;max-height:92vh;overflow:auto;padding:12px}
.cert-box img{display:block;width:100%;max-height:78vh;object-fit:contain;background:var(--chip)}
.c-cap{padding:16px 8px 6px;display:grid;gap:4px}
@media (max-width:860px){.bento{grid-template-columns:1fr}.s3,.s2{grid-column:auto}}

/* Works section: no tinted panel, so the glass cards have the 3D mosaic behind them to frost */
#projects.alt{background:none;border-block-color:transparent}


/* =====================================================================
   DARK SPACE THEME  (site is dark-only now)
   ===================================================================== */
body{background:radial-gradient(ellipse 80% 60% at 75% 0%,rgba(255,255,255,.07),transparent 60%),radial-gradient(ellipse 60% 50% at 8% 100%,rgba(255,255,255,.045),transparent 60%),var(--bg);background-attachment:fixed}
#stars{position:fixed;inset:0;width:100%;height:100%;z-index:-2;pointer-events:none}
/* mosaic fades out toward the edges so it melts into the stars */
#bg{-webkit-mask-image:radial-gradient(ellipse 95% 85% at 50% 45%,#000 25%,transparent 100%);mask-image:radial-gradient(ellipse 95% 85% at 50% 45%,#000 25%,transparent 100%)}

/* arrow icon for buttons and links */
.arr{display:inline-flex;align-items:center;gap:10px}
.arr::after{content:"";width:13px;height:13px;flex:none;background:currentColor;transition:transform .2s;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 17L17 7M8 7h9v9'/%3E%3C/svg%3E") center/contain no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 17L17 7M8 7h9v9'/%3E%3C/svg%3E") center/contain no-repeat}
.arr:hover::after{transform:translate(2px,-2px)}
.btn.pill{border-radius:99px;padding:15px 26px;gap:14px}
.btn-line.pill{border-color:var(--chip-line);background:rgba(255,255,255,.04);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.btn-line.pill:hover{background:var(--ink);color:var(--bg)}

/* floating header: MMB left, link pill centred, Hire Me right */
.nav{top:0;left:0;right:0;width:auto;transform:none;background:none;border:0;border-radius:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none}
.nav.scrolled,[data-theme="dark"] .nav{box-shadow:none}
.nav::before{content:"";position:absolute;inset:0 0 -24px;background:linear-gradient(var(--bg),transparent);opacity:0;transition:opacity .3s;pointer-events:none}
.nav.scrolled::before{opacity:.8}
.nav .wrap{max-width:1360px;padding:0 28px}
.nav-in{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:auto;padding-block:16px}
.brand{justify-self:start;pointer-events:auto;font:800 1.55rem var(--sans);letter-spacing:-.03em}
.brand span{color:var(--ink-2)}
.nav nav{display:flex;gap:4px;padding:6px;background:var(--nav-bg);border:1px solid var(--chip-line);border-radius:99px;backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);pointer-events:auto}
.nav nav a{padding:9px 16px;border-radius:99px;transition:background .2s,color .2s}
.nav nav a:hover{background:rgba(255,255,255,.09);color:var(--ink)}
.nav nav .m-only{display:none}
.tools{justify-self:end;pointer-events:auto}
.nav-hire{padding:11px 22px;gap:12px;font-size:.88rem}

/* hero */
.hero{border-bottom-color:transparent}
.hero-grid{padding-top:150px}
.avail{display:inline-flex;align-items:center;gap:10px;padding:9px 16px;border:1px solid var(--chip-line);border-radius:99px;background:rgba(255,255,255,.04);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.avail::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ink);animation:pulse 1.8s infinite}
h1{font-size:clamp(3rem,7.4vw,5.6rem);line-height:1;margin:26px 0 22px}
.grad{background:linear-gradient(180deg,#FAFAFA 10%,#8B8B94 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{margin-bottom:16px}
.hero-left .cta{margin:32px 0 26px}
.links a.arr{text-decoration:none;gap:6px;color:var(--ink-2)}
.links a.arr:hover{color:var(--ink)}
.hero-right{display:flex;flex-direction:column;align-items:center;gap:22px;width:min(460px,100%);margin-left:auto}
.hero-right .stage{width:100%;margin:0}
.tagline{display:flex;align-items:center;gap:14px;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}
.tagline::before{content:"";width:34px;height:1px;background:var(--ink-2)}
.loc{font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}

@media (max-width:860px){
  .nav-in{grid-template-columns:1fr auto}
  .nav-hire{display:none}
  .nav nav{display:none;position:absolute;top:calc(100% - 4px);left:12px;right:12px;flex-direction:column;gap:0;padding:6px;border-radius:20px;background:var(--surface)}
  .nav nav.open{display:flex}
  .nav nav a{padding:14px 18px;border-top:0}
  .nav nav .m-only{display:block;background:var(--ink);color:var(--bg);text-align:center;margin-top:4px}
  .nav nav .m-only:hover{background:var(--ink);color:var(--bg)}
  .burger{background:var(--nav-bg);border:1px solid var(--chip-line);border-radius:50%;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
  .hero-grid{padding-top:112px}
  .hero-right{margin:0 auto;width:100%}
  .hero-right .stage{width:min(330px,84vw)}
  h1{margin-top:20px}
}

/* the spinning ring's bounding box must never create sideways scrolling on phones */
.hero{overflow-x:clip}


/* ========== CERTIFICATIONS (Figma layout) ========== */
.cred-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:36px}
.cred-head h2{margin-bottom:12px}
.cred-sub{color:var(--ink-2);font-size:1rem;max-width:60ch}
.cred-tools{display:flex;align-items:center;gap:18px;padding-bottom:6px}
.cred-count{font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.cred-nav{display:flex;gap:8px}
.cred-nav[hidden]{display:none}
.cred-nav button{width:38px;height:38px;border-radius:50%;border:1px solid var(--chip-line);background:transparent;color:var(--ink);font:1rem var(--mono);cursor:pointer;transition:.15s}
.cred-nav button:hover:not(:disabled){background:var(--ink);color:var(--bg);border-color:var(--ink)}
.cred-nav button:disabled{opacity:.3;cursor:default}

/* the row: shares the width evenly (up to 3 across); more cards than that slide sideways, with no empty space */
.cred-track{--per:3;--gap:24px;display:grid;grid-auto-flow:column;gap:var(--gap);overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;outline:none;
  grid-auto-columns:calc((100% - (min(var(--n,3),var(--per)) - 1) * var(--gap)) / min(var(--n,3),var(--per)))}
.cred-track::-webkit-scrollbar{display:none}
.cred-track.drag{scroll-snap-type:none;cursor:grabbing;user-select:none}
.cred{display:flex;flex-direction:column;scroll-snap-align:start;min-height:448px;padding:15px 15px 17px;background:#141416;border:1px solid #3f3f46;border-radius:18px;transition:border-color .25s,transform .25s}
.cred[data-img]{cursor:pointer}
.cred[data-img]:hover,.cred[data-img]:focus-visible{border-color:#71717a;transform:translateY(-3px)}
.cred-preview{height:210px;border-radius:8px;background:#202022;overflow:hidden;display:grid;place-items:center}
.cred-preview img{width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;user-select:none}
.cred-preview.noimg img{display:none}
.cred-preview.noimg::after{content:"Certificate photo";font:.8rem var(--mono);color:var(--ink-2)}
.cred-preview.type{background:#1b1b1f;place-items:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:20px 24px}
.cred-preview.type small{font:600 .75rem var(--sans);letter-spacing:.06em;color:#a1a1aa}
.cred-preview.type strong{font:600 4rem/1 var(--sans);letter-spacing:-.03em;color:#fafafa}
.cred-preview.type span{font:500 1.06rem/1.45 var(--sans);color:#a1a1aa}
.cred-meta{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:14px 8px 12px}
.cred-cat{font:600 .625rem var(--sans);letter-spacing:.06em;text-transform:uppercase;color:#a1a1aa}
.cred-year{flex:none;background:#27272a;border-radius:6px;padding:4px 8px;font:500 .6875rem/16px var(--sans);color:#fafafa}
.cred h3{margin:0 8px;font-size:1.25rem;line-height:1.3;font-weight:600;color:#fafafa;min-height:2.6em}
.cred-org{margin:auto 8px 0;padding-top:30px;font-size:.8125rem;line-height:1.4;color:#a1a1aa}
.cred-action{display:flex;justify-content:space-between;align-items:center;margin:20px 8px 0;padding-top:12px;border-top:1px solid #3f3f46;font-size:.8125rem;font-weight:500;color:#fafafa}
.cred-action.off{color:#a1a1aa}
.cred-action .ico{width:16px;height:16px;background:currentColor;transition:transform .2s;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 17L17 7M8 7h9v9'/%3E%3C/svg%3E") center/contain no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 17L17 7M8 7h9v9'/%3E%3C/svg%3E") center/contain no-repeat}
.cred[data-img]:hover .ico{transform:translate(2px,-2px)}
.cred-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:36px;padding-top:22px;border-top:1px solid var(--line);font-size:.8rem;color:var(--ink-2)}
.cred-foot a{color:var(--ink);text-decoration:none;font-weight:500}
@media (max-width:1000px){.cred-track{--per:2}}
@media (max-width:640px){.cred-track{--per:1.12;--gap:16px}.cred{min-height:0}.cred-preview.type strong{font-size:3.4rem}}




/* ========== WORK EXPERIENCE (Figma layout) ========== */
.xp-head{display:flex;flex-direction:column;gap:16px;margin-bottom:36px}
.xp-head h2{margin:0}
.xp-eyebrow{font:600 .6875rem/1.4 var(--sans);letter-spacing:2.5px;text-transform:uppercase;color:#ababab}
.xp{display:flex;flex-direction:column;gap:24px}
.xp-item{position:relative;display:grid;grid-template-columns:194px 12px minmax(0,1fr);column-gap:24px;align-items:start}
.xp-item:not(:last-child)::after{content:"";position:absolute;left:224px;top:36px;bottom:-60px;width:1px;background:#484848}   /* line joins one marker to the next */
.xp-date{display:flex;flex-direction:column;gap:8px;padding-top:24px}
.xp-when{font:500 .875rem/20px var(--sans);color:#c5c5c5}
.xp-date.now .xp-when{color:#ebebeb}
.xp-loc{font:400 .75rem/17px var(--sans);color:#a5a5a5}
.xp-mark{position:relative;z-index:1;box-sizing:border-box;width:12px;height:12px;margin-top:30px;border-radius:3px;border:1px solid #999;background:#161616}
.xp-mark.now{background:#f0f0f0}
.xp-card{display:flex;flex-direction:column;gap:18px;padding:24px 28px;background:#151515;border:1px solid #2d2d2d;border-radius:14px;transition:border-color .25s}
.xp-card.now{border-color:#3b3b3b}
.xp-card:hover{border-color:#52525b}
.xp-role h3{font:600 1.1875rem/27px var(--sans);color:#f2f2f2}
.xp-role p{margin-top:4px;font:400 .875rem/20px var(--sans);color:#aaa}
.xp-list{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none}
.xp-list li{position:relative;padding-left:21px;font:400 .9375rem/24px var(--sans);color:#bbb}
.xp-list li::before{content:"\2022";position:absolute;left:0;color:#777}
.xp-link{margin-top:-4px;font-size:.85rem}
.xp-link a{color:#f2f2f2;text-decoration:none;font-weight:500}
@media (max-width:860px){
  .xp-item{grid-template-columns:12px minmax(0,1fr);column-gap:16px}
  .xp-item:not(:last-child)::after{left:6px;top:10px;bottom:-34px}
  .xp-date{grid-column:2;grid-row:1;padding:0 0 10px}
  .xp-mark{grid-column:1;grid-row:1;margin-top:4px}
  .xp-card{grid-column:2;grid-row:2;padding:20px}
}
