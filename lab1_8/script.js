let fruits = ["Apple", "Banana", "Orange", "Mango"];
const container = document.getElementById('fruit-list');
const input = document.getElementById('new-fruit');
const btn = document.getElementById('add-btn');
function renderFruits(){
  container.innerHTML = '';
  for(let i = 0; i < fruits.length; i++){
    let li = document.createElement('li');
    li.innerText = fruits.at(i);
    container.appendChild(li);
  }
}

btn.addEventListener("click", ()=>{
  fruits.push(input.value);
  renderFruits();
})

renderFruits();