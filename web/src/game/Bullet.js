/**
 * Bullet class — direct port of V2/lazerfield.py Bullet.
 *
 * Each bullet travels vertically. It is removed after 0.75 s or if it
 * leaves the arena.
 */
export class Bullet {
  /**
   * @param {number} x        Horizontal position (px)
   * @param {boolean} movesUp True → bullet travels upward (Player 2 / top player)
   * @param {number} y        Spawn y (px)
   * @param {number} hx       Hitbox width  (same as owning player's hitbox)
   * @param {number} dy       Arena height used for bounds check
   * @param {number} speed    Pixels per tick
   * @param {number} hy       Hitbox height of the bullet
   * @param {boolean} burst   Whether this is a burst-mode bullet
   */
  constructor(x, movesUp, y, hx, dy, speed = 20, hy = 48, burst = false) {
    this.x = x;
    this.spawnTime = performance.now() / 1000; // seconds (monotonic)
    this.movesUp = movesUp;
    this.speed = speed;
    this.y = movesUp ? y - hy : y + hx;
    this.hx = hx;
    this.hy = hy;
    this.dy = dy + 40;
    this.burst = burst;
  }

  /** Should this bullet be removed? */
  shouldRemove() {
    const elapsed = performance.now() / 1000 - this.spawnTime;
    return elapsed > 0.75 || this.y >= this.dy || this.y + this.hy < 0;
  }

  /** Advance position one tick. */
  update() {
    if (this.movesUp) {
      this.y -= this.speed;
    } else {
      this.y += this.speed;
    }
  }
}
