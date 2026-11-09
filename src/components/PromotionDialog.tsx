import { defaultPieces } from 'react-chessboard';
import type { Color } from 'chess.js';
import type { PromotionPiece } from '../chess/useChessGame';
import './PromotionDialog.css';

const CHOICES: { piece: PromotionPiece; symbol: string; label: string }[] = [
  { piece: 'q', symbol: 'Q', label: 'Queen' },
  { piece: 'r', symbol: 'R', label: 'Rook' },
  { piece: 'b', symbol: 'B', label: 'Bishop' },
  { piece: 'n', symbol: 'N', label: 'Knight' },
];

type Props = {
  color: Color;
  onSelect: (piece: PromotionPiece) => void;
  onCancel: () => void;
};

export default function PromotionDialog({ color, onSelect, onCancel }: Props) {
  return (
    <div className="promo" role="dialog" aria-modal="true" aria-label="Choose a promotion piece">
      <div className="promo__panel">
        <div className="promo__head">
          <span className="label label--ink">Promotion</span>
          <span className="label">Choose a piece</span>
        </div>

        <div className="promo__options">
          {CHOICES.map(({ piece, symbol, label }) => {
            // defaultPieces 的键形如 "wQ" / "bN"（大写棋子字母）
            const renderPiece = defaultPieces[`${color}${symbol}`];
            return (
              <button
                key={piece}
                type="button"
                className="promo__option"
                onClick={() => onSelect(piece)}
                aria-label={`Promote to ${label}`}
              >
                <span className="promo__glyph">
                  {renderPiece({ fill: color === 'w' ? '#ffffff' : '#000000' })}
                </span>
                <span className="promo__label">{label}</span>
              </button>
            );
          })}
        </div>

        <button type="button" className="promo__cancel" onClick={onCancel}>
          Cancel — keep pawn
        </button>
      </div>
    </div>
  );
}
