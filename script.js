const root = document.getElementById("root");
let score = document.getElementById("score");

let coin = 1900;

score.innerText = coin;

const config = {
  min: 300,
  max: 600,
  step: 50,
  count: 5,
  rar: {
    common: { rate: 1, color: "" },
    rare: { rate: 1.5, color: "#5c00ff" },
    legend: { rate: 2.5, color: "#ff8100" },
  },
};

for (let i = 0; i < config.count; i++) {
  const value = weightedPick(config.min, config.max, config.step);
  newBtn(Math.round(value / config.step) * config.step);
}
function newBtn(params) {
  const btn = document.createElement("button");
  const tier = pickTier(10, 30);
  const rarData = config.rar[tier];
  const reward = Math.round(params * rarData.rate);
  btn.textContent = `${tier} mine +${reward} coin`;
  btn.style.backgroundColor = rarData.color;

  btn.onclick = function () {
    coin += reward;
    score.textContent = coin;
  };
  root.appendChild(btn);
}
