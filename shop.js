let buildings = [
  {
    id: 0,
    name: "laser",
    price: 300,
  },
  {
    id: 1,
    name: "havy laser",
    price: 1100,
  },
  {
    id: 2,
    name: "plasma laser",
    price: 3000,
  },
];

const div = document.createElement("div");
const div2 = document.createElement("div");
root.appendChild(div);
root.appendChild(div2);

//console.log(building);

//buildings.map(name =>{console.log(name)})
buildings.map(b =>{building(b);})

function building(b) {
  const btn = document.createElement("button");
  btn.textContent = `build ${b.name} `;
  btn.onclick = () => c1(b.id);
  div.appendChild(btn);
}

function c1(id) {
  const building = buildings.find(b => b.id === id);
  if (canAfford(building.price)){
    c2(building)
  } else (
    c3(building)
  )
}
function canAfford(price) {
  return coin >= price;
}

function c2(building) {
  const p = document.createElement("p");
  coin -= building.price;
  score.textContent = coin;
  let text = `We built ${building.name}. It cost you ${building.price}`;
  div2.appendChild(p);
  p.innerText = text;
}
function c3(building) {
  const p = document.createElement("p");
  let text = "no many. it cost " + building.price;
  div2.appendChild(p);
  p.innerText = text;
}
