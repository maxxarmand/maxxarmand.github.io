const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const image = document.getElementById("source");
placeHolderImage = document.getElementById("placeHolder");


function drawPlaceHolder(){
ctx.drawImage(
  placeHolderImage,
  1000,
  1000,
  100,
  100 
);
}