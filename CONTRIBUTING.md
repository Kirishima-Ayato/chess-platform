# Contributing to Chess Platform

Thanks for working on this project. This document describes how we collaborate so that two people can develop in parallel without stepping on each other's work.

**The one rule that matters: nobody commits directly to `main`.** Every change arrives through a pull request.

---

## 1. Prerequisites

- Node.js >= 20.11 (see [README](./README.md#5-requirements))
- npm >= 10
- Git
- Access to this repository (you must have accepted the collaborator invitation)

---

## 2. Clone and install

```bash
git clone https://github.com/Kirishima-Ayato/chess-platform.git
cd chess-platform
npm install
```

Run the app once to make sure your environment is healthy:

```bash
npm run dev     # http://localhost:5173
```

---

## 3. Create a feature branch

Always branch off an up-to-date `main`:

```bash
git switch main
git pull origin main
git switch -c feature/short-description
```

Branch naming:

| Prefix | Use for | Example |
| --- | --- | --- |
| `feature/` | New functionality | `feature/online-rooms` |
| `fix/` | Bug fixes | `fix/promotion-dialog-focus` |
| `refactor/` | Internal restructuring, no behaviour change | `refactor/chess-hook` |
| `docs/` | Documentation only | `docs/readme-setup` |
| `chore/` | Tooling, dependencies, config | `chore/add-playwright` |

Keep a branch focused on one topic. If you find an unrelated bug, open an issue or a separate branch instead of bundling it in.

---

## 4. Make your changes

Project conventions:

- **TypeScript everywhere.** No `any` unless there is no alternative; props and domain objects are typed.
- **Chess rules come from `chess.js` only.** Never re-implement legality, check, mate or draw logic. If something is missing, extend the adapter in `src/chess/`, not the rules.
- **Keep the board and the engine in sync.** The board renders `snapshot.fen`; never keep a second copy of the position in component state.
- **Domain logic in `src/chess/`, presentation in `src/components/`.** A component may read state, but rule logic belongs in the chess layer.
- **Styling is hand-written CSS** with the tokens in `src/index.css`. Stay monochrome — no new accent colours, gradients, shadows or rounded cards.
- **New dependencies need agreement first.** Open an issue and explain why the standard library or an existing dependency is not enough.
- **Comments and identifiers:** identifiers are English. Comments may be English or Chinese; match the file you are editing.

Before committing, run the same checks CI will run:

```bash
npm run lint
npm test
npm run build
```

---

## 5. Commit

Small, self-contained commits with a clear message. We use a light Conventional Commits style:

```
feat: add board flip animation
fix: reject drop on occupied own square
refactor: move highlight logic into boardStyles
docs: document promotion flow
chore: bump chess.js to 1.4.1
```

Rules of thumb:

- Imperative mood, no trailing period, subject under ~72 characters.
- The body explains *why*, not *what* (the diff already shows what).
- One logical change per commit.

```bash
git add src/chess/boardStyles.ts tests/boardStyles.test.ts
git commit -m "fix: keep last-move tint when a legal target shares the square"
```

---

## 6. Push

```bash
git push -u origin feature/short-description
```

If your branch has fallen behind `main`, prefer rebasing over merging to keep history linear:

```bash
git fetch origin
git rebase origin/main
git push --force-with-lease
```

`--force-with-lease` is only acceptable on your **own** feature branch, never on `main`.

---

## 7. Open a Pull Request

Open the PR against `main` on GitHub. A good PR description contains:

1. **What changed** — one or two sentences.
2. **Why** — the problem or the goal.
3. **How to verify** — steps a reviewer can follow in the browser.
4. **Screenshots or a short recording** for anything visual.
5. **Linked issue** (`Closes #12`) when applicable.

Keep PRs reviewable: under ~400 changed lines is comfortable. Split large work into a sequence of PRs.

---

## 8. Checks before merging

A PR may be merged only when **all** of the following are true:

- [ ] `npm run lint` passes with no warnings.
- [ ] `npm test` passes (all unit tests green).
- [ ] `npm run build` succeeds.
- [ ] The reviewer has run the app (`npm run dev`) and tried the affected flow manually — including the special moves if the change touches game logic.
- [ ] The other developer has approved the PR.
- [ ] No `node_modules`, `dist`, `.env` files or secrets are included in the diff.
- [ ] `README.md` is updated if behaviour, scripts or setup changed.

Merge strategy: **squash and merge**, then delete the branch. The squash commit message should follow the same convention as a normal commit.

---

## 9. Reporting bugs and proposing features

Open a GitHub issue. Include the steps to reproduce, what you expected, what happened, and your browser/OS. For chess-specific bugs, include the move sequence (e.g. `1. e4 e5 2. Nf3 Nc6`) — it is the fastest way to reproduce a position.
