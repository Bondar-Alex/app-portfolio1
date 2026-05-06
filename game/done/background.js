import { config } from "./config.js";

export function drawBackground(ctx) {
  // ctx.fillStyle = "#111";
  // ctx.fillRect(0, 0, 400, 800);

  // рисуем фон
  const bg = new Image();
  bg.src = "./img/bg.png"; // путь к картинке

  // 2. заново нарисовали фон
  ctx.drawImage(bg, 0, 0, config.width, config.height);
}
