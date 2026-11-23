// Pure board rules: no DOM. Loaded by index.html and testable under Node.
(function (root) {
  const SIZE = 4;
  const WIN_VALUE = 2048;
  const FOUR_CHANCE = 0.1;  // spawned tile is a 4 one time in ten, otherwise a 2

  let nextId = 1;
  const tile = (value) => ({ id: nextId++, value });

  const emptyGrid = () => Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const cloneGrid = (g) => g.map((row) => row.map((t) => (t ? { ...t } : null)));

  function emptyCells(g) {
    const cells = [];
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!g[r][c]) cells.push([r, c]);
    return cells;
  }

  // Places one 2-or-4 tile in a random empty cell. Returns the tile or null.
  function spawn(g, rand = Math.random) {
    const cells = emptyCells(g);
    if (!cells.length) return null;
    const [r, c] = cells[Math.floor(rand() * cells.length)];
    g[r][c] = tile(rand() < FOUR_CHANCE ? 4 : 2);
    return g[r][c];
  }

  function newGrid(rand = Math.random) {
    const g = emptyGrid();
    spawn(g, rand);
    spawn(g, rand);
    return g;
  }

  // Coordinates of one line, ordered from the wall tiles move toward.
  function line(dir, i) {
    const idx = [0, 1, 2, 3];
    switch (dir) {
      case 'left':  return idx.map((k) => [i, k]);
      case 'right': return idx.map((k) => [i, SIZE - 1 - k]);
      case 'up':    return idx.map((k) => [k, i]);
      case 'down':  return idx.map((k) => [SIZE - 1 - k, i]);
    }
    throw new Error('bad direction ' + dir);
  }

  // Slides every tile toward `dir`. Each tile merges at most once per move.
  // Returns { grid, moved, gained, merged: [values created], won }.
  function move(g, dir) {
    const out = emptyGrid();
    let moved = false, gained = 0, won = false;
    const merged = [];
    for (let i = 0; i < SIZE; i++) {
      const cells = line(dir, i);
      const tiles = cells.map(([r, c]) => g[r][c]).filter(Boolean);
      const result = [];
      for (let k = 0; k < tiles.length; k++) {
        const a = tiles[k], b = tiles[k + 1];
        if (b && a.value === b.value) {
          const t = tile(a.value * 2);
          t.from = [a.id, b.id];
          result.push(t);
          gained += t.value;
          merged.push(t.value);
          if (t.value === WIN_VALUE) won = true;
          k++;
        } else {
          result.push({ ...a });
        }
      }
      cells.forEach(([r, c], k) => {
        out[r][c] = result[k] || null;
        if ((g[r][c] && g[r][c].id) !== (out[r][c] && out[r][c].id)) moved = true;
      });
    }
    return { grid: out, moved, gained, merged, won };
  }

  // Valid 4x4 grid of null or {id, value} with power-of-two values >= 2 (e.g. loaded from storage).
  function isGrid(g) {
    return Array.isArray(g) && g.length === SIZE && g.every((row) => Array.isArray(row) && row.length === SIZE &&
      row.every((t) => t === null || (t && Number.isInteger(t.id) && Number.isInteger(t.value) && t.value >= 2 && (t.value & (t.value - 1)) === 0)));
  }

  // After restoring saved grids, make sure new tiles get ids above every existing one.
  function reserveIds(grids) {
    for (const g of grids) for (const row of g) for (const t of row) if (t && t.id >= nextId) nextId = t.id + 1;
  }

  function hasMoves(g) {
    return ['left', 'right', 'up', 'down'].some((d) => move(g, d).moved);
  }

  const api = { SIZE, WIN_VALUE, newGrid, cloneGrid, spawn, move, hasMoves, isGrid, reserveIds };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Game = api;
})(this);
