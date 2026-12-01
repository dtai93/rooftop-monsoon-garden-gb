// Boot the deterministic fixed-step rooftop scene and draw its first readable HUD.
import { HEIGHT, MAX_FRAME, STEP, WIDTH } from './core/config.js';
import { createInput } from './core/input.js';
import { createRandom } from './core/random.js';
import { setupCanvas } from './render/canvas-setup.js';
import { createBeds, selectBedAt } from './garden/beds.js';
import { drawCrop } from './render/crop-sprites.js';
import { advanceClock, createDayCycle, finishDay } from './garden/day-cycle.js';
import { createToolState, chooseTool, refillCan, useTool, buyShadeNet } from './garden/tools.js';
import { createGardener, updateGardener, walkToBed } from './garden/gardener-lan.js';
import { drawGardener } from './render/gardener-sprite.js';
import { drawCalendar } from './ui/calendar-strip.js';
import { drawInventory } from './ui/inventory-bar.js';
import { stageShot } from './shots/shot-scenes.js';
import { drawBedOverlay } from './ui/bed-overlay.js';
import { drawSeedCatalog } from './ui/seed-catalog-gantt.js';
import { calculateSeasonSales, drawSeasonLedger } from './ui/season-ledger.js';
import { drawDownpour, drawHeatWave, drawStormDamage } from './render/weather-fx.js';
import { addAshRing, spawnSnails } from './garden/pests-snails.js';
import { drawOrderCards } from './ui/order-cards.js';
import { createNeighbourOrders, updateNeighbourOrders } from './garden/neighbour-orders.js';
import { drawOvernightCard } from './ui/overnight-card.js';
import { drawTitleScreen, titleActionAt } from './ui/title-screen.js';
import { createGameState } from './garden/game-state.js';
import { loadSeason, saveSeason } from './core/save-season.js';
import { matureCompost, applyCompost } from './garden/compost-bucket.js';
import { createWeatherForecast, weatherForDay, forecastWindow, weatherLabel } from './garden/weather-forecast.js';
import { addRainToBarrel } from './garden/rain-barrel.js';
import { marketForDay, nextMarketDay } from './garden/market-days.js';
import { CROPS } from './garden/crop-catalog.js';
import { companionPairs } from './garden/companion-planting.js';
import { drawCanCursor } from './render/can-cursor.js';
const canvas = document.querySelector('#garden');
const viewport = setupCanvas(canvas);
const ctx = viewport.context;
const W = WIDTH, H = HEIGHT;
const ink = '#3b2a1f', cream = '#fff4d8', green = '#47784b';
const params = new URLSearchParams(location.search);
const parsedSeed = Number.parseInt(params.get('seed') ?? '7', 10);
const storedGame = loadSeason();
let gameState = storedGame && storedGame.seed === parsedSeed ? storedGame : createGameState(parsedSeed);
const random = createRandom(Number.isInteger(parsedSeed) ? parsedSeed : 7);
const weatherPlan = createWeatherForecast(random);
const input = createInput(canvas);
const beds = createBeds();
const toolState = createToolState();
const neighbourOrders = createNeighbourOrders(toolState.harvests);
const gardener = createGardener();
const shotName = params.get('shot');
const cycle = createDayCycle(shotName ? 17 : 1);
let sceneFlags = {};
let soilOverlay = false;
let overnightReport = null;
let showTitle = !shotName;
let helpOpen = false;
let seasonEnded = false;
let elapsed = 0, breeze = random(), lastFrame = 0, accumulator = 0;
let paused = false, fastForward = false;
function persistSeason() {
  gameState.bestDay = Math.max(gameState.bestDay, cycle.day);
  gameState.snapshot = {
    day: cycle.day, hour: cycle.hour, minute: cycle.minute, seasonEnded,
    beds: beds.map(item => ({ ...item })),
    tools: { ...toolState, seeds: [...toolState.seeds], harvests: { ...toolState.harvests },
      compost: { ...toolState.compost } },
    orders: { ...neighbourOrders, seen: { ...neighbourOrders.seen },
      orders: neighbourOrders.orders.map(order => ({ ...order })) },
    gardener: { ...gardener }, selectedBed,
  };
  saveSeason(gameState);
}
function restoreSavedGarden() {
  const saved = gameState.snapshot;
  if (!saved) return;
  saved.beds.forEach((item, index) => Object.assign(beds[index], item));
  Object.assign(toolState, saved.tools);
  Object.assign(neighbourOrders, saved.orders);
  Object.assign(gardener, saved.gardener);
  cycle.day = saved.day; cycle.hour = saved.hour; cycle.minute = saved.minute;
  cycle.ended = false; cycle.ready = [];
  seasonEnded = saved.seasonEnded;
  selectedBed = Number.isInteger(saved.selectedBed) ? saved.selectedBed : 4;
}
function rounded(x,y,w,h,r,fill,stroke=ink) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle=fill; ctx.fill();
  ctx.lineWidth=3; ctx.strokeStyle=stroke; ctx.stroke();
}
function endDay(weather) {
  if (cycle.day === 28 && !shotName) {
    seasonEnded = true;
    cycle.ended = true;
    toolState.coins += calculateSeasonSales(toolState.harvests);
    gameState.season += 1;
    saveSeason(gameState);
    return;
  }
  const endingDay = cycle.day;
  const todayWeather = weatherForDay(weatherPlan, endingDay);
  const before = beds.map(item => ({ stage: item.growthStage, moisture: item.moisture, snails: item.snails ?? 0 }));
  if (finishDay(cycle, beds, weather ?? todayWeather)) {
    const settledWeather = weather ?? todayWeather;
    spawnSnails(beds, endingDay, settledWeather);
    if (settledWeather === 'downpour' && endingDay % 7 === 4) {
      const trellis = beds.find(item => item.kind === 'timber');
      if (trellis) trellis.trellisDamaged = true;
    }
    if ((weather ?? todayWeather) === 'downpour') addRainToBarrel(toolState, 22);
    matureCompost(toolState.compost);
    overnightReport = {
      day: endingDay, weather: settledWeather,
      waterLost: Math.max(0, before.reduce((sum, item) => sum + item.moisture, 0) -
        beds.reduce((sum, item) => sum + item.moisture, 0)),
      snails: beds.reduce((sum, item, index) => sum + Math.max(0, (item.snails ?? 0) - before[index].snails), 0),
      ready: cycle.ready.slice(),
      forecast: weatherForDay(weatherPlan, cycle.day),
      beds: beds.map((item, index) => ({
        before: before[index].stage, after: item.growthStage, moisture: item.moisture,
        crop: item.crop ? CROPS[item.crop].name.toUpperCase() : 'EMPTY',
        ready: cycle.ready.includes(item.id), dead: Boolean(item.dead),
      })),
    };
    if (!shotName) persistSeason();
  }
}
function label(text,x,y,size=20,color=ink,weight=700) {
  ctx.fillStyle=color; ctx.font=`${weight} ${size}px "Trebuchet MS", "Segoe UI", Arial, sans-serif`; ctx.fillText(text,x,y);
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
    drawCrop(ctx,beds[i].crop,stage,px,y+70,.74,beds[i].dead || beds[i].moisture < 15);
  }
  for (let n=0;n<(beds[i].snails ?? 0);n++) {
    const sx=x+151+(n%2)*22, sy=y+36+Math.floor(n/2)*15;
    ctx.fillStyle='#d9b46b';ctx.beginPath();ctx.arc(sx,sy,7,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(sx,sy,4,0,Math.PI*1.6);ctx.stroke();
  }
  if (beds[i].ashRing) {
    ctx.strokeStyle='#d5c18b';ctx.lineWidth=4;ctx.setLineDash([5,4]);
    ctx.beginPath();ctx.ellipse(x+107,y+51,80,28,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    label('ASH RING',x+71,y+49,10,'#fff0c8');
  }
  if (beds[i].shadeNet) {
    ctx.strokeStyle='#47784b';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(x+8,y+8);ctx.lineTo(x+207,y+8);ctx.stroke();
    ctx.fillStyle='rgba(71,120,75,.22)';ctx.fillRect(x+12,y+12,191,8);
    label('SHADE NET',x+74,y+21,10,cream);
  }
  if (beds[i].shadeNet) {
    ctx.strokeStyle='#47784b';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(x+8,y+8);ctx.lineTo(x+207,y+8);ctx.stroke();
    ctx.fillStyle='rgba(71,120,75,.22)';ctx.fillRect(x+12,y+12,191,8);
    label('SHADE NET',x+74,y+21,10,cream);
  }
  rounded(x+14,y+78,78,20,6,'#fff5dc');label(`BED ${i+1}`,x+20,y+94,12);
  if (selectedBed === id) { ctx.strokeStyle='#f6d35d';ctx.lineWidth=5;ctx.strokeRect(x-4,y-4,223,108); }
}
let selectedBed = 4;
function draw() {
  const marketScene = sceneFlags.market || seasonEnded;
  ctx.fillStyle='#d9e7df';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#b9d1c5';ctx.fillRect(0,115,W,165);
  for(let i=0;i<8;i++){rounded(i*175-20,155+(i%3)*18,100,95,8,['#e7bd8c','#d08c69','#e2d0aa'][i%3]);rounded(i*175+25,142+(i%3)*18,38,26,6,'#718f82');}
  ctx.fillStyle='#cf9a70';ctx.fillRect(0,270,W,530);
  ctx.strokeStyle='#b87d5c';ctx.lineWidth=3;for(let x=0;x<W;x+=70){ctx.beginPath();ctx.moveTo(x,285);ctx.lineTo(x,800);ctx.stroke();}
  for(let y=330;y<800;y+=90){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  ctx.fillStyle='#594637';ctx.fillRect(0,259,W,15);ctx.fillRect(0,243,12,40);ctx.fillRect(W-12,243,12,40);
  for(let i=0;i<9;i++)bed(i);
  if (soilOverlay || sceneFlags.soil) drawBedOverlay(ctx,beds);
  if (sceneFlags.storm || weatherForDay(weatherPlan, cycle.day) === 'downpour') {
    drawDownpour(ctx);
  }
  if (weatherForDay(weatherPlan, cycle.day) === 'heat') drawHeatWave(ctx);
  drawStormDamage(ctx,beds);
  rounded(55,330,125,155,25,'#4e9db0');label('RAIN',78,390,21);label('BARREL',70,417,19);label(`${toolState.barrel} L`,83,461,25);
  rounded(55,493,137,40,9,'#b7794d');label(`COMPOST ${toolState.compost.ready}`,64,520,14,cream);
  drawGardener(ctx,gardener);
  if (sceneFlags.cover) {
    ctx.strokeStyle='#6ebbd1';ctx.lineWidth=3;
    for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(gardener.x-102+i*8,gardener.y-82+i*3);ctx.quadraticCurveTo(900+i*5,340+i*5,875+i*7,322+i*5);ctx.stroke();}
  }
  rounded(26,18,267,59,15,cream);label('ROOFTOP MONSOON',43,56,25);
  rounded(307,15,947,72,14,cream);label(`RAINY SEASON · DAY ${cycle.day} / 28`,326,44,21);label(`D${cycle.day} TODAY`,335,73,18,'#c84c35');
  const upcoming = forecastWindow(weatherPlan, cycle.day, 3);
  const forecast = sceneFlags.storm ? 'D18 DOWNPOUR · BARREL +22 L' :
    upcoming.map(item => `D${item.day} ${weatherLabel(item.weather)}`).join(' · ');
  label(forecast,835,76,15,'#395f78');
  drawCalendar(ctx,cycle.day,weatherPlan);
  drawInventory(ctx,toolState);
  if (sceneFlags.plan) {
    drawSeedCatalog(ctx,cycle.day,toolState.seed);
    rounded(248,329,176,32,8,cream);label('GOLD SEED · READY D22',257,351,13,green);
  }
  if (sceneFlags.storm) {
    rounded(278,358,164,29,7,'#f8d7c5');label('TOMATO · SPLIT RISK',284,378,13,'#b5392e');
    rounded(534,342,132,27,7,cream);label('2 SNAILS · BASIL',540,361,12,'#805725');
  }
  if (marketScene) {
    ctx.fillStyle='#f0d477';ctx.beginPath();ctx.arc(1110,145,43,0,Math.PI*2);ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke();
    rounded(27,515,226,137,12,'#e1aa65');label('FULL-MOON MARKET',39,548,17);
    label(`SELL CRATES · ${calculateSeasonSales(toolState.harvests).toLocaleString('en-US')} ₫`,39,581,14,ink);
    label('LUFFA x3 · GOLD x4',39,613,15,ink);
    drawSeasonLedger(ctx,beds,{harvests:toolState.harvests,orders:neighbourOrders,weatherPlan});
  }
  const marketDay = nextMarketDay(cycle.day);
  const market = marketDay ? marketForDay(marketDay) : null;
  if (market && !sceneFlags.market) {
    const offers = market.wanted.map(id => {
      const multiplier = market.multipliers ? market.multipliers[id] : market.multiplier;
      return `${CROPS[id].name.toUpperCase()} x${multiplier}`;
    }).join(' · ');
    rounded(308,210,584,28,8,cream);
    label(`${marketDay === cycle.day ? 'TODAY' : `D${marketDay}`} MARKET WANTS · ${offers}`,319,229,13,green);
  }
  if (sceneFlags.cover || !shotName) {
    const selected = beds[selectedBed];
    rounded(827,602,202,42,11,'#fff1c8');
    label(`MOISTURE ${selected.lastMoisture ?? selected.moisture} → ${selected.moisture}`,838,630,17,green);
    label('+4 CHILI',850,669,20,'#bb3f2e');
    for (const [basil, crop] of companionPairs(beds)) {
      const y = basil.y + 52;
      ctx.strokeStyle='#6b9b58';ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(basil.x + 215, y);ctx.lineTo(crop.x, y);ctx.stroke();
      label('+1 / DAY',basil.x + 166,y - 8,14,green);
    }
  }
  if (!marketScene) {
    rounded(26,505,190,55,10,cream);label(`${toolState.tool.toUpperCase()} · ${toolState.message}`,36,538,13,green);
    if (!sceneFlags.plan) drawOrderCards(ctx,neighbourOrders,cycle.day);
  }
  drawCanCursor(ctx,input.pointer(),toolState.water,W,H);
  if (overnightReport) drawOvernightCard(ctx,overnightReport);
  if (showTitle) drawTitleScreen(ctx,gameState.seed,helpOpen,Boolean(gameState.snapshot));
}
function step() {
  if (showTitle) {
    input.takeKeys();
    for (const press of input.takePresses()) {
      const action = titleActionAt(press);
      if (action === 'new') {
        restoreSavedGarden();
        showTitle = false;
        gameState.started = true;
        persistSeason();
      } else if (action === 'daily') {
        window.location.search = `?seed=${gameState.seed + 1}`;
      } else if (action === 'help') helpOpen = !helpOpen;
    }
    return;
  }
  if (overnightReport) {
    const keys = input.takeKeys();
    const presses = input.takePresses();
    if (keys.includes('enter') || keys.includes('n') || presses.length) overnightReport = null;
    return;
  }
  if (seasonEnded) {
    for (const press of input.takePresses()) {
      if (press.x >= 1005 && press.x <= 1240 && press.y >= 605 && press.y <= 655) {
        gameState.seed += 1;
        gameState.started = false;
        gameState.bestDay = 1;
        saveSeason(gameState);
        window.location.search = `?seed=${gameState.seed}`;
      }
    }
    input.takeKeys();
    return;
  }
  elapsed += STEP;
  breeze = random();
  toolState.dragCooldown = Math.max(0, toolState.dragCooldown - STEP);
  updateGardener(gardener, STEP);
  const keys = input.takeKeys();
  let dirty = keys.length > 0;
  for (const key of keys) {
    if (['q','w','e','r'].includes(key)) chooseTool(toolState, key);
    const seedIndex = Number.parseInt(key, 10) - 1;
    if (seedIndex >= 0 && seedIndex < 6) {
      toolState.seed = seedIndex;
      toolState.tool = 'trowel';
    }
    if (key === 'b') refillCan(toolState);
    if (key === 'n') endDay();
    if (key === 'a') toolState.message = addAshRing(beds[selectedBed]) ? 'ASH RING · SNAILS KEPT OUT' : 'ASH RING ALREADY SET';
    if (key === 'h') buyShadeNet(toolState,beds[selectedBed]);
    if (key === 'f') fastForward = !fastForward;
    if (key === 'v') soilOverlay = !soilOverlay;
  }
  const presses = input.takePresses();
  if (presses.length) dirty = true;
  for (const press of presses) {
    const target = selectBedAt(beds, press);
    if (target) {
      selectedBed = target.id;
      walkToBed(gardener, target);
      if (press.button === 0) {
        useTool(toolState, target);
        toolState.dragCooldown = .24;
        dirty = true;
      }
    }
    if (press.button === 0 && press.x < 190 && press.y > 320 && press.y < 500) refillCan(toolState);
    if (press.button === 0 && press.x < 195 && press.y >= 490 && press.y < 535) {
      const applied = applyCompost(toolState.compost, beds[selectedBed]);
      toolState.message = applied ? `COMPOSTED BED ${selectedBed + 1} · +2 FERTILITY` : 'COMPOST READY IN 3 DAYS';
    }
  }
  const pointer = input.pointer();
  if (pointer.down && toolState.tool === 'can' && toolState.dragCooldown === 0) {
    const target = selectBedAt(beds, pointer);
    if (target) {
      selectedBed = target.id;
      walkToBed(gardener, target);
      useTool(toolState, target);
      toolState.dragCooldown = .24;
      dirty = true;
    }
  }
  updateNeighbourOrders(neighbourOrders,toolState.harvests,cycle.day,toolState.seeds,toolState);
  if (advanceClock(cycle, STEP)) endDay();
  if (dirty && !shotName) persistSeason();
}
function frame(now) {
  requestAnimationFrame(frame);
  const keys = input.takeKeys();
  if (keys.includes('p')) paused = !paused;
  for (const key of keys) if (key !== 'p') input.queueKey(key);
  const delta = Math.min((now - lastFrame) / 1000, MAX_FRAME);
  lastFrame = now;
  if (!paused) {
    accumulator += delta * (fastForward ? 4 : 1);
    while (accumulator >= STEP) { step(); accumulator -= STEP; }
  } else accumulator = 0;
  draw();
}
window.addEventListener('resize', viewport.resize);
viewport.resize();
if (shotName) {
  sceneFlags = stageShot(shotName, { cycle, beds, input, step, gardener, toolState, neighbourOrders });
  if (sceneFlags.plan) weatherPlan[3] = 'sun';
  if (sceneFlags.storm) addRainToBarrel(toolState, 22);
  if (sceneFlags.market) {
    neighbourOrders.filled = 5;
    toolState.coins = calculateSeasonSales(toolState.harvests);
  }
  draw();
  window.__shotReady = true;
} else {
  draw();
  window.__shotReady = true;
  requestAnimationFrame(frame);
}
