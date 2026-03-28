# critters

a tiny grid-based ecosystem simulation. autonomous critters wander a 40x40 grid,
eat food to gain energy, reproduce when well-fed, and die when they starve.

emergent population waves happen naturally from simple rules.

## how it works

- critters move randomly (8 directions, wrapping edges)
- each tick costs 1 energy
- eating food gives +5 energy
- when energy > 15, critter reproduces (energy split between parent and child)
- energy 0 = death
- food respawns every 5 ticks

## controls

- **pause / play** — toggle simulation
- **step** — advance one tick (while paused)
- **speed slider** — adjust tick rate

## run

just open `index.html` in a browser. no build step, no dependencies.

## stack

- vanilla js
- html5 canvas
- no frameworks

## todo

- [ ] lineage tree visualization
- [ ] click to place food or critters
- [ ] predator critters
- [ ] population graph over time
