import * as THREE from 'three';

/**
 * BulletRenderer — draws laser beams (normal + burst) and optional hitboxes.
 *
 * Mirrors the V2 runner.py drawing logic using Three.js quads.
 */
export class BulletRenderer {
  /**
   * Draw all bullets for a player into the scene.
   *
   * @param {THREE.Scene} scene
   * @param {import('../game/Player.js').Player} player
   * @param {number}  cellSize
   * @param {number}  color      Hex colour (0x00ff00 for P1, 0xff0000 for P2)
   * @param {boolean} showHitbox
   */
  static draw(scene, player, cellSize, color, showHitbox) {
    for (const bullet of player.bullets) {
      if (showHitbox) {
        BulletRenderer._addRect(
          scene, bullet.x, bullet.y, bullet.hx, bullet.hy, 0xff0000, true
        );
      }

      if (!bullet.burst) {
        // Normal mode — two thin vertical beams on each side
        BulletRenderer._addRect(scene, bullet.x + 1, bullet.y, 2, bullet.hy, color);
        BulletRenderer._addRect(scene, cellSize + 1 + bullet.x - 4, bullet.y, 2, bullet.hy, color);
      } else {
        // Burst mode — shorter segmented beams
        const seg1H = (bullet.hy / 8) * 2;
        const seg2H = (bullet.hy / 6) * 2;
        const seg2Y = bullet.y + (bullet.hy / 6) * 4;

        BulletRenderer._addRect(scene, bullet.x + 1, bullet.y, 2, seg1H, color);
        BulletRenderer._addRect(scene, cellSize + 1 + bullet.x - 4, bullet.y, 2, seg1H, color);
        BulletRenderer._addRect(scene, bullet.x + 1, seg2Y, 2, seg2H, color);
        BulletRenderer._addRect(scene, cellSize + 1 + bullet.x - 4, seg2Y, 2, seg2H, color);
      }
    }
  }

  /**
   * Draw a player hitbox.
   */
  static drawPlayerHitbox(scene, player) {
    BulletRenderer._addRect(
      scene, player.x, player.y, player.hb, player.hb, 0xff0000, true
    );
  }

  /* ---- internal ---- */

  static _addRect(scene, x, y, w, h, color, wireframe = false) {
    const geometry = new THREE.PlaneGeometry(w, h);
    const material = new THREE.MeshBasicMaterial({
      color,
      wireframe,
      transparent: true,
      opacity: wireframe ? 0.8 : 1,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x + w / 2, y + h / 2, 2);
    mesh.userData.dynamic = true;
    scene.add(mesh);
  }
}
