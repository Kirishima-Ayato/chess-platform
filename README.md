# Chess Platform

An experimental chess platform focused on minimalist design and interactive chess gameplay.

Two players share one board on one screen. No accounts, no server, no clocks — just the game, set in a Swiss-style typographic grid of hairlines, large serif headings and a strictly monochrome palette.

> Status: **early prototype (v0.1.0)**. Local two-player play is complete and playable; networking and AI are not started yet.

---

## 1. Project Introduction

Chess Platform is an attempt to treat a chess website as an editorial artifact rather than a dashboard: a 1px grid, oversized serif type, generous white space, and a board that stays the visual centre of the page. The interaction layer is deliberately conventional — click or drag, the same as any chess site — because the design should never get in the way of playing.

The project is built as a plain client-side React application. All chess rules come from `chess.js`; the board rendering and drag interaction come from `react-chessboard`. Nothing about the rules of chess is re-implemented in this repository.

---

## 2. Current Features

Everything listed here is implemented and manually verified in a real browser.

**Gameplay**

- Standard starting position (8×8 board, full piece set).
- Move by clicking a piece and then its destination, or by dragging and dropping it.
- Illegal moves are rejected by the rules engine — the piece snaps back.
- Strict turn alternation: you cannot move your opponent's pieces.
- Captures, including en passant.
- Castling, both kingside and queenside.
- Pawn promotion with a piece-selection dialog (queen, rook, bishop, knight); the move is only applied after a piece is chosen.
- Check detection, with the attacked king highlighted on the board.
- Checkmate, stalemate and draw detection (insufficient material, threefold repetition, fifty-move rule).

**Interface**

- Selected square highlight plus hints for every legal destination (dot for an empty square, ring for a capture).
- Last-move highlight on both the origin and destination squares.
- Move history in standard algebraic notation (SAN), grouped by move number, with the current move highlighted and auto-scroll.
- Undo one ply, start a new game, flip the board.
- Live game status: side to move, check, checkmate, draw — with the winner named.
- Player strips above and below the board that follow the board orientation when flipped.
- Responsive layout for desktop, tablet and mobile.
- Full-screen menu overlay.

**Not implemented yet**

- Online multiplayer, accounts, persistence.
- Chess engine / AI opponent.
- Clocks, PGN import/export, FEN editor.
- Jumping to an earlier position by clicking a move in the history.
- Sound, internationalisation, themes.

---

## 3. Technology Stack

| Layer | Choice | Version | Why |
| --- | --- | --- | --- |
| UI | [React](https://react.dev/) | 19.3.1 | Component model for the board, panels and dialogs. |
| Language | [TypeScript](https://www.typescriptlang.org/) | 7.0.2 | Types on every prop and on the chess domain objects. |
| Build tool | [Vite](https://vite.dev/) | 8.3.6 | Dev server with HMR and the production build. |
| Rules engine | [chess.js](https://github.com/jhlywa/chess.js) | 1.4.0 | **The only** source of truth for legality, check, mate and draws. |
| Board UI | [react-chessboard](https://github.com/Clariity/react-chessboard) | 5.12.1 | Board rendering, drag and drop, square styling. |
| Tests | [Vitest](https://vitest.dev/) | 5.1.0 | Unit tests for the pure chess/UI logic. |
| Lint | [oxlint](https://oxc.rs/) | 1.92.0 | Fast static checks, configured by the Vite template. |

No CSS framework, no state-management library, no UI kit. Styling is hand-written CSS with design tokens.

---

## 4. Project Structure

```
chess-platform/
├─ index.html                 HTML shell, page title and favicon reference
├─ package.json               Scripts and dependencies
├─ package-lock.json          Locked dependency tree (committed on purpose)
├─ tsconfig.json              Root TypeScript project references
├─ tsconfig.app.json          App + tests TypeScript config (strict)
├─ tsconfig.node.json         Config for vite.config.ts
├─ vite.config.ts             Vite + React plugin
├─ .oxlintrc.json             Lint rules
├─ .gitattributes             Line-ending normalisation (LF in the repo)
├─ CONTRIBUTING.md            Branch / commit / pull-request workflow
├─ public/
│  └─ favicon.svg             Static asset served as-is
├─ src/
│  ├─ main.tsx                React entry point
│  ├─ App.tsx                 Page composition: nav, masthead, board column, info column
│  ├─ index.css               Design tokens (colour, type, sizing), reset, base styles
│  ├─ App.css                 Page layout, grid lines, responsive breakpoints
│  ├─ chess/                  All chess domain logic — no JSX in here
│  │  ├─ useChessGame.ts      The single state source: chess.js instance + derived snapshot
│  │  ├─ gameStatus.ts        Turns chess.js verdicts into status text (check/mate/draw)
│  │  └─ boardStyles.ts       Per-square highlight styles (selection, hints, last move, check)
│  └─ components/             Presentational components, each with its own CSS file
│     ├─ Navbar.tsx           Top bar + full-screen menu
│     ├─ ChessBoard.tsx       react-chessboard configuration, promotion overlay host
│     ├─ PlayerInfo.tsx       White/black player strip
│     ├─ GameStatus.tsx       Status headline, detail line, turn indicator
│     ├─ MoveHistory.tsx      SAN move list grouped into move numbers
│     ├─ GameControls.tsx     Undo / flip / new game buttons
│     ├─ BoardLegend.tsx      Legend for the four board markers
│     └─ PromotionDialog.tsx  Promotion piece picker
└─ tests/
   ├─ gameStatus.test.ts      Status detection from FEN positions
   └─ boardStyles.test.ts     Square colour maths and highlight composition
```

### How the game state works

`chess.js` exposes a **mutable** `Chess` instance: calling `move()` does not notify React. The hook therefore keeps one instance for the lifetime of the page and, after every change, builds a fresh immutable `GameSnapshot` (`fen`, side to move, move history, last move, status, king-in-check square) and stores it in state. The board always renders that snapshot's `fen`, so the board and the rules engine cannot drift apart.

Legal destinations are computed once, when a piece is selected, and stored next to the selection. Rendering never queries the rules engine.

---

## 5. Requirements

| Tool | Required | Verified with |
| --- | --- | --- |
| Node.js | **>= 20.11** (a hard requirement of `react-chessboard`) | v22.22.2 |
| npm | >= 10 | 10.9.7 |
| Git | any recent version | 2.55.0 |

The project was developed and tested on Windows 11. Nothing in the code is platform-specific; macOS and Linux should work unchanged.

---

## 6. Installation

```bash
git clone https://github.com/Kirishima-Ayato/chess-platform.git
cd chess-platform
npm install
```

`npm install` reads `package-lock.json`, so you get exactly the dependency versions the project was tested with.

---

## 7. Running Locally

```bash
npm run dev
```

Vite prints the local address (by default **http://localhost:5173/**). Open it in a browser — the board is immediately playable: white moves first, both sides are controlled from the same keyboard and mouse.

If port 5173 is already in use, Vite picks the next free port and prints it. You can also force one:

```bash
npm run dev -- --port 5180
```

---

## 8. Build

```bash
npm run build
```

This runs `tsc -b` (type-checks `src/` and `tests/`) and then `vite build`, writing static assets to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

`dist/` is git-ignored; it is a build artifact, not source.

---

## 9. Testing

```bash
npm test          # single run (Vitest)
npm run test:watch
```

There are **17 unit tests** in two files, both covering the pure logic layer:

- `tests/gameStatus.test.ts` — status detection for the starting position, check, checkmate, stalemate, insufficient-material draw, plus king lookup before and after the king moves.
- `tests/boardStyles.test.ts` — square colour maths (a1 is dark), and the composition of highlight styles: legal-move dot vs capture ring, contrasting accent per square colour, last-move tint, selection ring, check frame.

**What is not covered yet:** there is no committed browser/end-to-end suite. Interaction flows (drag and drop, castling, en passant, promotion dialog, undo, flip, responsive layout) were verified manually in Chromium during development, but those checks are not automated in this repository. Adding Playwright is on the roadmap.

Other checks:

```bash
npm run lint
```

---

## 10. Development Roadmap

**Done (v0.1.0)**

- [x] Board and pieces with a monochrome, editorial visual system.
- [x] Complete local two-player chess via `chess.js`.
- [x] Move history, undo, new game, flip board.
- [x] Check / checkmate / draw detection with on-board feedback.
- [x] Responsive layout and full-screen menu.
- [x] Unit tests for the chess and highlight logic.

**Planned**

- [ ] **Improve chessboard UI** — piece set refinement, board themes, better mobile touch targets, subtle move animation polish.
- [ ] **Improve chess gameplay experience** — click a move in the history to review the position, PGN import/export, optional clocks, sound.
- [ ] **Add online multiplayer** — rooms, real-time sync, reconnection.
- [ ] **Add chess AI** — engine integration with adjustable strength.
- [ ] **Add chess learning features** — puzzles, opening explorer, move explanations.

---

## 11. Contributors

| Role | Name | GitHub |
| --- | --- | --- |
| Project lead / design | David & Nolhan | [@Kirishima-Ayato](https://github.com/Kirishima-Ayato) |
| Developer | — | [@SlokSss](https://github.com/SlokSss) |

Contributions follow the workflow described in [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## 12. License

No license has been chosen yet. Until one is added, the default copyright rules apply: the code is **not** open source and may not be redistributed without the authors' permission. A license will be decided together by both contributors.
