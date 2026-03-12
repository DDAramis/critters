// critters - grid ecosystem sim

const canvas = document.getElementById('grid')
const ctx = canvas.getContext('2d')

const COLS = 40
const ROWS = 40
const CELL = canvas.width / COLS

let critters = []

function spawnCritter(x, y) {
  critters.push({ x, y, energy: 10 })
}

for (let i = 0; i < 15; i++) {
  const x = Math.floor(Math.random() * COLS)
  const y = Math.floor(Math.random() * ROWS)
  spawnCritter(x, y)
}

const dirs = [
  [0, -1], [0, 1], [-1, 0], [1, 0],
  [-1, -1], [1, -1], [-1, 1], [1, 1]
]

function tick() {
  for (const c of critters) {
    const d = dirs[Math.floor(Math.random() * dirs.length)]
    c.x = Math.max(0, Math.min(COLS - 1, c.x + d[0]))
    c.y = Math.max(0, Math.min(ROWS - 1, c.y + d[1]))
  }
}

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = '#222'
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath()
    ctx.moveTo(x * CELL, 0)
    ctx.lineTo(x * CELL, canvas.height)
    ctx.stroke()
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath()
    ctx.moveTo(0, y * CELL)
    ctx.lineTo(canvas.width, y * CELL)
    ctx.stroke()
  }
}

function drawCritters() {
  ctx.fillStyle = '#4fc3f7'
  for (const c of critters) {
    ctx.fillRect(c.x * CELL + 1, c.y * CELL + 1, CELL - 2, CELL - 2)
  }
}

function render() {
  drawGrid()
  drawCritters()
}

function loop() {
  tick()
  render()
}

render()
setInterval(loop, 200)
