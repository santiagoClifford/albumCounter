let buttons = [];
// List of icon file paths — change these to swap images ✅
let iconFiles = [
  'imgs/spongeBob.png',
  'imgs/patrick.png',
  'imgs/squidward.png',
  'imgs/sandy.png',
  'imgs/plankton.png',
  'imgs/gary.png',
  'imgs/krabs.png',
  'imgs/spongebob2.png'
];

// Keep the number of buttons in sync with the icon list
let totalButtons = iconFiles.length;
// Size (px) of each icon — change this to resize all icons
let iconSize = 40;

let radius = 100;

let cx = 400;
let cy = 200;
let r = 30; 

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Usar grados en vez de radianes
  angleMode(DEGREES);

  // Paso angular para distribuir los botones en círculo
  let step = 360 / totalButtons;

  for (let i = 0; i < totalButtons; i++) {

    // Ángulo actual
    let angle = i * step;

    // Posición circular
    let x = width / 2 + cos(angle) * radius;
    let y = height / 2 + sin(angle) * radius;

    // Crear botón vacío
    let btn = createButton('');

    // Insertar PNG (from iconFiles array)
    let imgSrc = iconFiles[i % iconFiles.length];
    btn.html(`<img src="${imgSrc}" width="${iconSize}" height="${iconSize}">`);

    // Posicionar botón (center the image on the circular point)
    btn.position(x - iconSize / 2, y - iconSize / 2);

    // Estilo para que solo se vea la imagen
    btn.style('background', 'transparent');
    btn.style('border', 'none');
    btn.style('padding', '0');
    btn.style('cursor', 'pointer');

    // Transición suave
    btn.style('transition', 'transform 0.2s ease');

    // Hover: agrandar
    btn.mouseOver(() => {
      btn.style('transform', 'scale(1.2)');
    });

    // Salir del hover: volver al tamaño normal
    btn.mouseOut(() => {
      btn.style('transform', 'scale(1)');
    });

    // Click handler (logs index and image)
    btn.mousePressed(() => {
      console.log('clicked button', i, imgSrc);
    });

    buttons.push(btn);
  }
}

function draw() {
  background(20);

  // detección de hover del círculo (canvas)
  let hovering = dist(mouseX, mouseY, cx, cy) < r;

  // cambia color si el mouse pasa encima
  if (hovering) {
    fill(255, 100, 100);
  } else {
    fill(200);
  }

  ellipse(cx, cy, r * 2);
}

function mousePressed() {
  if (dist(mouseX, mouseY, cx, cy) < r) {
    console.log('click en el círculo');
  }
}
