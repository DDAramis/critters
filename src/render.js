function drawGrid(ctx, cols, rows, cell) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.strokeStyle = '#222'
  for (let x = 0; x <= cols; x++) {
    ctx.beginPath()
    ctx.moveTo(x * cell, 0)
    ctx.lineTo(x * cell, ctx.canvas.height)
    ctx.stroke()
  }
  for (let y = 0; y <= rows; y++) {
    ctx.beginPath()
    ctx.moveTo(0, y * cell)
    ctx.lineTo(ctx.canvas.width, y * cell)
    ctx.stroke()
  }
}

function drawFood(ctx, food, cell) {
  ctx.fillStyle = '#66bb6a'
  for (const f of food) {
    ctx.beginPath()
    ctx.arc(f.x * cell + cell / 2, f.y * cell + cell / 2, cell / 4, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawCritters(ctx, critters, cell) {
  ctx.fillStyle = '#4fc3f7'
  for (const c of critters) {
    ctx.fillRect(c.x * cell + 1, c.y * cell + 1, cell - 2, cell - 2)
  }
}
