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
  let nx = c.x + d[0]
  let ny = c.y + d[1]
  // wrap around edges
  if (nx < 0) nx = cols - 1
  if (nx >= cols) nx = 0
  if (ny < 0) ny = rows - 1
  if (ny >= rows) ny = 0
  c.x = nx
  c.y = ny
}
