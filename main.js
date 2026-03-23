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

function render() {
  drawGrid(ctx, COLS, ROWS, CELL)
  drawFood(ctx, world.food, CELL)
  drawCritters(ctx, world.critters, CELL)
}

function loop() {
  worldTick(world)
  render()
}

render()
setInterval(loop, 200)
