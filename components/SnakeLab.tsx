"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

const COLS = 52;
const ROWS = 7;
const CELL_SIZE = 16;
const CELL_GAP = 4;
const PADDING = 12;

interface Point {
  x: number;
  y: number;
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type ControlMode = "auto" | "manual";

const DIR_VECTORS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const LEVEL_COLORS = ["#121520", "#222140", "#393373", "#584CB5", "#7B68EE"];

function generateContributionGrid(seedOffset = 0): number[][] {
  const grid: number[][] = [];
  for (let y = 0; y < ROWS; y++) {
    const row: number[] = [];
    for (let x = 0; x < COLS; x++) {
      const wave =
        Math.sin((x + seedOffset) * 0.34 + y * 0.65) +
        Math.cos((x - seedOffset) * 0.19 - y * 0.45);
      const pseudo = Math.abs(
        Math.sin((x + 11 + seedOffset) * 12.9898 + (y + 7) * 78.233) * 43758.5453
      );
      const frac = pseudo - Math.floor(pseudo);
      const score = wave * 0.45 + frac;

      if (score < 0.52) row.push(0);
      else if (score < 0.78) row.push(1);
      else if (score < 1.02) row.push(2);
      else if (score < 1.24) row.push(3);
      else row.push(4);
    }
    grid.push(row);
  }
  return grid;
}

function countActiveCells(grid: number[][]): number {
  let total = 0;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (grid[y][x] > 0) total++;
    }
  }
  return total;
}

function findNextAutoDirection(
  snake: Point[],
  grid: number[][],
  currentDir: Direction
): Direction {
  const head = snake[0];
  const bodySet = new Set(
    snake.slice(0, -1).map((segment) => `${segment.x},${segment.y}`)
  );

  // BFS to nearest populated contribution cell
  const queue: { x: number; y: number; firstDir: Direction }[] = [];
  const visited = new Set<string>([`${head.x},${head.y}`]);

  const directions: Direction[] = ["RIGHT", "DOWN", "LEFT", "UP"];
  for (const dir of directions) {
    const nx = (head.x + DIR_VECTORS[dir].x + COLS) % COLS;
    const ny = (head.y + DIR_VECTORS[dir].y + ROWS) % ROWS;
    const key = `${nx},${ny}`;
    if (!bodySet.has(key) && !visited.has(key)) {
      visited.add(key);
      if (grid[ny][nx] > 0) {
        return dir;
      }
      queue.push({ x: nx, y: ny, firstDir: dir });
    }
  }

  while (queue.length > 0) {
    const curr = queue.shift()!;
    for (const dir of directions) {
      const nx = (curr.x + DIR_VECTORS[dir].x + COLS) % COLS;
      const ny = (curr.y + DIR_VECTORS[dir].y + ROWS) % ROWS;
      const key = `${nx},${ny}`;
      if (!bodySet.has(key) && !visited.has(key)) {
        visited.add(key);
        if (grid[ny][nx] > 0) {
          return curr.firstDir;
        }
        queue.push({ x: nx, y: ny, firstDir: curr.firstDir });
      }
    }
  }

  // Fallback safe step
  for (const dir of directions) {
    const nx = (head.x + DIR_VECTORS[dir].x + COLS) % COLS;
    const ny = (head.y + DIR_VECTORS[dir].y + ROWS) % ROWS;
    if (!bodySet.has(`${nx},${ny}`)) {
      return dir;
    }
  }
  return currentDir;
}

interface SnakeLabProps {
  workflowYaml: string;
}

export default function SnakeLab({ workflowYaml }: SnakeLabProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<number[][]>(generateContributionGrid(3));
  const snakeRef = useRef<Point[]>([
    { x: 6, y: 3 },
    { x: 5, y: 3 },
    { x: 4, y: 3 },
    { x: 3, y: 3 },
  ]);
  const dirRef = useRef<Direction>("RIGHT");
  const pendingDirRef = useRef<Direction>("RIGHT");
  const seedRef = useRef<number>(3);

  const [isRunning, setIsRunning] = useState(true);
  const [mode, setMode] = useState<ControlMode>("auto");
  const [speed, setSpeed] = useState<1 | 2 | 4>(2);
  const [consumed, setConsumed] = useState(0);
  const [remaining, setRemaining] = useState(() =>
    countActiveCells(gridRef.current)
  );
  const [snakeLength, setSnakeLength] = useState(4);
  const [showWorkflow, setShowWorkflow] = useState(false);
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = COLS * (CELL_SIZE + CELL_GAP) - CELL_GAP + PADDING * 2;
    const height = ROWS * (CELL_SIZE + CELL_GAP) - CELL_GAP + PADDING * 2;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0A0C12";
    ctx.fillRect(0, 0, width, height);

    const grid = gridRef.current;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const px = PADDING + x * (CELL_SIZE + CELL_GAP);
        const py = PADDING + y * (CELL_SIZE + CELL_GAP);
        ctx.fillStyle = LEVEL_COLORS[grid[y][x]] || LEVEL_COLORS[0];
        ctx.beginPath();
        ctx.roundRect(px, py, CELL_SIZE, CELL_SIZE, 3.5);
        ctx.fill();
      }
    }

    // Draw snake body from tail to head
    const snake = snakeRef.current;
    for (let i = snake.length - 1; i >= 0; i--) {
      const seg = snake[i];
      const px = PADDING + seg.x * (CELL_SIZE + CELL_GAP);
      const py = PADDING + seg.y * (CELL_SIZE + CELL_GAP);
      const ratio = 1 - i / Math.max(snake.length, 1);

      if (i === 0) {
        ctx.fillStyle = "#F9FAFB";
        ctx.beginPath();
        ctx.roundRect(px - 0.5, py - 0.5, CELL_SIZE + 1, CELL_SIZE + 1, 4.5);
        ctx.fill();

        // Subtle head eyes aligned to direction
        ctx.fillStyle = "#0B0D14";
        const eyeOffset = dirRef.current === "LEFT" ? 3.5 : 10;
        const eyeY1 = dirRef.current === "UP" ? 4 : 5;
        const eyeY2 = dirRef.current === "DOWN" ? 11 : 10.5;
        ctx.fillRect(px + eyeOffset, py + eyeY1, 2.2, 2.2);
        ctx.fillRect(px + eyeOffset, py + eyeY2, 2.2, 2.2);
      } else {
        const alpha = 0.4 + ratio * 0.58;
        ctx.fillStyle = `rgba(165, 153, 255, ${alpha.toFixed(2)})`;
        const inset = i > snake.length - 3 ? 2 : 1;
        ctx.beginPath();
        ctx.roundRect(
          px + inset,
          py + inset,
          CELL_SIZE - inset * 2,
          CELL_SIZE - inset * 2,
          3.5
        );
        ctx.fill();
      }
    }
  }, []);

  const resetGrid = useCallback(() => {
    seedRef.current += 7;
    const freshGrid = generateContributionGrid(seedRef.current);
    gridRef.current = freshGrid;
    snakeRef.current = [
      { x: 6, y: 3 },
      { x: 5, y: 3 },
      { x: 4, y: 3 },
      { x: 3, y: 3 },
    ];
    dirRef.current = "RIGHT";
    pendingDirRef.current = "RIGHT";
    setConsumed(0);
    setRemaining(countActiveCells(freshGrid));
    setSnakeLength(4);
    drawCanvas();
  }, [drawCanvas]);

  const steerManual = useCallback((nextDir: Direction) => {
    const current = dirRef.current;
    const isOpposite =
      (current === "UP" && nextDir === "DOWN") ||
      (current === "DOWN" && nextDir === "UP") ||
      (current === "LEFT" && nextDir === "RIGHT") ||
      (current === "RIGHT" && nextDir === "LEFT");
    if (!isOpposite) {
      pendingDirRef.current = nextDir;
    }
  }, []);

  // Keyboard bindings in Manual mode
  useEffect(() => {
    if (mode !== "manual") return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }
      if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        event.preventDefault();
        steerManual("UP");
      } else if (
        event.key === "ArrowDown" ||
        event.key === "s" ||
        event.key === "S"
      ) {
        event.preventDefault();
        steerManual("DOWN");
      } else if (
        event.key === "ArrowLeft" ||
        event.key === "a" ||
        event.key === "A"
      ) {
        event.preventDefault();
        steerManual("LEFT");
      } else if (
        event.key === "ArrowRight" ||
        event.key === "d" ||
        event.key === "D"
      ) {
        event.preventDefault();
        steerManual("RIGHT");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, steerManual]);

  // Initial draw
  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  // Simulation loop
  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = speed === 1 ? 150 : speed === 2 ? 85 : 42;

    const timer = window.setInterval(() => {
      const grid = gridRef.current;
      const snake = snakeRef.current;

      const nextDirection =
        mode === "auto"
          ? findNextAutoDirection(snake, grid, dirRef.current)
          : pendingDirRef.current;

      dirRef.current = nextDirection;
      const vec = DIR_VECTORS[nextDirection];
      const nextHead: Point = {
        x: (snake[0].x + vec.x + COLS) % COLS,
        y: (snake[0].y + vec.y + ROWS) % ROWS,
      };

      const ateCell = grid[nextHead.y][nextHead.x] > 0;
      if (ateCell) {
        grid[nextHead.y][nextHead.x] = 0;
      }

      const maxLen = 22;
      const nextSnake = [nextHead, ...snake];
      if (!ateCell || nextSnake.length > maxLen) {
        nextSnake.pop();
      }
      snakeRef.current = nextSnake;

      if (ateCell) {
        const left = countActiveCells(grid);
        setConsumed((prev) => prev + 1);
        setRemaining(left);
        setSnakeLength(nextSnake.length);
        if (left === 0) {
          seedRef.current += 5;
          gridRef.current = generateContributionGrid(seedRef.current);
          setRemaining(countActiveCells(gridRef.current));
        }
      }

      drawCanvas();
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isRunning, mode, speed, drawCanvas]);

  const handleCopyWorkflow = async () => {
    if (!workflowYaml) return;
    try {
      await navigator.clipboard.writeText(workflowYaml);
      setCopiedWorkflow(true);
      setTimeout(() => setCopiedWorkflow(false), 1800);
    } catch {
      setCopiedWorkflow(false);
    }
  };

  return (
    <section
      id="snake-lab"
      className="border-t border-[#1A1E2B] py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#A599FF]">
              Contribution Graph Simulation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl text-balance">
              Interactive GitHub Snake Lab
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Inspired by this repository&apos;s automated{" "}
              <code className="font-mono text-sm text-[#D1D5DB]">snake.yml</code>{" "}
              workflow. Watch the BFS pathfinder harvest contribution cells automatically
              or switch to manual mode with Arrow keys / WASD.
            </p>
          </div>

          {/* Primary Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#7B68EE] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6A56E0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A599FF]"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume
                </>
              )}
            </button>

            <div
              role="group"
              aria-label="Snake control mode"
              className="inline-flex items-center gap-1 rounded-lg border border-[#1E2331] bg-[#0D1017] p-1"
            >
              <button
                type="button"
                onClick={() => setMode("auto")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === "auto"
                    ? "bg-[#1C2132] text-white"
                    : "text-[#8E96A8] hover:text-white"
                }`}
              >
                Auto-Pilot
              </button>
              <button
                type="button"
                onClick={() => setMode("manual")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === "manual"
                    ? "bg-[#1C2132] text-white"
                    : "text-[#8E96A8] hover:text-white"
                }`}
              >
                Manual
              </button>
            </div>

            <div
              role="group"
              aria-label="Simulation speed"
              className="inline-flex items-center gap-1 rounded-lg border border-[#1E2331] bg-[#0D1017] p-1"
            >
              {([1, 2, 4] as const).map((mult) => (
                <button
                  key={mult}
                  type="button"
                  onClick={() => setSpeed(mult)}
                  className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    speed === mult
                      ? "bg-[#1C2132] text-white"
                      : "text-[#8E96A8] hover:text-white"
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetGrid}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#232836] bg-[#10131B] px-3.5 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-[#3A4259] hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Grid
            </button>
          </div>
        </div>

        {/* Canvas Container */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#1E2331] bg-[#0A0C12]">
          <div className="overflow-x-auto p-4 sm:p-6">
            <canvas
              ref={canvasRef}
              aria-label="Interactive GitHub contribution snake animation"
              className="mx-auto block h-auto w-full max-w-[1060px]"
              style={{ aspectRatio: "1060 / 160" }}
            />
          </div>

          {/* Metrics & Manual Controls Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1A1E2B] bg-[#0E1118] px-6 py-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9CA3AF]">
              <div>
                <span>Consumed: </span>
                <span className="font-mono font-semibold text-[#F9FAFB] tabular-nums">
                  {consumed}
                </span>
              </div>
              <div>
                <span>Active cells left: </span>
                <span className="font-mono font-semibold text-[#F9FAFB] tabular-nums">
                  {remaining}
                </span>
              </div>
              <div>
                <span>Snake length: </span>
                <span className="font-mono font-semibold text-[#F9FAFB] tabular-nums">
                  {snakeLength}
                </span>
              </div>
              <div>
                <span>Mode: </span>
                <span className="font-mono font-semibold text-[#A599FF]">
                  {mode === "auto" ? "BFS Pathfinder" : "Arrow / WASD"}
                </span>
              </div>
            </div>

            {mode === "manual" ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => steerManual("LEFT")}
                  aria-label="Steer left"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252B3B] bg-[#141824] text-[#D1D5DB] hover:border-[#7B68EE] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => steerManual("UP")}
                  aria-label="Steer up"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252B3B] bg-[#141824] text-[#D1D5DB] hover:border-[#7B68EE] hover:text-white"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => steerManual("DOWN")}
                  aria-label="Steer down"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252B3B] bg-[#141824] text-[#D1D5DB] hover:border-[#7B68EE] hover:text-white"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => steerManual("RIGHT")}
                  aria-label="Steer right"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252B3B] bg-[#141824] text-[#D1D5DB] hover:border-[#7B68EE] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              workflowYaml && (
                <button
                  type="button"
                  onClick={() => setShowWorkflow((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A599FF] transition-colors hover:text-[#C4BCFF] whitespace-nowrap shrink-0"
                >
                  {showWorkflow ? "Hide" : "Inspect"} snake.yml workflow
                  {showWorkflow ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              )
            )}
          </div>

          {/* Optional Workflow Inspector */}
          {showWorkflow && workflowYaml && (
            <div className="border-t border-[#1A1E2B] bg-[#0B0D14] p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-[#9CA3AF]">
                  .github/workflows/snake.yml
                </span>
                <button
                  type="button"
                  onClick={handleCopyWorkflow}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A8B8] hover:text-white"
                >
                  {copiedWorkflow ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A599FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy YAML
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-6 text-[#C5CBD8]">
                <code>{workflowYaml}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
