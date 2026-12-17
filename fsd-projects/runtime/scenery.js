// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  ground: {
    imageUrl: "images/backgrounds/ground.png",
    loopWidth:0,
    instances: [{ x: 0, y: 350, width: 1400, height: -400}, {x: 1400, y: 350, width: 1400, height: -400 }]
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 0, width: 500, height: 300, speedX: -2 },{ x: 100, width: 500, height: 300, speedX: -2 },{ x: 200, width: 500, height: 300, speedX: -2 },{ x: 300, width: 500, height: 300, speedX: -2 },{ x: 400, width: 500, height: 300, speedX: -2 },{ x: 500, width: 500, height: 300, speedX: -2 },{ x: 600, width: 500, height: 300, speedX: -2 },{ x: 700, width: 500, height: 300, speedX: -2 },{ x: 800, width: 500, height: 300, speedX: -2 },{ x: 900, width: 500, height: 300, speedX: -2 },{ x: 1000, width: 500, height: 300, speedX: -2 },{ x: 1100, width: 500, height: 300, speedX: -2 },{ x: 1200, width: 500, height: 300, speedX: -2 },{ x: 1300, width: 500, height: 300, speedX: -2 },{ x: 1400, width: 500, height: 300, speedX: -2 },{ x: 1500, width: 500, height: 300, speedX: -2 },{ x: 1600, width: 500, height: 300, speedX: -2 },{ x: 1700, width: 500, height: 300, speedX: -2 },{ x: 1800, width: 500, height: 300, speedX: -2 }],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 700, width: 350, height: 150, speedX: 0 },{ x: 0, width: 350, height: 150, speedX: 0 },{ x: 350, width: 350, height: 150, speedX: 0 },{ x: 1300, width: 350, height: 150, speedX: 0 }],
  },
};
