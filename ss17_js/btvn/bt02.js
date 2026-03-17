let count=localStorage.getItem("visitCount") || 0;
let loading=document.getElementById("countLoading");
window.addEventListener("load",()=>{
    count++;
    localStorage.setItem("visitCount",count);
    loading.textContent="Bạn đã truy cập trang này " + count + " lần";
});