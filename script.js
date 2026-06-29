// Animation khi cuộn

const cards=document.querySelectorAll(".price-card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

})

})

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".7s";

observer.observe(card);

});

// Hiệu ứng đổi tiêu đề

const titles=[

"DỊCH VỤ MẠNG XÃ HỘI",

"FACEBOOK",

"TIKTOK",

"INSTAGRAM"

];

let i=0;

setInterval(()=>{

document.title=titles[i]+" | BY KHANG VU";

i++;

if(i>=titles.length){

i=0;

}

},2000);

// Nút lên đầu trang

const btn=document.createElement("button");

btn.innerHTML="⬆";

btn.id="topBtn";

document.body.appendChild(btn);

btn.style.cssText=`
position:fixed;
right:20px;
bottom:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#1d8fff;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 0 15px #1d8fff;
`;

window.onscroll=()=>{

if(document.documentElement.scrollTop>250){

btn.style.display="block";

}else{

btn.style.display="none";

}

}

btn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}