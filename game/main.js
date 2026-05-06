import { ctx, canvas } from "./done/canvas.js";
import { drawBackground } from "./done/background.js";
import { spawnDrone, updateDrones, drawDrones, getDrones } from "./drones.js";
import { setupInput } from "./input.js";
import { checkHit } from "./collision.js";

setupInput(canvas);

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  //drawBackground(ctx);

  updateDrones();
  drawDrones(ctx);

  requestAnimationFrame(loop);
}

spawnDrone();
loop();
