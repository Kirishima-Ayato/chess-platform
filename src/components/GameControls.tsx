import type { Orientation } from '../chess/useChessGame';
import './GameControls.css';

type Props = {
  canUndo: boolean;
  orientation: Orientation;
  onUndo: () => void;
  onReset: () => void;
  onFlip: () => void;
};

export default function GameControls({ canUndo, orientation, onUndo, onReset, onFlip }: Props) {
  return (
    <section className="panel__section" id="controls">
      <div className="panel__head">
        <span className="label">03 / Controls</span>
        <span className="label">Local</span>
      </div>

      <div className="controls">
        <button type="button" className="btn" onClick={onUndo} disabled={!canUndo}>
          Undo move
          <span className="btn__hint">Step back</span>
        </button>

        <button type="button" className="btn" onClick={onFlip}>
          Flip board
          <span className="btn__hint">{orientation === 'white' ? 'Black at bottom' : 'White at bottom'}</span>
        </button>

        <button type="button" className="btn btn--solid" onClick={onReset}>
          New game
          <span className="btn__hint">Reset</span>
        </button>
      </div>
    </section>
  );
}
