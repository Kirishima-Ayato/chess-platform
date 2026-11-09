import Navbar from './components/Navbar';
import ChessBoard from './components/ChessBoard';
import PlayerInfo from './components/PlayerInfo';
import GameStatus from './components/GameStatus';
import MoveHistory from './components/MoveHistory';
import GameControls from './components/GameControls';
import BoardLegend from './components/BoardLegend';
import { useChessGame } from './chess/useChessGame';
import type { Color } from 'chess.js';
import './App.css';

export default function App() {
  const game = useChessGame();
  const { snapshot, orientation } = game;

  // 翻转棋盘时，上下两位玩家的位置也跟着换，避免"人坐在错误的一边"
  const topColor: Color = orientation === 'white' ? 'b' : 'w';
  const bottomColor: Color = orientation === 'white' ? 'w' : 'b';

  const renderPlayer = (color: Color) => (
    <PlayerInfo
      color={color}
      isActive={snapshot.turn === color}
      isInCheck={snapshot.status.kind === 'check' && snapshot.turn === color}
      isOver={snapshot.status.isOver}
    />
  );

  return (
    <div className="page">
      <Navbar />

      <header className="masthead">
        <div className="masthead__lead">
          <div className="masthead__kicker">
            <span className="label">No. 01 — Match</span>
            <span className="masthead__rule" aria-hidden="true" />
            <span className="label">Two players · One board</span>
          </div>
          <h1 className="masthead__title">
            The <em>Royal</em> Game
          </h1>
        </div>

        <p className="masthead__note">
          Swiss grid · Editorial type
          <br />
          No clocks · No accounts
        </p>
      </header>

      <main className="stage">
        <aside className="rail" aria-hidden="true">
          <span className="rail__text">Master Chess — A Study in Black &amp; White — Vol. 01 — MMXXVI</span>
        </aside>

        <section className="board-area">
          {renderPlayer(topColor)}

          <div className="board-frame">
            <ChessBoard
              fen={snapshot.fen}
              turn={snapshot.turn}
              orientation={orientation}
              isOver={snapshot.status.isOver}
              selected={game.selected}
              legalTargets={game.legalTargets}
              lastMove={snapshot.lastMove}
              checkSquare={snapshot.checkSquare}
              pendingPromotion={game.pendingPromotion}
              onSquareClick={game.handleSquareClick}
              onPieceDrop={game.handlePieceDrop}
              onPromote={game.resolvePromotion}
              onCancelPromotion={game.cancelPromotion}
            />
          </div>

          {renderPlayer(bottomColor)}
        </section>

        <aside className="panel">
          <GameStatus status={snapshot.status} turn={snapshot.turn} />
          <MoveHistory history={snapshot.history} />
          <GameControls
            canUndo={game.canUndo}
            orientation={orientation}
            onUndo={game.undo}
            onReset={game.reset}
            onFlip={game.flip}
          />
          <BoardLegend />
        </aside>
      </main>

      <footer className="footer">
        <span>Master Chess — Vol. 01</span>
        <span>Local two-player match</span>
        <span>chess.js · react-chessboard</span>
      </footer>
    </div>
  );
}
