let theme=localStorage.getItem("theme") || "light";
let body=document.getElementById("body");
let changeTheme = document.getElementsByTagName("button")[0];
if (theme === "dark") {
    body.style.backgroundColor = "black";
    body.style.color = "white";
}else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
        localStorage.setItem("theme", "dark");
};


changeTheme.addEventListener("click",()=>{
    let currentTheme = localStorage.getItem("theme");
    if (currentTheme === "dark") {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        localStorage.setItem("theme", "light");
    }else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
        localStorage.setItem("theme", "dark");
    }
})