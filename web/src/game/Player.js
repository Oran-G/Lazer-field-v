import { Bullet } from './Bullet.js';

/**
 * Player class — direct port of V2/lazerfield.py Player.
 */
export class Player {
  /**
   * @param {boolean} isTopPlayer  True for the player that starts at the top
   * @param {number}  arenaWidth   Arena width (px)
   * @param {number}  arenaHeight  Arena height (px)
   * @param {number}  hitbox       Square hitbox size (px)
   * @param {number}  maxBullets   Maximum simultaneous bullets
   * @param {number}  speed        Movement speed (px per tick)
   */
  constructor(isTopPlayer, arenaWidth, arenaHeight, hitbox, maxBullets = 7, speed = 5) {
    this.isTopPlayer = isTopPlayer;
    this.arenaWidth = arenaWidth;
    this.arenaHeight = arenaHeight;
    this.hb = hitbox;
    this.speed = speed;
    this.maxBullets = maxBullets;
    this.bullets = [];
    this.canShoot = true;

    // Starting positions — match Python logic
    if (!isTopPlayer) {
      this.x = -5;
      this.y = 50;
    } else {
      this.x = arenaWidth - 20;
      this.y = arenaHeight - 20;
    }
  }

  /**
   * Move horizontally.
   * @param {number} direction  -1 (left), 0 (none), +1 (right)
   */
  move(direction) {
    this.removeExpiredBullets();
    this.x = Math.max(20, Math.min(this.x + direction * this.speed, this.arenaWidth - this.hb));
  }

  /**
   * Attempt to shoot.
   * @param {number}  shootInput  0 = key released, non-zero = key pressed
   * @param {boolean} burst       Burst-mode active
   */
  shoot(shootInput, burst = false) {
    this.removeExpiredBullets();
    if (shootInput === 0) {
      this.canShoot = true;
    } else if (this.canShoot && this.bullets.length <= this.maxBullets) {
      this.bullets.push(
        new Bullet(this.x, this.isTopPlayer, this.y, this.hb, this.arenaHeight, undefined, undefined, burst)
      );
      this.canShoot = false;
    }
  }

  /** Remove bullets that have expired or left bounds. */
  removeExpiredBullets() {
    this.bullets = this.bullets.filter((b) => !b.shouldRemove());
  }

  /** Remove a specific bullet (on collision). */
  removeBullet(bullet) {
    const idx = this.bullets.indexOf(bullet);
    if (idx !== -1) this.bullets.splice(idx, 1);
  }
}
