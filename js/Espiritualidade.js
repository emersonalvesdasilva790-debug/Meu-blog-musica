document.querySelectorAll("h1,h2").forEach(t=>{
  t.addEventListener("mouseover", ()=>{
    t.style.letterSpacing="3px";
    t.style.transition="0.3s";
  });
  t.addEventListener("mouseout", ()=>{
    t.style.letterSpacing="normal";
  });
});
