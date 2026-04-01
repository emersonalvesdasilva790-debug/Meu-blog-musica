const menu = document.querySelector("nav");
if(menu){
  window.addEventListener("scroll", ()=>{
    menu.style.backgroundColor = window.scrollY > 50 ? "#222" : "transparent";
  });
}
