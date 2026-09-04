const finalText =
"If I had to live my life a thousand times, I'd still choose you every single time. Forever & Always. ❤️";

const message =
document.getElementById("finalMessage");

let i=0;

function typeEnding(){

if(i<finalText.length){

message.innerHTML+=finalText.charAt(i);

i++;

setTimeout(typeEnding,45);

}

}

const endingSection =
document.getElementById("ending");

const endingObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

typeEnding();

endingObserver.disconnect();

}

});

});

endingObserver.observe(endingSection);

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="endingHeart";

heart.style.left=Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},700);