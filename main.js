// critters - grid ecosystem sim

const canvas = document.getElementById('grid')
const ctx = canvas.getContext('2d')

const COLS = 40
const ROWS = 40
const CELL = canvas.width / COLS

const world = createWorld(COLS, ROWS)

// initial critters
for (let i = 0; i < 20; i++) {
  const x = Math.floor(Math.random() * COLS)
  const y = Math.floor(Math.random() * ROWS)
  world.critters.push(createCritter(x, y))
}

spawnFood(world, 50)

const statsEl = document.getElementById('stats')

function render() {
  drawGrid(ctx, COLS, ROWS, CELL)
  drawFood(ctx, world.food, CELL)
  drawCritters(ctx, world.critters, CELL)

  const avg = world.critters.length
    ? (world.critters.reduce((s, c) => s + c.energy, 0) / world.critters.length).toFixed(1)
    : 0
  statsEl.textContent = `critters: ${world.critters.length} | food: ${world.food.length} | avg energy: ${avg} | tick: ${world.tickCount}`
}

function loop() {
  worldTick(world)
  render()
}

render()
setInterval(loop, 200)
