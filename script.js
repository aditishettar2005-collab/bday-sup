// ---------------------- MUSIC ----------------------
const music = document.getElementById("music");

// ---------------------- TYPEWRITER ----------------------
const message = `Today is your special day.

So I wanted to make something
that would make you smile.

Every page you open
has been made with lots of love.

Ready?

Let's begin ❤️`;

let i = 0;

function typeWriter() {

    if (i < message.length) {

        document.getElementById("typing").innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter, 40);

    }

}

// ---------------------- PAGE NAVIGATION ----------------------
function nextPage(page) {

    // Start music on first click
    if (music && music.paused) {
        music.play().then(() => {
          console.log("Music Playing");
    }).catch(error => {
           console.log(error);
 });
    }

    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById("page" + page).classList.add("active");

    if(page===2){
     document.getElementById("typing").innerHTML="";
    i=0;
     typeWriter();
}

     if(page===5){
       startSlideshow();
  }

}

// ---------------------- FLOATING HEARTS ----------------------
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 30) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 500);

// ---------------------- 20 REASONS ----------------------
const reasons = [
    "💖 You always make me smile.",
    "🌸 You're incredibly kind.",
    "😂 Your jokes are the best.",
    "✨ You have the most beautiful eyes.",
    "💕 You're always there for me.",
    "🌈 You spread happiness.",
    "🤍 You have a beautiful heart.",
    "🌟 You're one of a kind.",
    "🎀 You're my favorite Kotiii.",
    "🦋 You're amazing.",
    "💝 You're caring.",
    "🌷 You're sweet.",
    "🎉 Every memory with you is special.",
    "💫 You deserve all the happiness.",
    "🥹 Thank you for everything.",
    "💐 You're unforgettable.",
    "🍰 Today is your day!",
    "❤️ I'm lucky to have you.",
    "🌹 Never change.",
    "🎂 Happy Birthday Baby! ❤️"
];

// ---------------------- CARDS ----------------------
const cardsContainer = document.getElementById("cards");
const counter = document.getElementById("count");

if (cardsContainer) {

    let opened = 0;

    reasons.forEach(reason => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = "🎁 Click Me";

        card.onclick = function () {

            if (!card.classList.contains("open")) {

                card.classList.add("open");

                card.innerHTML = reason;

                opened++;

                counter.innerHTML = opened;

                if (opened === reasons.length) {

                    setTimeout(() => {
                        nextPage(5); // Go to Photo Gallery
                    }, 1000);

                }

            }

        };

        cardsContainer.appendChild(card);

    });

}
document.getElementById("startBtn").addEventListener("click", async () => {
    try {
        await music.play();
    } catch (e) {
        console.log(e);
    }

    nextPage(2);
});
// ---------------- PHOTO SLIDESHOW ----------------

const photos = [
    {
        img:"photo1.jpeg",
        text:"❤️ Beautiful Lady turning 21."
    },
    {
        img:"photo2.jpeg",
        text:"🌸 Thank you for all the laughter."
    },
    {
        img:"photo3.jpeg",
        text:"💕 So many unforgettable moments."
    },
    {
        img:"photo4.jpeg",
        text:"✨  My favourite smile."
    },
    {
        img:"photo5.jpeg",
        text:"🥹 Life is brighter with you."
    }
];

let currentPhoto = 0;

function startSlideshow(){

    const image=document.getElementById("slidePhoto");
    const caption=document.getElementById("photoCaption");
    const button=document.getElementById("finalBtn");

    button.style.display="none";

    function showPhoto(){

        image.classList.remove("show");

        setTimeout(()=>{

            image.src=photos[currentPhoto].img;
            caption.innerHTML=photos[currentPhoto].text;

            image.classList.add("show");

        },400);

        currentPhoto++;

        if(currentPhoto<photos.length){

            setTimeout(showPhoto,3000);

        }

        else{

            setTimeout(()=>{

                button.style.display="inline-block";

            },3000);

        }

    }

    currentPhoto=0;

    showPhoto();

}