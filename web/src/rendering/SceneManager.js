import * as THREE from 'three';

/**
 * SceneManager — sets up the Three.js orthographic scene, camera, and renderer.
 * The coordinate system matches the original Python game's pixel space:
 *   (0,0) at top-left, x→right, y→down.
 */
export class SceneManager {
  /**
   * @param {HTMLElement} container  DOM element to mount the renderer into
   * @param {number} width           Canvas / game width in px
   * @param {number} height          Canvas / game height in px
   */
  constructor(container, width, height) {
    this.width = width;
    this.height = height;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);

    // Orthographic camera: left=0, right=width, top=0, bottom=height
    this.camera = new THREE.OrthographicCamera(0, width, 0, height, 0.1, 1000);
    this.camera.position.set(0, 0, 100);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    container.prepend(this.renderer.domElement);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  /** Remove all children except permanent ones (starfield etc.). */
  clearDynamic() {
    // We'll tag permanent objects; remove non-tagged ones
    const toRemove = [];
    this.scene.traverse((obj) => {
      if (obj.userData.dynamic) toRemove.push(obj);
    });
    toRemove.forEach((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (obj.material.map) obj.material.map.dispose();
        obj.material.dispose();
      }
      this.scene.remove(obj);
    });
  }
}
