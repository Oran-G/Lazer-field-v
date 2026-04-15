# Lazer Field — Web Version (Three.js)

A web-based port of the original Pygame Lazer Field game, built with **Three.js** and served via **Express.js**.

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)

### Install & Dev Server
```bash
cd web
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build & Serve
```bash
cd web
npm run build
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Controls

| Action | Player 1 (Tie Fighter) | Player 2 (X-Wing) |
|---|---|---|
| Move left / right | Arrow Left / Right | A / D |
| Shoot | Arrow Up or Down | W or S |
| Toggle burst mode | / | Q |
| Show hitboxes | H | H |

## Game Rules
- Two players face each other and shoot lasers vertically.
- Each hit scores a point and resets the round.
- First to **5** wins the match.
- Press **Enter** to start or replay after a match ends.
