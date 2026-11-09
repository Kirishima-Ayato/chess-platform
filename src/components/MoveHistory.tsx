import { useEffect, useMemo, useRef } from 'react';
import type { Move } from 'chess.js';
import './MoveHistory.css';

type Props = {
  history: Move[];
};

type Row = { no: number; white?: Move; black?: Move };

export default function MoveHistory({ history }: Props) {
  const listRef = useRef<HTMLDivElement>(null);

  // 把一步一条的记录折成"回合"两列：1. e4 e5
  const rows = useMemo(() => {
    const result: Row[] = [];
    history.forEach((move, index) => {
      const rowIndex = Math.floor(index / 2);
      if (index % 2 === 0) {
        result.push({ no: rowIndex + 1, white: move });
      } else {
        result[rowIndex].black = move;
      }
    });
    return result;
  }, [history]);

  const lastIndex = history.length - 1;

  // 新棋步进来时自动滚到底部
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history.length]);

  return (
    <section className="panel__section panel__section--record" id="record">
      <div className="panel__head">
        <span className="label">02 / Record</span>
        <span className="label">{history.length} ply</span>
      </div>

      <div className="moves" ref={listRef}>
        {rows.length === 0 ? (
          <p className="moves__empty">No moves yet. White begins — 1. e4 is a fine start.</p>
        ) : (
          rows.map((row) => {
            const whiteIndex = (row.no - 1) * 2;
            return (
              <div className="moves__row" key={row.no}>
                <span className="moves__no">{row.no}.</span>
                <span className={`moves__san${whiteIndex === lastIndex ? ' is-current' : ''}`}>
                  {row.white?.san}
                </span>
                <span className={`moves__san${whiteIndex + 1 === lastIndex ? ' is-current' : ''}`}>
                  {row.black?.san}
                </span>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
