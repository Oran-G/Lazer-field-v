/**
 * InputManager — tracks keyboard state each frame.
 * Mirrors the pygame.key.get_pressed() pattern.
 */
export class InputManager {
  constructor() {
    /** @type {Set<string>} Currently held keys */
    this._held = new Set();
    /** @type {Set<string>} Keys pressed this frame (for toggle detection) */
    this._justPressed = new Set();

    window.addEventListener('keydown', (e) => {
      if (!this._held.has(e.code)) {
        this._justPressed.add(e.code);
      }
      this._held.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this._held.delete(e.code);
    });
  }

  /** Is the key currently held? */
  isHeld(code) {
    return this._held.has(code);
  }

  /** Was the key pressed this frame (for toggles)? Call clearFrame() at end of loop. */
  justPressed(code) {
    return this._justPressed.has(code);
  }

  /** Call once per frame after processing input. */
  clearFrame() {
    this._justPressed.clear();
  }
}
