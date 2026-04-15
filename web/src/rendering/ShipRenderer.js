import * as THREE from 'three';

/**
 * ShipRenderer — loads ship sprites and renders them as textured planes.
 */
export class ShipRenderer {
  constructor() {
    this.loader = new THREE.TextureLoader();
    /** @type {THREE.Texture|null} */
    this.tieFighterTex = null;
    /** @type {THREE.Texture|null} */
    this.xWingTex = null;
    this._loaded = false;
  }

  /** Preload textures. Returns a Promise that resolves when both are ready. */
  load() {
    return Promise.all([
      new Promise((resolve) => {
        this.tieFighterTex = this.loader.load('/assets/tie-fighter.png', resolve);
        this.tieFighterTex.colorSpace = THREE.SRGBColorSpace;
      }),
      new Promise((resolve) => {
        this.xWingTex = this.loader.load('/assets/X-wing.png', resolve);
        this.xWingTex.colorSpace = THREE.SRGBColorSpace;
      }),
    ]).then(() => {
      this._loaded = true;
    });
  }

  /**
   * Create a ship mesh for a given player.
   * @param {boolean} isTopPlayer
   * @param {number}  cellSize  Hitbox / cell size in px
   * @returns {THREE.Mesh}
   */
  createShipMesh(isTopPlayer, cellSize) {
    const tex = isTopPlayer ? this.xWingTex : this.tieFighterTex;
    const w = cellSize;
    const h = isTopPlayer ? (cellSize / 4) * 3 : cellSize;

    const geometry = new THREE.PlaneGeometry(w, h);
    const material = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.dynamic = true;
    return mesh;
  }

  /**
   * Position a ship mesh to match the game state.
   * Coordinates follow the "top-left = (0,0), y-down" convention used by the
   * orthographic camera setup.
   */
  positionShip(mesh, player, cellSize) {
    const w = cellSize;
    const h = player.isTopPlayer ? (cellSize / 4) * 3 : cellSize;

    // The original Python offsets
    let drawX, drawY;
    if (player.isTopPlayer) {
      drawX = player.x;
      drawY = player.y + cellSize / 4 + 1;
    } else {
      drawX = player.x - 2;
      drawY = player.y;
    }

    // Three.js PlaneGeometry is centred, so offset by half-size
    mesh.position.set(drawX + w / 2, drawY + h / 2, 1);
  }
}
