
let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

btn.addEventListener("click", news);

function news() {
  list.innerHTML = list.innerHTML + `
    <div class="news">
      <h2>${title.value}</h2>
      <p>${content.value}</p>
      <hr>
    </div>
  `;
}

function haha()
{
 let i;
 i=parseInt(document.getElementById("inp").num.value);
   if(i<=20)
     document.getElementById("inp").ans.value="這種分數當定了!";
   if( i>20 && i<50 )
           document.getElementById("inp").ans.value="這個要補考!";
   if( i>=50 && i<60 )
           document.getElementById("inp").ans.value="這個應該會過!";
   if( i>=60 && i<80 )
           document.getElementById("inp").ans.value="這算是正常分數";
   if(i>=80)
           document.getElementById("inp").ans.value="哇!好高分!"; 
}

let i = 0;
let imgArr = new Array();

imgArr[0] = "https://cdn.discordapp.com/avatars/1167441335473680497/bbcda3ac729b9a942a001e41c92c5e41.webp?size=1280";

imgArr[1] = "https://cdn.discordapp.com/avatars/818029025842036747/4aadcc6a81cee35e6a78d03ea29220c3.webp?size=1280";

imgArr[2] = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNGmHrHPvEOtSMn_t6eFgQANCUUD7taYtdL2gnY5gY6Zhg4sepAQbwZb0&s=10";

imgArr[3] = "https://raw.githubusercontent.com/chusan1216/chu/refs/heads/main/b.png";


function showIMG() {
  document.getElementById("ico").src = imgArr[i];

  i = (i + 1) % 4;
}


function show() {
  showIMG();
  setInterval(showIMG, 2000);
}


let kuyaya = document.getElementById("logo");

kuyaya.addEventListener("mouseover", function() {
  this.src = "https://raw.githubusercontent.com/sh1nnnn67/shin/refs/heads/main/9e774385ac043fcf3ed8326b76e7d426.webp";
});

kuyaya.addEventListener("mouseout", function() {
  this.src = "https://raw.githubusercontent.com/sh1nnnn67/shin/refs/heads/main/b2460010a33d025691f0b7023fc46e12.webp";
});

let timer=setInterval("com()",1000);
let cnt=0;
let msg=new Array("柏升好帥","不要當我!!!");
function com()
{
  cnt=cnt%msg.length;
  document.getElementById("wow").innerHTML=msg[cnt];
  cnt=cnt+1;
}
function stop()
{
  clearInterval(timer);
}