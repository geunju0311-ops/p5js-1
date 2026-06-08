function setup() {
  createCanvas(600, 400);
  pixelDensity(1);
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {

  let bgHue = (frameCount * 0.3) % 360;
  background(bgHue, 40, 8);

  noStroke();

  for (let i = 0; i < 80; i++) {
    fill(60, 10, random(70, 100));
    ellipse(random(width), random(height), random(1, 4));
  }

  let pulse = sin(frameCount * 0.05) * 30;

  fill(40, 80, 100, 30);
  ellipse(300, 200, 260 + pulse, 260 + pulse);

  fill(35, 90, 100, 40);
  ellipse(300, 200, 220 + pulse, 220 + pulse);

  fill(30, 100, 100, 50);
  ellipse(300, 200, 180 + pulse, 180 + pulse);

  fill(50, 40, 100);
  ellipse(300, 200, 60 + pulse * 0.2, 60 + pulse * 0.2);

  push();

  translate(sin(frameCount * 0.03) * 40, 0);

  fill((frameCount * 2) % 360, 70, 100);
  rect(30, 260, 60, 80);

  pop();

  push();

  translate(0, cos(frameCount * 0.04) * 25);

  fill((frameCount * 1.5 + 120) % 360, 70, 100);
  triangle(450, 320, 550, 380, 400, 380);

  pop();

  push();

  translate(100, 160);
  rotate(frameCount * 0.01);

  fill((frameCount * 2 + 220) % 360, 60, 100);

  quad(-40, -20, 30, -40, 50, 20, -20, 40);

  pop();

  let boxSize = 70 + sin(frameCount * 0.06) * 20;

  fill((frameCount * 3 + 180) % 360, 60, 100);

  rect(480, 150, boxSize, boxSize);

  stroke(40, 100, 100, 60);
  strokeWeight(1);

  line(300, 200, 50, 50);
  line(300, 200, 120, 40);
  line(300, 200, 180, 70);
  line(300, 200, 350, 50);
  line(300, 200, 520, 60);
  line(300, 200, 60, 350);
  line(300, 200, 220, 340);
  line(300, 200, 420, 340);
  line(300, 200, 520, 350);

  stroke((frameCount * 2) % 360, 80, 100);

  line(80, 280, 50 + sin(frameCount * 0.05) * 30, 150);
  line(550, 380, 500 + cos(frameCount * 0.05) * 30, 120);

  stroke((frameCount * 4) % 360, 80, 100);

  line(30, 200, 570, 200);
}

function keyPressed() {

  if (key === 's' || key === 'S') {

    saveGif('space_animation', 5);

  }
}