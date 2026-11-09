import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { findKingSquare, getGameStatus } from '../src/chess/gameStatus';

const statusOf = (fen: string) => getGameStatus(new Chess(fen));

describe('getGameStatus', () => {
  it('asks white to move from the standard starting position', () => {
    const status = getGameStatus(new Chess());

    expect(status.headline).toBe('WHITE TO MOVE');
    expect(status.isOver).toBe(false);
    expect(status.kind).toBe('move');
  });

  it('detects check without ending the game', () => {
    // black king on e8, white rook on e2 -> check down the e-file
    const status = statusOf('4k3/8/8/8/8/8/4R3/4K3 b - - 0 1');

    expect(status.headline).toBe('CHECK');
    expect(status.detail).toBe('BLACK KING IS UNDER ATTACK');
    expect(status.isOver).toBe(false);
    expect(status.kind).toBe('check');
  });

  it('detects checkmate and names the winner', () => {
    // black king trapped on h8 by queen g7, white king on g6
    const status = statusOf('7k/6Q1/6K1/8/8/8/8/8 b - - 0 1');

    expect(status.headline).toBe('CHECKMATE');
    expect(status.detail).toBe('WHITE WINS THE GAME');
    expect(status.isOver).toBe(true);
    expect(status.kind).toBe('over');
  });

  it('detects stalemate', () => {
    // black king on h8 is not in check but has no legal move
    const status = statusOf('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');

    expect(status.headline).toBe('STALEMATE');
    expect(status.isOver).toBe(true);
  });

  it('detects a draw by insufficient material', () => {
    const status = statusOf('8/8/4k3/8/8/4K3/8/8 w - - 0 1');

    expect(status.headline).toBe('DRAW');
    expect(status.detail).toBe('INSUFFICIENT MATERIAL');
    expect(status.isOver).toBe(true);
  });

  it('reports checkmate before any draw rule', () => {
    // a checkmated position must never be reported as a draw
    const status = statusOf('7k/6Q1/6K1/8/8/8/8/8 b - - 0 1');

    expect(status.headline).not.toBe('DRAW');
  });
});

describe('findKingSquare', () => {
  it('finds the king of each side', () => {
    const game = new Chess();

    expect(findKingSquare(game, 'w')).toBe('e1');
    expect(findKingSquare(game, 'b')).toBe('e8');
  });

  it('finds the king after it has moved', () => {
    const game = new Chess();
    game.move('e4');
    game.move('e5');
    game.move('Ke2');

    expect(findKingSquare(game, 'w')).toBe('e2');
  });
});
