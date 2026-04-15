/**
 * HUD — update score and winner overlay DOM elements.
 */
export class HUD {
  constructor() {
    this.p1ScoreEl = document.getElementById('p1-score');
    this.p2ScoreEl = document.getElementById('p2-score');
    this.winnerOverlay = document.getElementById('winner-overlay');
    this.winnerText = document.getElementById('winner-text');
    this.hudEl = document.getElementById('hud');
  }

  /** Update score labels. */
  updateScores(p1Score, p2Score) {
    this.p1ScoreEl.textContent = `Player 1: ${p1Score}`;
    this.p2ScoreEl.textContent = `Player 2: ${p2Score}`;
  }

  /** Show winner overlay. */
  showWinner(name) {
    this.winnerText.textContent = `Winner is ${name}!`;
    this.winnerOverlay.classList.add('visible');
    this.hudEl.classList.add('interactive');
  }

  /** Hide winner overlay. */
  hideWinner() {
    this.winnerOverlay.classList.remove('visible');
    this.hudEl.classList.remove('interactive');
  }
}
