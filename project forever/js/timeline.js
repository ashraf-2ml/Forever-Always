const timelineData=[

{
date:"12 Dec 2024",
title:"❤️ The Beginning",
text:"The day our story officially started.",
image:"images/timeline/t1.jpg"
},

{
date:"6 Jan 2025",
title:"🌸 First Visit",
text:"I came just to see you.",
image:"images/timeline/t2.jpg"
},

{
date:"10 Jan 2025",
title:"🎉 Program",
text:"Seeing you there made my day.",
image:"images/timeline/t3.jpg"
},

{
date:"12 Feb 2025",
title:"📹 First Video Call",
text:"Distance suddenly felt much smaller.",
image:"images/timeline/t4.jpg"
},

{
date:"14 May 2025",
title:"🏡 Visited Your Home",
text:"One of the happiest memories.",
image:"images/timeline/t5.jpg"
},

{
date:"17 Aug 2025",
title:"❤️ First I Love You",
text:"Three words changed everything.",
image:"images/timeline/t6.jpg"
},

{
date:"9 Nov 2025",
title:"💖 Feelings",
text:"The day you opened your heart.",
image:"images/timeline/t7.jpg"
},

{
date:"3 Dec 2025",
title:"🎂 Birthday",
text:"You made it unforgettable.",
image:"images/timeline/t8.jpg"
},

{
date:"12 Dec 2025",
title:"🍼 Memory",
text:"One more beautiful chapter.",
image:"images/timeline/t9.jpg"
},

{
date:"11 Jan 2026",
title:"💔 Biggest Fight",
text:"Even hard days made us stronger.",
image:"images/timeline/t10.jpg"
},

{
date:"17 Jan 2026",
title:"🍩 Sweet Day",
text:"A small moment that means a lot.",
image:"images/timeline/t11.jpg"
},

{
date:"23 Mar 2026",
title:"🤝 Holding Hands",
text:"One of my favorite memories.",
image:"images/timeline/t12.jpg"
},

{
date:"28 May 2026",
title:"🍩 Another Sweet Memory",
text:"Every little moment matters.",
image:"images/timeline/t13.jpg"
},

{
date:"26 Jun 2026",
title:"📞 First Changed Call",
text:"Your voice always feels like home.",
image:"images/timeline/t14.jpg"
}

];

const timeline=document.querySelector(".timeline");

timelineData.forEach((item,index)=>{

timeline.innerHTML+=`

<div class="timelineCard ${index%2===0?"left":"right"}">

<img src="${item.image}">

<div>

<h3>${item.date}</h3>

<h2>${item.title}</h2>

<p>${item.text}</p>

</div>

</div>

`;

});