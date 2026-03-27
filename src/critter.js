const dirs = [
  [0, -1], [0, 1], [-1, 0], [1, 0],
  [-1, -1], [1, -1], [-1, 1], [1, 1]
]

let nextId = 1

function createCritter(x, y, energy, parentId) {
  return {
    id: nextId++,
    x,
    y,
    energy: energy || 10,
    parentId: parentId || null,
    // TODO: track lineage tree somehow?
    gen: 0
  }
}

function moveCritter(c, cols, rows) {
  const d = dirs[Math.floor(Math.random() * dirs.length)]
  c.x = Math.max(0, Math.min(cols - 1, c.x + d[0]))
  c.y = Math.max(0, Math.min(rows - 1, c.y + d[1]))
}
