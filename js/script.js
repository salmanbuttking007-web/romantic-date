
const message = `

Every day with you feels special.

Your smile makes my world brighter.

Your happiness means everything to me.

Today I want us to create another beautiful memory.

So I planned something special...

But this time,

you get to choose our perfect date ❤️

`;

let index = 0;


function typing(){

const box = document.getElementById("typing");


if(box && index < message.length){

box.innerHTML += message.charAt(index);

index++;

setTimeout(typing,50);

}

}


typing();




function selectDate(choice){

localStorage.setItem("dateChoice", choice);


let cards=document.querySelectorAll(".date-card");


cards.forEach(card=>{

card.classList.remove("selected");

});



event.currentTarget.classList.add("selected");


}



function selectDay(day){

localStorage.setItem("dateDay", day);


let cards=document.querySelectorAll(".day-card");


cards.forEach(card=>{

card.classList.remove("selected");

});


event.currentTarget.classList.add("selected");

}


function selectTime(time){

localStorage.setItem("dateTime", time);

let cards=document.querySelectorAll(".time-card");

cards.forEach(card=>{

card.classList.remove("selected");

});

event.currentTarget.classList.add("selected");

}



function selectFood(food){

localStorage.setItem("dateFood", food);

let cards=document.querySelectorAll(".food-card");

cards.forEach(card=>{

card.classList.remove("selected");

});

event.currentTarget.classList.add("selected");

}


const btn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");

console.log(btn);
console.log(music);

if (btn && music) {

    btn.onclick = function () {


        music.play();

    };

}
function selectDessert(dessert){

localStorage.setItem("dateDessert",dessert);

document.querySelectorAll(".food-card").forEach(card=>{

card.classList.remove("selected");

});

event.currentTarget.classList.add("selected");

}


function selectDrink(drink){

localStorage.setItem("dateDrink",drink);

document.querySelectorAll(".food-card").forEach(card=>{

card.classList.remove("selected");

});

event.currentTarget.classList.add("selected");

}

function getSelections(){

return{

date:localStorage.getItem("dateChoice"),

day:localStorage.getItem("dateDay"),

time:localStorage.getItem("dateTime"),

food:localStorage.getItem("dateFood"),

dessert:localStorage.getItem("dateDessert"),

drink:localStorage.getItem("dateDrink")

};

}

if(document.getElementById("date")){

const data = getSelections();

document.getElementById("date").innerHTML = data.date || "Not selected";

document.getElementById("day").innerHTML = data.day || "Not selected";

document.getElementById("time").innerHTML = data.time || "Not selected";

document.getElementById("food").innerHTML = data.food || "Not selected";

document.getElementById("dessert").innerHTML = data.dessert || "Not selected";

document.getElementById("drink").innerHTML = data.drink || "Not selected";

}
function celebrate(){

document.getElementById("thankyou").innerHTML=

"🎉 Thank You!<br>I can't wait to create this beautiful memory with you ❤️";

for(let i=0;i<150;i++){

setTimeout(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-30px";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.zIndex="9999";

heart.style.transition="transform 5s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(120vh)";

},50);

setTimeout(()=>{

heart.remove();

},5000);

},i*40);

}

}