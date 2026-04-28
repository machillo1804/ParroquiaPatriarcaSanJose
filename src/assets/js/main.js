// import "preline";
import AOS from "aos";
import "aos/dist/aos.css";
import "./testimonial.js";
import "./testimonial2.js";
import "./homeSlider.js";
import "./service.js";
import "./homeService.js";
import "./gallerySlider.js";
import Lenis from "lenis";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger);

// text scroll anim
 if (typeof SplitText !== "undefined") {
      document.querySelectorAll(".text-effect").forEach((el) => {
        const split = new SplitText(el, { type: "lines,words,chars" });
        gsap.set(split.chars, { opacity: 0.3, x: -7 });

        gsap.to(split.chars, {
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 60%",
            scrub: 1,
          },
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "none",
        });
      });
    }


    // text-animation2 
const splitText = new SplitType(".headline", { types: "chars" });
gsap.utils.toArray(".headline").forEach((headline) => {
  gsap.from(headline.querySelectorAll(".char"), {
    x: -40,           
    opacity: 0,     
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.06,
    scrollTrigger: {
      trigger: headline,
      start: "top 80%",
      once: true,
    },
  });
});






//  AOS.init();
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(() => {
    AOS.init({
      once: true,
      duration: 700,
      offset: 100,
    });

    window.dispatchEvent(new Event("resize"));
    AOS.refresh();
  }, 500);
});

//back to top Start
var toTopButton = document.getElementById("to-top-button");

if (toTopButton) {
  window.onscroll = function () {
    if (
      document.body.scrollTop > 500 ||
      document.documentElement.scrollTop > 500
    ) {
      toTopButton.classList.remove("hidden");
    } else {
      toTopButton.classList.add("hidden");
    }
  };

  window.goToTop = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
}

// lenis for function

const lenis = new Lenis({
  duration: 3,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: true,
  touchMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
