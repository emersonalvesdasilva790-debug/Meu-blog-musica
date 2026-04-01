document.querySelectorAll(".card").forEach(card=>{
  card.addEventListener("mousemove", e=>{
    card.style.transform="rotateY(10deg)";
  });
  card.addEventListener("mouseleave", ()=>{
    card.style.transform="rotateY(0deg)";
  });
});
