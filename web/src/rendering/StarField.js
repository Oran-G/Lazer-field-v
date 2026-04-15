import * as THREE from 'three';

/**
 * StarField — random star background, matching the Python version.
 */
export class StarField {
  /**
   * @param {THREE.Scene} scene
   * @param {number} width
   * @param {number} height
   */
  constructor(scene, width, height) {
    const count = Math.floor(50 + Math.random() * 450); // 50..500 stars
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * width;       // x
      positions[i * 3 + 1] = Math.random() * height;  // y (down = positive)
      positions[i * 3 + 2] = 0;                       // z
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.5,
      sizeAttenuation: false,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.userData.dynamic = false; // permanent
    scene.add(this.points);
  }
}
