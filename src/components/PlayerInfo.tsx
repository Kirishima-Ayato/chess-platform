import type { Color } from 'chess.js';
import './PlayerInfo.css';

type Props = {
  color: Color;
  /** 是否轮到这一方走棋 */
  isActive: boolean;
  /** 这一方的王是否被将军 */
  isInCheck: boolean;
  /** 对局是否已结束 */
  isOver: boolean;
};

export default function PlayerInfo({ color, isActive, isInCheck, isOver }: Props) {
  const name = color === 'w' ? 'White Player' : 'Black Player';
  const state = isOver ? 'Final' : isInCheck ? 'In check' : isActive ? 'To move' : 'Waiting';

  return (
    <div className={`player player--${color}${isActive && !isOver ? ' is-active' : ''}`}>
      <div className="player__avatar" aria-hidden="true">
        {color === 'w' ? 'W' : 'B'}
      </div>

      <div className="player__id">
        <h2 className="player__name">{name}</h2>
        <p className="player__meta">
          Human · Side {color === 'w' ? 'A' : 'B'} · {color === 'w' ? 'Light' : 'Dark'}
        </p>
      </div>

      <div className="player__state">
        <span className="label label--ink">{state}</span>
        <span className={`player__dot${isActive && !isOver ? ' is-on' : ''}`} aria-hidden="true" />
      </div>
    </div>
  );
}
