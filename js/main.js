// =====================================
// Forever & Always
// Main JavaScript
// =====================================

// main.js

document.addEventListener("DOMContentLoaded", () => {

    console.log("Forever & Always Loaded ❤️");

});

// -------------------------
// Envelope Opening
// -------------------------

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const opening = document.getElementById("opening");


envelope.addEventListener("click", () => {

    envelope.style.transform = "scale(1.15) rotate(-8deg)";
    envelope.style.opacity = "0";

    setTimeout(() => {

        opening.style.display = "none";

        letter.classList.remove("hidden");

        letter.style.animation = "fadeUp 1.2s ease";

    },700);

});

// -------------------------
// Begin Journey Button
// -------------------------

const beginButton = document.getElementById("beginJourney");

beginButton.addEventListener("click",()=>{

    document.getElementById("hero")
    .scrollIntoView({
        behavior:"smooth"
    });

});

// -------------------------
// Scroll Animation
// -------------------------

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hiddenSection");

    observer.observe(section);

});

// -------------------------
// Create Stars
// -------------------------

const stars=document.getElementById("stars");

for(let i=0;i<250;i++){

    const star=document.createElement("span");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=
    (2+Math.random()*4)+"s";

    stars.appendChild(star);

}

// -------------------------
// Shooting Stars
// -------------------------

function shootingStar(){

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.left=Math.random()*window.innerWidth+"px";

    star.style.top=Math.random()*200+"px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(shootingStar,5000);

// -------------------------
// Floating Hearts
// -------------------------

document.addEventListener("mousemove",(e)=>{

    if(Math.random()>.88){

        const heart=document.createElement("div");

        heart.className="mouse-heart";

        heart.innerHTML="❤";

        heart.style.left=e.pageX+"px";

        heart.style.top=e.pageY+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },1800);

    }

});

// -------------------------
// Welcome Text Animation
// -------------------------

const title=document.querySelector("#hero h1");

title.style.opacity="0";

setTimeout(()=>{

    title.style.transition="2s";

    title.style.opacity="1";

},800);

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1000);

},1800);

});

// ===============================
// Scroll Progress Bar
// ===============================

const progressBar=document.getElementById("progressBar");

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

progressBar.style.width=progress+"%";

});

// ===============================
// Navbar Shrink
// ===============================

const navbar=document.getElementById("navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});

// ===============================
// Active Navigation
// ===============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("#navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(window.scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
const reveals=document.querySelectorAll("section");

const revealObserver=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:.15
});

reveals.forEach(section=>{

    section.classList.add("reveal");

    revealObserver.observe(section);

});