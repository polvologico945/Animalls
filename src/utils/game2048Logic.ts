export type Board2048 = number[][];
export type Direction2048 = 'up' | 'down' | 'left' | 'right';

export const GRID_SIZE_2048 = 4;

export function createEmptyBoard(): Board2048 {
  return Array.from({ length: GRID_SIZE_2048 }, () =>
    Array.from({ length: GRID_SIZE_2048 }, () => 0)
  );
}

export function cloneBoard(board: Board2048): Board2048 {
  return board.map((row) => [...row]);
}

export function getEmptyCells(board: Board2048): Array<{ row: number; col: number }> {
  const empty: Array<{ row: number; col: number }> = [];
  for (let row = 0; row < GRID_SIZE_2048; row += 1) {
    for (let col = 0; col < GRID_SIZE_2048; col += 1) {
      if (board[row][col] === 0) {
        empty.push({ row, col });
      }
    }
  }
  return empty;
}

export function spawnRandomTile(
  board: Board2048,
  rng: () => number = Math.random
): { board: Board2048; spawned: { row: number; col: number; value: number } | null } {
  const empty = getEmptyCells(board);
  if (empty.length === 0) {
    return { board: cloneBoard(board), spawned: null };
  }
  const next = cloneBoard(board);
  const chosen = empty[Math.floor(rng() * empty.length)];
  const value = rng() < 0.9 ? 2 : 4;
  next[chosen.row][chosen.col] = value;
  return {
    board: next,
    spawned: { row: chosen.row, col: chosen.col, value },
  };
}

export function createInitialBoard(rng: () => number = Math.random): Board2048 {
  let board = createEmptyBoard();
  board = spawnRandomTile(board, rng).board;
  board = spawnRandomTile(board, rng).board;
  return board;
}

function slideAndMergeRowLeft(row: number[]): { nextRow: number[]; gained: number; changed: boolean } {
  const nonZero = row.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;

  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const combined = nonZero[i] * 2;
      merged.push(combined);
      gained += combined;
      i += 2;
    } else {
      merged.push(nonZero[i]);
      i += 1;
    }
  }

  while (merged.length < GRID_SIZE_2048) {
    merged.push(0);
  }

  const changed = merged.some((v, idx) => v !== row[idx]);
  return { nextRow: merged, gained, changed };
}

function transpose(board: Board2048): Board2048 {
  const result = createEmptyBoard();
  for (let r = 0; r < GRID_SIZE_2048; r += 1) {
    for (let c = 0; c < GRID_SIZE_2048; c += 1) {
      result[c][r] = board[r][c];
    }
  }
  return result;
}

function reverseRows(board: Board2048): Board2048 {
  return board.map((row) => [...row].reverse());
}

export function moveBoard(
  board: Board2048,
  direction: Direction2048
): { board: Board2048; gained: number; moved: boolean } {
  let working = cloneBoard(board);

  if (direction === 'right') {
    working = reverseRows(working);
  } else if (direction === 'up') {
    working = transpose(working);
  } else if (direction === 'down') {
    working = reverseRows(transpose(working));
  }

  let totalGained = 0;
  let moved = false;
  const processed = working.map((row) => {
    const res = slideAndMergeRowLeft(row);
    totalGained += res.gained;
    if (res.changed) moved = true;
    return res.nextRow;
  });

  let restored = processed;
  if (direction === 'right') {
    restored = reverseRows(restored);
  } else if (direction === 'up') {
    restored = transpose(restored);
  } else if (direction === 'down') {
    restored = transpose(reverseRows(restored));
  }

  return { board: restored, gained: totalGained, moved };
}

export function hasValidMoves(board: Board2048): boolean {
  for (let r = 0; r < GRID_SIZE_2048; r += 1) {
    for (let c = 0; c < GRID_SIZE_2048; c += 1) {
      const val = board[r][c];
      if (val === 0) return true;
      if (r + 1 < GRID_SIZE_2048 && board[r + 1][c] === val) return true;
      if (c + 1 < GRID_SIZE_2048 && board[r][c + 1] === val) return true;
    }
  }
  return false;
}

export function getHighestTile(board: Board2048): number {
  let max = 0;
  for (const row of board) {
    for (const val of row) {
      if (val > max) max = val;
    }
  }
  return max;
}
