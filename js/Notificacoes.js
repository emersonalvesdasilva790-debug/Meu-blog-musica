
window.addEventListener("scroll", ()=>{
  document.querySelectorAll(".animar").forEach(el=>{
    const pos=el.getBoundingClientRect().top;
    if(pos<window.innerHeight){
      el.style.opacity=1;
      el.style.transform="translateY(0)";
    }
  });
});
