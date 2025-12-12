// p5.js — White background, black ASCII "?" follows cursor, characters morph over time

let baseQ = [
  "   ###   ",
  "  #   #  ",
  "     #   ",
  "    #    ",
  "   #     ",
  "         ",
  "   #     ",
  "         "
];

let charSize = 18;
let palette = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@", "?"];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("monospace");
  textSize(charSize);
  textAlign(LEFT, TOP);
  noStroke();
  background(255);
}

function draw() {
  // trail on white background
  fill(255, 35);
  rect(0, 0, width, height);

  fill(0);

  let spriteW = baseQ[0].length * charSize;
  let spriteH = baseQ.length * charSize;

  let t = frameCount * 0.06;
  let wiggleX = map(noise(t), 0, 1, -3, 3);
  let wiggleY = sin(t) * 2;

  let x0 = mouseX - spriteW / 2 + wiggleX;
  let y0 = mouseY - spriteH / 2 + wiggleY;

  for (let r = 0; r < baseQ.length; r++) {
    let line = baseQ[r];
    let out = "";

    for (let c = 0; c < line.length; c++) {
      let ch = line[c];

      if (ch === " ") {
        out += " ";
      } else {
        let n = noise(c * 0.35, r * 0.35, frameCount * 0.06);
        let idx = floor(n * palette.length);
        idx = constrain(idx, 0, palette.length - 1);

        if (noise(c * 0.2 + 999, r * 0.2 + 999, frameCount * 0.12) > 0.92) {
          out += "?";
        } else {
          out += palette[idx];
        }
      }
    }

    text(out, x0, y0 + r * charSize);
  }

  fill(0, 120);
  circle(mouseX, mouseY, 4);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(255);
}

// END
