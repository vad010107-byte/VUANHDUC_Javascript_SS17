let namePerson=document.getElementById("name");
let agePerson=document.getElementById("age");
let btnSave=document.getElementById("btn-save");
let displayInfor=document.getElementById("information");

let data = JSON.parse(localStorage.getItem("myProfile"));
if (data) {
    displayInfor.innerText = `Tên: ${data.name} | Tuổi: ${data.age}`;
}else {
    displayInfor.innerText = "Chưa có thông tin cá nhân";
}
btnSave.addEventListener("click",()=>{
    if (namePerson.value=== "" || agePerson.value === "") {
        displayInfor.innerText='Chưa có thông tin cá nhân';
    }else{
        let person = {name: namePerson.value, age: agePerson.value};
        localStorage.setItem("myProfile",JSON.stringify(person));
    }
});
//B5
let btnDelete=document.getElementById("btn-delete");
btnDelete.addEventListener("click",()=>{
    localStorage.removeItem("myProfile");
    
});