const shootBtn=document.getElementById("shootBtn");
const letter=document.getElementById("letter");
const closeLetter=document.getElementById("closeLetter");
const envelope=document.querySelector(".envelope");
const envelopeWrap=document.getElementById("envelope");
const heading=document.getElementById("heading");
const subtitle=document.getElementById("subtitle");
const instruction=document.getElementById("instruction");
const arrow=document.getElementById("arrow");
const heartsLayer=document.getElementById("hearts");
const wishText=document.getElementById("wishText");
const wishBtn=document.getElementById("wishBtn");
const replayTyping=document.getElementById("replayTyping");
const letterBody=document.getElementById("letterBody");

const originalLetter="You make ordinary days feel a little more magical. I hope this small letter reminds you how appreciated and wonderful you are.";
const wishes=[
 "May your days be soft, bright, and full of little reasons to smile. ✨",
 "I hope something wonderful surprises you today. 🌷",
 "May you always feel appreciated, supported, and loved. 💗",
 "Keep shining in your own special way. You are one of a kind. ⭐",
 "Wishing you peaceful moments and happy memories ahead. 🦋"
];
let typingTimer;

function openLetter(){
 arrow.classList.remove("fly"); void arrow.offsetWidth; arrow.classList.add("fly");
 setTimeout(()=>{
  letter.classList.add("show");letter.setAttribute("aria-hidden","false");
  envelope.classList.add("open");
  heading.innerHTML='<span>♥</span> A Little Love for You <span>♥</span>';
  subtitle.textContent="Cupid delivered your special letter!";
  instruction.textContent="A little happiness, just for you. 💘";
  rainHearts(32);typeLetter();
 },420);
}
function closeTheLetter(){letter.classList.remove("show");letter.setAttribute("aria-hidden","true");}
function typeLetter(){
 clearInterval(typingTimer);letterBody.textContent="";let index=0;
 typingTimer=setInterval(()=>{
  letterBody.textContent+=originalLetter.charAt(index);index++;
  if(index>=originalLetter.length)clearInterval(typingTimer);
 },28);
}
function rainHearts(amount){
 const symbols=["♥","♡","❤","💗","✦"];
 for(let i=0;i<amount;i++){
  const heart=document.createElement("span");heart.className="heart-fall";
  heart.textContent=symbols[Math.floor(Math.random()*symbols.length)];
  heart.style.left=Math.random()*100+"%";
  heart.style.fontSize=(12+Math.random()*18)+"px";
  heart.style.animationDuration=(3+Math.random()*3)+"s";
  heart.style.animationDelay=(Math.random()*1.2)+"s";
  heartsLayer.appendChild(heart);setTimeout(()=>heart.remove(),7000);
 }
}
shootBtn.addEventListener("click",openLetter);
envelopeWrap.addEventListener("click",openLetter);
envelopeWrap.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLetter();}});
closeLetter.addEventListener("click",closeTheLetter);
replayTyping.addEventListener("click",typeLetter);
wishBtn.addEventListener("click",()=>{
 wishText.textContent=wishes[Math.floor(Math.random()*wishes.length)];
 rainHearts(10);
});
rainHearts(18);
