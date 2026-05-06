export function checkHit(x, y, objects) {
  for (let i = objects.length - 1; i >= 0; i--) {
    const o = objects[i];

    if (x >= o.x && x <= o.x + o.size && y >= o.y && y <= o.y + o.size) {
      console.log(o.hp);
      o.speed *= 1.2;
      o.bias *= 1.5;
      if (o.hp == 5) {
        o.state = "dying";
        o.speed *= 3; // падает быстрее
      } else {
        o.hp++;
        o.smokeTimer = 20;
      }
      /*{
          x: Math.random() * config.width,
          y: -50,
          speed: dronesConfig.minSpeed + Math.random() * dronesConfig.maxSpeed,
          size: dronesConfig.minSize + Math.random() * dronesConfig.maxSize,
          bias: dronesConfig.minBias + Math.random() * dronesConfig.maxBias,
          hp: Math.floor(dronesConfig.minHp + Math.random() * dronesConfig.maxHp),
        }*/
      return o;
    }
  }
}
