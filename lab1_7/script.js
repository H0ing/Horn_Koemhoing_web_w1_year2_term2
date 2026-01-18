let fruits = ["Apple", "Banana", "Orange", "Mango"];
const container = document.getElementById('fruit-list');
function renderFruits(){
  container.innerHTML = '';
  for(let i = 0; i < fruits.length; i++){
    let li = document.createElement('li');
    li.innerText = fruits.at(i);
    container.appendChild(li);
  }
}

renderFruits();