const list=document.querySelector(".navlist");
const hamburger=document.querySelector(".fa-bars");

hamburger.addEventListener("click",()=>{
  hamburger.classList.toggle("/buzz/menu_icon.png")
  list.classList.toggle("navlist-active");
})
