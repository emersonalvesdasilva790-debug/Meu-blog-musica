let n=0;
const el=document.querySelector(".contador");
if(el){
  const interval=setInterval(()=>{
    n++;
    el.textContent=n;
    if(n>=100) clearInterval(interval);
  },20);
}
