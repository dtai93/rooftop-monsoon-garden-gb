// Boot the deterministic fixed-step rooftop scene and draw its first readable HUD.
import { HEIGHT, MAX_FRAME, STEP, WIDTH } from './core/config.js';
import { createInput } from './core/input.js';
import { createRandom } from './core/random.js';
import { setupCanvas } from './render/canvas-setup.js';
import { createBeds, selectBedAt } from './garden/beds.js';
import { drawCrop } from './render/crop-sprites.js';
import { advanceClock, createDayCycle, finishDay } from './garden/day-cycle.js';
import { createToolState, chooseTool, refillCan, useTool } from './garden/tools.js';
import { createGardener, updateGardener, walkToBed } from './garden/gardener-lan.js';
import { drawGardener } from './render/gardener-sprite.js';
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
const toolState = createToolState();
const gardener = createGardener();
const cycle = createDayCycle(17);
let elapsed = 0, breeze = random(), lastFrame = 0, accumulator = 0;
let paused = false;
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
  rounded(x,y,215,100,15,kind==='foam'?'#f8f2df':kind==='clay'?'#bd7252':'#9b6946');
  rounded(x+12,y+10,191,78,10,'#684b35','#684b35');
  ctx.fillStyle='#563d2d'; ctx.fillRect(x+19,y+18,177,61);
  for(let n=0;n<5;n++){
    const px=x+35+n*34, stage=(beds[i].growthStage+n%3)%5;
    drawCrop(ctx,beds[i].crop,stage,px,y+70,.62);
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
  rounded(55,330,125,155,25,'#4e9db0');label('RAIN',78,390,21);label('BARREL',70,417,19);label(`${toolState.barrel} L`,83,461,25);
  drawGardener(ctx,gardener);
  rounded(26,18,267,59,15,cream);label('ROOFTOP MONSOON',43,56,25);
  rounded(307,15,947,72,14,cream);label(`RAINY SEASON · DAY ${cycle.day} / 28`,326,44,21);label(`D${cycle.day} TODAY`,335,73,18,'#c84c35');
  for(let i=0;i<10;i++){const marker=cycle.day+i;rounded(516+i*69,28,58,43,9,marker===28?'#efcb67':marker===cycle.day?'#ef8c63':'#e6efdc');label(marker<=28?'D'+marker:'·',523+i*69,56,15);}
  label('D18 DOWNPOUR · D19 HEAT',888,76,15,'#395f78');
  rounded(1000,99,247,90,13,cream);label('CO BA · 6 BASIL BY D20',1014,127,16);label('ORDER  4 / 6',1014,158,19,green);
  rounded(495,678,730,104,14,cream);label('SEEDS',514,705,17);label('🌿 SPINACH  4   BASIL  3   CHILI  2   TOMATO  2   LUFFA  2   GOLD  2',514,733,15);
  label('HARVEST CRATE',514,760,16);label('CHILI  4   BASIL  2   TOMATO  1     186,000 ₫',677,760,16);
  rounded(827,602,202,42,11,'#fff1c8');label(`MOISTURE ${beds[selectedBed].moisture}%`,838,630,17,green);
  label('+4 CHILI',750,599,22,'#bb3f2e');label('+1 / DAY',452,494,16,green);
  rounded(26,505,190,55,10,cream);label(`${toolState.tool.toUpperCase()} · ${toolState.message}`,36,538,13,green);
}
function step() {
  elapsed += STEP;
  breeze = random();
  updateGardener(gardener, STEP);
  for (const press of input.takePresses()) {
    const target = selectBedAt(beds, press);
    if (target) {
      selectedBed = target.id;
      walkToBed(gardener, target);
      if (press.button === 0) useTool(toolState, target);
    }
    if (press.button === 0 && press.x < 190 && press.y > 320 && press.y < 500) refillCan(toolState);
  }
  for (const key of input.takeKeys()) {
    if (['q','w','e','r'].includes(key)) chooseTool(toolState, key);
    const seedIndex = Number.parseInt(key, 10) - 1;
    if (seedIndex >= 0 && seedIndex < 6) {
      toolState.seed = seedIndex;
      toolState.tool = 'trowel';
    }
    if (key === 'b') refillCan(toolState);
    if (key === 'n') finishDay(cycle, beds, 'sun');
    if (key === 'p') paused = !paused;
    if (key === 'f') elapsed += 1;
  }
  if (advanceClock(cycle, STEP)) finishDay(cycle, beds, 'sun');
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
