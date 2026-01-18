const box = document.getElementById('box');
const btn = document.getElementById('color-btn');

let isBlue = true;

btn.addEventListener("click", function () {
  if (isBlue) {
    box.style.backgroundColor = "red";
    btn.innerText = "Turn Blue";
  } else {
    box.style.backgroundColor = "blue";
    btn.innerText = "Turn Red";
  }
  isBlue = !isBlue;
});
