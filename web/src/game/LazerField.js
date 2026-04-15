import { Player } from './Player.js';

/**
 * LazerField — core game state.  Direct port of V2/lazerfield.py Lazer_field.
 */
export class LazerField {
  /**
   * @param {number} playerHitbox  Square hitbox size (px)
   * @param {number} arenaWidth    Arena width (px)
   * @param {number} arenaHeight   Arena height (px)
   * @param {number} winScore      Rounds needed to win
   */
  constructor(playerHitbox = 45, arenaWidth = 540, arenaHeight = 385, winScore = 5) {
    this.arenaWidth = arenaWidth;
    this.arenaHeight = arenaHeight;
    this.winScore = winScore;
    this.playerHitbox = playerHitbox;
    this.p1Score = 0;
    this.p2Score = 0;
    this.done = false;
    this.winnerName = null;
    this.reset();
  }

  /** Start a brand-new match. */
  newGame(playerHitbox, arenaWidth, arenaHeight, winScore) {
    this.playerHitbox = playerHitbox ?? this.playerHitbox;
    this.arenaWidth = arenaWidth ?? this.arenaWidth;
    this.arenaHeight = arenaHeight ?? this.arenaHeight;
    this.winScore = winScore ?? this.winScore;
    this.p1Score = 0;
    this.p2Score = 0;
    this.done = false;
    this.winnerName = null;
    this.reset();
  }

  /** Reset players to starting positions (called each round). */
  reset() {
    // P1 = bottom player (Tie Fighter), P2 = top player (X-Wing)
    this.p1 = new Player(false, this.arenaWidth - 20, this.arenaHeight, this.playerHitbox);
    this.p2 = new Player(true, this.arenaWidth, this.arenaHeight, this.playerHitbox);
  }

  /**
   * Check collisions between bullets and opposing players.
   * Returns  1 if P1 scored, -1 if P2 scored, 0 otherwise.
   */
  collide() {
    this.p1.removeExpiredBullets();
    this.p2.removeExpiredBullets();

    // Check P1's bullets hitting P2
    let c1 = false;
    let b1 = null;
    for (const bullet of this.p1.bullets) {
      if (this._bulletHitsPlayer(bullet, this.p2)) {
        c1 = true;
        b1 = bullet;
      }
    }

    // Check P2's bullets hitting P1
    let c2 = false;
    let b2 = null;
    for (const bullet of this.p2.bullets) {
      if (this._bulletHitsPlayer(bullet, this.p1)) {
        c2 = true;
        b2 = bullet;
      }
    }

    // Simultaneous hit — earlier bullet wins
    if (c1 && c2) {
      if (b2.spawnTime > b1.spawnTime) {
        this.p1.removeBullet(b1);
        this.reset();
        return this._checkWin();
      } else if (b1.spawnTime > b2.spawnTime) {
        this.p2.removeBullet(b2);
        this.reset();
        return this._checkWin();
      } else {
        // Exact tie — cancel both
        this.p1.removeBullet(b1);
        this.p2.removeBullet(b2);
      }
    } else if (c1) {
      this.p1Score += 1;
      this.reset();
      return this._checkWin();
    } else if (c2) {
      this.p2Score += 1;
      this.reset();
      return this._checkWin();
    }

    return 0;
  }

  /* ---- private helpers ---- */

  /**
   * AABB collision between a bullet and a player — mirrors V2 Python logic.
   */
  _bulletHitsPlayer(bullet, player) {
    const bx1 = bullet.x;
    const bx2 = bullet.x + bullet.hx;
    const by1 = bullet.y;
    const by2 = bullet.y + bullet.hy;
    const px1 = player.x;
    const px2 = player.x + player.hb;
    const py1 = player.y;
    const py2 = player.y + player.hb;

    const xOverlap =
      (bx1 > px1 - player.hb / 2 && bx1 < px1 + player.hb / 2) ||
      (bx2 > px1 - player.hb / 2 && bx2 < px1 + player.hb / 2);

    const yOverlap =
      (by1 < py1 && by2 > py1) ||
      (by2 > py2 && by1 < py2);

    return xOverlap && yOverlap;
  }

  /** Update scores and check for match winner. */
  _checkWin() {
    if (this.p1Score >= this.winScore) {
      this.done = true;
      this.winnerName = 'Player 1';
      return 1;
    } else if (this.p2Score >= this.winScore) {
      this.done = true;
      this.winnerName = 'Player 2';
      return -1;
    }
    return 0;
  }
}
