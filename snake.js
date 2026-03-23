const eatSound = new Audio("123.mp3");
const deathSound = new Audio("ok.mp3");


const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const GRID = 20;
let snake = [{x:10,y:10}];
let food = {x:20,y:20};
let direction = "RIGHT";
let score = 0;
let maxScore = 0;
let speed = 150;
let gameRunning = false;

function playEatSound() {
  eatSound.currentTime = 0;
  eatSound.play();
}

function playDeathSound() {
  deathSound.currentTime = 0;
  deathSound.play();
}

function draw() {
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#2a2a2a";
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= canvas.width / GRID; i++) {
    ctx.beginPath();
    ctx.moveTo(i * GRID, 0);
    ctx.lineTo(i * GRID, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * GRID);
    ctx.lineTo(canvas.width, i * GRID);
    ctx.stroke();
  }

  ctx.fillStyle = "#00ff00";
  snake.forEach(seg => {
    ctx.fillRect(seg.x * GRID, seg.y * GRID, GRID - 2, GRID - 2);
  });

  ctx.fillStyle = "#ff0000";
  ctx.fillRect(food.x * GRID, food.y * GRID, GRID - 2, GRID - 2);
}

function move() {
  let head = { x: snake[0].x, y: snake[0].y };
  if (direction === 'UP') head.y--;
  if (direction === 'DOWN') head.y++;
  if (direction === 'LEFT') head.x--;
  if (direction === 'RIGHT') head.x++;
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score++;
    if (score > maxScore) {
      maxScore = score;
      document.getElementById("best-val").textContent = maxScore;
    }
    document.getElementById("score-val").textContent = score;
    if (score % 5 == 0) speed = speed - 5;
    playEatSound();
    placeFood();
  } else {
    snake.pop();
  }
}

document.addEventListener('keydown', changeDirection);
function changeDirection(event) {
  const key = event.key;
  if (key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  if (key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
  if (key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  if (key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
}

function checkCollision() {
  const head = snake[0];
  if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID) return true;
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) return true;
  }
  return false;
}

function placeFood() {
  food.x = Math.floor(Math.random() * GRID);
  food.y = Math.floor(Math.random() * GRID);
}

function gameLoop() {
  if (gameRunning) {
    move();
    if (checkCollision()) {
      gameRunning = false;
      playDeathSound();
      alert('Game Over! Score: ' + score);
      snake = [{x:10,y:10}];
      direction = 'RIGHT';
      score = 0;
      document.getElementById("score-val").textContent = 0;
      placeFood();
      draw();
      return;
    }
    draw();
    setTimeout(gameLoop, speed);
  }
}

const start_btn = document.getElementById("start-btn");
start_btn.addEventListener("click", (e) => {
  if (gameRunning) return;
  snake = [{x:10,y:10}];
  direction = 'RIGHT';
  score = 0;
  speed = 150;
  document.getElementById("score-val").textContent = 0;
  gameRunning = true;
  placeFood();
  gameLoop();
});

draw();