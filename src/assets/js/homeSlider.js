import Swiper from "swiper";
import { Autoplay, EffectFade, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/thumbs";


const thumbSwiper = new Swiper(".thumbSwiper", {
  loop: false,
  slidesPerView: 3,
    spaceBetween: 20,
  slideToClickedSlide: true,
  watchSlidesProgress: true,  

breakpoints: {
    0: {
      direction: "vertical",    
      slidesPerView: 2.5,
      spaceBetween: 15,
    },
    640.98: {
      direction: "horizontal",  
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },

});


const mainSwiper = new Swiper(".myMainSwiper", {
  spaceBetween: 30,
  effect: "fade",
  loop: true,
  modules: [Autoplay, EffectFade, Thumbs],
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  thumbs: {
    swiper: thumbSwiper,  
  },
});

