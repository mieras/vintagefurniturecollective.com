import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function initHorizontalScroll() {
    

let allowScroll = true; // sometimes we want to ignore scroll-related stuff, like when an Observer-based section is transitioning.
let scrollTimeout = gsap.delayedCall(1, () => allowScroll = true).pause(); // controls how long we should wait after an Observer-based animation is initiated before we allow another scroll-related action
let currentIndex = 0;




// create an observer and disable it to start
let intentObserver = ScrollTrigger.observe({
  type: "wheel,touch",
  onUp: () => allowScroll && gotoPanel(currentIndex - 1, false),
  onDown: () => allowScroll && gotoPanel(currentIndex + 1, true),
  tolerance: 10,
  preventDefault: true,
  onEnable(self) {
    allowScroll = false;
    scrollTimeout.restart(true);
    // when enabling, we should save the scroll position and freeze it. This fixes momentum-scroll on Macs, for example.
    let savedScroll = self.scrollY();
    self._restoreScroll = () => self.scrollY(savedScroll); // if the native scroll repositions, force it back to where it should be
    document.addEventListener("scroll", self._restoreScroll, {passive: false});
  },
  onDisable: self => document.removeEventListener("scroll", self._restoreScroll)
});
intentObserver.disable();


// horizontal scrolling section 
let horizontalSections = gsap.utils.toArray(".horizontal .panel");
gsap.to(horizontalSections, {
  xPercent: -100 * (horizontalSections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: '.horizontal',
    pin: true,
    scrub: 1,
    end: "+=2500",
    markers: false,
  }
});
}

export function initFaqGsap() {
  const faqCards = document.querySelectorAll(".faq__wrapper > *");
  gsap.from(faqCards, {
    opacity: 0,
    y: 20,
    stagger: 0.15,
    duration: 0.4, // Add duration
    ease: "power2.out", // Add ease
    scrollTrigger: {
      trigger: faqCards[0],
      start: "top 40%",
      end: "top 60%", // Adjust the end position to trigger reset earlier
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


