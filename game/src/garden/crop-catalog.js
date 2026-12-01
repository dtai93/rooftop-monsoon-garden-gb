// Six original rainy-season crops with distinct schedules, yields and market behavior.
export const CROPS = {
  'rau-muong': { name: 'Rau muong', days: 3, regrows: 2, color: '#62a950', produce: '#4c9c4c' },
  'hung-que': { name: 'Hung que', days: 5, regrows: 1, color: '#719d4e', produce: '#9966a4' },
  'ot': { name: 'Ot chili', days: 9, regrows: 2, color: '#3e874d', produce: '#d83c32' },
  'ca-chua': { name: 'Ca chua', days: 12, regrows: 0, color: '#70a64b', produce: '#e65e39' },
  'muop': { name: 'Muop luffa', days: 15, regrows: 0, color: '#4c9558', produce: '#edc64b' },
  'cuc-vang': { name: 'Cuc vang', days: 18, regrows: 0, color: '#67994c', produce: '#edbd39' },
};

export const CROP_ORDER = Object.keys(CROPS);
