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

let shadow;

let a;
 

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

  shadow = await loadImage('assets/shadow.png')
  
  // Set the canvas' width and height
  // using the browser's dimensions.
  let cnv = createCanvas(windowWidth, windowHeight);

  //let background come from left-up corner 
  cnv.position(0, 0);
  describe('Jing Portfolio Website.');

  //rotate
  angleMode(DEGREES);

  // Create an anchor tag that links to coingame.
  // Open the link in a new tab-coingame.
  // a means the gamelink
  a = createA('project/coin.html', 'Game Design', '_blank');
  a.position(width*0.63, height*0.05+220);

  //set font color
  a.style('color','#0F1734');
  a.style('font-size','18');
  a.style('text-decoration','none');
  //hide the title
  a.hide();
}



//scanner 
function mask(){
  rect(mouseX - 80, mouseY - 80, 160, 160);
}



//draw the items
function draw() {

  clear();
  //shadow and items
  push();
  translate(width*0.63, height*0.05);
  image(shadow,5,180,240,120);
  rotate(15);
  image(controller,0,0,240,240);
  pop();

  push();
  translate(width*0.20, height*0.12);
  image(shadow,0,180,200,120);
  rotate(15);
  image(phone,0,0,240,240);
  pop();

  push();
  translate(width*0.8, height*0.35);
  image(shadow, 0, 135, 240, 130);
  rotate(-15);
  image(mac,0,0,250,250);
  pop();


  push();
  translate(width*0.07, height*0.43);
  image(shadow, 0, 170, 230, 130);
  rotate(10);
  image(notebook,0,0,230,230);
  pop();

  push();
  translate(width*0.29, height*0.65);
  image(shadow, 20,180,200,120);
  rotate(-9);
  image(id,0,0,240,240);
  pop();

  push();
  translate(width*0.64, height*0.6);
  image(shadow, 0, 190, 230, 130);
  rotate(11);

  image(headset,0,0,260,260);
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
  translate(width*0.63, height*0.05);
  rotate(15);
  image(controllerxray,0,0,240,240);
  pop();

  push();
  translate(width*0.20, height*0.12);
  rotate(15);
  image(phonexray,0,0,240,240);
  pop();

  push();
  translate(width*0.8, height*0.35);
  rotate(-15);
  image(macxray,0,0,250,250);
  pop();

  push();
  translate(width*0.07, height*0.43);
  rotate(10);
  image(notebookxray,0,0,230,230);
  pop();

  push();
  translate(width*0.29, height*0.65);
  rotate(-9);
  image(idxray,0,0,240,240);
  pop();

  push();
  translate(width*0.64, height*0.6);
  rotate(11);
  image(headsetxray,0,0,260,260);
  pop();
  
  pop();

  if(mouseX>100 && mouseY<300 && 
    mouseY>50 && mouseY <250){}

  //to hide and show the title near controller
  if(mouseX>width*0.63 &&
    mouseX<width*0.63+260 &&
    mouseY>height*0.05 &&
    mouseY< height*0.05+260){
    a.show();
    }
  else{
    a.hide();
  }
}



// Cursor position for debugging
//noStroke();
//fill(100);
//text("X: " + mouseX + " Y: " + mouseY, mouseX + 5, mouseY + 30);

//tutorial and reference
//image: https://unsplash.com/
//tutorial: 1.https://www.youtube.com/watch?v=qblxToPBY7Y&t=5s   
//reference: I use a lot of reference from official website. https://p5js.org/reference/ For example, I used hide() and show() to control the visibility of the title on the homepage. I used if statements to check the mouse position and let to declare variables. I also used mask() to create a scanner effect that follows the mouse, and push() and pop() to control styles and transformations without affecting other elements on the canvas.
// refernce: Chelsea Thompto portfolio website https://github.com/cthompto/portfolio-website/tree/main For HTML and CSS, I referred to a lot of the code from Chelsea's portfolio website on GitHub.
//I am still working on the website, and so far, I've only added one game project page.
