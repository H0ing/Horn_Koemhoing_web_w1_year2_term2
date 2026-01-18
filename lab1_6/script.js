const userEle = document.getElementById('user-name');
const role = document.getElementById("user-role");

const btn = document.getElementById('promote-btn');

let user = {
  name:"Sok",
  role:"Student"
};

function render(){
  userEle.innerText = user.name;
  role.innerText = user.role;
}

btn.addEventListener("click", ()=>{
  user.role = "Admin";
  render();
})

render();