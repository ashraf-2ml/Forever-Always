// =============================
// STARS
// =============================

const starsLayer = document.getElementById("stars-layer");

for(let i=0;i<400;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=(2+Math.random()*5)+"s";

    starsLayer.appendChild(star);

}

// =============================
// CLOUDS
// =============================

const clouds=document.getElementById("clouds");

for(let i=0;i<6;i++){

    const cloud=document.createElement("div");

    cloud.className="cloud";

    cloud.style.width=(200+Math.random()*250)+"px";

    cloud.style.height=(70+Math.random()*70)+"px";

    cloud.style.top=(Math.random()*50)+"%";

    cloud.style.animationDuration=(60+Math.random()*40)+"s";

    cloud.style.animationDelay=(-Math.random()*40)+"s";

    clouds.appendChild(cloud);

}

// =============================
// SHOOTING STARS
// =============================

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

setInterval(shootingStar,6000);

// =============================
// FLOATING HEARTS
// =============================

document.addEventListener("click",(e)=>{

    for(let i=0;i<10;i++){

        const heart=document.createElement("div");

        heart.className="floating-heart";

        heart.innerHTML="❤️";

        heart.style.left=(e.pageX+(Math.random()*120-60))+"px";

        heart.style.top=e.pageY+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

});