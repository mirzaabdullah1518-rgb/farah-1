// =======================================
// ELEMENTS
// =======================================

const loading = document.getElementById("loading");
const welcome = document.getElementById("welcome");

const chapter1 = document.getElementById("chapter1");
const chapter2 = document.getElementById("chapter2");
const chapter3 = document.getElementById("chapter3");
const chapter4 = document.getElementById("chapter4");
const finalChapter = document.getElementById("finalChapter");

const startJourney = document.getElementById("startJourney");


// =======================================
// LOADING SCREEN
// =======================================

setTimeout(() => {

loading.style.opacity = "0";

setTimeout(() => {

loading.style.display = "none";

welcome.classList.remove("hidden");

},1000);

},3000);


// =======================================
// BACKGROUND STARS
// =======================================

const stars = document.getElementById("stars");

for(let i=0;i<150;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDuration=(2+Math.random()*4)+"s";

stars.appendChild(star);

}


// =======================================
// GOLD PARTICLES
// =======================================

const particles=document.getElementById("particles");

for(let i=0;i<35;i++){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"%";

p.style.animationDelay=Math.random()*10+"s";

p.style.animationDuration=(8+Math.random()*7)+"s";

particles.appendChild(p);

}


// =======================================
// MUSIC
// =======================================

const music=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

musicBtn.onclick=function(){

if(music.paused){

music.play();

musicBtn.innerHTML="🔊";

}else{

music.pause();

musicBtn.innerHTML="🎵";

}

}


// =======================================
// START JOURNEY
// =======================================

startJourney.onclick=function(){

welcome.classList.add("hidden");

chapter1.classList.remove("hidden");

music.play();

}


// =======================================
// CHAPTER 1
// =======================================

const answers=document.querySelectorAll(".answer");

const chapter1Message=document.getElementById("chapter1Message");

const photoBox1=document.getElementById("photoBox1");

answers.forEach(button=>{

button.onclick=function(){

if(button.classList.contains("correct")){

chapter1Message.innerHTML="✨ Correct! Our story began on Hinge.";

photoBox1.classList.remove("hidden");

}else{

chapter1Message.innerHTML="Hmm... Try remembering again ❤️";

}

}

});


// =======================================
// CHAPTER 1 → CHAPTER 2
// =======================================

document.getElementById("chapter1Next").onclick=function(){

chapter1.classList.add("hidden");

chapter2.classList.remove("hidden");

}


// =======================================
// CHAPTER 2
// =======================================

document.getElementById("checkDate").onclick=function(){

const answer=document
.getElementById("dateInput")
.value
.trim()
.toLowerCase();

if(answer.includes("hudson")){

document.getElementById("chapter2Message").innerHTML=

"❤️ Correct! Another memory unlocked.";

document.getElementById("photoBox2").classList.remove("hidden");

}else{

document.getElementById("chapter2Message").innerHTML=

"Not quite... Try again 😊";

}

}
// =======================================
// CHAPTER 2 → CHAPTER 3
// =======================================

document.getElementById("chapter2Next").onclick = function () {

    chapter2.classList.add("hidden");

    chapter3.classList.remove("hidden");

};

// =======================================
// CHAPTER 3 (Hidden Heart)
// =======================================

document.getElementById("hiddenHeart").onclick = function () {

    document.getElementById("chapter3Message").innerHTML =
        "❤️ You found the hidden memory.";

    document.getElementById("chapter3Next").classList.remove("hidden");

};

// =======================================
// CHAPTER 3 → CHAPTER 4
// =======================================

document.getElementById("chapter3Next").onclick = function () {

    chapter3.classList.add("hidden");

    chapter4.classList.remove("hidden");

};

// =======================================
// CHAPTER 4
// =======================================

const rainAnswers = document.querySelectorAll(".rainAnswer");

const chapter4Message = document.getElementById("chapter4Message");

const photoBox4 = document.getElementById("photoBox4");

rainAnswers.forEach(button => {

    button.onclick = function () {

        if (button.classList.contains("correctRain")) {

            chapter4Message.innerHTML =
                "❤️ Yes... that's the memory I'd relive forever.";

            photoBox4.classList.remove("hidden");

        } else {

            chapter4Message.innerHTML =
                "Not this one... think with your heart.";

        }

    }

});

// =======================================
// CHAPTER 4 → FINAL
// =======================================

document.getElementById("chapter4Next").onclick = function () {

    chapter4.classList.add("hidden");

    finalChapter.classList.remove("hidden");

    startLetter();

};

// =======================================
// TYPEWRITER LETTER
// =======================================

function startLetter() {

const text = `

Jaan,

So, today we complete our first month and there are many more to come, but this first month will always be close to my heart.

The amount of love I have felt in this past month... I have never felt in my 24 years of life.

From the day we matched on Hinge to this day, I cherish every single moment with you.

From knowing your name (which is not Daniya) to knowing your family's names...

From knowing the cute side of you to knowing the lusty side of you...

From knowing your likes and dislikes to knowing which things annoy you...

From knowing your trigger points to knowing your scars...

From knowing what irritates you to knowing what makes you giggle...

From knowing how you want to be loved to learning how to love you.

You made me wanna live life again.

You made me wanna dream again.

You made me believe in love again.

You made me believe in having a future.

You made me feel loved!!

Thank you for coming into my life at the point when I needed someone most.

I love you meri jaan ❤️

Yours and only yours,

Abdullah ❤️

`;

let i = 0;

const box = document.getElementById("letter");

box.innerHTML = "";

const timer = setInterval(() => {

    box.innerHTML += text.charAt(i);

    i++;

    if (i >= text.length) {

        clearInterval(timer);

        document.getElementById("finalPhoto").classList.remove("hidden");

        document.getElementById("finishBtn").classList.remove("hidden");

    }

}, 30);

}

// =======================================
// FLOATING HEARTS
// =======================================

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "floatingHeart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}, 900);

// =======================================
// CONFETTI
// =======================================

function celebration() {

    for (let i = 0; i < 120; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.innerHTML = ["🎉", "✨", "💖"][Math.floor(Math.random() * 3)];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            (3 + Math.random() * 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}

// =======================================
// FINAL SURPRISE
// =======================================

document.getElementById("finishBtn").onclick = function () {

    celebration();

    document.body.innerHTML = `

<div style="
height:100vh;
display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
background:#050505;
color:white;
text-align:center;
padding:30px;
font-family:Poppins;
">

<div style="
font-size:90px;
animation:heartbeat 1.2s infinite;
">

❤️

</div>

<h1 style="
font-size:60px;
color:#FFD700;
margin:20px 0;
">

Happy One Month Anniversary, Meri Jaan

</h1>

<h2>

Farah ❤️

</h2>

<p style="
max-width:700px;
font-size:22px;
line-height:1.8;
margin:25px 0;
">

Thank you for making this the happiest month of my life.

Here's to countless more memories, adventures, chai dates,
rain rides, laughter and love together.

</p>

<h2>

I Love You ❤️

</h2>

<h3>

Forever Yours & only Yours ,<br>

Abdullah

</h3>

</div>

`;

};