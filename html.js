// Oyunun tamamı. Worker bunu doğrudan sunar — ayrı klasöre gerek yok.
export const HTML = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#0d3b2e">
<title>101 Okey</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --felt:#0f4638; --felt-dk:#072a21;
  --wal:#4b3020; --wal-dk:#23150a; --wal-lt:#6b4529;
  --brass:#c9a227; --brass-dk:#8a6a17; --brass-lt:#eed596;
  --bone:#fffdf6; --ink:#17191c;
  --ok:#3fae6a; --no:#b8382f; --pr:#3f7fd0;
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow:hidden;user-select:none;-webkit-user-select:none;
  overscroll-behavior:none;color:#ece6d8;background:#04150f;
  font-family:'Manrope',system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-weight:600}
#stage{position:fixed;top:0;left:0;width:var(--aw);height:var(--ah);overflow:hidden;
  transform-origin:top left}
body.rot #stage{transform:rotate(90deg) translateY(-100%)}
.caps{font-size:calc(var(--ah)*.022);letter-spacing:.13em;text-transform:uppercase;font-weight:800}
#app{display:flex;flex-direction:column;height:100%;
  background:
    radial-gradient(120% 92% at 50% 30%,rgba(255,255,255,.055),transparent 62%),
    repeating-linear-gradient(45deg,rgba(255,255,255,.016) 0 2px,transparent 2px 4px),
    repeating-linear-gradient(-45deg,rgba(0,0,0,.055) 0 2px,transparent 2px 4px),
    linear-gradient(180deg,#12503f 0%,#0e4235 46%,#072a21 100%)}

/* ---------- ÜST ŞERİT ---------- */
#hud{flex:0 0 auto;display:flex;align-items:stretch;gap:6px;
  padding:calc(var(--ah)*.016) calc(var(--ah)*.026);background:linear-gradient(#00000059,#0000)}
#hud .btn{display:flex;align-items:center;justify-content:center;min-width:calc(var(--ah)*.075);
  background:linear-gradient(180deg,#ffffff17,#ffffff09);border:1px solid #ffffff1f;
  color:var(--brass-lt);border-radius:8px;font-size:calc(var(--ah)*.036);font-weight:800}
#hud .btn:active{background:#ffffff26}
#handTag{display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:0 calc(var(--ah)*.022);border-radius:8px;background:#00000047;border:1px solid #ffffff12;
  color:var(--brass-lt);opacity:.85;line-height:1.15}
#handTag b{font-family:'Archivo',system-ui;font-size:calc(var(--ah)*.031);letter-spacing:0}
#scores{display:flex;flex:1;background:#00000047;border:1px solid #ffffff12;
  border-radius:9px;overflow:hidden}
.sc{flex:1;padding:calc(var(--ah)*.008) 2px calc(var(--ah)*.014);text-align:center;position:relative;
  border-left:1px solid #ffffff12}
.sc:first-child{border-left:none}
.sc .n{display:block;font-size:calc(var(--ah)*.021);letter-spacing:.1em;text-transform:uppercase;
  opacity:.58;font-weight:800}
.sc b{display:block;font-family:'Archivo',system-ui;font-size:calc(var(--ah)*.038);font-weight:800;line-height:1.1}
.sc .s{display:block;font-size:calc(var(--ah)*.019);letter-spacing:.09em;text-transform:uppercase;
  opacity:.45;font-weight:700}
.sc.opn .s{color:#8fe0ae;opacity:.9}
.sc.t0::before,.sc.t1::before{content:"";position:absolute;top:0;left:18%;right:18%;height:2px}
.sc.t0::before{background:var(--brass)}
.sc.t1::before{background:var(--pr)}
.sc.act{background:linear-gradient(180deg,rgba(201,162,39,.2),rgba(201,162,39,.05))}
.sc.act::after{content:"";position:absolute;left:16%;right:16%;bottom:0;height:2px;
  background:linear-gradient(90deg,transparent,var(--brass),transparent)}

/* ---------- MASA (yatay bant) ---------- */
#table{flex:1;min-height:0;display:flex;align-items:stretch;justify-content:center;
  gap:calc(var(--ah)*.035);padding:calc(var(--ah)*.02) calc(var(--ah)*.03)}
.seat{display:flex;flex-direction:column;align-items:center;gap:calc(var(--ah)*.012);
  min-width:0;padding:calc(var(--ah)*.012) calc(var(--ah)*.022);border-radius:11px;
  border:1px solid transparent}
.seat.turn{background:linear-gradient(180deg,rgba(201,162,39,.16),rgba(201,162,39,.02));
  border-color:rgba(201,162,39,.45);box-shadow:0 0 18px rgba(201,162,39,.16)}
.seat .who{text-align:center;line-height:1.25;white-space:nowrap}
.seat .who b{display:block;font-size:calc(var(--ah)*.036);font-weight:800}
.seat.turn .who b{color:var(--brass-lt)}
.seat .who span{display:block;font-size:calc(var(--ah)*.024);opacity:.5;font-weight:700}
.seat .who i{display:block;font-style:normal;font-size:calc(var(--ah)*.021);color:#8fe0ae;
  text-transform:uppercase;letter-spacing:.1em;font-weight:800}
.zw{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.zw>*{height:100%;width:auto;aspect-ratio:.72;max-height:100%}
.seat .lbl{font-size:calc(var(--ah)*.021);letter-spacing:.11em;text-transform:uppercase;
  opacity:.5;font-weight:800;white-space:nowrap}
.seat .lbl b{font-family:'Archivo',system-ui;color:var(--brass-lt);letter-spacing:0}
.zone{border-radius:7px;position:relative;background:rgba(0,0,0,.24);border:1px solid rgba(0,0,0,.4);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.5),inset 0 -1px 0 rgba(255,255,255,.05)}
.zone.live{box-shadow:inset 0 2px 6px #0008,0 0 0 1.5px var(--brass),0 0 16px rgba(201,162,39,.45);
  animation:breathe 1.6s ease-in-out infinite}
.zone.hot{box-shadow:0 0 0 2px #8ee6a8,0 0 16px rgba(142,230,168,.45)}
@keyframes breathe{50%{box-shadow:inset 0 2px 6px #0008,0 0 0 1.5px var(--brass-lt),0 0 24px rgba(201,162,39,.7)}}
.zone .cnt{position:absolute;top:-7px;right:-7px;min-width:16px;height:16px;line-height:15px;
  background:linear-gradient(180deg,#3a2a0c,#1d1406);border:1px solid rgba(201,162,39,.55);
  color:var(--brass-lt);border-radius:9px;padding:0 4px;font-size:9px;font-weight:800;
  text-align:center;z-index:2}
.zone .tile{position:absolute;inset:0;width:100%;height:100%;font-size:calc(var(--ah)*.062)}
#deste{position:relative}
#deste .bk{position:absolute;inset:0;border-radius:9%/6.5%;
  background:linear-gradient(155deg,#258063,#10412f);border:1px solid #05201a;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 4px rgba(0,0,0,.3)}
#deste .bk:nth-child(1){transform:translate(4px,4px)}
#deste .bk:nth-child(2){transform:translate(2px,2px)}
#deste.live{filter:drop-shadow(0 0 10px rgba(201,162,39,.75))}
#gost{position:absolute;inset:0;transform:rotate(-7deg) translate(-3px,-4px);
  filter:drop-shadow(0 4px 7px rgba(0,0,0,.55))}
#gost .tile{width:100%;height:100%;font-size:calc(var(--ah)*.062)}

/* ---------- TAŞ ---------- */
.tile{position:relative;border-radius:16%/11%;overflow:hidden;
  font-family:'Archivo',system-ui;font-weight:800;line-height:1;
  display:flex;align-items:center;justify-content:center;touch-action:none;
  background:linear-gradient(177deg,#fffdf7 0%,#f8f1e0 46%,#e8dabc 100%);
  box-shadow:inset 0 1.5px 0 rgba(255,255,255,.96),inset 0 -2.5px 3px rgba(122,96,52,.32),
    inset 1.5px 0 0 rgba(255,255,255,.5),inset -1.5px 0 0 rgba(150,124,80,.3),
    0 2px 3px rgba(0,0,0,.42)}
.tile span{transform:translateY(-9%);font-variant-numeric:tabular-nums}
.tile::after{content:"";position:absolute;bottom:8%;width:15%;aspect-ratio:1;border-radius:50%;
  background:currentColor;opacity:.6}
.tile.jok{background:linear-gradient(177deg,#fff4d2 0%,#f4dda0 46%,#dcbe6d 100%);
  box-shadow:inset 0 0 0 2px rgba(138,106,23,.75),inset 0 1.5px 0 rgba(255,255,255,.8),
    0 2px 4px rgba(0,0,0,.45)}
.tile.jok span{transform:rotate(180deg)}
.tile.jok::after{display:none}
.tile.jok em{position:absolute;bottom:3%;font-size:.28em;font-style:normal;font-weight:800;
  color:#6b4c06;letter-spacing:.08em}
.tile.fake span{font-size:1.1em;color:#b9891c;transform:translateY(-12%)}
.tile.fake::after{display:none}
.tile.fake em{position:absolute;bottom:4%;font-size:.4em;font-style:normal;font-weight:800}
.meld .tile em{display:none}

/* ---------- YERDEKİ PERLER ---------- */
#melds{flex:0 0 auto;height:calc(var(--ah)*.135);overflow-x:auto;overflow-y:hidden;display:flex;
  gap:calc(var(--ah)*.03);padding:calc(var(--ah)*.012) calc(var(--ah)*.026);
  background:linear-gradient(180deg,#00000059,#00000030);
  border-top:1px solid rgba(201,162,39,.2);border-bottom:1px solid #0000005c;
  -webkit-overflow-scrolling:touch}
#melds::-webkit-scrollbar{display:none}
#melds:empty::after{content:"Yere per konmadı";opacity:.28;font-size:calc(var(--ah)*.026);
  letter-spacing:.1em;text-transform:uppercase;font-weight:800;align-self:center;margin:auto}
.mgrp{display:flex;flex-direction:column;gap:2px;flex:0 0 auto}
.mgrp .who{font-size:calc(var(--ah)*.021);letter-spacing:.13em;text-transform:uppercase;
  opacity:.5;font-weight:800}
.mrow{display:flex;gap:calc(var(--ah)*.016);flex:1;min-height:0}
.meld{display:flex;gap:1.5px;padding:2px;border-radius:6px;flex:0 0 auto;
  background:rgba(0,0,0,.26);border:1px solid #ffffff12}
.meld.pairm{border-color:rgba(63,127,208,.45)}
.meld.tgt{border-color:var(--brass);background:rgba(201,162,39,.16)}
.meld .tile{height:100%;width:auto;aspect-ratio:.72;font-size:calc(var(--ah)*.034)}

/* ---------- ALT BÖLÜM: ISTAKA + BUTONLAR ---------- */
#bottom{flex:0 0 auto;display:flex;align-items:stretch;
  background:linear-gradient(180deg,#23150a,#150c04);
  padding-bottom:max(0px,env(safe-area-inset-bottom))}
#rackWrap{position:relative;flex:1;min-width:0;
  padding:calc(var(--ah)*.024) calc(var(--ah)*.02) calc(var(--ah)*.034);
  background:
    repeating-linear-gradient(90deg,rgba(0,0,0,.055) 0 3px,transparent 3px 10px),
    linear-gradient(180deg,#77502f 0%,#54341f 22%,#3a2311 68%,#23150a 100%);
  border-top:1px solid #90603a;
  box-shadow:0 -7px 20px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.16)}
#rackWrap::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;
  background:linear-gradient(180deg,var(--brass-lt),var(--brass-dk));
  box-shadow:0 -2px 6px rgba(0,0,0,.45)}
#rack{display:grid;grid-template-columns:repeat(14,1fr);gap:2px;touch-action:none;
  max-width:min(100%,calc(var(--ah)*1.78));margin:0 auto}
.slot{aspect-ratio:.72;border-radius:5px;background:rgba(0,0,0,.32);
  box-shadow:inset 0 2px 4px rgba(0,0,0,.55)}
.slot.hot{background:rgba(142,230,168,.28);box-shadow:inset 0 0 0 1.5px #8ee6a8}
.slot.ok{background:rgba(63,174,106,.24);box-shadow:inset 0 -3px 0 var(--ok)}
.slot.no{background:rgba(184,56,47,.2);box-shadow:inset 0 -3px 0 var(--no)}
.slot.pr{background:rgba(63,127,208,.24);box-shadow:inset 0 -3px 0 var(--pr)}
.slot .tile{width:100%;height:100%;font-size:calc(var(--ah)*.052);transition:transform .12s ease}
.slot .tile.sel{transform:translateY(-15%);box-shadow:0 0 0 2px var(--brass),0 6px 8px rgba(0,0,0,.6)}
.slot .tile.neu{box-shadow:0 0 0 2px #8ee6a8,0 3px 6px rgba(0,0,0,.5)}
.ghost{position:fixed;z-index:999;pointer-events:none;
  width:calc(var(--ah)*.115);height:calc(var(--ah)*.16);font-size:calc(var(--ah)*.062);
  transform:translate(-50%,-95%) scale(1.06);filter:drop-shadow(0 8px 10px rgba(0,0,0,.6))}
.fly{position:fixed;z-index:998;pointer-events:none;border-radius:16%/11%;
  filter:drop-shadow(0 8px 12px rgba(0,0,0,.55))}
@keyframes dealin{from{opacity:0;transform:translateY(26px) scale(.85)}to{opacity:1;transform:none}}

#actions{flex:0 0 auto;width:calc(var(--ah)*.34);min-width:112px;max-width:170px;
  display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:5px;
  padding:calc(var(--ah)*.024) calc(var(--ah)*.02) calc(var(--ah)*.034) calc(var(--ah)*.012)}
#actions button{border-radius:9px;font-family:'Manrope',system-ui;
  font-size:calc(var(--ah)*.028);font-weight:800;letter-spacing:.05em;text-transform:uppercase;
  color:var(--brass-lt);background:linear-gradient(180deg,#43290f,#2c1a0b);
  border:1px solid rgba(201,162,39,.34);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 2px 0 rgba(0,0,0,.55)}
#actions button.pri{color:#2a1c05;border-color:#8a6a17;
  background:linear-gradient(180deg,#f0d68f,#c9a227 58%,#a8851b);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 2px 0 #6d5410}
#actions button.on{color:#052b17;border-color:#1f6b3f;
  background:linear-gradient(180deg,#a6ecbd,#45b673 60%,#2f8d54);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 2px 0 #1c6339}
#actions button:disabled{opacity:.3;box-shadow:none}
#actions button:active:not(:disabled){transform:translateY(2px);box-shadow:none}

/* ---------- BİLDİRİM & PENCERE ---------- */
#toast{position:fixed;left:50%;top:8%;transform:translateX(-50%) translateY(-6px);
  background:linear-gradient(180deg,#1b2f28f2,#0c1a15f2);border:1px solid rgba(201,162,39,.4);
  border-left:3px solid var(--brass);padding:9px 15px;border-radius:9px;font-size:12px;font-weight:700;
  opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;z-index:60;
  max-width:80%;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.5)}
#toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
#modal{position:fixed;inset:0;background:#000000cc;display:none;align-items:center;
  justify-content:center;z-index:70;padding:18px;backdrop-filter:blur(3px)}
#modal.on{display:flex}
#mbox{background:linear-gradient(180deg,#153f33,#0d2b23);border:1px solid rgba(201,162,39,.32);
  border-radius:14px;padding:16px;max-width:min(460px,86%);width:100%;max-height:calc(var(--ah)*.88);overflow:auto;
  font-size:12.5px;line-height:1.55;box-shadow:0 20px 50px rgba(0,0,0,.6)}
#mbox h2{font-family:'Archivo',system-ui;font-size:17px;font-weight:800;color:var(--brass-lt);
  letter-spacing:.01em;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid rgba(201,162,39,.28)}
#mbox h3{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--brass);
  margin:14px 0 5px;font-weight:800}
#mbox ul{margin-left:15px}#mbox li{margin:3px 0}
#mbox b{color:#fff4dc}
#mbox .row{display:flex;gap:7px;margin-top:14px}
#mbox button{flex:1;padding:12px;border-radius:9px;font-family:'Manrope',system-ui;font-weight:800;
  font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:#2a1c05;border:1px solid #8a6a17;
  background:linear-gradient(180deg,#f0d68f,#c9a227 58%,#a8851b)}
#mbox button.gh{color:var(--brass-lt);background:linear-gradient(180deg,#ffffff14,#ffffff08);
  border-color:rgba(201,162,39,.34)}
.res{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;
  background:#ffffff0d;border:1px solid #ffffff0f;margin:4px 0;font-size:12px}
.res b{font-family:'Archivo',system-ui;font-size:14px;color:var(--brass-lt)}
.res.win{background:rgba(63,174,106,.2);border-color:#7fe8a8}
.res.win b{color:#b6f5cd}
/* ---------- GİRİŞ ---------- */
#home{position:fixed;inset:0;z-index:80;display:flex;align-items:center;
  padding:calc(var(--ah)*.05) calc(var(--ah)*.06);
  background:
    radial-gradient(120% 90% at 30% 20%,rgba(255,255,255,.06),transparent 60%),
    repeating-linear-gradient(45deg,rgba(255,255,255,.016) 0 2px,transparent 2px 4px),
    linear-gradient(180deg,#12503f,#0b3629 45%,#05201a)}
#home.off{display:none}
#home .wrap{width:100%;height:100%;display:grid;
  grid-template-columns:minmax(150px,30%) 1fr;gap:calc(var(--ah)*.06);align-items:center}
#home .brand{text-align:center}
#home .panel{max-height:100%;overflow-y:auto;padding-right:calc(var(--ah)*.02)}
#home .panel::-webkit-scrollbar{width:3px}
#home .panel::-webkit-scrollbar-thumb{background:rgba(201,162,39,.4);border-radius:3px}
#logo{display:flex;justify-content:center;gap:3px;padding:calc(var(--ah)*.028) calc(var(--ah)*.024);
  margin:0 auto calc(var(--ah)*.035);width:max-content;border-radius:9px;
  background:repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 3px,transparent 3px 10px),
    linear-gradient(180deg,#77502f,#54341f 24%,#3a2311 70%,#23150a);
  border-top:1px solid #90603a;box-shadow:0 8px 22px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.16)}
#logo .tile{width:calc(var(--ah)*.10);height:calc(var(--ah)*.139);font-size:calc(var(--ah)*.062)}
#logo .tile em{display:none}
#home h1{font-family:'Archivo',system-ui;font-size:calc(var(--ah)*.085);font-weight:800;
  letter-spacing:-.01em;color:#fff6e2;line-height:1}
#home .sub{font-size:calc(var(--ah)*.027);letter-spacing:.03em;opacity:.62;
  margin-top:calc(var(--ah)*.022);font-weight:700;color:var(--brass-lt);line-height:1.4}
#home h3{font-size:calc(var(--ah)*.022);letter-spacing:.15em;text-transform:uppercase;color:var(--brass);
  margin:calc(var(--ah)*.032) 0 calc(var(--ah)*.014);font-weight:800;display:flex;align-items:center;gap:8px}
#home h3:first-child{margin-top:0}
#home h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(201,162,39,.35),transparent)}
.opts{display:flex;gap:calc(var(--ah)*.016);flex-wrap:wrap}
.opt{flex:1 1 0;min-width:calc(var(--ah)*.24);text-align:left;
  padding:calc(var(--ah)*.02) calc(var(--ah)*.024);border-radius:9px;
  background:linear-gradient(180deg,#ffffff10,#ffffff06);border:1px solid #ffffff1c;color:#e9e2d2}
.opt b{display:block;font-size:calc(var(--ah)*.03);font-weight:800;letter-spacing:.01em}
.opt i{display:block;font-style:normal;font-size:calc(var(--ah)*.023);opacity:.55;
  margin-top:2px;line-height:1.35}
.opt.sel{background:linear-gradient(180deg,rgba(201,162,39,.26),rgba(201,162,39,.1));
  border-color:var(--brass);color:#fff6e2;box-shadow:0 0 16px rgba(201,162,39,.18)}
.opt.sel b{color:var(--brass-lt)}
#home input{width:100%;padding:calc(var(--ah)*.026) calc(var(--ah)*.024);border-radius:9px;
  background:#00000042;border:1px solid #ffffff24;color:#fff6e2;font-family:'Manrope',system-ui;
  font-size:calc(var(--ah)*.032);font-weight:700;outline:none;letter-spacing:.02em}
#home input:focus{border-color:var(--brass)}
#home input.code{text-align:center;font-family:'Archivo',system-ui;font-size:calc(var(--ah)*.06);
  letter-spacing:.3em;text-transform:uppercase}
.roomcode{text-align:center;font-family:'Archivo',system-ui;font-size:calc(var(--ah)*.11);
  font-weight:800;letter-spacing:.16em;color:var(--brass-lt);padding:calc(var(--ah)*.02) 0;
  background:#00000040;border:1px dashed rgba(201,162,39,.5);border-radius:10px}
.seatrow{display:flex;justify-content:space-between;align-items:center;
  padding:calc(var(--ah)*.018) calc(var(--ah)*.024);border-radius:8px;background:#ffffff0d;
  border:1px solid #ffffff12;margin-bottom:5px;font-size:calc(var(--ah)*.028)}
.seatrow span{opacity:.45;font-size:calc(var(--ah)*.024);letter-spacing:.08em;text-transform:uppercase}
.seatrow.me{border-color:rgba(201,162,39,.5);background:rgba(201,162,39,.12)}
#start{width:100%;margin-top:calc(var(--ah)*.04);padding:calc(var(--ah)*.036);border-radius:11px;
  border:1px solid #8a6a17;font-family:'Manrope',system-ui;font-size:calc(var(--ah)*.032);
  font-weight:800;letter-spacing:.1em;text-transform:uppercase;
  color:#2a1c05;background:linear-gradient(180deg,#f0d68f,#c9a227 58%,#a8851b);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #6d5410}
#start:active{transform:translateY(3px);box-shadow:none}
#home .link{display:block;width:100%;margin-top:calc(var(--ah)*.022);padding:calc(var(--ah)*.018);
  background:none;border:none;color:var(--brass-lt);opacity:.7;font-size:calc(var(--ah)*.024);
  letter-spacing:.09em;text-transform:uppercase;font-weight:800}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<div id="stage">
<div id="app">
  <div id="hud">
    <button class="btn" id="bMenu">&#9776;</button>
    <div id="handTag" class="caps">EL<b>1/5</b></div>
    <div id="scores"></div>
    <button class="btn" id="bHelp">?</button>
  </div>

  <div id="table">
    <div class="seat" id="s3"><div class="who"></div><div class="zw"><div class="zone" id="z3"></div></div><div class="lbl" id="l3">Soldan al &#8679;</div></div>
    <div class="seat" id="s2"><div class="who"></div><div class="zw"><div class="zone" id="z2"></div></div><div class="lbl">Attı</div></div>
    <div class="seat" id="cm"><div class="who"><b>Deste</b><span>&nbsp;</span></div><div class="zw"><div id="deste"><i class="bk"></i><i class="bk"></i><i class="bk"></i><div id="gost"></div></div></div><div class="lbl">Gösterge &middot; <b id="desteN">0</b></div></div>
    <div class="seat" id="s1"><div class="who"></div><div class="zw"><div class="zone" id="z1"></div></div><div class="lbl">Attı</div></div>
    <div class="seat" id="s0"><div class="who"></div><div class="zw"><div class="zone" id="z0"></div></div><div class="lbl">Sen &#8681;</div></div>
  </div>

  <div id="melds"></div>

  <div id="bottom">
    <div id="rackWrap"><div id="rack"></div></div>
    <div id="actions">
      <button id="bSort">Sırala</button>
      <button id="bOpen">Aç</button>
      <button id="bProc">İşle</button>
      <button id="bDrop" class="pri">At</button>
    </div>
  </div>
</div>

<div id="toast"></div>
<div id="modal"><div id="mbox"></div></div>
<div id="home"><div class="wrap"></div></div>
</div>

<script>
"use strict";
const $=s=>document.querySelector(s);
const CN=['#c8362f','#23272d','#1f5fa9','#157a48'];
const PN=['Sen','Ayla','Kerem','Deniz'];
const COLS=14, SLOTS=28;
let S=null, sel=null, over=false, lastDrawn=null, dealing=false, log=[];

const pv=n=>n===1?11:n;
const eC=t=>t.fake?S.okeyC:t.c;
const eN=t=>t.fake?S.okeyN:t.n;
const isJok=t=>!!S&&!t.fake&&t.c===S.okeyC&&t.n===S.okeyN;
const K=(c,n)=>c*14+n;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
const CNM=['Kırmızı','Siyah','Mavi','Yeşil'];
function tn(t){ return t.fake?'sahte okey':(isJok(t)?'OKEY':(CNM[t.c]+' '+t.n)); }
function note(m){ log.push(m); if(log.length>14) log.shift(); }
function toast(m,ms=1700){const t=$('#toast');t.textContent=m;t.classList.add('on');
  clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),ms);}

/* ================= EKRAN / DÖNDÜRME ================= */
let ROT=false, LH=0;
function fit(){
  ROT = innerWidth < innerHeight;                 // telefon dikse sahneyi çevir
  document.body.classList.toggle('rot',ROT);
  const W = ROT?innerHeight:innerWidth, H = ROT?innerWidth:innerHeight;
  LH = H;
  const r=document.documentElement.style;
  r.setProperty('--aw',W+'px'); r.setProperty('--ah',H+'px');
}
function toLocal(cx,cy){ return ROT?{x:cy,y:LH-cx}:{x:cx,y:cy}; }
addEventListener('resize',fit);
addEventListener('orientationchange',()=>setTimeout(fit,150));
fit();

/* ================= SES & HAREKET ================= */
let sndOn=true, AC=null, reduceMo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
  if(AC&&AC.state==='suspended') AC.resume(); return AC; }
function clack(vol){
  if(!sndOn) return; const c=ac(); if(!c) return;
  const n=1400, b=c.createBuffer(1,n,c.sampleRate), d=b.getChannelData(0);
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,7);
  const src=c.createBufferSource(); src.buffer=b;
  const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1500; f.Q.value=1.1;
  const g=c.createGain(); g.gain.value=vol||.45;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start();
}
function notes(list,type){
  if(!sndOn) return; const c=ac(); if(!c) return; const t0=c.currentTime;
  list.forEach((f,i)=>{
    const o=c.createOscillator(), g=c.createGain();
    o.type=type||'triangle'; o.frequency.value=f;
    const t=t0+i*.085;
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.14,t+.012);
    g.gain.exponentialRampToValueAtTime(.0001,t+.30);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+.32);
  });
}
const sfx={
  tap:()=>clack(.18), put:()=>clack(.5),
  open:()=>notes([523,659,784]), swap:()=>notes([784,1046]),
  win:()=>notes([523,659,784,1046,1318]), pen:()=>notes([220,175],'sawtooth')
};
function buzz(ms){ try{ navigator.vibrate&&navigator.vibrate(ms); }catch(e){} }
const rectOf=el=>{ if(!el) return null; const r=el.getBoundingClientRect(); if(!r.width) return null;
  return ROT?{x:r.top,y:LH-r.left-r.width,w:r.height,h:r.width}
            :{x:r.left,y:r.top,w:r.width,h:r.height}; };
function fly(t,from,to,ms,done){
  if(reduceMo||!from||!to){ done&&done(); return; }
  const g=tileEl(t); g.classList.add('fly');
  g.style.cssText+=';width:'+from.w+'px;height:'+from.h+'px;left:'+from.x+'px;top:'+from.y+'px;'+
    'font-size:'+Math.round(from.h*.45)+'px';
  ($('#stage')||document.body).appendChild(g);
  requestAnimationFrame(()=>{
    g.style.transition='left '+ms+'ms cubic-bezier(.32,.72,.3,1),top '+ms+'ms cubic-bezier(.32,.72,.3,1),'+
      'width '+ms+'ms ease,height '+ms+'ms ease,font-size '+ms+'ms ease';
    g.style.left=to.x+'px'; g.style.top=to.y+'px'; g.style.width=to.w+'px'; g.style.height=to.h+'px';
    g.style.fontSize=Math.round(to.h*.45)+'px';
  });
  setTimeout(()=>{ g.remove(); done&&done(); },ms+30);
}

/* ================= PER DOĞRULAMA ================= */
function checkMeld(ts){
  if(ts.length<3) return null;
  const J=ts.filter(isJok).length, real=ts.filter(t=>!isJok(t));
  if(!real.length) return null;
  let best=null;
  const n0=eN(real[0]);
  if(ts.length<=4 && real.every(t=>eN(t)===n0)){
    const cols=new Set(real.map(eC));
    if(cols.size===real.length) best={type:'set',points:pv(n0)*ts.length};
  }
  const c0=eC(real[0]);
  if(real.every(t=>eC(t)===c0)){
    for(const hi of [false,true]){
      const nums=real.map(t=>(hi&&eN(t)===1)?14:eN(t));
      if(new Set(nums).size!==nums.length) continue;
      const mn=Math.min.apply(null,nums), mx=Math.max.apply(null,nums), span=mx-mn+1;
      if(span>ts.length) continue;
      const need=span-real.length;
      if(need>J) continue;
      let left=J-need, lo=mn, hg=mx, cap=hi?14:13;
      while(left>0){ if(hg<cap){hg++;left--;} else if(lo>1){lo--;left--;} else break; }
      if(left>0||hg-lo+1!==ts.length) continue;
      let p=0; for(let x=lo;x<=hg;x++) p+=(x===14||x===1)?11:x;
      if(!best||p>best.points) best={type:'run',points:p,lo,hg,c:c0};
    }
  }
  return best;
}
function isPair(ts){
  if(ts.length!==2) return false;
  if(ts.some(isJok)) return true;
  return eC(ts[0])===eC(ts[1])&&eN(ts[0])===eN(ts[1]);
}
function pairPlan(tiles){
  const joks=tiles.filter(isJok).slice();
  const map=new Map();
  for(const t of tiles){ if(isJok(t))continue; const k=K(eC(t),eN(t));
    if(!map.has(k))map.set(k,[]); map.get(k).push(t); }
  const pairs=[], singles=[];
  map.forEach(v=>{ while(v.length>=2) pairs.push([v.pop(),v.pop()]); if(v.length) singles.push(v.pop()); });
  singles.sort((a,b)=>eN(b)-eN(a));
  while(joks.length&&singles.length) pairs.push([singles.pop(),joks.pop()]);
  while(joks.length>=2) pairs.push([joks.pop(),joks.pop()]);
  return pairs;
}
function layPairs(i,prs){
  const p=S.players[i]; let ms=prs.map(m=>m.slice());
  while(ms.length&&ms.reduce((a,m)=>a+m.length,0)>=handOf(i).length) ms.pop();
  ms.forEach(m=>{ m.forEach(t=>delFrom(i,t)); p.melds.push({tiles:m,pair:true}); });
  if(ms.length){ p.opened=true; p.pairs=true; p.justOpened=true; }
  return ms.length;
}
function meldLayout(ts){
  const info=checkMeld(ts);
  if(!info) return ts.map(t=>({t,rep:null}));
  const joks=ts.filter(isJok), real=ts.filter(t=>!isJok(t));
  if(info.type==='set'){
    const n=eN(real[0]), used=new Set(real.map(eC));
    const miss=[0,1,2,3].filter(c=>!used.has(c));
    const all=real.map(t=>({c:eC(t),t}));
    joks.forEach((j,k)=>all.push({c:miss[k],t:j}));
    all.sort((a,b)=>a.c-b.c);
    return all.map(x=>({t:x.t,rep:{c:x.c,n}}));
  }
  const hiRun=info.hg===14, map=new Map();
  real.forEach(t=>map.set((hiRun&&eN(t)===1)?14:eN(t),t));
  const out=[]; let ji=0;
  for(let x=info.lo;x<=info.hg;x++){
    const nn=x===14?1:x;
    out.push({t:map.has(x)?map.get(x):joks[ji++],rep:{c:info.c,n:nn}});
  }
  return out.filter(o=>o.t);
}
function pairLayout(ts){
  const j=ts.filter(isJok), r=ts.filter(t=>!isJok(t));
  if(j.length===1&&r.length===1) return [{t:r[0],rep:null},{t:j[0],rep:{c:eC(r[0]),n:eN(r[0])}}];
  return ts.map(t=>({t,rep:null}));
}
function sortMeld(ts){ const l=meldLayout(ts); return l.length===ts.length?l.map(x=>x.t):ts; }
function swapOkey(m,t){
  if(isJok(t)) return null;
  const lay=m.pair?pairLayout(m.tiles):meldLayout(m.tiles);
  for(const x of lay){
    if(!isJok(x.t)||!x.rep) continue;
    if(x.rep.c===eC(t)&&x.rep.n===eN(t)){
      const jk=x.t;
      m.tiles=m.tiles.map(y=>y.id===jk.id?t:y);
      if(!m.pair) m.tiles=sortMeld(m.tiles);
      return jk;
    }
  }
  return null;
}
function isIslek(t){ return allMelds().some(x=>!x.m.pair&&!!checkMeld(x.m.tiles.concat(t))); }

/* ================= EN İYİ AÇILIM ================= */
const CANDS=(function(){
  const a=[], CB=[[0,1,2],[0,1,3],[0,2,3],[1,2,3],[0,1,2,3]];
  for(let n=1;n<=13;n++) for(const cols of CB) a.push({t:'s',n,cols,pts:pv(n)*cols.length,len:cols.length});
  for(let c=0;c<4;c++) for(let lo=1;lo<=12;lo++) for(let hg=lo+2;hg<=14;hg++){
    if(hg===14&&lo===1) continue; if(hg-lo+1>13) continue;
    let p=0; for(let x=lo;x<=hg;x++) p+=(x===14||x===1)?11:x;
    a.push({t:'r',c,lo,hg,pts:p,len:hg-lo+1});
  }
  return a;
})();

function bestDecomp(tiles,mode){
  const joks=tiles.filter(isJok);
  const stacks=new Map();
  for(const t of tiles){ if(isJok(t))continue; const k=K(eC(t),eN(t));
    if(!stacks.has(k))stacks.set(k,[]); stacks.get(k).push(t); }
  const cnt=new Int8Array(60); stacks.forEach((v,k)=>cnt[k]=v.length);
  const J=joks.length;
  const cs=CANDS.filter(function(cd){
    let miss=0;
    if(cd.t==='s'){for(const c of cd.cols) if(cnt[K(c,cd.n)]<=0)miss++;}
    else{for(let x=cd.lo;x<=cd.hg;x++){const nn=x===14?1:x; if(cnt[K(cd.c,nn)]<=0)miss++;}}
    return miss<=J;
  }).sort((a,b)=>b.pts-a.pts).slice(0,120);

  function apply(cd,jLeft){
    const keys=[]; let ju=0;
    const put=k=>{ if(cnt[k]>0){cnt[k]--;keys.push(k);} else ju++; };
    if(cd.t==='s') for(const c of cd.cols) put(K(c,cd.n));
    else for(let x=cd.lo;x<=cd.hg;x++) put(K(cd.c,x===14?1:x));
    if(ju>jLeft){ for(const k of keys) cnt[k]++; return null; }
    return {keys,ju};
  }
  let best={pts:0,used:0,pick:[]}, nodes=0;
  (function rec(i,jLeft,pts,used,pick){
    if(nodes++>(S&&S.lvl>=2?45000:25000)) return;
    const better = mode==='tiles'
      ? (used>best.used||(used===best.used&&pts>best.pts))
      : (pts>best.pts||(pts===best.pts&&used>best.used));
    if(better) best={pts,used,pick:pick.slice()};
    for(let k=i;k<cs.length;k++){
      const r=apply(cs[k],jLeft); if(!r) continue;
      pick.push(k);
      rec(k+1,jLeft-r.ju,pts+cs[k].pts,used+cs[k].len,pick);
      pick.pop();
      for(const kk of r.keys) cnt[kk]++;
    }
  })(0,J,0,0,[]);

  const jp=joks.slice(), melds=[];
  for(const idx of best.pick){
    const cd=cs[idx], grp=[];
    const take=k=>{ const st=stacks.get(k); if(st&&st.length) grp.push(st.pop()); else if(jp.length) grp.push(jp.pop()); };
    if(cd.t==='s') for(const c of cd.cols) take(K(c,cd.n));
    else for(let x=cd.lo;x<=cd.hg;x++) take(K(cd.c,x===14?1:x));
    if(grp.length===cd.len) melds.push(grp);
  }
  const usedSet=new Set(); melds.forEach(m=>m.forEach(t=>usedSet.add(t.id)));
  return {pts:best.pts, melds, used:usedSet.size, left:tiles.filter(t=>!usedSet.has(t.id))};
}

/* ================= EL YÖNETİMİ ================= */
function handOf(i){ return i===0 ? S.rack.filter(Boolean) : S.players[i].hand; }
function addTo(i,t){
  if(i!==0){ S.players[i].hand.push(t); return true; }
  const k=S.rack.indexOf(null); if(k<0) return false; S.rack[k]=t; return true;
}
function delFrom(i,t){
  if(i!==0){ const k=S.players[i].hand.findIndex(x=>x.id===t.id); if(k<0)return false;
    S.players[i].hand.splice(k,1); return true; }
  const k=S.rack.findIndex(x=>x&&x.id===t.id); if(k<0) return false; S.rack[k]=null; return true;
}
function integrity(){ // aynı taşın iki yerde görünmesini engelle
  const seen=new Set();
  for(let i=0;i<SLOTS;i++){ const t=S.rack[i]; if(!t)continue;
    if(seen.has(t.id)) S.rack[i]=null; else seen.add(t.id); }
}

function newGame(){
  S={players:[0,1,2,3].map(i=>({name:PN[i],hand:[],melds:[],disc:[],opened:false,pairs:false,score:0})),
     starter:(Math.random()*4)|0, handNo:1, hands:CFG.hands, lvl:CFG.lvl,
     mode:CFG.mode, esli:!!CFG.esli, rdraw:CFG.rdraw, pen:!!CFG.pen};
  over=false; startHand();
}
function startHand(){
  const deck=[]; let id=0;
  for(let r=0;r<2;r++) for(let c=0;c<4;c++) for(let n=1;n<=13;n++) deck.push({id:id++,c,n,fake:false});
  deck.push({id:id++,c:null,n:null,fake:true}); deck.push({id:id++,c:null,n:null,fake:true});
  shuffle(deck);
  const gi=deck.findIndex(t=>!t.fake), ind=deck.splice(gi,1)[0];
  S.okeyC=ind.c; S.okeyN=ind.n===13?1:ind.n+1; S.ind=ind;
  S.rack=new Array(SLOTS).fill(null);
  S.players.forEach(p=>{p.hand=[];p.melds=[];p.disc=[];p.opened=false;p.pairs=false;p.justOpened=false;p.pen=0;p.want=new Set();});
  for(let i=0;i<4;i++){ const c=(i===S.starter)?22:21; for(let k=0;k<c;k++) addTo(i,deck.pop()); }
  S.pile=deck; S.turn=S.starter; S.phase='discard'; sel=null; lastDrawn=null; over=false;
  S.took=null; S.baraj=101; S.mustOpen=null;
  dealing=true; autoSort(); render(); dealing=false; log=[];
  if(S.turn!==0) setTimeout(aiTurn,900);
  else toast('Sıra sende — bir taş at');
}
function nextTurn(){
  S.turn=(S.turn+1)%4; S.players[S.turn].justOpened=false; S.took=null;
  S.phase='draw'; sel=null; lastDrawn=null; render();
  if(S.turn!==0) setTimeout(aiTurn,700);
  else toast('Sıra sende — desteden çek veya soldan al');
}
function teamName(k){ return S.players[k].name+' & '+S.players[k+2].name; }
function teamScore(k){ return S.players[k].score+S.players[k+2].score; }
function endHand(win,inf){
  over=true; inf=inf||{};
  const mult=(win!==null&&inf.pairs)?2:1, rows=[];
  S.players.forEach((p,i)=>{
    let d=p.pen||0, note=[];
    if(p.pen) note.push('işlek +'+p.pen);
    if(i===win){
      let b=101; if(inf.okey)b*=2; if(inf.elden)b*=2;
      d-=b; note.push('bitirdi −'+b);
    } else if(!p.opened){ d+=202*mult; note.push('açamadı +'+(202*mult)); }
    else {
      let v=0,jk=0;
      handOf(i).forEach(t=>{ if(isJok(t)){v+=101;jk++;} else v+=pv(eN(t)); });
      d+=v*mult; note.push('elde '+(v*mult)+(jk?' ('+jk+' okey)':''));
    }
    p.score+=d; rows.push({p,i,d,note:note.join(' · ')});
  });
  render();
  const last=S.handNo>=S.hands;
  const how = win===null ? 'Deste bitti — kimse bitiremedi'
    : S.players[win].name+' '+(inf.elden?'elden ':'')+(inf.okey?'okeyle ':'')+
      (inf.pairs?'çift ':'')+'bitirdi';
  let h='<h2>'+how+'</h2><h3>El '+S.handNo+' / '+S.hands+'</h3>';
  rows.sort((a,b)=>a.p.score-b.p.score).forEach(r=>{
    h+='<div class="res '+(r.i===win?'win':'')+'"><span>'+r.p.name+
       ' <span style="opacity:.5">'+r.note+'</span></span><b>'+r.p.score+'</b></div>';
  });
  if(S.esli){ h+='<h3>Takımlar</h3>';
    [0,1].forEach(k=>{ h+='<div class="res '+(win!==null&&win%2===k?'win':'')+'"><span>'+
      teamName(k)+'</span><b>'+teamScore(k)+'</b></div>'; }); }
  if(last){
    const wn = S.esli ? (teamScore(0)<=teamScore(1)?teamName(0):teamName(1))
                      : S.players.reduce((a,b)=>a.score<=b.score?a:b).name;
    h+='<h3 style="text-align:center;margin-top:14px;font-size:12px">'+wn+
       ' en az cezayla oyunu kazandı</h3>'+
       '<div class="row"><button onclick="newGame();closeModal()">Tekrar oyna</button>'+
       '<button class="gh" onclick="goHome()">Ana menü</button></div>';
  } else {
    h+='<div class="row"><button onclick="S.handNo++;S.starter=(S.starter+1)%4;startHand();closeModal()">Sonraki el</button></div>';
  }
  showModal(h);
}

/* ================= AÇMA / İŞLEME ================= */
function layDown(i,decomp){
  let melds=decomp.melds.map(m=>m.slice());
  const total=melds.reduce((a,m)=>a+m.length,0);
  if(total>=handOf(i).length){
    const k=melds.findIndex(m=>m.length>3);
    if(k>=0) melds[k].pop(); else melds.pop();
  }
  melds.forEach(m=>{ m.forEach(t=>delFrom(i,t)); S.players[i].melds.push({tiles:sortMeld(m)}); });
  return melds.reduce((a,m)=>a+m.length,0);
}
function allMelds(){ const r=[]; S.players.forEach((p,i)=>p.melds.forEach(m=>r.push({m,owner:i}))); return r; }
function tryAdd(m,t){ const nt=m.tiles.concat(t); if(!checkMeld(nt)) return false; m.tiles=sortMeld(nt); return true; }

/* ================= YAPAY ZEKA ================= */
function seenBy(i){                        // i oyuncusunun görebildiği her şey
  const c=new Int8Array(60); let jk=0;
  const add=t=>{ if(!t) return; if(isJok(t)) jk++; else c[K(eC(t),eN(t))]++; };
  handOf(i).forEach(add);
  S.players.forEach(p=>{ p.disc.forEach(add); p.melds.forEach(m=>m.tiles.forEach(add)); });
  add(S.ind);
  return k=>Math.max(0,2-c[k]);            // o taştan kaç tane hâlâ ortada
}
function potential(t,av){                    // tamamlanma şansı
  const c=eC(t), n=eN(t); let s=0;
  for(let cc=0;cc<4;cc++) if(cc!==c) s+=av(K(cc,n))*.5;
  for(const d of [-2,-1,1,2]){ const m=n+d; if(m>=1&&m<=13) s+=av(K(c,m))*(Math.abs(d)===1?.8:.35); }
  return s;
}
function noteWant(j,t){                      // rakip yerden ne aldıysa neyi topladığını tahmin et
  const p=S.players[j]; if(!p.want) p.want=new Set();
  const c=eC(t), n=eN(t);
  p.want.add(K(c,n));
  for(const d of [-2,-1,1,2]){ const m=n+d; if(m>=1&&m<=13) p.want.add(K(c,m)); }
  for(let cc=0;cc<4;cc++) p.want.add(K(cc,n));
}
function connectivity(t,hand){
  let s=0;
  for(const o of hand){ if(o.id===t.id) continue;
    if(isJok(o)){s+=2;continue;}
    if(eN(o)===eN(t)&&eC(o)!==eC(t)) s+=2;
    if(eC(o)===eC(t)&&Math.abs(eN(o)-eN(t))===1) s+=2;
    if(eC(o)===eC(t)&&Math.abs(eN(o)-eN(t))===2) s+=1;
  } return s;
}
function aiTurn(){
  if(over||S.turn===0) return;
  const i=S.turn, p=S.players[i], lp=S.players[(i+3)%4];
  const top=lp.disc[lp.disc.length-1];
  let took=false;
  if(top){
    if(isJok(top)||top.fake) took=true;
    else if(p.pairs){ took=p.hand.some(h=>!isJok(h)&&eC(h)===eC(top)&&eN(h)===eN(top)); }
    else{
      const a=bestDecomp(p.hand,'points').pts;
      const b=bestDecomp(p.hand.concat(top),'points').pts;
      if(b>a) took=true;
      if(!took&&S.lvl>=2&&potential(top,seenBy(i))>3.2) took=true;
      if(!took&&p.opened) took=allMelds().some(x=>checkMeld(x.m.tiles.concat(top)));
    }
  }
  if(!p.opened){
    if(S.rdraw==='kapali') took=false;
    else if(took){ const nd=S.mode==='katlamali'?S.baraj:101;
      if(bestDecomp(p.hand.concat(top),'points').pts<nd) took=false; }   // açamayacaksa alma
  }
  if(took){ lp.disc.pop(); p.hand.push(top); S.took=top.id; noteWant(i,top);
    if(!p.opened) S.mustOpen=i; note(p.name+': yerden '+tn(top)+' aldı'); toast(p.name+' yerden taş aldı',1000); }
  else{
    if(!S.pile.length){ endHand(null,{}); return; }
    p.hand.push(S.pile.pop());
  }
  render();
  setTimeout(()=>aiPlay(i),500);
}
function aiPlay(i){
  if(over) return;
  const p=S.players[i];
  if(p.pairs){
    const n=layPairs(i,pairPlan(p.hand));
    if(n){ sfx.open(); note(p.name+': '+n+' çift koydu'); toast(p.name+' '+n+' çift koydu',1100); }
  } else if(!p.opened){
    const d=bestDecomp(p.hand,'points'), need=S.mode==='katlamali'?S.baraj:101;
    if(d.pts>=need){ if(layDown(i,d)){ p.opened=true; p.justOpened=true;
      if(S.mode==='katlamali') S.baraj=Math.max(S.baraj,d.pts+1); sfx.open(); note(p.name+': açtı ('+d.pts+')'); toast(p.name+' elini açtı ('+d.pts+' puan)',1500);} }
    else if(!p.opened){ const pr=pairPlan(p.hand);
      if(pr.length>=7&&pr.length*2<p.hand.length){
        const n=layPairs(i,pr); if(n){ sfx.open(); note(p.name+': çift açtı'); toast(p.name+' çift açtı ('+n+' çift)',1500);} } }
  } else {
    const d=bestDecomp(p.hand,'tiles');
    if(d.melds.length) layDown(i,d);
    if(!p.justOpened){                       // rakibin okeyini kapmayı dene
      outer: for(const x of allMelds()){
        if(x.owner===i) continue;
        for(const t of p.hand.slice()){
          const jk=swapOkey(x.m,t);
          if(jk){ delFrom(i,t); p.hand.push(jk);
            if(S.pen) S.players[x.owner].pen=(S.players[x.owner].pen||0)+101;
            note(p.name+': '+S.players[x.owner].name+"'in okeyini aldı"); sfx.swap(); break outer; }
        }
      }
    }
    let go=!p.justOpened;
    while(go&&p.hand.length>1){
      go=false;
      for(const t of p.hand.slice()){
        if(p.hand.length<=1) break;
        for(const x of allMelds()) if(!x.m.pair&&tryAdd(x.m,t)){ delFrom(i,t); go=true; break; }
        if(go) break;
      }
    }
  }
  render();
  setTimeout(()=>aiDiscard(i),420);
}
function aiDiscard(i){
  if(over) return;
  const p=S.players[i];
  let pool;
  if(p.pairs){ const u=new Set(); pairPlan(p.hand).forEach(m=>m.forEach(t=>u.add(t.id)));
    pool=p.hand.filter(t=>!u.has(t.id)); }
  else pool=bestDecomp(p.hand,'points').left;
  if(!pool.length) pool=p.hand.slice();
  const legal=x=>x.filter(t=>t.id!==S.took);
  let cand=legal(pool); if(!cand.length) cand=legal(p.hand); if(!cand.length) cand=p.hand.slice();
  const fin=p.hand.length===1&&p.opened;
  if(!fin){                                   // işlek taş atma cezasından kaç
    const safe=cand.filter(t=>!isIslek(t));
    if(safe.length) cand=safe;
  }
  let noJok=cand.filter(t=>!isJok(t)); if(noJok.length) cand=noJok;
  if(S.lvl>=1){
    const av=seenBy(i), nxt=S.players[(i+1)%4];
    const risk=t=>(S.lvl>=2&&nxt.want&&nxt.want.has(K(eC(t),eN(t))))?6:0;
    const val=t=>connectivity(t,p.hand)*2+potential(t,av)-risk(t);
    cand.sort((a,b)=>{ const d=val(a)-val(b); return d!==0?d:eN(b)-eN(a); });
  } else {
    cand.sort((a,b)=>eN(b)-eN(a));
  }
  const t=cand[0], from=rectOf($('#s'+i));
  delFrom(i,t); p.disc.push(t);
  if(S.pen&&!fin&&isIslek(t)) p.pen=(p.pen||0)+101;
  if(S.pen&&S.mustOpen===i&&!p.opened){ p.pen=(p.pen||0)+101; note(p.name+': yerden alıp açamadı +101'); }
  S.mustOpen=null;
  note(p.name+': '+tn(t)+' attı');
  render(); fly(t,from,rectOf($('#z'+i)),240); sfx.put();
  if(p.hand.length===0&&p.opened){ sfx.win(); return endHand(i,{okey:isJok(t),elden:!!p.justOpened,pairs:p.pairs}); }
  nextTurn();
}

/* ================= OYUNCU AKSİYONLARI ================= */
function groupRanges(){
  const out=[];
  for(let r=0;r<2;r++){ let cur=[];
    for(let i=0;i<COLS;i++){ const idx=r*COLS+i;
      if(S.rack[idx]) cur.push(idx); else { if(cur.length)out.push(cur); cur=[]; } }
    if(cur.length) out.push(cur); }
  return out;
}
function groups(){ return groupRanges().map(g=>g.map(i=>S.rack[i])); }
let bdCache={sig:'#',v:0};
function myBest(){
  const h=handOf(0), sig=h.map(t=>t.id).join(',');
  if(sig!==bdCache.sig) bdCache={sig,v:bestDecomp(h,'points').pts};
  return bdCache.v;
}
function freeOne(ms){ // atacak taş kalması için bir taşı geri bırak
  for(let i=0;i<ms.length;i++){
    if(ms[i].length<=3) continue;
    for(let j=0;j<ms[i].length;j++){
      const cp=ms[i].slice(); cp.splice(j,1);
      if(checkMeld(cp)){ ms[i]=cp; return true; }
    }
  }
  if(ms.length>1){ ms.sort((a,b)=>checkMeld(b).points-checkMeld(a).points); ms.pop(); return true; }
  return false;
}
function placeMelds(melds,label,need){
  const p=S.players[0], total=handOf(0).length;
  let ms=melds.map(m=>m.slice());
  while(ms.reduce((a,m)=>a+m.length,0)>=total){ if(!freeOne(ms)) return toast('Atmak için en az 1 taş kalmalı'); }
  if(!ms.length) return toast('Yere konacak geçerli per yok');
  const pts=ms.reduce((a,m)=>a+checkMeld(m).points,0);
  if(need&&pts<need) return toast('Atacak taş bırakınca '+pts+' puan kalıyor — '+need+' gerek',2400);
  ms.forEach(m=>{ m.forEach(t=>delFrom(0,t)); p.melds.push({tiles:sortMeld(m)}); });
  if(need&&S.mode==='katlamali') S.baraj=Math.max(S.baraj,pts+1);
  p.opened=true; p.justOpened=true; sel=null; render(); sfx.open(); buzz(20);
  note('Sen: '+label.toLowerCase()+' ('+pts+')');
  toast(label+' · '+pts+' puan');
}
function placePairs(prs,label){
  const n=layPairs(0,prs);
  if(!n) return toast('Atmak için en az 1 taş kalmalı');
  sel=null; render(); sfx.open(); buzz(20); note('Sen: çift açtı ('+n+')');
  toast(label+' · '+n+' çift');
}
function doOpen(){
  if(S.turn!==0||over) return;
  if(S.phase!=='discard') return toast('Önce taş çekmelisin');
  const p=S.players[0], total=handOf(0).length, gs=groups();
  const prs=gs.filter(g=>g.length===2&&isPair(g));
  const trips=gs.filter(g=>g.length>=3);
  if(p.pairs){
    if(!prs.length) return toast('Çift açtın — yalnızca çift dizebilirsin');
    if(NET.on) return netSend({t:'lay',melds:prs.map(g=>g.map(x=>x.id)),pairs:1});
    return placePairs(prs,'Çiftler kondu');
  }
  const good=trips.filter(g=>checkMeld(g));
  const pts=good.reduce((a,g)=>a+checkMeld(g).points,0);
  const used=good.reduce((a,g)=>a+g.length,0);
  if(p.opened){
    if(!good.length) return toast("Yere koymak için geçerli 3'lü grup oluştur");
    return placeMelds(good,'Yere kondu',0);
  }
  if(NET.on&&!trips.length&&prs.length>=2)
    return netSend({t:p.opened?'lay':'open',melds:prs.map(g=>g.map(x=>x.id)),pairs:1});
  if(!trips.length&&prs.length>=5) return placePairs(prs,'Çift açıldı');
  if(NET.on){
    if(!good.length) return toast('Geçerli grup yok — araya boşluk bırak');
    return netSend({t:p.opened?'lay':'open',melds:good.map(g=>g.map(x=>x.id)),pairs:0});
  }
  const need=S.mode==='katlamali'?S.baraj:101;
  if(pts>=need&&used<total) return placeMelds(good,'Açıldı',need);
  const d=bestDecomp(handOf(0),'points');
  if(d.pts>=need) return placeMelds(d.melds,'Otomatik açıldı',need);
  toast('En iyi açılımın '+Math.max(pts,d.pts)+' puan — '+need+' puan veya 5 çift gerek',2600);
}
function doProcess(){
  if(S.players[0].pairs) return toast('Çift açan oyuncu işleyemez');
  if(!S.players[0].opened) return toast('Önce 101 ile elini açmalısın');
  if(S.players[0].justOpened) return toast('Açtığın turda işleyemezsin — sonraki turunda',2400);
  if(S.turn!==0||S.phase!=='discard') return toast('Sırası değil');
  if(!sel) return toast('Önce ıstakadan bir taş seç');
  document.querySelectorAll('.meld').forEach(e=>e.classList.add('tgt'));
  toast('İşlemek istediğin pere dokun',2200);
}
function doDiscard(force){
  if(S.turn!==0||over) return;
  if(S.phase!=='discard') return toast('Önce taş çekmelisin');
  if(!sel) return toast('Atmak için bir taş seç');
  const t=sel, p=S.players[0];
  if(S.took===t.id) return toast('Yerden aldığın taşı aynı tur atamazsın',2400);
  const fin=handOf(0).length===1&&p.opened;
  if(!force){
    const w=[];
    if(isJok(t)&&!fin) w.push('<b>Okey taşını</b> atıyorsun.');
    if(S.pen&&!fin&&isIslek(t)) w.push('Bu taş yerdeki bir pere işlenebilir — <b>+101 ceza</b> yazılır.');
    if(!S.pen) w.length=isJok(t)&&!fin?w.length:0;
    if(w.length) return askBox(w.join('<br>'),'Yine de at','Vazgeç',v=>{ if(v){ sel=t; doDiscard(true); } });
  }
  if(NET.on){ sel=null; netSend({t:'discard',id:t.id}); sfx.put(); return; }
  const from=rectOf(document.querySelector('.slot .tile[data-id="'+t.id+'"]'));
  if(!delFrom(0,t)){ sel=null; render(); return; }
  if(S.pen&&!fin&&isIslek(t)){ p.pen=(p.pen||0)+101; sfx.pen(); toast('İşlek taş atıldı · +101 ceza',2400); }
  if(S.pen&&S.mustOpen===0&&!p.opened){ p.pen=(p.pen||0)+101; sfx.pen();
    note('Sen: yerden alıp açamadı +101'); toast('Yerden aldın ama açamadın · +101 ceza',2600); }
  S.mustOpen=null;
  p.disc.push(t); sel=null; lastDrawn=null; note('Sen: '+tn(t)+' attı');
  render(); fly(t,from,rectOf($('#z0')),240); sfx.put(); buzz(12);
  if(handOf(0).length===0&&p.opened){ sfx.win(); return endHand(0,{okey:isJok(t),elden:!!p.justOpened,pairs:p.pairs}); }
  nextTurn();
}
function drawPile(){
  if(S.turn!==0||S.phase!=='draw'||over) return;
  if(NET.on) return netSend({t:'draw'});
  if(!S.pile.length) return endHand(null,{});
  const t=S.pile.pop();
  const from=rectOf($('#deste'));
  if(!addTo(0,t)){ S.pile.push(t); return toast('Istaka dolu'); }
  lastDrawn=t.id; S.phase='discard'; render();
  fly(t,from,rectOf(document.querySelector('.slot .tile[data-id="'+t.id+'"]')),240); sfx.put();
  if(S.pile.length===5) toast('Destede 5 taş kaldı',2200);
}
function takeDisc(){
  if(S.turn!==0||S.phase!=='draw'||over) return;
  if(NET.on) return netSend({t:'take'});
  if(!S.players[0].opened&&S.rdraw==='kapali') return toast('Elini açmadan yerden taş alamazsın',2200);
  const lp=S.players[3]; if(!lp.disc.length) return toast('Solda taş yok');
  const t=lp.disc[lp.disc.length-1];
  if(!addTo(0,t)) return toast('Istaka dolu');
  const from=rectOf($('#z3'));
  lp.disc.pop(); lastDrawn=t.id; S.took=t.id; noteWant(0,t); S.phase='discard';
  if(!S.players[0].opened){ S.mustOpen=0; toast('Yerden aldın — bu tur açmalısın',2400); }
  render();
  fly(t,from,rectOf(document.querySelector('.slot .tile[data-id="'+t.id+'"]')),240); sfx.put();
}

/* ================= ISTAKA DÜZENİ ================= */
function tryLayout(chunks){
  const rack=new Array(SLOTS).fill(null); let row=0,pos=0;
  for(const arr of chunks){
    if(arr.length>COLS) return null;
    if(pos+arr.length>COLS){ row++; pos=0; }
    if(row>1) return null;
    for(const t of arr) rack[row*COLS+(pos++)]=t;
    pos++; if(pos>=COLS){ row++; pos=0; }
  }
  return rack;
}
function autoSort(){
  const tiles=handOf(0); if(!tiles.length) return;
  const d=bestDecomp(tiles,'tiles');
  const melds=d.melds.slice().sort((a,b)=>b.length-a.length).map(m=>sortMeld(m));
  const rest=d.left.slice().sort((a,b)=>{
    const ja=isJok(a)?1:0, jb=isJok(b)?1:0;
    if(ja!==jb) return ja-jb;
    return (eC(a)-eC(b))||(eN(a)-eN(b));
  });
  const chunks=[]; let buf=[];
  for(let i=0;i<rest.length;i++){
    buf.push(rest[i]);
    const nx=rest[i+1];
    if(!nx||isJok(nx)||isJok(rest[i])||eC(nx)!==eC(rest[i])||eN(nx)-eN(rest[i])>2){ chunks.push(buf); buf=[]; }
  }
  let all=melds.concat(chunks), r=null;
  while(all.length){
    r=tryLayout(all); if(r) break;
    if(all.length<=melds.length+1) break;
    const b=all.pop(), a=all.pop(); all.push(a.concat(b));   // sığmazsa kalanları birleştir
  }
  if(!r){ r=new Array(SLOTS).fill(null); tiles.forEach((t,k)=>{ if(k<SLOTS) r[k]=t; }); }
  S.rack=r; integrity();
}
function moveTile(from,to){
  const r=S.rack;
  if(from===to||r[from]==null) return;
  if(r[to]==null){ r[to]=r[from]; r[from]=null; return; }
  const t=r[from]; r[from]=null;
  const row=Math.floor(to/COLS), a=row*COLS, b=a+COLS-1;
  let e=-1;
  for(let d=1;d<COLS;d++){
    if(to+d<=b&&r[to+d]==null){e=to+d;break;}
    if(to-d>=a&&r[to-d]==null){e=to-d;break;}
  }
  if(e<0){ const g=r.indexOf(null); if(g<0){r[from]=t;return;} const tmp=r[to]; r[to]=t; r[g]=tmp; return; }
  if(e>to) for(let i=e;i>to;i--) r[i]=r[i-1];
  else for(let i=e;i<to;i++) r[i]=r[i+1];
  r[to]=t;
}

function hintTile(){
  const h=handOf(0); if(!h.length) return null;
  const av=seenBy(0);
  let pool=bestDecomp(h,'points').left; if(!pool.length) pool=h.slice();
  let c=pool.filter(t=>!isJok(t)&&t.id!==S.took&&!isIslek(t));
  if(!c.length) c=pool.filter(t=>t.id!==S.took);
  if(!c.length) c=pool;
  c.sort((a,b)=>(connectivity(a,h)*2+potential(a,av))-(connectivity(b,h)*2+potential(b,av)));
  return c[0];
}
function useHint(){
  closeModal();
  if(S.turn!==0||S.phase!=='discard') return toast('İpucu için önce taş çek');
  const t=hintTile(); if(!t) return;
  sel=t; render(); toast('Önerilen atış işaretlendi',1800);
}

/* ================= ÇİZİM ================= */
function tileEl(t,cls){
  const d=document.createElement('div');
  const jk=isJok(t);
  d.className='tile '+(cls||'')+(jk?' jok':'')+(t.fake?' fake':'');
  if(jk){ d.style.color=CN[t.c]; d.innerHTML='<span>'+t.n+'</span><em>OKEY</em>'; }
  else if(t.fake){ d.style.color='#b8891f';
    d.innerHTML='<span>★</span><em style="color:'+CN[S.okeyC]+'">'+S.okeyN+'</em>'; }
  else { d.style.color=CN[t.c]; d.innerHTML='<span>'+t.n+'</span>'; }
  return d;
}
function render(){
  integrity();
  $('#scores').innerHTML=S.players.map((p,i)=>
    '<div class="sc'+(S.turn===i?' act':'')+(p.opened?' opn':'')+(S.esli?' t'+(i%2):'')+'"><span class="n">'+p.name+
    '</span><b>'+p.score+'</b><span class="s">'+(p.opened?(p.pairs?'çift':'açık'):'kapalı')+
    '</span></div>').join('');
  [0,1,2,3].forEach(i=>{
    const p=S.players[i], n=handOf(i).length, st=$('#s'+i);
    st.classList.toggle('turn',S.turn===i&&!over);
    st.querySelector('.who').innerHTML='<b>'+p.name+'</b><span>'+n+' taş</span>'+
      (p.opened?'<i>'+(p.pairs?'çift':'açık')+'</i>':'<i style="color:transparent">·</i>');
  });
  $('#l3').innerHTML=(S.turn===0&&S.phase==='draw'&&S.players[3].disc.length&&!over)
    ? 'Soldan al &#8679;' : (S.players[3].name+' attı');
  $('#handTag').innerHTML='EL<b>'+S.handNo+'/'+S.hands+'</b>';
  $('#desteN').textContent=S.pile.length;
  $('#deste').classList.toggle('live',S.turn===0&&S.phase==='draw'&&S.pile.length>0&&!over);
  for(let i=0;i<4;i++){
    const z=$('#z'+i), p=S.players[i]; z.innerHTML='';
    const t=p.disc[p.disc.length-1];
    if(t) z.appendChild(tileEl(t));
    if(p.disc.length){ const c=document.createElement('div'); c.className='cnt'; c.textContent=p.disc.length; z.appendChild(c); }
    z.classList.toggle('live', i===3&&S.turn===0&&S.phase==='draw'&&p.disc.length>0&&!over);
  }
  const mb=$('#melds'); mb.innerHTML='';
  S.players.forEach((p,pi)=>{
    if(!p.melds.length) return;
    const gr=document.createElement('div'); gr.className='mgrp';
    gr.innerHTML='<div class="who">'+p.name+'</div>';
    const row=document.createElement('div'); row.className='mrow';
    p.melds.forEach((m,mi)=>{
      const md=document.createElement('div'); md.className='meld'+(m.pair?' pairm':'');
      md.dataset.p=pi; md.dataset.m=mi;
      m.tiles.forEach(t=>md.appendChild(tileEl(t)));
      row.appendChild(md);
    });
    gr.appendChild(row); mb.appendChild(gr);
  });
  const rk=$('#rack'); rk.innerHTML='';
  const mark={};
  groupRanges().forEach(g=>{
    const ts=g.map(i=>S.rack[i]);
    if(g.length===2){ if(isPair(ts)) g.forEach(i=>{ mark[i]='pr'; }); return; }
    if(g.length<3) return;
    const ok=!!checkMeld(ts);
    g.forEach(i=>{ mark[i]=ok?'ok':'no'; }); });
  for(let i=0;i<SLOTS;i++){
    const s=document.createElement('div'); s.className='slot'+(mark[i]?' '+mark[i]:'');
    s.dataset.i=i;
    const t=S.rack[i];
    if(t){
      let c=''; if(sel&&sel.id===t.id)c='sel'; else if(lastDrawn===t.id)c='neu';
      const e=tileEl(t,c); e.dataset.id=t.id;
      if(drag&&drag.moved&&drag.i===i) e.style.opacity='.2';
      if(dealing&&!reduceMo) e.style.animation='dealin .3s '+(i*13)+'ms both';
      s.appendChild(e);
    }
    rk.appendChild(s);
  }
  const my=S.turn===0&&!over, disc=my&&S.phase==='discard';
  $('#bOpen').disabled=!disc; $('#bProc').disabled=!disc||!S.players[0].opened;
  $('#bDrop').disabled=!disc||!sel; $('#bSort').disabled=!my;
  const b=$('#bOpen'), me=S.players[0];
  if(me.opened){ b.textContent=me.pairs?'Çift koy':'Yere koy'; b.classList.remove('on'); }
  else if(!over){
    const gs=groups();
    const np=gs.filter(g=>g.length===2&&isPair(g)).length;
    const trips=gs.filter(g=>g.length>=3);
    const arr=trips.filter(g=>checkMeld(g)).reduce((a,g)=>a+checkMeld(g).points,0);
    let can;
    if(!trips.length&&np>=2){ can=np>=5; b.textContent=can?('Çift aç · '+np):('Çift aç '+np+'/5'); }
    else { const nd=S.mode==='katlamali'?S.baraj:101; can=myBest()>=nd;
      b.textContent=can?('Aç · '+Math.max(arr,myBest())):('Aç '+arr+'/'+nd); }
    b.classList.toggle('on',can);
  }
}

/* ================= SÜRÜKLE & DOKUN ================= */
let drag=null;
function killGhost(){ document.querySelectorAll('.ghost').forEach(e=>e.remove()); }
function clearHot(){ document.querySelectorAll('.hot').forEach(e=>e.classList.remove('hot')); }
function tapTile(i){
  const t=S.rack[i]; if(!t) return;
  if(sel&&sel.id===t.id){
    if(S.turn===0&&S.phase==='discard'&&!over) doDiscard();
    else { sel=null; render(); }
  } else { sel=t; render(); sfx.tap(); }
}
$('#rack').addEventListener('pointerdown',function(e){
  const el=e.target.closest('.tile'); if(!el) return;
  const slot=el.parentElement; if(!slot||slot.dataset.i===undefined) return;
  e.preventDefault();
  drag={i:+slot.dataset.i,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false,pid:e.pointerId};
},{passive:false});

window.addEventListener('pointermove',function(e){
  if(!drag||e.pointerId!==drag.pid) return;
  drag.lx=e.clientX; drag.ly=e.clientY;
  if(!drag.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8) return;
  e.preventDefault();
  if(!drag.moved){
    drag.moved=true; killGhost();
    const t=S.rack[drag.i]; if(!t){ drag=null; return; }
    const gh=tileEl(t); gh.classList.add('ghost'); ($('#stage')||document.body).appendChild(gh); drag.gh=gh;
    const src=document.querySelector('.slot[data-i="'+drag.i+'"] .tile'); if(src) src.style.opacity='.2';
  }
  const L=toLocal(e.clientX,e.clientY);
  drag.gh.style.left=L.x+'px'; drag.gh.style.top=L.y+'px';
  clearHot();
  const el=document.elementFromPoint(e.clientX,e.clientY);
  if(el){
    const sl=el.closest('.slot'); if(sl) sl.classList.add('hot');
    const dz=el.closest('#z0'); if(dz&&S.turn===0&&S.phase==='discard'&&!over) dz.classList.add('hot');
  }
},{passive:false});

function endDrag(drop){
  if(!drag) return;
  const d=drag; drag=null;
  killGhost(); clearHot();
  if(!d.moved){ tapTile(d.i); return; }
  if(drop){
    const el=document.elementFromPoint(d.lx,d.ly);
    const sl=el&&el.closest('.slot');
    if(sl){ moveTile(d.i,+sl.dataset.i); }
    else if(el&&el.closest('#z0')&&S.turn===0&&S.phase==='discard'&&!over){
      sel=S.rack[d.i]; doDiscard(); return;
    }
  }
  render();
}
window.addEventListener('pointerup',e=>{ if(drag&&e.pointerId===drag.pid) endDrag(true); });
window.addEventListener('pointercancel',()=>endDrag(false));
window.addEventListener('blur',()=>endDrag(false));

$('#melds').addEventListener('click',function(e){
  const md=e.target.closest('.meld'); if(!md) return;
  if(!sel||S.turn!==0||S.phase!=='discard'||!S.players[0].opened||over) return;
  const me=S.players[0], m=S.players[+md.dataset.p].melds[+md.dataset.m];
  if(me.justOpened) return toast('Açtığın turda işleyemezsin — sonraki turunda',2400);
  const own=+md.dataset.p;
  if(NET.on){
    const lay=m.pair?pairLayout(m.tiles):meldLayout(m.tiles);
    const hit=lay.find(x=>isJok(x.t)&&x.rep&&x.rep.c===eC(sel)&&x.rep.n===eN(sel));
    netSend({t:hit?'swap':'add',pi:netAbs(own),mi:+md.dataset.m,id:sel.id});
    sel=null; return;
  }
  const jk=swapOkey(m,sel);          // önce okey değiştirmeyi dene
  if(jk){ const giv=sel; delFrom(0,giv); addTo(0,jk); sel=jk;
    if(S.pen&&own!==0){ S.players[own].pen=(S.players[own].pen||0)+101;
      note(S.players[own].name+': okeyini kaptırdı +101'); }
    render();
    sfx.swap(); buzz(15); note('Sen: okeyi aldı'); toast('Okeyi aldın, yerine taşını verdin',1800); return; }
  if(me.pairs) return toast('Çift açan oyuncu işleyemez');
  if(m.pair) return toast('Çift perlere işlenemez');
  if(tryAdd(m,sel)){ note('Sen: '+tn(sel)+' işledi'); delFrom(0,sel); sel=null; render(); sfx.tap(); toast('İşlendi',900); }
  else toast('Bu taş bu pere işlenemez');
});
$('#deste').onclick=drawPile;
$('#z3').onclick=takeDisc;
$('#z0').onclick=()=>{ if(sel) doDiscard(); };
$('#bDrop').onclick=doDiscard;
$('#bOpen').onclick=doOpen;
$('#bProc').onclick=doProcess;
$('#bSort').onclick=()=>{ if(S.turn===0&&!over){ autoSort(); sel=null; render(); toast('Perler ayrıldı',900); } };

/* ================= MODAL ================= */
let askCb=null;
function askBox(html,ok,cancel,cb){
  askCb=cb;
  showModal('<h2>Emin misin?</h2><div style="margin:2px 0 4px">'+html+'</div>'+
    '<div class="row"><button class="gh" onclick="resolveAsk(false)">'+cancel+'</button>'+
    '<button onclick="resolveAsk(true)">'+ok+'</button></div>');
}
function resolveAsk(v){ closeModal(); const c=askCb; askCb=null; if(c) c(v); }
function showModal(h){ $('#mbox').innerHTML=h; $('#modal').classList.add('on'); }
function closeModal(){ $('#modal').classList.remove('on'); }
$('#modal').onclick=e=>{ if(e.target.id==='modal') closeModal(); };
function setLvl(v){ S.lvl=v; CFG.lvl=v; saveCfg(); $('#bMenu').click(); }
function toggleSnd(){ sndOn=!sndOn; CFG.snd=sndOn?1:0; if(sndOn) sfx.tap(); saveCfg(); $('#bMenu').click(); }
$('#bMenu').onclick=()=>{
  const L=['Kolay','Normal','Zor'];
  let h='<h2>Oyun</h2>'+
    '<div class="res"><span>Tür</span><b>'+(S.mode==='katlamali'?'Katlamalı':'Klasik')+
      (S.esli?' · Eşli':'')+(S.pen?'':' · Cezasız')+'</b></div>'+
    (S.mode==='katlamali'?'<div class="res"><span>Açma barajı</span><b>'+S.baraj+'</b></div>':'')+
    (S.esli?'<div class="res"><span>'+teamName(0)+'</span><b>'+teamScore(0)+'</b></div>'+
            '<div class="res"><span>'+teamName(1)+'</span><b>'+teamScore(1)+'</b></div>':'')+
    (NET.on?'<div class="res"><span>Oda</span><b>'+NET.code+'</b></div>':'')+
    '<div class="res"><span>El</span><b>'+S.handNo+' / '+S.hands+'</b></div>'+
    '<div class="res"><span>Destede kalan</span><b>'+S.pile.length+'</b></div>'+
    '<div class="res"><span>Okey taşı</span><b>'+CNM[S.okeyC]+' '+S.okeyN+'</b></div>'+
    '<h3>Ayarlar</h3>'+
    '<div class="row">'+L.map((n,k)=>'<button class="'+(S.lvl===k?'':'gh')+'" onclick="setLvl('+k+')">'+n+'</button>').join('')+'</div>'+
    '<div class="row"><button class="'+(sndOn?'':'gh')+'" onclick="toggleSnd()">Ses '+(sndOn?'açık':'kapalı')+'</button>'+
    '<button class="gh" onclick="useHint()">İpucu ver</button></div>'+(NET.on?'':'');
  if(log.length) h+='<h3>El geçmişi</h3><div style="font-size:11px;opacity:.8;line-height:1.75">'+
    log.slice().reverse().join('<br>')+'</div>';
  h+='<div class="row"><button onclick="closeModal()">Oyuna dön</button></div>'+
     '<div class="row"><button class="gh" onclick="askBox(\\'Bu oyun silinecek.\\',\\'Ana menü\\',\\'Vazgeç\\',function(v){if(v){NET.on?netLeave():goHome();}})">Ana menü</button></div>';
  showModal(h);
};
$('#bHelp').onclick=()=>showModal('<h2>101 Okey</h2>'+
  '<h3>Amaç</h3><p>5 el oynanır. En az ceza puanıyla biten kazanır. Elini açmak için toplam <b>101 puanlık</b> per/seri veya <b>5 çift</b> gerekir.</p>'+
  '<h3>Perler</h3><ul>'+
  '<li><b>Per:</b> Aynı sayının farklı renkleri (3–4 taş)</li>'+
  '<li><b>Seri:</b> Aynı renkte ardışık sayılar (en az 3 taş) — 13\\'ten sonra 1 bağlanmaz</li>'+
  '<li><b>1 taşı 11 puandır</b> (1-2-3 veya 12-13-1 olabilir)</li>'+
  '<li><b>Okey</b> her taşın yerine geçer — altın renkli, sayısı ters durur</li>'+
  '<li><b>Sahte okey (★)</b> gerçek okey taşı sayılır</li></ul>'+
  '<h3>Çift açma</h3><ul>'+
  '<li>101 yerine <b>5 çift</b> ile de açabilirsin; sonra yalnızca çift koyarsın, işleyemezsin</li>'+
  '<li>Çift giden bitirirse diğerlerinin cezası <b>2 katına</b> çıkar</li></ul>'+
  '<h3>Oyun türleri</h3><ul>'+
  '<li><b>Klasik 101:</b> açma barajı hep 101\\'dir</li>'+
  '<li><b>Katlamalı 101:</b> ilk açan 110 açtıysa sonraki en az <b>111</b> açmalı; baraj her açanla yükselir</li>'+
  '<li><b>Eşli 2v2:</b> karşındaki oyuncu eşindir, puanlar takım olarak toplanır</li></ul>'+
  '<h3>Sıra kuralları</h3><ul>'+
  '<li>Desteden çek <b>veya</b> soldakinin attığını al</li>'+
  '<li>Yerden alma kuralını girişten seçersin: <b>açmadan alınmaz</b> ya da <b>alırsan o tur açmak zorundasın</b> (açamazsan +101)</li>'+
  '<li>Yerden aldığın taşı <b>aynı tur atamazsın</b></li>'+
  '<li><b>Açtığın turda işleyemezsin</b>, sonraki turunda işlersin</li>'+
  '<li>Yerdeki bir perde okey varsa, o taşın gerçeğini verip <b>okeyi alabilirsin</b> (taşı seç, pere dokun)</li></ul>'+
  '<h3>Puanlama</h3><ul>'+
  '<li>Eli bitiren <b>−101</b>; okeyle veya elden bitirirse <b>−202</b>; ikisi birden <b>−404</b></li>'+
  '<li>Açmış ama bitirememiş: elinde kalan taşların değeri (<b>her okey +101</b>)</li>'+
  '<li>Hiç açamayan: <b>+202</b></li>'+
  '<li><b>İşlek atma:</b> yerdeki bir pere eklenebilen taşı atarsan <b>+101 ceza</b></li>'+
  '<li><b>Okey kaptırma:</b> senin perindeki okeyi başkası alırsa sana <b>+101 ceza</b></li>'+
  '<li>Cezalar girişten kapatılabilir</li></ul>'+
  '<h3>Kontroller</h3><ul>'+
  '<li>Taşı <b>sürükle</b> — ıstakada yerini değiştir, aradakiler kayar</li>'+
  '<li>Taşı kendi atma alanına sürükle = at · dokun = seç, tekrar dokun = at</li>'+
  '<li>Grupların <b>arasına boşluk bırak</b>; geçerliler yeşil, çiftler mavi, geçersizler kırmızı</li>'+
  '<li><b>Sırala</b> perleri ayırır · Menüden <b>ipucu</b> alabilirsin</li></ul>'+
  '<div class="row"><button onclick="closeModal()">Kapat</button></div>');

function saveCfg(){ try{ window.storage.set('okey101-cfg',JSON.stringify(CFG)); }catch(e){} }
function loadCfg(){ try{ Promise.resolve(window.storage.get('okey101-cfg')).then(r=>{
    if(!r) return; Object.assign(CFG,JSON.parse(r.value)); sndOn=!!CFG.snd; renderHome();
  }).catch(()=>{}); }catch(e){} }
/* ================= ONLINE ================= */
const NET={on:false,ws:null,you:0,host:false,code:'',started:false,last:null};
const cv=t=>t?({id:t.id,c:t.c,n:t.n,fake:!!t.f}):null;
function netSend(o){ if(NET.ws&&NET.ws.readyState===1) NET.ws.send(JSON.stringify(o)); }
function netAbs(r){ return (r+NET.you)%4; }
function netConnect(code,ad){
  try{ NET.ws&&NET.ws.close(); }catch(e){}
  NET.code=code; NET.on=true; NET.started=false;
  const pr=location.protocol==='https:'?'wss':'ws';
  const ws=new WebSocket(pr+'://'+location.host+'/ws/'+code+'?ad='+encodeURIComponent(ad));
  NET.ws=ws;
  ws.onmessage=e=>{ let m; try{ m=JSON.parse(e.data); }catch(x){ return; } netMsg(m); };
  ws.onclose=()=>{ if(NET.on){ NET.on=false; toast('Bağlantı kesildi',3000); renderHome(); $('#home').classList.remove('off'); } };
  ws.onerror=()=>toast('Sunucuya bağlanılamadı',3000);
}
function netLeave(){ NET.on=false; try{ NET.ws&&NET.ws.close(); }catch(e){} NET.started=false; goHome(); }
function netMsg(sn){
  if(sn.t==='err') return toast(sn.m,2600);
  if(sn.t!=='state') return;
  NET.you=sn.you; NET.host=!!sn.host; NET.last=sn;
  if(!sn.started){ NET.started=false; $('#home').classList.remove('off'); renderLobby(sn); return; }
  const fresh=!NET.started; NET.started=true;
  $('#home').classList.add('off');
  applyNet(sn,fresh);
  if(sn.over&&sn.result) netResult(sn); 
}
function applyNet(sn,fresh){
  const me=sn.you, abs=r=>(r+me)%4;
  const old=(S&&S.net)?S:null;
  const ns={net:true,esli:!!sn.cfg.esli,mode:sn.cfg.mode,pen:!!sn.cfg.pen,rdraw:sn.cfg.rdraw,lvl:1,
    hands:sn.hands,handNo:sn.handNo,baraj:sn.baraj,took:sn.took,mustOpen:null,
    okeyC:sn.okeyC,okeyN:sn.okeyN,ind:cv(sn.ind),pile:new Array(sn.pile).fill(0),
    turn:(sn.turn-me+4)%4,phase:sn.phase,starter:0,
    players:[0,1,2,3].map(r=>{
      const a=abs(r), d=sn.disc[a], dc=new Array(d.n).fill(null);
      if(d.top) dc[d.n-1]=cv(d.top);
      return {name:(sn.seats[a]&&sn.seats[a].name)||('Oyuncu '+(a+1)),
        hand: r===0 ? sn.hand.map(cv) : new Array(sn.counts[a]).fill(0).map((_,i)=>({id:-2-i,c:0,n:1,fake:false})),
        melds: sn.melds[a].map(m=>({tiles:m.tiles.map(cv),pair:!!m.pair})),
        disc:dc, opened:!!sn.opened[a], pairs:!!sn.pairs[a], pen:sn.pen[a],
        score:sn.score[a], justOpened:false, want:new Set()};
    })};
  const mine=ns.players[0].hand, rack=new Array(SLOTS).fill(null), byId=new Map(mine.map(t=>[t.id,t]));
  if(old&&old.rack&&!fresh) old.rack.forEach((t,i)=>{ if(t&&byId.has(t.id)){ rack[i]=byId.get(t.id); byId.delete(t.id); } });
  byId.forEach(t=>{ const k=rack.indexOf(null); if(k>=0) rack[k]=t; });
  ns.rack=rack; S=ns; over=!!sn.over;
  log=(sn.log||[]).slice(); if(sel){ const f=mine.find(t=>t.id===sel.id); sel=f||null; }
  if(fresh){ autoSort(); }
  render();
}
function netResult(sn){
  const r=sn.result;
  let h='<h2>'+(r.win===null?'Deste bitti':(sn.seats[r.win].name+' eli bitirdi'))+'</h2>'+
        '<h3>El '+sn.handNo+' / '+sn.hands+'</h3>';
  r.rows.slice().sort((a,b)=>a.s-b.s).forEach(x=>{
    h+='<div class="res '+(x.win?'win':'')+'"><span>'+x.name+' <span style="opacity:.5">'+
       (x.d>=0?'+':'')+x.d+'</span></span><b>'+x.s+'</b></div>';
  });
  h+= r.last
    ? '<h3 style="text-align:center;margin-top:14px;font-size:12px">Oyun bitti</h3>'+
      '<div class="row"><button class="gh" onclick="netLeave()">Ana menü</button></div>'
    : (NET.host ? '<div class="row"><button onclick="netSend({t:\\'next\\'});closeModal()">Sonraki el</button></div>'
                : '<div class="row"><button class="gh" onclick="closeModal()">Kapat</button></div>');
  showModal(h);
}

/* ================= GİRİŞ EKRANI ================= */
const CFG={mp:'tek',ad:'',mode:'klasik',esli:0,hands:5,lvl:1,rdraw:'kapali',pen:1,snd:1};
function pick(g,v){ CFG[g]=(v==='0'||v==='1')?+v:(isNaN(v)?v:+v); if(g==='snd') sndOn=!!CFG.snd;
  sfx.tap(); saveCfg();
  if(NET.on&&!NET.started){ netSend({t:'cfg',cfg:{mode:CFG.mode,esli:CFG.esli,hands:CFG.hands,rdraw:CFG.rdraw,pen:CFG.pen}});
    renderLobby(NET.last); }
  else renderHome(); }
function opt(g,v,label,sub){
  return '<button class="opt'+(String(CFG[g])===String(v)?' sel':'')+'" onclick="pick(\\''+g+'\\',\\''+v+'\\')">'+
    '<b>'+label+'</b>'+(sub?'<i>'+sub+'</i>':'')+'</button>';
}
function brandHTML(){
  return '<div class="brand"><div id="logo"></div><h1>101 Okey</h1>'+
    '<div class="sub">Mert Hazeyn Genç tarafından geliştirildi</div></div>';
}
function drawLogo(){
  const lg=$('#logo'); if(!lg) return; lg.innerHTML='';
  const fake={id:-1,c:null,n:null,fake:true};
  [{id:-2,c:0,n:1,fake:false},fake,{id:-3,c:2,n:1,fake:false}].forEach(t=>lg.appendChild(tileEl(t)));
}
function gameOpts(){
  return '<h3>Oyun türü</h3><div class="opts">'+
      opt('mode','klasik','Klasik 101','Açma barajı hep 101')+
      opt('mode','katlamali','Katlamalı 101','Her açan bir öncekini geçmeli')+
    '</div>'+
    '<h3>Düzen</h3><div class="opts">'+
      opt('esli','0','Tek kişilik','Herkes kendi için')+
      opt('esli','1','Eşli 2v2','Karşındaki eşin')+
    '</div>'+
    '<h3>Yerden taş alma</h3><div class="opts">'+
      opt('rdraw','kapali','Açmadan alınmaz','Açılana kadar yalnız desteden')+
      opt('rdraw','mecburi','Alırsan açacaksın','Açamazsan +101 ceza')+
    '</div>'+
    '<h3>El sayısı</h3><div class="opts">'+
      opt('hands','3','3 el')+opt('hands','5','5 el')+opt('hands','7','7 el')+
    '</div>'+
    '<h3>Cezalar</h3><div class="opts">'+
      opt('pen','1','Cezalı','İşlek atma, okey kaptırma +101')+
      opt('pen','0','Cezasız','Yalnız el sonu puanları')+
    '</div>';
}
function renderHome(){
  const h=$('#home .wrap');
  let body;
  if(CFG.mp==='online'){
    body='<h3>Arkadaşlarla oyna</h3>'+
      '<input id="adInp" maxlength="12" placeholder="Adın" value="'+(CFG.ad||'')+'">'+
      '<div class="row" style="display:flex;gap:7px;margin-top:9px">'+
        '<button id="start" style="margin:0" onclick="netCreate()">Oda kur</button></div>'+
      '<h3>Ya da bir odaya katıl</h3>'+
      '<input id="kodInp" class="code" maxlength="4" placeholder="KOD">'+
      '<button id="start" onclick="netJoin()">Odaya katıl</button>'+
      '<button class="link" onclick="pick(\\'mp\\',\\'tek\\')">← Tek başına oyna</button>';
  } else {
    body=gameOpts()+
      '<h3>Rakipler</h3><div class="opts">'+
        opt('lvl','0','Kolay')+opt('lvl','1','Normal')+opt('lvl','2','Zor','Taş sayar, seni yakmaz')+
      '</div>'+
      '<h3>Ses</h3><div class="opts">'+opt('snd','1','Açık')+opt('snd','0','Kapalı')+'</div>'+
      '<button id="start" onclick="startGame()">Tek başına başlat</button>'+
      '<button class="link" onclick="pick(\\'mp\\',\\'online\\')">Arkadaşlarla oyna →</button>'+
      '<button class="link" onclick="$(\\'#bHelp\\').click()">Kuralları oku</button>';
  }
  h.innerHTML=brandHTML()+'<div class="panel">'+body+'</div>';
  drawLogo();
}
function renderLobby(sn){
  const h=$('#home .wrap');
  let b='<h3>Oda kodu</h3><div class="roomcode">'+NET.code+'</div>'+
    '<div style="text-align:center;font-size:calc(var(--ah)*.024);opacity:.5;margin-top:6px">'+
    'Arkadaşlarına bu kodu gönder</div><h3>Koltuklar</h3>';
  sn.seats.forEach((x,i)=>{
    b+='<div class="seatrow'+(i===sn.you?' me':'')+'"><b>'+(x.name||'— boş —')+
       '</b><span>'+(i===sn.you?'sen':(x.name?(x.bot?'bot':'hazır'):'bekleniyor'))+'</span></div>';
  });
  if(sn.host){
    b+=gameOpts()+'<button id="start" onclick="netSend({t:\\'start\\'})">Oyunu başlat</button>'+
       '<div style="text-align:center;font-size:calc(var(--ah)*.023);opacity:.45;margin-top:7px">'+
       'Boş koltuklara bot oturur</div>';
  } else {
    b+='<div style="text-align:center;opacity:.6;margin-top:18px;font-size:calc(var(--ah)*.028)">'+
       'Oda sahibinin başlatması bekleniyor…</div>';
  }
  b+='<button class="link" onclick="netLeave()">Odadan çık</button>';
  h.innerHTML=brandHTML()+'<div class="panel">'+b+'</div>';
  drawLogo();
}
function netCreate(){
  const ad=($('#adInp').value||'').trim().slice(0,12)||'Oyuncu';
  CFG.ad=ad; saveCfg();
  fetch('/yeni').then(r=>r.json()).then(d=>netConnect(d.code,ad))
    .catch(()=>toast('Bu adreste çevrimiçi sunucu yok. Statik olarak yayınlanmış bir kopyada yalnız tek kişilik mod çalışır.',4200));
}
function netJoin(){
  const ad=($('#adInp').value||'').trim().slice(0,12)||'Oyuncu';
  const kod=($('#kodInp').value||'').trim().toUpperCase();
  if(kod.length<3) return toast('Oda kodunu gir');
  CFG.ad=ad; saveCfg(); netConnect(kod,ad);
}
function startGame(){
  NET.on=false; $('#home').classList.add('off');
  sndOn=!!CFG.snd; ac();
  newGame();
}
function goHome(){ closeModal(); NET.started=false; $('#home').classList.remove('off'); renderHome(); }

S={okeyC:2,okeyN:8,players:[],esli:false};   // yalnızca giriş ekranı çizimi için
renderHome(); loadCfg();
</script>
</body>
</html>
`;
