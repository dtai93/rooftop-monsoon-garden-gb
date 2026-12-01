// Boot the deterministic fixed-step rooftop scene and draw its first readable HUD.
import { HEIGHT, MAX_FRAME, STEP, WIDTH } from './core/config.js';
import { createInput } from './core/input.js';
import { createRandom } from './core/random.js';
import { setupCanvas } from './render/canvas-setup.js';
import { createBeds, selectBedAt } from './garden/beds.js';
import { advanceClock, createDayCycle, finishDay } from './garden/day-cycle.js';
import { createToolState, chooseTool, refillCan, useTool, buyShadeNet } from './garden/tools.js';
import { createGardener, updateGardener, walkToBed } from './garden/gardener-lan.js';
import { stageShot } from './shots/shot-scenes.js';
import { addAshRing, spawnSnails } from './garden/pests-snails.js';
import { createNeighbourOrders, updateNeighbourOrders } from './garden/neighbour-orders.js';
import { calculateSeasonSales } from './ui/season-ledger.js';
import { titleActionAt } from './ui/title-screen.js';
import { createGameState } from './garden/game-state.js';
import { loadSeason, saveSeason } from './core/save-season.js';
import { matureCompost, applyCompost } from './garden/compost-bucket.js';
import { createWeatherForecast, weatherForDay } from './garden/weather-forecast.js';
import { addRainToBarrel } from './garden/rain-barrel.js';
import { CROPS } from './garden/crop-catalog.js';
import { createSynth } from './audio/synth.js';
import { drawGameScene } from './render/game-scene.js';
const canvas = document.querySelector('#garden');
const viewport = setupCanvas(canvas);
const ctx = viewport.context;
const W = WIDTH, H = HEIGHT;
const params = new URLSearchParams(location.search);
const parsedSeed = Number.parseInt(params.get('seed') ?? '7', 10);
const storedGame = loadSeason();
let gameState = storedGame && storedGame.seed === parsedSeed ? storedGame : createGameState(parsedSeed);
const random = createRandom(Number.isInteger(parsedSeed) ? parsedSeed : 7);
const weatherPlan = createWeatherForecast(random);
const input = createInput(canvas);
const synth = createSynth();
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
function endDay(weather) {
  if (cycle.day === 28 && !shotName) {
    seasonEnded = true;
    cycle.ended = true;
    gardener.x = gardener.targetX = 180;
    gardener.y = gardener.targetY = 700;
    toolState.coins += calculateSeasonSales(toolState.harvests);
    synth.play('coin');
    synth.play('bell');
    gameState.season += 1;
    saveSeason(gameState);
    return;
  }
  const endingDay = cycle.day;
  const todayWeather = weatherForDay(weatherPlan, endingDay);
  const before = beds.map(item => ({ stage: item.growthStage, moisture: item.moisture, snails: item.snails ?? 0 }));
  if (finishDay(cycle, beds, weather ?? todayWeather)) {
    const settledWeather = weather ?? todayWeather;
    if (!shotName) {
      synth.play('bell');
      if (settledWeather === 'downpour') synth.play('rain');
    }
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
let selectedBed = 4;
function applySelectedTool(target) {
  const result = useTool(toolState, target);
  if (!shotName) {
    if (result.startsWith('WATERED')) synth.play('water');
    else if (result.startsWith('PLANTED')) synth.play('plant');
    else if (result.startsWith('+4')) synth.play('harvest');
    else if (result.startsWith('+1 SNAIL')) synth.play('coin');
  }
}
function draw() {
  drawGameScene(ctx, {
    beds, selectedBed, breeze, sceneFlags, soilOverlay, cycle, weatherPlan,
    gardener, elapsed, toolState, input, width: W, height: H, overnightReport,
    showTitle, gameState, helpOpen, neighbourOrders, seasonEnded, shotName,
  });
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
    if (key === 'm') toolState.message = synth.toggle() ? 'SOUND MUTED' : 'SOUND ON';
  }
  const presses = input.takePresses();
  if (presses.length) dirty = true;
  for (const press of presses) {
    const target = selectBedAt(beds, press);
    if (target) {
      selectedBed = target.id;
      walkToBed(gardener, target);
      if (press.button === 0) {
        applySelectedTool(target);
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
      applySelectedTool(target);
      toolState.dragCooldown = .24;
      dirty = true;
    }
  }
  const coinsBeforeOrders = toolState.coins;
  updateNeighbourOrders(neighbourOrders,toolState.harvests,cycle.day,toolState.seeds,toolState);
  if (!shotName && toolState.coins > coinsBeforeOrders) synth.play('coin');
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
