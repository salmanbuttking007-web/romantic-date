const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="absolute";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=Math.random()*25+20+"px";

heart.style.animationDuration=Math.random()*5+5+"s";

heart.style.top="-50px";

heart.style.opacity=Math.random();

heart.style.transition="all linear";

hearts.appendChild(heart);

let pos=-50;

const move=setInterval(()=>{

pos++;

heart.style.top=pos+"px";

if(pos>window.innerHeight){

heart.remove();

clearInterval(move);

}

},20);

}

setInterval(createHeart,300);