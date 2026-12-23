import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function initFaqGsap() {
  const faqCards = document.querySelectorAll(".faq__wrapper > *");
  gsap.from(faqCards, {
    opacity: 0,
    y: 10,
    stagger: 0.15,
    duration: 0.25,
    ease: "power2.out",
    delay: 0.2,
    scrollTrigger: {
      trigger: faqCards[0],
      start: "top 90%",
      end: "top 90%",
      toggleActions: "play none none reset",
    },
  });
}

export function initImageZoom() {
  const images = document.querySelectorAll(".feature__image");
  images.forEach(image => {
    gsap.to(image, {
      scale: 1.2,
      scrollTrigger: {
        trigger: image,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  });
}
