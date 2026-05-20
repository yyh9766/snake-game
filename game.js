(function () {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const bestEl = document.getElementById("best");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlay-title");
  const overlayMsg = document.getElementById("overlay-msg");
  const btnStart = document.getElementById("btn-start");
  const btnPause = document.getElementById("btn-pause");

  const BEST_KEY = "snake_best_score";
  const COLORS = {
    bg: "#020617",
    grid: "#1e293b22",
    snake: "#4ade80",
    snakeHead: "#86efac",
    snakeBorder: "#166534",
    food: "#f472b6",
    foodGlow: "#fb718544",
    wall: "#334155",
  };

  let gridSize = 20;
  let cell = 16;
  let cols = 0;
  let rows = 0;

  let snake = [];
  let direction = { x: 1, y: 0 };
  let nextDirection = { x: 1, y: 0 };
  let food = { x: 0, y: 0 };
  let score = 0;
  let best = parseInt(localStorage.getItem(BEST_KEY) || "0", 10);
  let speed = 140;
  let lastTick = 0;
  let animId = 0;
  let running = false;
  let paused = false;
  let gameOver = false;

  bestEl.textContent = String(best);

  function resizeCanvas() {
    const wrap = canvas.parentElement;
    const maxW = wrap.clientWidth;
    const maxH = wrap.clientHeight;
    const side = Math.min(maxW, maxH, 420);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(side * dpr);
    canvas.height = Math.floor(side * dpr);
    canvas.style.width = side + "px";
    canvas.style.height = side + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = Math.floor(side / gridSize);
    cols = gridSize;
    rows = gridSize;
  }

  function resetGame() {
    const mid = Math.floor(gridSize / 2);
    snake = [
      { x: mid - 2, y: mid },
      { x: mid - 1, y: mid },
      { x: mid, y: mid },
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    scoreEl.textContent = "0";
    speed = 140;
    spawnFood();
    gameOver = false;
    paused = false;
    btnPause.textContent = "⏸";
  }

  function spawnFood() {
    const occupied = new Set(snake.map((s) => s.x + "," + s.y));
    let attempts = 0;
    do {
      food.x = Math.floor(Math.random() * cols);
      food.y = Math.floor(Math.random() * rows);
      attempts++;
    } while (occupied.has(food.x + "," + food.y) && attempts < 500);
  }

  function setDirection(dx, dy) {
    if (gameOver || !running) return;
    if (dx === -direction.x && dy === -direction.y) return;
    nextDirection = { x: dx, y: dy };
  }

  function showOverlay(title, msg, btnText) {
    overlayTitle.textContent = title;
    overlayMsg.textContent = msg;
    btnStart.textContent = btnText;
    overlay.classList.remove("hidden");
  }

  function hideOverlay() {
    overlay.classList.add("hidden");
  }

  function startGame() {
    resetGame();
    hideOverlay();
    running = true;
    paused = false;
    lastTick = performance.now();
    cancelAnimationFrame(animId);
    animId = requestAnimationFrame(loop);
  }

  function endGame() {
    gameOver = true;
    running = false;
    if (score > best) {
      best = score;
      localStorage.setItem(BEST_KEY, String(best));
      bestEl.textContent = String(best);
    }
    showOverlay("游戏结束", "得分 " + score + " · 点击再来一局", "再来一局");
  }

  function togglePause() {
    if (!running || gameOver) return;
    paused = !paused;
    btnPause.textContent = paused ? "▶" : "⏸";
    if (!paused) {
      lastTick = performance.now();
      animId = requestAnimationFrame(loop);
    }
  }

  function tick() {
    direction = nextDirection;
    const head = snake[snake.length - 1];
    const nx = head.x + direction.x;
    const ny = head.y + direction.y;

    if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) {
      endGame();
      return;
    }
    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === nx && snake[i].y === ny) {
        endGame();
        return;
      }
    }

    snake.push({ x: nx, y: ny });

    if (nx === food.x && ny === food.y) {
      score++;
      scoreEl.textContent = String(score);
      speed = Math.max(70, speed - 3);
      spawnFood();
    } else {
      snake.shift();
    }
  }

  function drawRoundedRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function draw() {
    const w = cols * cell;
    const h = rows * cell;

    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, h);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      ctx.beginPath();
      ctx.moveTo(0, j * cell);
      ctx.lineTo(w, j * cell);
      ctx.stroke();
    }

    const pad = Math.max(2, cell * 0.12);
    const fx = food.x * cell + pad;
    const fy = food.y * cell + pad;
    const fs = cell - pad * 2;
    ctx.shadowColor = COLORS.foodGlow;
    ctx.shadowBlur = cell * 0.6;
    drawRoundedRect(fx, fy, fs, fs, fs * 0.35, COLORS.food, null);
    ctx.shadowBlur = 0;

    snake.forEach((seg, i) => {
      const isHead = i === snake.length - 1;
      const p = cell * 0.1;
      const sx = seg.x * cell + p;
      const sy = seg.y * cell + p;
      const ss = cell - p * 2;
      drawRoundedRect(
        sx,
        sy,
        ss,
        ss,
        ss * 0.28,
        isHead ? COLORS.snakeHead : COLORS.snake,
        COLORS.snakeBorder
      );
      if (isHead) {
        const eye = cell * 0.18;
        let ex1, ey1, ex2, ey2;
        if (direction.x === 1) {
          ex1 = sx + ss - eye;
          ex2 = ex1;
          ey1 = sy + eye;
          ey2 = sy + ss - eye * 1.5;
        } else if (direction.x === -1) {
          ex1 = sx + eye * 0.5;
          ex2 = ex1;
          ey1 = sy + eye;
          ey2 = sy + ss - eye * 1.5;
        } else if (direction.y === -1) {
          ey1 = sy + eye * 0.5;
          ey2 = ey1;
          ex1 = sx + eye;
          ex2 = sx + ss - eye * 1.5;
        } else {
          ey1 = sy + ss - eye;
          ey2 = ey1;
          ex1 = sx + eye;
          ex2 = sx + ss - eye * 1.5;
        }
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(ex1, ey1, eye * 0.35, 0, Math.PI * 2);
        ctx.arc(ex2, ey2, eye * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function loop(now) {
    if (!running || paused) return;
    if (now - lastTick >= speed) {
      tick();
      lastTick = now;
    }
    draw();
    if (running && !gameOver) {
      animId = requestAnimationFrame(loop);
    }
  }

  document.querySelectorAll(".dir[data-dir]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = btn.dataset.dir;
      if (d === "up") setDirection(0, -1);
      if (d === "down") setDirection(0, 1);
      if (d === "left") setDirection(-1, 0);
      if (d === "right") setDirection(1, 0);
    });
  });

  btnStart.addEventListener("click", startGame);
  btnPause.addEventListener("click", togglePause);

  let touchStartX = 0;
  let touchStartY = 0;
  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );
  canvas.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const min = 28;
      if (Math.abs(dx) < min && Math.abs(dy) < min) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        setDirection(dx > 0 ? 1 : -1, 0);
      } else {
        setDirection(0, dy > 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") setDirection(0, -1);
    if (e.key === "ArrowDown") setDirection(0, 1);
    if (e.key === "ArrowLeft") setDirection(-1, 0);
    if (e.key === "ArrowRight") setDirection(1, 0);
    if (e.key === " ") {
      e.preventDefault();
      if (!running && !gameOver) startGame();
      else togglePause();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    draw();
  });

  resizeCanvas();
  draw();
  showOverlay("贪吃蛇", "在屏幕上滑动，或用下方按钮控制方向", "开始游戏");
})();
