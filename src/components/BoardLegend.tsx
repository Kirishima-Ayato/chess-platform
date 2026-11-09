import './BoardLegend.css';

const ITEMS = [
  { key: 'dot', text: 'Legal move' },
  { key: 'ring', text: 'Capture' },
  { key: 'selected', text: 'Selected piece' },
  { key: 'last', text: 'Last move' },
];

/** 图例：解释黑白单色下的四种棋盘标记，同时给右侧栏一个收口 */
export default function BoardLegend() {
  return (
    <section className="panel__section panel__section--legend">
      <div className="panel__head">
        <span className="label">04 / Legend</span>
      </div>

      <ul className="legend">
        {ITEMS.map((item) => (
          <li className="legend__row" key={item.key}>
            <span className={`legend__swatch legend__swatch--${item.key}`} aria-hidden="true" />
            <span className="legend__text">{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
