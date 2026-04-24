// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let myImage;

let image1 = "/assets/chip.jpg";
let image2 = "/assets/race.jpg";
let image3 = "/assets/nuit.jpg";
let image4 = "/assets/hand.jpg";

function preload(){
  myImage = loadImage(image4);
}

function setup() {
  createCanvas(myImage.width, myImage.height);
  pixelDensity(1);
  noLoop();
}


function maxColor(){
  for (let b = 0; b < pixels.length; b+= 4){
    let highest = 0;
    let colorChannel = 0

    for (let i = 0; i < 3; i++){
      if (pixels[b + i] > highest){
        highest = pixels[b + i]
        colorChannel = i;
      }
    }

    switch (colorChannel){
      case 0:
        setPixel1D(b, 255, 0, 0);
        break;
      case 1:
        //console.log("a")
        setPixel1D(b, 0, 255, 0)
        break;
      case 2:
        setPixel1D(b, 0, 0, 255)
        break;
    }
  }
}

function noGreen(){
  for (let x = 0; x < width; x += 1){
    for (let y = 0; y < height; y += 1){
      if (x > width/2){
        let index = ((y * width) + x) * 4;
        setPixel1D(index, pixels[index],0,pixels[index +2])
      }
    }
  }
}

function posterize(){
  for (let x = 0; x < width; x += 1){
    for (let y = 0; y < height; y += 1){
      let avg = getAvg(x,y);
      if (avg > 205 && avg < 256) setPixel(x,y, 170, 230, 220)
      else if (avg > 155 && avg < 204) setPixel(x,y, 105,150,210)
      else if (avg > 105 && avg < 154) setPixel(x,y, 120,180,60)
      else if (avg > 55 && avg < 104) setPixel(x,y, 130,30,130)
      else if (avg > 0 && avg < 54) setPixel(x,y, 90,10,50)
    }
  }
}

function mirrorPhoto(){
  for (let x = 0; x < width; x += 1){
    for (let y = 0; y < height; y += 1){
      if (x < width/2){
        let mirrorX = (width/2) - (x - width/2)
        let index = ((y * width) + mirrorX) * 4;
        setPixel(x, y, pixels[index],pixels[index + 2],pixels[index])
      }
    }
  }
}

function draw() {
  background(0);
  image(myImage, 0,0);
  loadPixels(); 

  //maxColor();
  //noGreen();
  //posterize();
  mirrorPhoto();

  updatePixels();
  
}

// helper functions

function setPixel(x,y,r,g,b){
  let index = ((y * width) + x) * 4;
  setPixel1D(index, r,g,b)
}

function setPixel1D(pos, r,g,b){
  pixels[pos] = r
  pixels[pos+1] = g
  pixels[pos+2] = b
}

function getAvg(x,y) {
  let i = ((y * width) + x) * 4
  let r = pixels[i];
  let g = pixels[i+1];
  let b = pixels[i+2];
  return (r + g + b) / 3
}