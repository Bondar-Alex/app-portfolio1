import { config } from "./done/config.js";

let drones = [];
let smokes = [];
const dronesConfig = {
  count: 3,
  maxSpeed: 1.1,
  minSpeed: 0.1,
  minBias: -1,
  maxBias: 3,
  minSize: 55,
  maxSize: 77,
  minHp: 0,
  maxHp: 0, //5 freims
  state: "alive", // "alive" | "dying"
  smokeTimer: 0,
};

function newDrone() {
  drones.push({
    x: Math.random() * config.width,
    y: -50,
    speed: dronesConfig.minSpeed + Math.random() * dronesConfig.maxSpeed,
    size: dronesConfig.minSize + Math.random() * dronesConfig.maxSize,
    bias: dronesConfig.minBias + Math.random() * dronesConfig.maxBias,
    hp: Math.floor(dronesConfig.minHp + Math.random() * dronesConfig.maxHp),
  });
}
//спавн дыма (каждый кадр у раненых)
function spawnSmoke(d) {
  smokes.push({
    x: d.x + d.size / 2,
    y: d.y + d.size / 2,
    vx: (Math.random() - 0.5) * 1,
    vy: -1 - Math.random(),
    alpha: 1,
    size: 5 + Math.random() * 5,
  });
}
//--------------------------------------
export function spawnDrone() {
  for (let i = 0; i < dronesConfig.count; i++) {
    newDrone();
  }
}
//console.log(drones)
export function updateDrones() {
  for (let i = drones.length - 1; i >= 0; i--) {
    const d = drones[i];
    if (d.state === "alive" && d.hp < 5) {
      spawnSmoke(d); // дым при повреждении
    }

    if (d.state === "dying") {
      spawnSmoke(d); // больше дыма при падении
    }

    if (d.y > config.height || d.x > config.width || d.x < -d.size) {
      drones.splice(i, 1); // удалили

      // console.log (d.hp);
      newDrone(); // добавили новый
    } else {
      d.y += d.speed;
      d.x += d.bias;
    }
  }
}

const droneImg = new Image();
droneImg.src = "./img/drone.png";

export function drawDrones(ctx) {
  const frameCount = 5;
  //ctx.fillStyle = "red";
  /*drones.forEach((d) => {
  });*/

  drones.forEach((d) => {
    //ctx.fillRect(d.x, d.y, d.size, d.size);
    const frameWidth = droneImg.width / frameCount;
    const frameHeight = droneImg.height;

    // индекс кадра (0–4)
    //const frameIndex = d.maxHp - d.minHp;
    const frameIndex = d.hp;
    ctx.drawImage(
      droneImg,
      frameIndex * frameWidth, // sx (откуда резать)
      0, // sy
      frameWidth, // sw
      frameHeight, // sh
      d.x, // dx
      d.y, // dy
      d.size, // dw
      d.size, // dh
    );
  });
}

export function getDrones() {
  return drones;
}
