// OUTER function
function makeSquare() {
  let power = 2; // this variable is REMEMBERED (closure)

  // INNER function
  return function (n) {
    return n ** power;
  };
}

// create the closure
const square = makeSquare();

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("btn").onclick = function () {
    let num = document.getElementById("num").value;
    document.getElementById("output").innerHTML = "Square: " + square(num);
  };
});
