// Compose the rooftop, garden, and season HUD for one frame.
import { CROPS } from '../garden/crop-catalog.js';
import { companionPairs } from '../garden/companion-planting.js';
import { marketForDay, nextMarketDay } from '../garden/market-days.js';
import { weatherForDay, forecastWindow, weatherLabel } from '../garden/weather-forecast.js';
import { drawBed } from './bed-sprites.js';
import { drawGardener } from './gardener-sprite.js';
import { drawSkyline } from './skyline-backdrop.js';
import { drawRooftop } from './rooftop-scene.js';
import { drawParticles } from './particles.js';
import { drawDownpour, drawHeatWave, drawStormDamage } from './weather-fx.js';
import { drawCanCursor } from './can-cursor.js';
import { drawCalendar } from '../ui/calendar-strip.js';
import { drawInventory } from '../ui/inventory-bar.js';
import { drawBedOverlay } from '../ui/bed-overlay.js';
import { drawSeedCatalog } from '../ui/seed-catalog-gantt.js';
import { drawSeasonLedger, calculateSeasonSales } from '../ui/season-ledger.js';
import { drawOrderCards } from '../ui/order-cards.js';
import { drawOvernightCard } from '../ui/overnight-card.js';
import { drawTitleScreen } from '../ui/title-screen.js';
import { drawCoverPoster } from './cover-poster.js';

const ink = '#3b2a1f', cream = '#fff4d8', green = '#47784b';

function rounded(ctx,x,y,w,h,r,fill) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle=fill; ctx.fill();
  ctx.lineWidth=3; ctx.strokeStyle=ink; ctx.stroke();
}

function label(ctx,text,x,y,size=20,color=ink,weight=700) {
  ctx.fillStyle=color;
  ctx.font=`${weight} ${size}px "Trebuchet MS", "Segoe UI", Arial, sans-serif`;
  ctx.fillText(text,x,y);
}

export function drawGameScene(ctx, {
  beds, selectedBed, breeze, sceneFlags, soilOverlay, cycle, weatherPlan,
  gardener, elapsed, toolState, input, width, height, overnightReport,
  showTitle, gameState, helpOpen, neighbourOrders, seasonEnded, shotName,
}) {
  const marketScene = sceneFlags.market || seasonEnded;
  const sceneWeather = sceneFlags.storm ? 'downpour' : weatherForDay(weatherPlan, cycle.day);
  drawSkyline(ctx, marketScene ? 'night' : sceneWeather === 'downpour' ? 'storm' : 'day');
  drawRooftop(ctx, sceneWeather, cycle.hour);
  if (sceneFlags.cover) {
    drawCoverPoster(ctx, { beds, gardener, elapsed, toolState, input, width, height });
    return;
  }
  for (let i = 0; i < beds.length; i++) drawBed(ctx, beds[i], i, selectedBed === i, breeze);
  if (soilOverlay || sceneFlags.soil) drawBedOverlay(ctx,beds);
  if (!marketScene && (sceneFlags.storm || weatherForDay(weatherPlan, cycle.day) === 'downpour')) drawDownpour(ctx);
  if (!marketScene && weatherForDay(weatherPlan, cycle.day) === 'heat') drawHeatWave(ctx);
  drawStormDamage(ctx,beds);
  rounded(ctx,55,330,125,155,25,'#4e9db0');
  label(ctx,'RAIN',78,390,21);label(ctx,'BARREL',70,417,19);label(ctx,`${toolState.barrel} L`,83,461,25);
  if (sceneFlags.plan || marketScene) {
    rounded(ctx,26,493,112,40,9,'#b7794d');
    label(ctx,`COMPOST ${toolState.compost.ready}`,31,519,12,cream);
  }
  drawGardener(ctx, gardener, { storm: sceneFlags.storm });
  drawParticles(ctx, { scene: sceneFlags, gardener, bed: beds[selectedBed], time: elapsed });
  rounded(ctx,26,18,267,59,15,cream);label(ctx,'ROOFTOP MONSOON',43,56,25);
  rounded(ctx,307,15,947,72,14,cream);
  label(ctx,`RAINY SEASON · DAY ${cycle.day} / 28`,326,44,21);
  label(ctx,`D${cycle.day} TODAY`,335,73,18,'#c84c35');
  const upcoming = forecastWindow(weatherPlan, cycle.day, 3);
  const forecast = sceneFlags.storm ? 'D18 DOWNPOUR · BARREL +22 L' :
    upcoming.map(item => `D${item.day} ${weatherLabel(item.weather)}`).join(' · ');
  label(ctx,forecast,835,76,15,'#395f78');
  drawCalendar(ctx,cycle.day,weatherPlan);
  drawInventory(ctx,toolState);
  if (sceneFlags.plan) {
    drawSeedCatalog(ctx,cycle.day,toolState.seed);
    rounded(ctx,248,329,176,32,8,cream);
    label(ctx,'GOLD SEED · READY D22',257,351,13,green);
  }
  if (sceneFlags.storm) {
    rounded(ctx,278,358,164,29,7,'#f8d7c5');
    label(ctx,'TOMATO · SPLIT RISK',284,378,13,'#b5392e');
    rounded(ctx,534,342,132,27,7,cream);label(ctx,'2 SNAILS · BASIL',540,361,12,'#805725');
  }
  if (marketScene) drawMarketScene(ctx,beds,toolState,neighbourOrders,weatherPlan);
  drawMarketDemand(ctx,cycle,sceneFlags);
  if (sceneFlags.cover || !shotName) drawGardenCues(ctx,beds,selectedBed);
  if (!marketScene && !sceneFlags.plan) {
    rounded(ctx,26,505,190,55,10,cream);
    label(ctx,`${toolState.tool.toUpperCase()} · ${toolState.message}`,36,538,13,green);
    drawOrderCards(ctx,neighbourOrders,cycle.day);
  }
  drawCanCursor(ctx,input.pointer(),toolState.water,width,height);
  if (overnightReport) drawOvernightCard(ctx,overnightReport);
  if (showTitle) drawTitleScreen(ctx,gameState.seed,helpOpen,Boolean(gameState.snapshot));
}

function drawMarketScene(ctx,beds,toolState,neighbourOrders,weatherPlan) {
  ctx.fillStyle='#f0d477';ctx.beginPath();ctx.arc(1110,145,43,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#e3c15f';ctx.beginPath();
  ctx.arc(1098,133,5,0,Math.PI*2);ctx.arc(1124,154,7,0,Math.PI*2);ctx.fill();
  rounded(ctx,1010,165,199,26,8,cream);label(ctx,'FULL MOON · DAY 28',1021,184,13,'#755c2d');
  rounded(ctx,27,100,226,137,12,'#e1aa65');label(ctx,'FULL-MOON MARKET',39,133,17);
  label(ctx,`SELL CRATES · ${calculateSeasonSales(toolState.harvests).toLocaleString('en-US')} ₫`,39,166,14);
  label(ctx,'LUFFA x3 · GOLD x4',39,198,15);
  drawSeasonLedger(ctx,beds,{harvests:toolState.harvests,orders:neighbourOrders,weatherPlan});
}

function drawMarketDemand(ctx,cycle,sceneFlags) {
  const marketDay = nextMarketDay(cycle.day);
  const market = marketDay ? marketForDay(marketDay) : null;
  if (!market || sceneFlags.market) return;
  const offers = market.wanted.map(id => {
    const multiplier = market.multipliers ? market.multipliers[id] : market.multiplier;
    return `${CROPS[id].name.toUpperCase()} x${multiplier}`;
  }).join(' · ');
  rounded(ctx,308,210,584,28,8,cream);
  label(ctx,`${marketDay === cycle.day ? 'TODAY' : `D${marketDay}`} MARKET WANTS · ${offers}`,319,229,13,green);
}

function drawGardenCues(ctx,beds,selectedBed) {
  const selected = beds[selectedBed];
  rounded(ctx,827,602,202,42,11,'#fff1c8');
  label(ctx,`MOISTURE ${selected.lastMoisture ?? selected.moisture} → ${selected.moisture}`,838,630,17,green);
  for (const [basil, crop] of companionPairs(beds)) {
    const y = basil.y + 52;
    ctx.strokeStyle='#6b9b58';ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(basil.x + 215, y);ctx.lineTo(crop.x, y);ctx.stroke();
    label(ctx,'+1 / DAY',basil.x + 166,y - 8,14,green);
  }
}
