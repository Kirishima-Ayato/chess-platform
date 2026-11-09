import { useCallback, useState } from 'react';
import { Chess, type Color, type Move, type Square } from 'chess.js';
import { findKingSquare, getGameStatus, type GameStatus } from './gameStatus';
import type { LastMove } from './boardStyles';

export type Orientation = 'white' | 'black';
export type PromotionPiece = 'q' | 'r' | 'b' | 'n';

export type PendingPromotion = {
  from: Square;
  to: Square;
  color: Color;
};

/** 当前选中的棋子 + 它所有合法落点（选中那一刻由 chess.js 算好） */
export type Selection = {
  square: Square;
  targets: Square[];
};

/** 界面需要的一切棋局信息，全部由 chess.js 的实例派生 */
export type GameSnapshot = {
  fen: string;
  turn: Color;
  history: Move[];
  lastMove: LastMove | null;
  status: GameStatus;
  checkSquare: Square | null;
};

function createSnapshot(game: Chess): GameSnapshot {
  const history = game.history({ verbose: true });
  const last = history[history.length - 1];

  return {
    fen: game.fen(),
    turn: game.turn(),
    history,
    lastMove: last ? { from: last.from, to: last.to } : null,
    status: getGameStatus(game),
    checkSquare: game.isCheck() ? findKingSquare(game, game.turn()) : null,
  };
}

/**
 * 唯一的游戏状态源。
 *
 * 设计要点：
 * 1. chess.js 的实例是可变的，直接改它 React 不会重新渲染 —— 所以每次走子后
 *    重新生成一份 snapshot 放进 state，UI 永远显示 chess.js 里的真实局面。
 * 2. 合法落点在"选中棋子"的那一刻算好存进 selection，渲染时不需要再问规则引擎，
 *    也避免在 render 里读可变对象。
 */
export function useChessGame() {
  // 只创建一次，之后永远是这个实例（不会 setGame）
  const [game] = useState(() => new Chess());
  const [snapshot, setSnapshot] = useState<GameSnapshot>(() => createSnapshot(game));
  const [selection, setSelection] = useState<Selection | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<PendingPromotion | null>(null);
  const [orientation, setOrientation] = useState<Orientation>('white');

  const sync = useCallback(() => setSnapshot(createSnapshot(game)), [game]);

  /** 尝试走子；返回是否真的走成了（拖拽时用它告诉棋盘"接受/回弹"） */
  const tryMove = useCallback(
    (from: Square, to: Square): boolean => {
      const candidates = game.moves({ square: from, verbose: true }).filter((move) => move.to === to);

      if (candidates.length === 0) return false;

      // 兵升变：chess.js 要求显式指定升变成什么，先弹窗让玩家选
      if (candidates.some((move) => move.promotion)) {
        setPendingPromotion({ from, to, color: game.turn() });
        setSelection(null);
        return false;
      }

      game.move({ from, to });
      setSelection(null);
      sync();
      return true;
    },
    [game, sync],
  );

  /** 点击格子：选中 / 改选 / 落子 / 取消选中 */
  const handleSquareClick = useCallback(
    (square: Square) => {
      if (snapshot.status.isOver || pendingPromotion) return;

      if (selection && selection.square !== square && selection.targets.includes(square)) {
        tryMove(selection.square, square);
        return;
      }

      const piece = game.get(square);
      if (piece && piece.color === game.turn()) {
        setSelection({
          square,
          targets: game.moves({ square, verbose: true }).map((move) => move.to),
        });
      } else {
        setSelection(null);
      }
    },
    [game, selection, tryMove, snapshot.status.isOver, pendingPromotion],
  );

  const handlePieceDrop = useCallback((from: Square, to: Square) => tryMove(from, to), [tryMove]);

  const resolvePromotion = useCallback(
    (piece: PromotionPiece) => {
      if (!pendingPromotion) return;
      game.move({ from: pendingPromotion.from, to: pendingPromotion.to, promotion: piece });
      setPendingPromotion(null);
      setSelection(null);
      sync();
    },
    [game, pendingPromotion, sync],
  );

  const cancelPromotion = useCallback(() => setPendingPromotion(null), []);

  const undo = useCallback(() => {
    if (pendingPromotion) {
      setPendingPromotion(null);
      return;
    }
    if (game.history().length === 0) return;
    game.undo();
    setSelection(null);
    sync();
  }, [game, pendingPromotion, sync]);

  const reset = useCallback(() => {
    game.reset();
    setSelection(null);
    setPendingPromotion(null);
    sync();
  }, [game, sync]);

  const flip = useCallback(() => {
    setOrientation((current) => (current === 'white' ? 'black' : 'white'));
  }, []);

  return {
    snapshot,
    selected: selection?.square ?? null,
    legalTargets: selection?.targets ?? [],
    pendingPromotion,
    orientation,
    canUndo: snapshot.history.length > 0,
    handleSquareClick,
    handlePieceDrop,
    resolvePromotion,
    cancelPromotion,
    undo,
    reset,
    flip,
  };
}
