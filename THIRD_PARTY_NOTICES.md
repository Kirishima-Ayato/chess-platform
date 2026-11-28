# Third-Party Notices

This project is distributed under the MIT License (see `LICENSE`). It depends on
the following third-party works, whose licenses apply to their respective parts.

## Runtime dependencies

- **chess.js** — BSD-2-Clause — Copyright (c) Jeff Hlywa
  https://github.com/jhlywa/chess.js
- **react-chessboard** — MIT — Copyright (c) 2022 Ryan Gregory
  https://github.com/Clariity/react-chessboard
- **@dnd-kit/core**, **@dnd-kit/modifiers** — MIT — Copyright (c) Clauderic Demers
  https://github.com/clauderic/dnd-kit
- **React / React DOM** — MIT — Copyright (c) Meta Platforms, Inc.
  https://github.com/facebook/react

Build- and test-time tooling (Vite, Vitest, TypeScript, oxlint) is MIT-licensed and
is not part of the distributed bundle.

## Bundled assets: chess piece SVGs

The default piece set shipped inside `react-chessboard` is by **Cburnett**, via
Wikimedia Commons:
https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces

It is multi-licensed and may be used under any of: GFDL 1.2+, CC BY-SA 3.0,
BSD 3-Clause, or GPL v2+. **This project elects the BSD 3-Clause option**, whose
full text follows.

```
BSD 3-Clause License

Copyright (c) Cburnett
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Design inspiration (no code used or linked)

- **lichess-org/chessground** (GPL-3.0) — the layered ordering of square
  highlights (selection → legal moves → last move → check) implemented in
  `src/chess/boardStyles.ts` was designed after studying its behaviour. No code
  was copied, and it is not a dependency. Interaction behaviour as such is not
  copyrightable; only GPL-licensed *code* would carry copyleft obligations.
