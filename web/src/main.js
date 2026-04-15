import { SceneManager } from './rendering/SceneManager.js';
import { StarField } from './rendering/StarField.js';
import { ShipRenderer } from './rendering/ShipRenderer.js';
import { BulletRenderer } from './rendering/BulletRenderer.js';
import { LazerField } from './game/LazerField.js';
import { InputManager } from './input/InputManager.js';
import { HUD } from './ui/HUD.js';

/* ------------------------------------------------------------------ */
/*  Constants — match the original Python game                        */
/* ------------------------------------------------------------------ */
const WIDTH = 580;
const HEIGHT = 425;
const BOARD_PADDING = 20;
const BOARD_WIDTH = WIDTH - BOARD_PADDING * 2;
const BOARD_HEIGHT = HEIGHT - BOARD_PADDING * 2;
const CELL_SIZE = Math.floor(Math.min(BOARD_WIDTH / 12, BOARD_HEIGHT / 8));
const TICK_INTERVAL = 25; // ms  (Python used time.sleep(0.025))

/* ------------------------------------------------------------------ */
/*  Bootstrap                                                         */
/* ------------------------------------------------------------------ */
const container = document.getElementById('game-container');
const sceneManager = new SceneManager(container, WIDTH, HEIGHT);
const input = new InputManager();
const hud = new HUD();
const shipRenderer = new ShipRenderer();

// Instructions overlay
const instructionsOverlay = document.getElementById('instructions-overlay');
let gameStarted = false;

// Game state
let game = new LazerField(CELL_SIZE, undefined, undefined, 5);
game.newGame(CELL_SIZE);

// Toggle states
let p1Burst = false;
let p2Burst = false;
let showHitbox = false;

// Persistent starfield
new StarField(sceneManager.scene, WIDTH, HEIGHT);

/* ------------------------------------------------------------------ */
/*  Asset loading                                                     */
/* ------------------------------------------------------------------ */
shipRenderer.load().then(() => {
  // Start the fixed-interval game loop once textures are ready
  setInterval(gameTick, TICK_INTERVAL);
  renderLoop();
});

/* ------------------------------------------------------------------ */
/*  Game tick — runs at ~40 Hz, matching the Python version            */
/* ------------------------------------------------------------------ */
function gameTick() {
  // Handle instructions screen
  if (!gameStarted) {
    if (input.justPressed('Enter') || input.justPressed('NumpadEnter')) {
      gameStarted = true;
      instructionsOverlay.classList.add('hidden');
    }
    input.clearFrame();
    return;
  }

  if (!game.done) {
    // --- Toggle burst modes ---
    if (input.justPressed('Slash')) {
      p1Burst = !p1Burst;
    }
    if (input.justPressed('KeyQ')) {
      p2Burst = !p2Burst;
    }
    if (input.justPressed('KeyH')) {
      showHitbox = !showHitbox;
    }

    // --- Player 1 (Tie Fighter — bottom) ---
    const p1Dir = (input.isHeld('ArrowRight') ? 1 : 0) - (input.isHeld('ArrowLeft') ? 1 : 0);
    game.p1.move(p1Dir);
    const p1Shoot = input.isHeld('ArrowUp') || input.isHeld('ArrowDown') ? 1 : 0;
    game.p1.shoot(p1Shoot, p1Burst);

    // --- Player 2 (X-Wing — top) ---
    const p2Dir = (input.isHeld('KeyD') ? 1 : 0) - (input.isHeld('KeyA') ? 1 : 0);
    game.p2.move(p2Dir);
    const p2Shoot = input.isHeld('KeyW') || input.isHeld('KeyS') ? 1 : 0;
    game.p2.shoot(p2Shoot, p2Burst);

    // --- Collision ---
    game.collide();
    game.p1.removeExpiredBullets();
    game.p2.removeExpiredBullets();

    // --- Update bullet positions ---
    for (const b of game.p1.bullets) b.update();
    for (const b of game.p2.bullets) b.update();

    // --- HUD ---
    hud.updateScores(game.p1Score, game.p2Score);

    if (game.done) {
      hud.showWinner(game.winnerName);
    }
  } else {
    // Winner screen — press Enter to restart
    if (input.justPressed('Enter') || input.justPressed('NumpadEnter')) {
      game.newGame(CELL_SIZE);
      p1Burst = false;
      p2Burst = false;
      hud.hideWinner();
    }
  }

  input.clearFrame();
}

/* ------------------------------------------------------------------ */
/*  Render loop — runs at display refresh rate                        */
/* ------------------------------------------------------------------ */
function renderLoop() {
  requestAnimationFrame(renderLoop);

  // Clear dynamic objects from previous frame
  sceneManager.clearDynamic();

  if (!gameStarted || !shipRenderer._loaded) {
    sceneManager.render();
    return;
  }

  // --- Ships ---
  const p1Mesh = shipRenderer.createShipMesh(false, CELL_SIZE);
  shipRenderer.positionShip(p1Mesh, game.p1, CELL_SIZE);
  sceneManager.scene.add(p1Mesh);

  const p2Mesh = shipRenderer.createShipMesh(true, CELL_SIZE);
  shipRenderer.positionShip(p2Mesh, game.p2, CELL_SIZE);
  sceneManager.scene.add(p2Mesh);

  // --- Hitboxes ---
  if (showHitbox) {
    BulletRenderer.drawPlayerHitbox(sceneManager.scene, game.p1);
    BulletRenderer.drawPlayerHitbox(sceneManager.scene, game.p2);
  }

  // --- Bullets ---
  BulletRenderer.draw(sceneManager.scene, game.p1, CELL_SIZE, 0x00ff00, showHitbox);
  BulletRenderer.draw(sceneManager.scene, game.p2, CELL_SIZE, 0xff0000, showHitbox);

  sceneManager.render();
}
