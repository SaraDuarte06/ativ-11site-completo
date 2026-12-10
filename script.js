 'use strict';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

let width, height, lastNow;
let snowflakes = [];
const maxSnowflakes = 100;

class Snowflake {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : -10;
    this.vy = 0.05 + Math.random() * 0.12; // Velocidade de queda
    this.vx = (Math.random() - 0.5) * 0.05; // Movimento lateral
    this.radius = 2 + Math.random() * 3.5;
    this.alpha = 0.4 + Math.random() * 0.6;
  }

  update(elapsed) {
    this.x += this.vx * elapsed;
    this.y += this.vy * elapsed;

    if (this.y > height + 10) {
      this.reset(false);
    }

    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function render(now) {
  requestAnimationFrame(render);

  const elapsed = now - lastNow;
  lastNow = now;

  ctx.clearRect(0, 0, width, height);

  if (snowflakes.length < maxSnowflakes) {
    snowflakes.push(new Snowflake());
  }

  // Cor azul-gelo suave para contrastar com o fundo branco
  ctx.fillStyle = '#a8cce8';

  snowflakes.forEach((snowflake) => snowflake.update(elapsed));
}

function init() {
  snowflakes = [];
  resize();
  lastNow = performance.now();
  requestAnimationFrame(render);
}

window.addEventListener('resize', resize);
init();