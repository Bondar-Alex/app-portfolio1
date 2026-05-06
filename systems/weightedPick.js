function weightedPick(min, max, step = 1) {
  let total = 0;

  for (let i = min; i <= max; i += step) {
    total += (max - i + step);
  }

  let r = Math.random() * total;

  for (let i = min; i <= max; i += step) {
    r -= (max - i + step);
    if (r <= 0) return i;
  }
}
/*let aa = [];
for (let ii = 0; ii < 50000; ii++) {
  let news = weightedPick(1, 1000, 50);
  if (aa[news]) {
    aa[news]++;
  } else {
    aa[news] = 1;
  }
}
//console.log(aa);*/


function pickTier(legend = 1, rare = 10) {
  const r = Math.random()*100;
  let rar = "common" // 90%
  if (r < legend) {
    rar = "legend";   // 1%
  } 
  else if (r < rare) {
    rar = "rare";     // 9%
  } 
  return rar;
}