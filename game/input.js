
import { getDrones } from "./drones.js";
import { checkHit } from "./collision.js";

export function setupInput(canvas) {
  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    onClick(x, y);
  });
}

function onClick(x, y) {
    const hit = checkHit(x, y, getDrones());
    if (hit) {
      console.log("попал!");
    } else {
      console.log("missing");
    }
}


