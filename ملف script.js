let canvas = document.getElementById("gravity");
let ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 300;

let y = 0;
let speed = 0;

function start(){
  y = 0;
  speed = 0;
  animate();
}

function animate(){
  ctx.clearRect(0,0,400,300);
  speed += 0.3;
  y += speed;

  ctx.beginPath();
  ctx.arc(200, y, 10, 0, Math.PI*2);
  ctx.fillStyle = "cyan";
  ctx.fill();

  document.getElementById("result").innerText =
    "السرعة: " + speed.toFixed(2);

  if(y < 280){
    requestAnimationFrame(animate);
  }
}
