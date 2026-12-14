let controller;
let phone;
let mac;
let notebook;
let id;
let headset;

let controllerxray;
let phonexray;
let macxray;
let notebookxray;
let idxray;
let headsetxray;
 

async function setup() {

  controller = await loadImage('assets/controller.png');
  phone = await loadImage('assets/phone.png');
  mac = await loadImage('assets/mac.png');
  notebook = await loadImage('assets/notebook.png');
  id = await loadImage('assets/id.png');
  headset = await loadImage('assets/headset.png');

  controllerxray = await loadImage('assets/controllerxray.png');
  phonexray = await loadImage('assets/phonexray.png');
  macxray = await loadImage('assets/macxray.png');
  notebookxray = await loadImage('assets/notebookxray.png');
  idxray = await loadImage('assets/idxray.png');
  headsetxray = await loadImage('assets/headsetxray.png');
  
  // Set the canvas' width and height
  // using the browser's dimensions.
  let cnv = createCanvas(windowWidth, windowHeight);

  //let background come from left-up corner 
  cnv.position(0, 0);
  describe('Jing Portfolio Website.');

  //rotate
  angleMode(DEGREES);
}

//scanner 
function mask(){
  rect(mouseX - 80, mouseY - 80, 160, 160);
}



//draw the items
function draw() {

  clear();
  //these are some items
  push();
  translate(width*0.4, height*0.02);
  rotate(15);
  image(controller,0,0,240,240);
  pop();

  push();
  translate(width*0.1, height*0.05);
  rotate(15);
  image(phone,0,0,200,200);
  pop();
  
  push();
  translate(width*0.7, height*0.1);
  rotate(-15);
  image(mac,0,0,240,240);
  pop();

  push();
  translate(width*0.1, height*0.6);
  rotate(10);
  image(notebook,0,0,200,200);
  pop();

  push();
  translate(width*0.4, height*0.7);
  rotate(-9);
  image(id,0,0,200,200);
  pop();

  push();
  translate(width*0.7, height*0.6);
  rotate(11);
  image(headset,0,0,200,200);
  pop();

  
  //this is a scanner
  noStroke();
  fill(0, 150, 255, 20);
  rect(mouseX - 80, mouseY - 80, 160, 160);
  stroke(0, 150, 255);
  strokeWeight(2);
  //scanner outline
  line(mouseX-80,mouseY-80,mouseX-60,mouseY-80);
  line(mouseX-80,mouseY-80,mouseX-80,mouseY-60);

  line(mouseX+80,mouseY-80,mouseX+60,mouseY-80);
  line(mouseX+80,mouseY-80,mouseX+80,mouseY-60);

  line(mouseX-80,mouseY+80,mouseX-60,mouseY+80);
  line(mouseX-80,mouseY+80,mouseX-80,mouseY+60);

  line(mouseX+80,mouseY+80,mouseX+60,mouseY+80);
  line(mouseX+80,mouseY+80,mouseX+80,mouseY+60);

  push();
  clip(mask);

  //xray pictures
  push();
  translate(width*0.4, height*0.02);
  rotate(15);
  image(controllerxray,0,0,240,240);
  pop();

  push();
  translate(width*0.1, height*0.05);
  rotate(15);
  image(phonexray,0,0,200,200);
  pop();

  push();
  translate(width*0.7, height*0.1);
  rotate(-15);
  image(macxray,0,0,240,240);
  pop();

  push();
  translate(width*0.1, height*0.6);
  rotate(10);
  image(notebookxray,0,0,200,200);
  pop();

  push();
  translate(width*0.4, height*0.7);
  rotate(-9);
  image(idxray,0,0,200,200);
  pop();

  push();
  translate(width*0.7, height*0.6);
  rotate(11);
  image(headsetxray,0,0,200,200);
  pop();
  
  pop();

  if(mouseX>100 && mouseY<300 && 
    mouseY>50 && mouseY <250){}

}




// Cursor position for debugging
//noStroke();
//fill(100);
//text("X: " + mouseX + " Y: " + mouseY, mouseX + 5, mouseY + 30);
