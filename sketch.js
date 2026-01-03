let buttons = [];
let totalButtons = 8;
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

    // Insertar PNG
    btn.html('<img src="imgs/spongeBob.png" width="40" height="40">');

    // Posicionar botón
    btn.position(x, y);

    // Estilo para que solo se vea la imagen
    btn.style('background', 'transparent');
    btn.style('border', 'none');
    btn.style('padding', '0');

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
