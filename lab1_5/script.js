let isLightOn = true;
const box = document.getElementById('room');
const btn = document.getElementById('switch-btn');
const stat = document.getElementById('status-text');
function render(){
  if(isLightOn){
    box.style.backgroundColor = "white";
    stat.innerText = "Lights are ON";
  }
  else{
    box.style.backgroundColor = "black";
    stat.innerText = "Lights are OFF";   
  }
}

render();

btn.addEventListener("click", ()=>{
  isLightOn = !isLightOn;
  render();
})