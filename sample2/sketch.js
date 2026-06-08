function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(245, 240, 230); 

  fill(30, 60, 50);
  stroke(0, 30, 20);
  strokeWeight(2);
  rect(150, 310, 300, 150, 40, 40, 0, 0);

  stroke(180, 40, 40);
  strokeWeight(2);
  line(150, 340, 450, 340);
  line(150, 370, 450, 370);

  line(220, 310, 220, 400);
  line(300, 310, 300, 400);
  line(380, 310, 380, 400);

  noStroke();
  fill(250);
  rect(250, 300, 100, 60);

  fill(255, 220, 190);
  rect(280, 270, 40, 50);

  noStroke();
  fill(255, 220, 190);
  ellipse(300, 190, 180, 220);

  ellipse(210, 190, 30, 50);
  ellipse(390, 190, 30, 50);

  fill(255);
  ellipse(260, 180, 35, 20);
  ellipse(340, 180, 35, 20);

  fill(0);
  ellipse(260, 180, 10, 10);
  ellipse(340, 180, 10, 10);

  noFill();
  stroke(0);
  strokeWeight(2);
  ellipse(260, 180, 60, 40);
  ellipse(340, 180, 60, 40);
  line(290, 180, 310, 180);

  noStroke();
  fill(255, 200, 170);
  triangle(300, 190, 285, 220, 315, 220);

  stroke(150, 80, 80);
  strokeWeight(2);
  line(280, 240, 320, 240);

  noStroke();
  fill(20);
  arc(300, 130, 200, 140, PI, TWO_PI);
  rect(200, 120, 200, 50);
  
}