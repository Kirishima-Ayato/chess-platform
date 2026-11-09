import type { Chess, Color, Square } from 'chess.js';

/** 棋局状态：全部由 chess.js 推导，UI 不自己判断规则 */
export type GameStatus = {
  /** 大标题，例如 "WHITE TO MOVE" / "CHECKMATE" */
  headline: string;
  /** 补充说明，例如 "BLACK WINS THE GAME" */
  detail: string;
  /** 对局是否已结束（将死 / 和棋），结束后禁止落子 */
  isOver: boolean;
  /** 用于样式：普通 / 将军 / 结束 */
  kind: 'move' | 'check' | 'over';
};

const SIDE: Record<Color, string> = { w: 'WHITE', b: 'BLACK' };

/** 找到某一方的王所在格，用于"将军"高亮 */
export function findKingSquare(game: Chess, color: Color): Square | null {
  for (const row of game.board()) {
    for (const cell of row) {
      if (cell && cell.type === 'k' && cell.color === color) return cell.square;
    }
  }
  return null;
}

/**
 * 把 chess.js 的判定结果翻译成一段人类可读的状态文本。
 * 注意顺序：将死必须先判断，否则 isDraw() 会先返回 true 造成误报。
 */
export function getGameStatus(game: Chess): GameStatus {
  const turn = game.turn();
  const side = SIDE[turn];

  if (game.isCheckmate()) {
    return {
      headline: 'CHECKMATE',
      detail: `${SIDE[turn === 'w' ? 'b' : 'w']} WINS THE GAME`,
      isOver: true,
      kind: 'over',
    };
  }

  if (game.isStalemate()) {
    return { headline: 'STALEMATE', detail: 'DRAW — NO LEGAL MOVES', isOver: true, kind: 'over' };
  }

  if (game.isInsufficientMaterial()) {
    return { headline: 'DRAW', detail: 'INSUFFICIENT MATERIAL', isOver: true, kind: 'over' };
  }

  if (game.isThreefoldRepetition()) {
    return { headline: 'DRAW', detail: 'THREEFOLD REPETITION', isOver: true, kind: 'over' };
  }

  if (game.isDrawByFiftyMoves()) {
    return { headline: 'DRAW', detail: 'FIFTY-MOVE RULE', isOver: true, kind: 'over' };
  }

  if (game.isDraw()) {
    return { headline: 'DRAW', detail: 'GAME DRAWN', isOver: true, kind: 'over' };
  }

  if (game.isCheck()) {
    return { headline: 'CHECK', detail: `${side} KING IS UNDER ATTACK`, isOver: false, kind: 'check' };
  }

  return { headline: `${side} TO MOVE`, detail: 'PASS THE DEVICE — NO CLOCK', isOver: false, kind: 'move' };
}
