const input = document.getElementById('username');
const btn = document.getElementById('greet-btn');
const message = document.getElementById('message');

btn.addEventListener("click", function(){
  if(input.value === ""){
    message.innerText = "Please enter a name";
    message.style.color = "red";
  }
  else{
    message.innerText = `Hello, ${input.value}`;
  }

  
});