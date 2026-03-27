function createWorld(cols, rows) {
  return {
    cols,
    rows,
    critters: [],
    food: [],
    tickCount: 0,
  }
}

function spawnFood(world, count) {
  for (let i = 0; i < count; i++) {
    world.food.push({
      x: Math.floor(Math.random() * world.cols),
      y: Math.floor(Math.random() * world.rows)
    })
  }
}

function worldTick(world) {
  world.tickCount++

  // respawn food
  if (world.tickCount % 5 === 0) {
    spawnFood(world, 3)
  }

  // move + eat
  for (const c of world.critters) {
    moveCritter(c, world.cols, world.rows)
    c.energy -= 1

    const fi = world.food.findIndex(f => f.x === c.x && f.y === c.y)
    if (fi !== -1) {
      world.food.splice(fi, 1)
      c.energy += 5
    }
  }

  // reproduce
  const babies = []
  for (const c of world.critters) {
    if (c.energy > 15) {
      c.energy = Math.floor(c.energy / 2)
      const baby = createCritter(c.x, c.y, c.energy, c.id)
      baby.gen = (c.gen || 0) + 1
      babies.push(baby)
    }
  }
  world.critters.push(...babies)

  // kill dead
  world.critters = world.critters.filter(c => c.energy > 0)
}
