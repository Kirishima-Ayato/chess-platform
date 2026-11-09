import type { Color } from 'chess.js';
import type { GameStatus as Status } from '../chess/gameStatus';
import './GameStatus.css';

type Props = {
  status: Status;
  turn: Color;
};

export default function GameStatus({ status, turn }: Props) {
  return (
    <section className="panel__section" aria-live="polite">
      <div className="panel__head">
        <span className="label">01 / Status</span>
        <span className="label">{status.kind === 'over' ? 'Closed' : 'Live'}</span>
      </div>

      <h2 className={`status__headline status__headline--${status.kind}`}>{status.headline}</h2>
      <p className="status__detail">{status.detail}</p>

      <div className="status__turn" aria-hidden="true">
        <span className={`status__turn-cell${turn === 'w' ? ' is-on' : ''}`}>
          <span className="status__chip status__chip--w" />
          White
        </span>
        <span className={`status__turn-cell${turn === 'b' ? ' is-on' : ''}`}>
          <span className="status__chip status__chip--b" />
          Black
        </span>
      </div>
    </section>
  );
}
