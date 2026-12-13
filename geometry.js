const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const slider = document.querySelector('#yaw');
const output = document.querySelector('output');
const points = [];
for (let row = 0; row < 15; row++) {
  for (let column = 0; column < 15; column++) {
    if (column < 5 || row >= 10) points.push([column - 5, row - 9]);
  }
}
function cloud(angle, color, radius) {
  context.fillStyle = color;
  context.save();
  context.translate(361, 174);
  context.rotate(angle);
  for (const [x, y] of points) {
    context.beginPath();
    context.arc(x * 10, y * 10, radius, 0, 2 * Math.PI);
    context.fill();
  }
  context.restore();
}
function draw() {
  const degrees = Number(slider.value);
  output.value = degrees + '°';
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#d6dee5';
  context.beginPath();
  context.moveTo(46, 174);
  context.lineTo(674, 174);
  context.moveTo(361, 24);
  context.lineTo(361, 331);
  context.stroke();
  cloud(0, '#94a3b5', 4.2);
  cloud(degrees * Math.PI / 180, '#215bc5', 3.3);
  context.beginPath();
  context.arc(361, 174, 7, 0, 2 * Math.PI);
  context.fillStyle = '#e85626';
  context.fill();
  context.font = '23px Arial';
  context.fillStyle = '#215bc5';
  context.fillText('Candidate', 32, 46);
  context.fillStyle = '#53657a';
  context.fillText('Reference', 571, 46);
  context.fillStyle = '#a64018';
  context.fillText('Fixed center', 32, 323);
}
slider.addEventListener('input', draw);
draw();
