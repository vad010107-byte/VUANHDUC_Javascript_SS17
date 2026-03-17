let input = document.getElementById("nameInput");
let btn = document.getElementById("saveBtn");
let greeting = document.getElementById("greeting");
btn.onclick = function(){
    let name = input.value;
    localStorage.setItem("userName", name);
    greeting.innerHTML = "Xin chào, " + name + "!";
};
