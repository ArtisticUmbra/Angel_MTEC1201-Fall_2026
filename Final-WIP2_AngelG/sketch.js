//PRESS ESC ON A PROGRAM TO EXIT
//Image Variables
let liminal;
  //Image Icons
let canvasIcon;
let virusIcon;
let logo;
let mp3Icon;
let internetIcon;
let buttonIcon;
let closeIcon;
//Sound Variables
let bootup;
//Misc Variables
let section = "loading";
let appCheck = false;
let buttonCounter = 0;
//let hour = hour();
//let minute = minute();
//Font Variables
let pix;
let windowFont;
let digitalFont;
async function setup() {
let display = createCanvas(750, 450);
display.position((windowWidth - width)/2, (windowHeight - height)/2);
//Images
liminal = await loadImage('assets/bodywater.jpg'); //foggy, nature or bodywater
logo = await loadImage('assets/CANVASLogo.png');
internetIcon = await loadImage('assets/Internet Shortcut.png');
canvasIcon = await loadImage('assets/Canvas Icon.png');
closeIcon = await loadImage('assets/Delete.png');
  //Apps 
  virusIcon = await loadImage('assets/Icon.png');
  mp3Icon = await loadImage('assets/MP3 player.png');
  internetIcon = await loadImage('assets/Internet Shortcut.png');
  buttonIcon = await loadImage('assets/ButtonPress Icon.png');
//Fonts
pix = await loadFont('assets/FONTpixel.ttf');
windowFont = await loadFont('assets/xp.ttf');
digitalFont = await loadFont('assets/VLOBJ_bold.ttf');

//Sounds
bootup = await loadSound('assets/bootup.mp3');
//Misc
//pixelDensity(1);
}
function draw()
{

  if(section == "loading")
  {
    loading();
  }
  else if(section == "menu")
  {
    menu();
  }
  else if(section == "buttonGame")
  {
    buttonGame();
  }
  else if(section == "internet")
  {
    internet();
  }
  else if(section == "mp3Play")
  {
    mp3Play();
  }
  else if(section == "trick")
  {
    trick();
  }
  else if(section == "end1")
  {
    end1();
  }
  else if(section == "end2")
  {
    end2();
  }
  text(`x: ${int(mouseX)} y: ${int(mouseY)}`, 50, 50);
}
//General Functions
function mousePressed()
{
  //buttonGame open & close
//Internet open & close
if(section == "menu" && (mouseX >= 33 && mouseX <= 75) && (mouseY >= 41 && mouseY <= 84))
{
  section = "internet";
  //Include a boolean that checks if it's open or not
}
else if(section == "menu" && (mouseX >= 40 && mouseX <= 76) && (mouseY >= 122 && mouseY <= 176))
{
  section = "mp3Play";
}
else if(section == "menu" && (mouseX >= 31 && mouseX <= 74) && (mouseY >= 228 && mouseY <= 265))
{
  section = "buttonGame";
}
else if(section == "buttonGame" && (mouseX >= 250 && mouseX <= 449) && (mouseY >= 99 && mouseY <= 299))
{
  buttonCounter++;
}
}
function keyPressed()
{
  //Startup Button
  if(section == "loading" && key == ' ')
  {
    section = "menu";
    bootup.play();
  }
  //section press that escapes any app included
  else if((section == "buttonGame" || section == "internet" || section == "mp3Play") && key == 'Escape')
  {
    section = "menu";
    buttonCounter = 0;
  }
  //Reset Button
  else if((key == "r" || key == "R"))
  {
    section = "loading"; //change to loading later
    buttonCounter = 0;
  }
}
//Section Functions
function loading()
{
background(0, 20, 15);
image(logo, 170, -20, 390, 400);
textFont(pix);
let flicker = random(200, 255);
fill(flicker);
textSize(20);
text('PRESS SPACE TO BOOT UP...', 190, 300);
//time
}
function menu()
{
background(liminal, 80); //create a version that's darker
strokeWeight(2);
//main bar
fill(29, 93, 235);
rect(0, 388, 750, 62);
//side bar
fill(100, 0, 50);
rect(0, 388, 230, 62);
image(canvasIcon, 10, 395, 50, 50);
//WindowText
stroke(0);
strokeWeight(3);
textFont(pix);
textSize(35);
fill(210);
strokeWeight(2);
text("START", 60, 430);
textSize(15);
text('12:30PM', 635, 412);
text('2/15/05', 635, 432);
//Apps
textFont(digitalFont);
textSize(13);
fill(250);
strokeWeight(0);
fill(255);
image(internetIcon, 33, 40, 44, 47);
text('Internet', 30, 104);
image(mp3Icon, 35, 120, 55, 60);
text('WN.mp3', 36, 198);
image(buttonIcon, 26, 220, 55, 55);
text('Rapid Click', 22, 285);
//Placeholder for Button Coordinates
//ellipse(350, 200, 200, 200);

//Function Idea: Press Right arrow on hit number 100 to activate hack
}
//App Functions
function buttonGame()
{
background(liminal, 80);
//Button
ellipse(350, 200, 200, 200);
text(buttonCounter, 100, 20);
if(buttonCounter >= 10)
{
  text('Testing', 50, 250);
}
}
function internet()
{
fill(240);
rect(170, 40, 550, 330);
image(closeIcon, 665, 50, 40, 40);
}
function mp3Play()
{
fill(255);
rect(170, 200, 450, 40, 20);
fill(150);
rect(185, 205, 420, 30, 20);
}
//Misc Functions
function trick()
{
  background(0);
}
//Ending Functions
function end1()
{
{
    background(0, 0, 170); //blue screen
    textSize(90);
    textFont('Arial');
    text(": (", 90, 130);
      textSize(21);
      textFont(windowFont);
      stroke(0,0,170);
      strokeWeight(0.2);
    //windows header
    fill(150,150,150);
    rect(330, 140, 80, 20); //bar
    fill(0,0, 170);
    text("Canvas", 336.5, 155); //text
    //text messages
    fill(230,230,230);
    stroke(0);
    
    textSize(20);
    text("It seems like your PC has ran into an issue. Please allow", 55, 200);
    text("us to collect info on the issue before restarting.", 55, 230);
    text("If the PC does not restart, press R to fully restart the PC.", 55, 260);

    textSize(15);
    text("For more information about this error, search the following error code:", 190, 355);
    text("Error Code: TROJAN_DETECTED", 190, 375);
    //Separate hide to keep video from leaking into outcome
    //error messages
    textSize(15);
  }
}
function end2()
{

}
class WindowHack
{
  constructor(tempX, tempY, tempW, tempH, tempI)
  {
    this.x = tempX;
    this.y = tempY;
    this.w = tempW;
    this.h = tempH;
    this.image = tempI;
  }
  display()
  {
    
  }
  move()
  {

  }
}
