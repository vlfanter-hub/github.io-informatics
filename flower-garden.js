// MIDNIGHT FLOWER GARDEN

let flowerCount = 35;
let petalSize = 20;

let colors = [
  "#FF8FAB",
  "#FFC6FF",
  "#B8C0FF",
  "#A0E7E5",
  "#FDE2A7",
  "#CDB4DB"
];

function setup() {
  createCanvas(600, 600);
  noLoop();
}

function draw() {
  background("#10152F");

  // Draw random stars
  noStroke();
  for (let i = 0; i < 100; i++) {
    fill(255, 255, 255, random(80, 200));
    circle(random(width), random(height), random(1, 3));
  }

  // Draw flowers
  for (let i = 0; i < flowerCount; i++) {
    let x = random(width);
    let y = random(height);

    let size = random(12, petalSize);
    let petals = floor(random(5, 10));
    let flowerColor = random(colors);

    push();
    translate(x, y);

    // Draw petals
    fill(flowerColor);
    noStroke();

    for (let j = 0; j < petals; j++) {
      rotate(TWO_PI / petals);
      ellipse(0, size, size * 0.55, size * 1.3);
    }

    // Draw flower center
    fill("#FFE6A7");
    circle(0, 0, size * 0.65);

    pop();
  }
}

// Click to generate a new garden
function mousePressed() {
  redraw();
}
