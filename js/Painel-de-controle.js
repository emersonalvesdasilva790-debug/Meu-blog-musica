document.querySelectorAll("button").forEach(btn=>{
  btn.addEventListener("mouseover", ()=>{
    btn.style.transform="scale(1.1)";
    btn.style.transition="0.2s";
  });
  btn.addEventListener("mouseout", ()=>{
    btn.style.transform="scale(1)";
  });
});
