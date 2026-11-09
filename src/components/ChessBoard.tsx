import { useMemo } from 'react';
import {
  Chessboard,
  defaultPieces,
  fenStringToPositionObject,
  type ChessboardOptions,
  type PieceRenderObject,
} from 'react-chessboard';
import type { Color, Square } from 'chess.js';
import { buildSquareStyles } from '../chess/boardStyles';
import type { LastMove } from '../chess/boardStyles';
import type { Orientation, PendingPromotion, PromotionPiece } from '../chess/useChessGame';
import PromotionDialog from './PromotionDialog';
import './ChessBoard.css';

/**
 * 深色格是 #333，而 react-chessboard 自带棋子里的黑棋是纯黑填充 + 黑色描边，
 * 放在深色格上会糊在一起。这里给黑棋加一圈极细的白色外发光（drop-shadow 拼出描边），
 * 不引入新素材，也保持纯黑白。
 */
const BLACK_PIECE_HALO: React.CSSProperties = {
  filter:
    'drop-shadow(1px 0 0 #ffffff) drop-shadow(-1px 0 0 #ffffff) drop-shadow(0 1px 0 #ffffff) drop-shadow(0 -1px 0 #ffffff)',
};

const PIECES: PieceRenderObject = {};
for (const [key, render] of Object.entries(defaultPieces)) {
  PIECES[key] = (props) =>
    key.startsWith('b') ? render({ ...props, svgStyle: { ...props?.svgStyle, ...BLACK_PIECE_HALO } }) : render(props);
}

type Props = {
  fen: string;
  turn: Color;
  orientation: Orientation;
  isOver: boolean;
  selected: Square | null;
  legalTargets: Square[];
  lastMove: LastMove | null;
  checkSquare: Square | null;
  pendingPromotion: PendingPromotion | null;
  onSquareClick: (square: Square) => void;
  onPieceDrop: (from: Square, to: Square) => boolean;
  onPromote: (piece: PromotionPiece) => void;
  onCancelPromotion: () => void;
};

export default function ChessBoard({
  fen,
  turn,
  orientation,
  isOver,
  selected,
  legalTargets,
  lastMove,
  checkSquare,
  pendingPromotion,
  onSquareClick,
  onPieceDrop,
  onPromote,
  onCancelPromotion,
}: Props) {
  // 从 FEN 推出"哪些格子上有棋子"，只用来决定落点画圆点还是圆环
  const occupied = useMemo(() => new Set(Object.keys(fenStringToPositionObject(fen, 8, 8))), [fen]);

  const squareStyles = useMemo(
    () => buildSquareStyles({ selected, legalTargets, lastMove, checkSquare, occupied }),
    [selected, legalTargets, lastMove, checkSquare, occupied],
  );

  const options: ChessboardOptions = {
    position: fen,
    boardOrientation: orientation,
    pieces: PIECES,
    // 对局结束或正在选升变棋子时不允许拖动
    allowDragging: !isOver && !pendingPromotion,
    // 只能拖自己这一方的棋子
    canDragPiece: ({ piece }) => piece.pieceType[0] === turn,
    onPieceDrop: ({ sourceSquare, targetSquare }) =>
      targetSquare ? onPieceDrop(sourceSquare as Square, targetSquare as Square) : false,
    onSquareClick: ({ square }) => onSquareClick(square as Square),
    squareStyles,
    darkSquareStyle: { backgroundColor: '#333333' },
    lightSquareStyle: { backgroundColor: '#f0f0f0' },
    dropSquareStyle: { boxShadow: 'inset 0 0 0 3px #000000, inset 0 0 0 7px #ffffff' },
    boardStyle: { borderRadius: 0 },
    animationDurationInMs: 160,
    showNotation: true,
    darkSquareNotationStyle: { color: '#8c8c8c' },
    lightSquareNotationStyle: { color: '#9b9b9b' },
    alphaNotationStyle: { fontSize: '10px', right: 4, bottom: 2, letterSpacing: '0.08em' },
    numericNotationStyle: { fontSize: '10px', left: 4, top: 2, letterSpacing: '0.08em' },
  };

  return (
    <div className="board-shell" id="board">
      <Chessboard options={options} />
      {pendingPromotion && (
        <PromotionDialog
          color={pendingPromotion.color}
          onSelect={onPromote}
          onCancel={onCancelPromotion}
        />
      )}
    </div>
  );
}
