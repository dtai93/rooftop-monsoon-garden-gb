// Build a reproducible 28-day rainy-season forecast from the game's seeded RNG.
const WEATHER = ['sun', 'cloud', 'downpour', 'heat'];

export function createWeatherForecast(random) {
  const days = Array.from({ length: 28 }, () => {
    const roll = random();
    return WEATHER[roll < 0.4 ? 0 : roll < 0.69 ? 1 : roll < 0.93 ? 2 : 3];
  });
  days[17] = 'downpour';
  days[18] = 'heat';
  return days;
}

export function weatherForDay(forecast, day) {
  return forecast[Math.max(0, Math.min(27, day - 1))];
}

export function weatherLabel(weather) {
  return ({ sun: 'SUN', cloud: 'CLOUD', downpour: 'DOWNPOUR', heat: 'HEAT' })[weather] ?? 'CLOUD';
}

export function forecastWindow(forecast, day, count = 3) {
  return forecast.slice(day, Math.min(28, day + count)).map((weather, index) => ({
    day: day + index + 1,
    weather,
  }));
}
