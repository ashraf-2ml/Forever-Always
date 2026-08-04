const memories=[

{
date:"12 December 2024",
title:"Our Beginning ❤️",
image:"images/timeline/t1.jpg",
text:"The day our journey officially started."
},

{
date:"6 January 2025",
title:"Seeing You ❤️",
image:"images/timeline/t2.jpg",
text:"Even standing outside just to see you made my day."
},

{
date:"10 January 2025",
title:"Program Day",
image:"images/timeline/t3.jpg",
text:"A memory I'll always keep."
},

{
date:"12 February 2025",
title:"First Video Call",
image:"images/timeline/t4.jpg",
text:"Distance suddenly became smaller."
},

{
date:"14 May 2025",
title:"Visited Your Home",
image:"images/timeline/t5.jpg",
text:"One of my happiest memories."
},

{
date:"17 August 2025",
title:"First I Love You",
image:"images/timeline/t6.jpg",
text:"Three words.\n One forever."
},

{
date:"9 November 2025",
title:"You Opened Your Heart",
image:"images/timeline/t7.jpg",
text:"I'll never forget this day."
},

{
date:"3 December 2025",
title:"Birthday",
image:"images/timeline/t8.jpg",
text:"A birthday made unforgettable because of you."
}

];

const book=document.querySelector(".book");

let page=0;

function loadPage(){

book.innerHTML=`

<div class="page active">

<img src="${memories[page].image}">

<div class="pageText">

<h2>${memories[page].date}</h2>

<h3>${memories[page].title}</h3>

<p>${memories[page].text}</p>

</div>

</div>

`;

}

loadPage();

document.getElementById("nextPage").onclick=()=>{

page++;

if(page>=memories.length){

page=0;

}

loadPage();

}

document.getElementById("previousPage").onclick=()=>{

page--;

if(page<0){

page=memories.length-1;

}

loadPage();

}