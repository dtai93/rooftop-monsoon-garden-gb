// Boot the deterministic fixed-step rooftop scene and draw its first readable HUD.
import { HEIGHT, MAX_FRAME, STEP, WIDTH } from './core/config.js';
import { createInput } from './core/input.js';
import { createRandom } from './core/random.js';
import { setupCanvas } from './render/canvas-setup.js';
import { createBeds, selectBedAt } from './garden/beds.js';
const canvas = document.querySelector('#garden');
const viewport = setupCanvas(canvas);
const ctx = viewport.context;
const W = WIDTH, H = HEIGHT;
const ink = '#3b2a1f', cream = '#fff4d8', green = '#47784b';
const params = new URLSearchParams(location.search);
const parsedSeed = Number.parseInt(params.get('seed') ?? '7', 10);
const random = createRandom(Number.isInteger(parsedSeed) ? parsedSeed : 7);
const input = createInput(canvas);
const beds = createBeds();
let day = 17, elapsed = 0, breeze = random(), lastFrame = 0, accumulator = 0;
let paused = false, previousKeys = new Set();
function rounded(x,y,w,h,r,fill,stroke=ink) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle=fill; ctx.fill();
  ctx.lineWidth=3; ctx.strokeStyle=stroke; ctx.stroke();
}
function label(text,x,y,size=20,color=ink,weight=700) {
  ctx.fillStyle=color; ctx.font=`${weight} ${size}px "Trebuchet MS", sans-serif`; ctx.fillText(text,x,y);
}
function leaf(x,y,s,color) {
  ctx.fillStyle=color; ctx.strokeStyle=ink; ctx.lineWidth=2;
  ctx.beginPath(); ctx.ellipse(x,y,s,s*.48,-.5,0,Math.PI*2); ctx.fill(); ctx.stroke();
}
function bed(i) {
  const {x,y,kind,id}=beds[i];
  const colors=['#73ad62','#6c9c4b','#4f884e','#92bd5e','#629c58','#80ad51','#4b8b55','#8ab650','#649e4c'];
  rounded(x,y,215,100,15,kind==='foam'?'#f8f2df':kind==='clay'?'#bd7252':'#9b6946');
  rounded(x+12,y+10,191,78,10,'#684b35','#684b35');
  ctx.fillStyle='#563d2d'; ctx.fillRect(x+19,y+18,177,61);
  for(let n=0;n<5;n++){
    const px=x+35+n*34, stage=(i+n)%5;
    if(stage===0){ ctx.fillStyle='#cda979'; ctx.beginPath();ctx.ellipse(px,y+65,8,4,0,0,7);ctx.fill(); }
    if(stage===1){ ctx.strokeStyle=colors[i];ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px,y+67);ctx.quadraticCurveTo(px-4,y+43,px+2,y+39);ctx.stroke();leaf(px+7,y+44,9,colors[i]); }
    if(stage>=2){ const tall=stage===2?24:stage===3?35:43;ctx.strokeStyle='#4b713d';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px,y+70);ctx.lineTo(px,y+70-tall);ctx.stroke();leaf(px-9,y+60-tall/2,11,colors[i]);leaf(px+9,y+55-tall,12,colors[i]); }
    if(stage===4){ctx.fillStyle=i===2?'#d94735':i===4?'#edc647':'#e87540';ctx.beginPath();ctx.arc(px,y+27,8,0,7);ctx.fill();ctx.strokeStyle=ink;ctx.stroke();}
  }
  rounded(x+14,y+78,78,20,6,'#fff5dc');label(`BED ${i+1}`,x+20,y+94,12);
  if (selectedBed === id) { ctx.strokeStyle='#f6d35d';ctx.lineWidth=5;ctx.strokeRect(x-4,y-4,223,108); }
}
let selectedBed = 4;
function draw() {
  ctx.fillStyle='#d9e7df';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#b9d1c5';ctx.fillRect(0,115,W,165);
  for(let i=0;i<8;i++){rounded(i*175-20,155+(i%3)*18,100,95,8,['#e7bd8c','#d08c69','#e2d0aa'][i%3]);rounded(i*175+25,142+(i%3)*18,38,26,6,'#718f82');}
  ctx.fillStyle='#cf9a70';ctx.fillRect(0,270,W,530);
  ctx.strokeStyle='#b87d5c';ctx.lineWidth=3;for(let x=0;x<W;x+=70){ctx.beginPath();ctx.moveTo(x,285);ctx.lineTo(x,800);ctx.stroke();}
  for(let y=330;y<800;y+=90){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  ctx.fillStyle='#594637';ctx.fillRect(0,259,W,15);ctx.fillRect(0,243,12,40);ctx.fillRect(W-12,243,12,40);
  for(let i=0;i<9;i++)bed(i);
  rounded(55,330,125,155,25,'#4e9db0');label('RAIN',78,390,21);label('BARREL',70,417,19);label('38 L',83,461,25);
  // Co Lan, her broad leaf hat, green apron and unmistakable hand-held watering can.
  ctx.fillStyle='#273b31';ctx.beginPath();ctx.ellipse(1110,574,42,19,0,0,7);ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#e2aa79';ctx.beginPath();ctx.arc(1110,550,19,0,7);ctx.fill();ctx.stroke();
  rounded(1087,567,47,83,12,'#3f754c');ctx.fillStyle='#e4c49b';ctx.fillRect(1092,651,15,54);ctx.fillRect(1117,651,15,54);
  rounded(1019,618,47,27,8,'#75a54f');ctx.fillRect(1010,614,17,7);label('CO LAN',1067,735,22);
  rounded(945,588,60,37,8,'#5c9b57');ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.beginPath();ctx.arc(1002,606,14,-1.2,1.2);ctx.stroke();
  ctx.strokeStyle='#6ebbd1';ctx.lineWidth=3;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(929+i*8,612+i*3);ctx.lineTo(899+i*8,670+i*3);ctx.stroke();}
  rounded(26,18,267,59,15,cream);label('ROOFTOP MONSOON',43,56,25);
  rounded(307,15,947,72,14,cream);label(`RAINY SEASON · DAY ${day} / 28`,326,44,21);label(`D${day} TODAY`,335,73,18,'#c84c35');
  for(let i=0;i<10;i++){rounded(516+i*69,28,58,43,9,i===9?'#efcb67':i===2?'#ef8c63':'#e6efdc');label(i===9?'D28':'D'+(17+i),523+i*69,56,15);}
  label('D18 DOWNPOUR · D19 HEAT',888,76,15,'#395f78');
  rounded(1000,99,247,90,13,cream);label('CO BA · 6 BASIL BY D20',1014,127,16);label('ORDER  4 / 6',1014,158,19,green);
  rounded(495,678,730,104,14,cream);label('SEEDS',514,705,17);label('🌿 SPINACH  4   BASIL  3   CHILI  2   TOMATO  2   LUFFA  2   GOLD  2',514,733,15);
  label('HARVEST CRATE',514,760,16);label('CHILI  4   BASIL  2   TOMATO  1     186,000 ₫',677,760,16);
  rounded(827,602,202,42,11,'#fff1c8');label(`MOISTURE ${Math.round(34+breeze*5)} → 70`,838,630,17,green);
  label('+4 CHILI',750,599,22,'#bb3f2e');label('+1 / DAY',452,494,16,green);
}
function step() {
  elapsed += STEP;
  breeze = random();
  for (const press of input.takePresses()) {
    const target = selectBedAt(beds, press);
    if (target) selectedBed = target.id;
  }
  const pressed = key => input.pressed(key) && !previousKeys.has(key);
  if (pressed('n')) day = Math.min(28, day + 1);
  if (pressed('p')) paused = !paused;
  if (pressed('f')) elapsed += 1;
  previousKeys = new Set(['n','p','f'].filter(key => input.pressed(key)));
}
function frame(now) {
  requestAnimationFrame(frame);
  const delta = Math.min((now - lastFrame) / 1000, MAX_FRAME);
  lastFrame = now;
  if (!paused) {
    accumulator += delta;
    while (accumulator >= STEP) { step(); accumulator -= STEP; }
  } else accumulator = 0;
  draw();
}
window.addEventListener('resize', viewport.resize);
viewport.resize();
requestAnimationFrame(frame);
window.__shotReady=true;
