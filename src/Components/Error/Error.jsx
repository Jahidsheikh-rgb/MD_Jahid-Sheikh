import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Home,
  ArrowLeft,
  Trophy,
  Play,
  RefreshCw,
  Smartphone,
} from "lucide-react";

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_APPLE = { x: 15, y: 10 };
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up

const ErrorPage = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [apple, setApple] = useState(INITIAL_APPLE);
  const [dir, setDir] = useState(INITIAL_DIRECTION);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Handle Game Logic
  const moveSnake = useCallback(() => {
    const newHead = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    // Wall Collision
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE
    ) {
      return setGameOver(true);
    }

    // Self Collision
    if (
      snake.some(
        (segment) => segment.x === newHead.x && segment.y === newHead.y,
      )
    ) {
      return setGameOver(true);
    }

    const newSnake = [newHead, ...snake];

    // Apple Collision
    if (newHead.x === apple.x && newHead.y === apple.y) {
      setScore((s) => s + 1);
      setApple({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      });
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, dir, apple]);

  // Game Loop
  useEffect(() => {
    if (isPlaying && !gameOver) {
      const interval = setInterval(moveSnake, 120);
      return () => clearInterval(interval);
    }
  }, [isPlaying, gameOver, moveSnake]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowUp":
          if (dir.y === 0) setDir({ x: 0, y: -1 });
          break;
        case "ArrowDown":
          if (dir.y === 0) setDir({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
          if (dir.x === 0) setDir({ x: -1, y: 0 });
          break;
        case "ArrowRight":
          if (dir.x === 0) setDir({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dir]);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setApple(INITIAL_APPLE);
    setDir(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10 font-sans">
      <div className="max-w-xl w-full text-center">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="text-8xl font-black text-slate-200 select-none leading-none">
            404
          </h1>
          <h2 className="text-2xl font-bold text-slate-800 -mt-4 mb-2">
            Page Not Found
          </h2>
          <p className="text-slate-500 text-sm">
            While we look for it, try to beat your high score!
          </p>
        </div>

        {/* Game Container */}
        <div className="relative bg-slate-900 rounded-3xl p-2 shadow-2xl border-8 border-slate-800 aspect-square max-w-[400px] mx-auto overflow-hidden">
          {/* Stats Overlay */}
          <div className="absolute top-4 left-4 right-4 flex justify-between z-10 text-white/50 text-xs font-mono tracking-tighter uppercase">
            <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full">
              Score <span className="text-white font-bold">{score}</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full">
              <Trophy size={12} className="text-yellow-500" />
              Best <span className="text-white font-bold">{highScore}</span>
            </div>
          </div>

          {/* Grid Render */}
          <div
            className="grid h-full w-full"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              const isSnakeHead = snake[0].x === x && snake[0].y === y;
              const isSnakeBody = snake
                .slice(1)
                .some((s) => s.x === x && s.y === y);
              const isApple = apple.x === x && apple.y === y;

              return (
                <div
                  key={i}
                  className="relative flex items-center justify-center border-[0.5px] border-white/5"
                >
                  {isSnakeHead && (
                    <div className="w-full h-full bg-indigo-500 rounded-sm shadow-[0_0_10px_rgba(99,102,241,0.8)] z-10" />
                  )}
                  {isSnakeBody && (
                    <div className="w-[80%] h-[80%] bg-indigo-300 rounded-sm opacity-80" />
                  )}
                  {isApple && (
                    <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,1)]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Screens (Start / Game Over) */}
          {(!isPlaying || gameOver) && (
            <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm flex flex-col items-center justify-center z-20 transition-all">
              {gameOver ? (
                <div className="text-center animate-in fade-in zoom-in duration-300">
                  <h3 className="text-red-400 text-3xl font-black mb-1">
                    GAME OVER
                  </h3>
                  <p className="text-slate-400 mb-6">You hit a wall!</p>
                  <button
                    onClick={startGame}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-indigo-500/30"
                  >
                    <RefreshCw size={20} /> Play Again
                  </button>
                </div>
              ) : (
                <button
                  onClick={startGame}
                  className="flex flex-col items-center group"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Play
                      className="text-slate-900 fill-slate-900 translate-x-0.5"
                      size={32}
                    />
                  </div>
                  <span className="text-white font-bold tracking-widest uppercase text-sm">
                    Tap to Start
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Mobile Controls Hint */}
        <div className="mt-4 sm:hidden text-slate-400 text-[10px] flex items-center justify-center gap-1 uppercase tracking-widest">
          <Smartphone size={14} /> Swipe to change direction
        </div>

        {/* Navigation Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-2xl hover:bg-slate-100 transition-all active:scale-95 shadow-sm"
          >
            <ArrowLeft size={18} /> Go Back
          </button>
          <a
            href="/"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white font-semibold rounded-2xl hover:bg-black transition-all active:scale-95"
          >
            <Home size={18} /> Home Base
          </a>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
