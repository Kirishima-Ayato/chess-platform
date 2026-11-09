import type { CSSProperties } from 'react';

const FILES = 'abcdefgh';

/** a1 是深色格，据此推算任意格子的明暗（只用于给提示选对比色，不涉及规则） */
export function isLightSquare(square: string): boolean {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  if (file < 0 || Number.isNaN(rank)) return false;
  return (file + rank) % 2 === 1;
}

/** 深色格上用浅色提示，浅色格上用深色提示，保证任何底色下都看得清 */
function accentOf(square: string): string {
  return isLightSquare(square) ? '#333333' : '#f0f0f0';
}

export type LastMove = { from: string; to: string };

type BuildArgs = {
  selected: string | null;
  legalTargets: string[];
  lastMove: LastMove | null;
  checkSquare: string | null;
  /** 当前有棋子的格子集合：用来区分"空格落点"和"吃子落点" */
  occupied: Set<string>;
};

/**
 * 生成 react-chessboard 的 squareStyles（每格的内联样式）。
 * 这是唯一一处"用渐变"的地方——用 radial-gradient 画一个实心圆点/圆环，
 * 因为 inline style 里没有别的办法画形状。
 */
export function buildSquareStyles({
  selected,
  legalTargets,
  lastMove,
  checkSquare,
  occupied,
}: BuildArgs): Record<string, CSSProperties> {
  const styles: Record<string, CSSProperties> = {};

  const put = (square: string, style: CSSProperties) => {
    styles[square] = { ...styles[square], ...style };
  };

  // 1) 最近一步：整格做浅/深一档的底色偏移
  if (lastMove) {
    for (const square of [lastMove.from, lastMove.to]) {
      put(square, { backgroundColor: isLightSquare(square) ? '#d6d6d6' : '#565656' });
    }
  }

  // 2) 合法落点：空格画圆点，有子画圆环（吃子提示）
  for (const square of legalTargets) {
    const accent = accentOf(square);
    put(
      square,
      occupied.has(square)
        ? { backgroundImage: `radial-gradient(circle at center, transparent 0 58%, ${accent} 59% 68%, transparent 69%)` }
        : { backgroundImage: `radial-gradient(circle at center, ${accent} 0 14%, transparent 15%)` },
    );
  }

  // 3) 被将军的王：纯黑/纯白粗内描边，对比拉满
  if (checkSquare) {
    put(checkSquare, { boxShadow: `inset 0 0 0 6px ${isLightSquare(checkSquare) ? '#000000' : '#ffffff'}` });
  }

  // 4) 当前选中格：黑白双层描边，深浅底色上都可见
  if (selected) {
    put(selected, { boxShadow: 'inset 0 0 0 4px #000000, inset 0 0 0 9px #ffffff' });
  }

  return styles;
}
