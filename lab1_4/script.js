const countHeader = document.getElementById('counter-view');
const btn = document.getElementById('inc-btn');
let count = parseInt(countHeader.innerText);
btn.addEventListener("click", function(){
  count++;
  countHeader.innerText = count.toString();
})