const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const navLinks = document.querySelectorAll('.nav-menu .nav-items')

menuOpen.addEventListener("click", function ToggleDisplay() {
       
       document.body.classList.toggle("show-mobile-menu")
})

menuClose.addEventListener("click", function ToggleRemove() {
       
       document.body.classList.remove("show-mobile-menu")
})

navLinks.forEach(function CloseNavBar(link){
   link.addEventListener('click',()=>{
     document.body.classList.remove("show-mobile-menu");
   }) ;
})



// Initialize Swiper

const swiper = new Swiper('.slidder-wrapper', {
 
  loop: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
// responsive break points of testimonials
  breakpoints: {
        0:{
              slidesPerView: 1
        },
        768:{
              slidesPerView: 2
        },
        1024:{
              slidesPerView: 3
        }
  }

});

