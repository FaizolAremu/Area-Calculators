// Triangle
function triangleArea(){

  let base = Number(document.getElementById("triangleBase").value);

  let height = Number(document.getElementById("triangleHeight").value);

  let area = (base * height) / 2;

  triangleResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}



// Square
function squareArea(){

  let side = Number(document.getElementById("squareSide").value);

  let area = side * side;

  squareResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}



// Circle
function circleArea(){

  let radius = Number(document.getElementById("circleRadius").value);

  let area = Math.PI * radius * radius;

  circleResult.innerHTML =
  `Area = ${area.toFixed(2)} cm<sup>2</sup>`;
}



// Quadrilateral
function quadrilateralArea(){

  let length = Number(document.getElementById("quadLength").value);

  let breadth = Number(document.getElementById("quadBreadth").value);

  let area = length * breadth;

  quadrilateralResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}



// Rhombus
function rhombusArea(){

  let d1 = Number(document.getElementById("rhombusDiagonal1").value);

  let d2 = Number(document.getElementById("rhombusDiagonal2").value);

  let area = (d1 * d2) / 2;

  rhombusResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}



// Trapezium
function trapeziumArea(){

  let a = Number(document.getElementById("trapeziumA").value);

  let b = Number(document.getElementById("trapeziumB").value);

  let height = Number(document.getElementById("trapeziumHeight").value);

  let area = ((a + b) * height) / 2;

  trapeziumResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}



// Parallelogram
function parallelogramArea(){

  let base = Number(document.getElementById("parallelogramBase").value);

  let height = Number(document.getElementById("parallelogramHeight").value);

  let area = base * height;

  parallelogramResult.innerHTML =
  `Area = ${area} cm<sup>2</sup>`;
}