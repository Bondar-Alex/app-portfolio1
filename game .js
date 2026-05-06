//import ga from "./gameaction.js"

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  //checkClick(x, y);
  
  console.log(x, y);
});

//canvas.addEventListener("pointerdown", (e)=>{ga(e, canvas)});
/*canvas.addEventListener("pointerdown", (e) => {
  console.log(e.pointerType); 
  // "mouse" | "touch" | "pen"
});*/

// растягиваем на весь экран
//canvas.width = window.innerWidth*0.6;
//canvas.height = window.innerHeight*0.5;
canvas.width = 330;
canvas.height = 440;

// рисуем фон
const bg = new Image();
bg.src = "./img/bg.jpg"; // путь к картинке


//console.log (cameraY)

// создаём массив объектов
const objects = [];
for (let i = 0; i < 10; i++) {
  objects.push({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height, // старт выше экрана
    //: Math.random() * worldHeight, // старт выше экрана
    size: 20 + Math.random() * 20,
    speed: 0.1 + Math.random() * 0.6
  });
}
const objectsDef = [];

for (let i = 0; i < 5; i++) {
  objectsDef.push({
    x: Math.random() * canvas.width,
    y: canvas.height- 80 + Math.random() * 40, // старт выше экрана
    size: 20 + Math.random() * 20,
    //speed: 0.1 + Math.random() * 0.6
  });
}
//console.log (objects)
//ga()

function draw() {
    //1. стираем всё
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    // 2. заново нарисовали фон
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height*2);
 
    objectsDef.forEach(obj => {
    // движение вниз
    //obj.y += obj.speed;

    // рисуем (пока просто квадраты)
    ctx.fillStyle = "#2d33a9";
    ctx.fillRect(obj.x, obj.y, obj.size, obj.size);
  });
  objects.forEach(obj => {
    // движение вниз
    obj.y += obj.speed;

    // если вышел за экран — возвращаем наверх
    if (obj.y > canvas.height) {
      obj.y = -50;
      obj.x = Math.random() * canvas.width;
    }

    // рисуем (пока просто квадраты)
    ctx.fillStyle = "#e94560";
    ctx.fillRect(obj.x, obj.y, obj.size, obj.size);
  });
  

  requestAnimationFrame(draw);
}

draw();