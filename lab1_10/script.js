let items = ["Book", "Pen", "Pencil", "Paper", "Backpack"];
const input = document.getElementById("search-input");
const ul = document.getElementById('items-list');
function render(filterText){
  ul.innerHTML = '';
  console.log(filterText);
  for(let i = 0; i < items.length; i++){
    if(items[i].toLowerCase().includes(filterText.toLowerCase())){
      const ele = document.createElement('li');
      ele.innerText = items[i];
      ul.appendChild(ele);
    }
    console.log(items[i].toLowerCase().includes(filterText.toLowerCase()));
  }
  
}

input.addEventListener("input", ()=>render(input.value));

render('');