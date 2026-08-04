const gallery=document.querySelector(".gallery-grid");

const photos=[

{
image:"images/gallery/photo1.jpg",
caption:"Every beginning has a beautiful story ❤️"
},

{
image:"images/gallery/photo2.jpg",
caption:"One smile from you makes everything better."
},

{
image:"images/gallery/photo3.jpg",
caption:"A memory I'll always keep."
},

{
image:"images/gallery/photo4.jpg",
caption:"Together is my favorite place."
},

{
image:"images/gallery/photo5.jpg",
caption:"You're my safe place."
},

{
image:"images/gallery/photo6.jpg",
caption:"Forever starts with moments like these."
},

{
image:"images/gallery/photo7.jpg",
caption:"You make ordinary days extraordinary."
},

{
image:"images/gallery/photo8.jpg",
caption:"I still smile looking at this."
}

];

let currentIndex=0;

photos.forEach((photo,index)=>{

const item=document.createElement("div");

item.className="gallery-item";

item.innerHTML=`

<img src="${photo.image}" alt="Memory">

`;

item.onclick=()=>{

openImage(index);

};

gallery.appendChild(item);

});

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.getElementById("lightboxImage");

const imageCaption=document.getElementById("imageCaption");

function openImage(index){

currentIndex=index;

lightbox.style.display="flex";

lightboxImage.src=photos[index].image;

imageCaption.innerHTML=photos[index].caption;

}

document.getElementById("closeLightbox").onclick=()=>{

lightbox.style.display="none";

};

document.getElementById("nextImage").onclick=()=>{

currentIndex++;

if(currentIndex>=photos.length){

currentIndex=0;

}

openImage(currentIndex);

};

document.getElementById("prevImage").onclick=()=>{

currentIndex--;

if(currentIndex<0){

currentIndex=photos.length-1;

}

openImage(currentIndex);

};

document.addEventListener("keydown",(e)=>{

if(lightbox.style.display!="flex") return;

if(e.key==="ArrowRight"){

document.getElementById("nextImage").click();

}

if(e.key==="ArrowLeft"){

document.getElementById("prevImage").click();

}

if(e.key==="Escape"){

lightbox.style.display="none";

}

});