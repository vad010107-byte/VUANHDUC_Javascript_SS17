let button=document.getElementsByTagName("button")[0];
let inputName=document.getElementById("name");
button.addEventListener("click",()=>{
    let name=inputName.value;
    localStorage.setItem("userName",name);
    let inputHello=document.getElementById("hello");
    inputHello.textContent= "Xin chào " + name;
    inputName.value="";
});