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
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 650, width: 150, height: 300, speedX: -11 },
      { x: 400, width: 100, height: 300, speedX: -12 }, 
      { x: 100, width: 200, height: 250, speedX: -13 }, 
      { x: 999, width: 200, height: 400, speedX: -14 }],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 700, width: 50, height: 150, speedX: -11 }, 
      { x: 400, width: 50, height: 235, speedX: -11 }, 
      { x: 100, width: 100, height: 150, speedX: -11 }, 
      { x: 999, width: 50, height: 150, speedX: -11}],
  },
};
