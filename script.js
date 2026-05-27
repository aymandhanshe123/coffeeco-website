

const slides = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let index = 0;

/* SHOW SLIDE */

function showSlide(i){

  slides.forEach((slide)=>{
    slide.classList.remove("active");
  });

  slides[i].classList.add("active");
}

/* NEXT */

nextBtn.addEventListener("click", ()=>{

  index++;

  if(index >= slides.length){
    index = 0;
  }

  showSlide(index);

});

/* PREV */

prevBtn.addEventListener("click", ()=>{

  index--;

  if(index < 0){
    index = slides.length - 1;
  }

  showSlide(index);

});

/* AUTO SLIDE */

setInterval(()=>{

  index++;

  if(index >= slides.length){
    index = 0;
  }

  showSlide(index);

}, 4000);

